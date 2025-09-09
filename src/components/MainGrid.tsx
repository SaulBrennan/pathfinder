
import { useState, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Copyright from '../internals/components/Copyright';
import ChartUserByCountry from './ChartUserByCountry';
import PageViewsBarChart from './PageViewsBarChart';
import SessionsChart from './SessionsChart';
import StatCard, { StatCardProps } from './StatCard';
import AgentExplorer, { rows } from './AgentExplorer';
import AgentDetail from './AgentDetail';
import KnowledgeBases from './KnowledgeBases';

import { KPIData, ChartData } from '../services/api';
import { getDateRangeForTimeframe, getForecastDateRangeForTimeframe, getMixedForecastDateRangeForTimeframe } from '../utils/dateUtils';

// Default/fallback data
const defaultData: StatCardProps[] = [
  {
    title: 'Spend',
    value: '$14k',
    interval: '',
    trend: 'up',
    data: [
      200, 24, 220, 260, 240, 380, 100, 240, 280, 240, 300, 340, 320, 360, 340, 380,
      360, 400, 380, 420, 400, 640, 340, 460, 440, 480, 460, 600, 880, 920,
    ],
  },
  {
    title: 'Invocations',
    value: '325',
    interval: '',
    trend: 'down',
    data: [
      1640, 1250, 970, 1130, 1050, 900, 720, 1080, 900, 450, 920, 820, 840, 600, 820,
      780, 800, 760, 380, 740, 660, 620, 840, 500, 520, 480, 400, 360, 300, 220,
    ],
  },
  {
    title: 'Latency (P90)',
    value: '2,300 ms',
    interval: '',
    trend: 'neutral',
    data: [
      500, 400, 510, 530, 520, 600, 530, 520, 510, 730, 520, 510, 530, 620, 510, 530,
      520, 410, 530, 520, 610, 530, 520, 610, 530, 420, 510, 430, 520, 510,
    ],
  },
  {
    title: 'Emissions',
    value: '245 kgCO₂',
    interval: '',
    trend: 'neutral',
    data: [
      500, 400, 510, 530, 520, 600, 530, 520, 510, 730, 520, 510, 530, 620, 510, 530,
      520, 410, 530, 520, 610, 530, 520, 610, 530, 420, 510, 430, 520, 510,
    ],
  },
];

// Forecast-specific KPI data structure (values will be generated randomly)
const forecastDataStructure = [
  { title: 'Spend', type: 'currency' },
  { title: 'Emissions', type: 'emissions' },
  { title: 'Foundation Model Spend', type: 'currency' },
  { title: 'Knowledge Base Spend', type: 'currency' },
];

interface MainGridProps {
  selectedPage: string;
  selectedAgentId: number | null;
  selectedAgentName: string;
  selectedTimeframe: string;
  setSelectedAgentId: (id: number | null) => void;
  setSelectedAgentName: (name: string) => void;
}

// Helper function to map trend based on business rules
const mapTrendForMetric = (
  metricType: 'spend' | 'invocations' | 'latency' | 'emissions',
  trend: 'up' | 'down' | 'flat'
): 'up' | 'down' | 'neutral' => {
  if (trend === 'flat') return 'neutral';
  
  switch (metricType) {
    case 'spend':
      // Spend: Red if ↑, Green if ↓ (spending more is bad)
      return trend === 'up' ? 'down' : 'up'; // Invert: up trend shows as red (down), down trend shows as green (up)
    case 'invocations':
      // Invocations: Green if ↑, Red if ↓ (more usage is good)
      return trend; // Keep as-is: up trend shows as green (up), down trend shows as red (down)
    case 'latency':
      // Latency: Red if ↑, Green if ↓ (slower responses hurt UX)
      return trend === 'up' ? 'down' : 'up'; // Invert: up trend shows as red (down), down trend shows as green (up)
    case 'emissions':
      // Emissions: Red if ↑, Green if ↓ (higher footprint is bad)
      return trend === 'up' ? 'down' : 'up'; // Invert: up trend shows as red (down), down trend shows as green (up)
    default:
      return trend;
  }
};

export default function MainGrid({ 
  selectedPage, 
  selectedAgentId, 
  selectedTimeframe,
  setSelectedAgentId, 
  setSelectedAgentName 
}: MainGridProps) {
  const [kpiData, setKpiData] = useState<StatCardProps[]>(defaultData);
  const [tokensData, setTokensData] = useState<Array<{ date: string; tokens_in: number; tokens_out: number }>>([]);
  const [costPerInvocationData, setCostPerInvocationData] = useState<Array<{ date: string; costPerInvocation: number }>>([]);
  const [errorRatesData, setErrorRatesData] = useState<Array<{ date: string; errorRate: number; throttleRate: number }>>([]);
  const [forecastVsActualData, setForecastVsActualData] = useState<Array<{ date: string; forecastSpend: number; actualSpend?: number }>>([]);
  const [forecastVsActualEmissionsData, setForecastVsActualEmissionsData] = useState<Array<{ date: string; forecastEmissions: number; actualEmissions?: number }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);



  // Helper function to generate forecast KPI data
  const generateForecastKPIData = (): StatCardProps[] => {
    return forecastDataStructure.map(item => {
      let value: string;
      let data: number[];
      
      // Generate random percentage change for this metric
      const deltaPct = Math.random() * 50 - 25; // Random between -25% to +25%
      const rawTrend = deltaPct >= 0 ? 'up' : 'down';
      
      if (item.type === 'currency') {
        const baseValue = 10000 + Math.random() * 20000; // Random between 10k-30k
        value = `$${(baseValue / 1000).toFixed(1)}k`;
        // Generate growing trend data for forecast
        data = Array.from({ length: 30 }, (_, i) => baseValue * (1 + (i * 0.03) + Math.random() * 0.1));
      } else if (item.type === 'emissions') {
        const baseValue = 200 + Math.random() * 300; // Random between 200-500
        value = `${Math.round(baseValue)} kgCO₂`;
        // Generate growing trend data for emissions
        data = Array.from({ length: 30 }, (_, i) => baseValue * (1 + (i * 0.025) + Math.random() * 0.08));
      } else {
        value = '0';
        data = Array.from({ length: 30 }, () => Math.random() * 100);
      }
      
      // Determine metric type for business rule application
      let metricType: 'spend' | 'invocations' | 'latency' | 'emissions';
      if (item.title === 'Spend' || item.title === 'Foundation Model Spend' || item.title === 'Knowledge Base Spend') {
        metricType = 'spend';
      } else if (item.title === 'Emissions') {
        metricType = 'emissions';
      } else {
        metricType = 'spend'; // Default for currency types
      }
      
      return {
        title: item.title,
        value,
        interval: '',
        trend: mapTrendForMetric(metricType, rawTrend),
        data,
        deltaPct,
      };
    });
  };

  // Helper function to calculate token values and trends
  const calculateTokenMetrics = (data: Array<{ date: string; tokens_in: number; tokens_out: number }>) => {
    if (data.length === 0) return undefined;
    
    const latest = data[data.length - 1];
    const previous = data.length > 1 ? data[data.length - 2] : latest;
    
    const promptTrend = ((latest.tokens_in - previous.tokens_in) / previous.tokens_in * 100).toFixed(0);
    const completionTrend = ((latest.tokens_out - previous.tokens_out) / previous.tokens_out * 100).toFixed(0);
    
    return {
      prompt: {
        value: `${(latest.tokens_in / 1000).toFixed(1)}k`,
        trend: `${promptTrend.startsWith('-') ? '' : '+'}${promptTrend}%`
      },
      completion: {
        value: `${(latest.tokens_out / 1000).toFixed(1)}k`,
        trend: `${completionTrend.startsWith('-') ? '' : '+'}${completionTrend}%`
      }
    };
  };

  // Helper function to calculate cost per invocation metrics
  const calculateCostPerInvocationMetrics = (data: Array<{ date: string; costPerInvocation: number }>) => {
    if (data.length === 0) return { value: '$0.0000', trend: '+0%' };
    
    const latest = data[data.length - 1];
    const previous = data.length > 1 ? data[data.length - 2] : latest;
    
    const average = data.reduce((sum, d) => sum + d.costPerInvocation, 0) / data.length;
    const trend = ((latest.costPerInvocation - previous.costPerInvocation) / previous.costPerInvocation * 100).toFixed(0);
    
    return {
      value: `$${average.toFixed(4)}`,
      trend: `${trend.startsWith('-') ? '' : '+'}${trend}%`
    };
  };

  // Helper function to calculate error rate metrics
  const calculateErrorRateMetrics = (data: Array<{ date: string; errorRate: number; throttleRate: number }>) => {
    if (data.length === 0) return { errorRate: '0.0%', throttleRate: '0.0%' };
    
    const avgErrorRate = data.reduce((sum, d) => sum + d.errorRate, 0) / data.length;
    const avgThrottleRate = data.reduce((sum, d) => sum + d.throttleRate, 0) / data.length;
    
    return {
      errorRate: `${avgErrorRate.toFixed(1)}%`,
      throttleRate: `${avgThrottleRate.toFixed(1)}%`
    };
  };

  // Helper function to calculate forecast vs actual metrics
  const calculateForecastVsActualMetrics = (data: Array<{ date: string; forecastSpend: number; actualSpend?: number }>) => {
    if (data.length === 0) return { totalForecast: '$0', actualConvergence: '0%', trend: '+0%' };
    
    const totalForecast = data.reduce((sum, d) => sum + d.forecastSpend, 0);
    const actualData = data.filter(d => d.actualSpend !== undefined);
    
    if (actualData.length === 0) {
      return {
        totalForecast: `$${(totalForecast / 1000).toFixed(1)}k`,
        actualConvergence: 'No actuals',
        trend: '+0%'
      };
    }
    
    const totalActual = actualData.reduce((sum, d) => sum + (d.actualSpend || 0), 0);
    const convergenceRate = actualData.length > 0 ? (totalActual / (actualData.length * (totalForecast / data.length))) * 100 : 0;
    const trend = convergenceRate > 100 ? `+${(convergenceRate - 100).toFixed(0)}%` : `-${(100 - convergenceRate).toFixed(0)}%`;
    
    return {
      totalForecast: `$${(totalForecast / 1000).toFixed(1)}k`,
      actualConvergence: `${convergenceRate.toFixed(1)}%`,
      trend
    };
  };

  // Helper function to calculate emissions forecast vs actual metrics
  const calculateEmissionsForecastVsActualMetrics = (data: Array<{ date: string; forecastEmissions: number; actualEmissions?: number }>) => {
    if (data.length === 0) return { totalForecast: '0 kgCO₂', actualConvergence: '0%', trend: '+0%' };
    
    const totalForecast = data.reduce((sum, d) => sum + d.forecastEmissions, 0);
    const actualData = data.filter(d => d.actualEmissions !== undefined);
    
    if (actualData.length === 0) {
      return {
        totalForecast: `${Math.round(totalForecast)} kgCO₂`,
        actualConvergence: 'No actuals',
        trend: '+0%'
      };
    }
    
    const totalActual = actualData.reduce((sum, d) => sum + (d.actualEmissions || 0), 0);
    const convergenceRate = actualData.length > 0 ? (totalActual / (actualData.length * (totalForecast / data.length))) * 100 : 0;
    const trend = convergenceRate > 100 ? `+${(convergenceRate - 100).toFixed(0)}%` : `-${(100 - convergenceRate).toFixed(0)}%`;
    
    return {
      totalForecast: `${Math.round(totalForecast)} kgCO₂`,
      actualConvergence: `${convergenceRate.toFixed(1)}%`,
      trend
    };
  };

  // Helper function to generate forecast vs actual data
  const generateForecastVsActualData = (chartDays: number, start: Date): Array<{ date: string; forecastSpend: number; actualSpend?: number }> => {
    const today = new Date();
    return Array.from({ length: chartDays }, (_, i) => {
      const dateOffset = (chartDays - 1) * (i / (chartDays - 1));
      const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      
      // Generate forecast data for all dates
      const baseForecast = 15000 + (i * 500); // Growing forecast
      const forecastSpend = baseForecast + (Math.random() * 2000 - 1000); // Add some variance
      
      // Only add actual spend for past dates (simulate teev_cost.total_cost_usd)
      const isPastDate = date <= today;
      const actualSpend = isPastDate 
        ? forecastSpend * (0.85 + Math.random() * 0.3) // Actuals around 85-115% of forecast
        : undefined;
      
      return {
        date: dateStr,
        forecastSpend,
        actualSpend
      };
    });
  };

  // Helper function to generate mixed historical/forecast data with 25% historical actuals
  const generateMixedForecastVsActualData = (timeframe: string): Array<{ date: string; forecastSpend: number; actualSpend?: number }> => {
    const { startDate, historicalCutoff, totalDays, historicalDays } = getMixedForecastDateRangeForTimeframe(timeframe);
    const start = new Date(startDate);
    const cutoff = new Date(historicalCutoff);
    
    return Array.from({ length: totalDays }, (_, i) => {
      const dateOffset = (totalDays - 1) * (i / (totalDays - 1));
      const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      
      // Generate forecast data for all dates
      const baseForecast = 15000 + (i * 500); // Growing forecast
      const forecastSpend = baseForecast + (Math.random() * 2000 - 1000); // Add some variance
      
      // Add actual spend for past dates (historical portion) and some recent dates
      const isHistoricalDate = date <= cutoff;
      const isRecentFuture = date > cutoff && i < historicalDays + 5; // Show some actuals in the near future for convergence
      
      let actualSpend: number | undefined;
      if (isHistoricalDate) {
        // Historical actuals - show real data with some variance
        actualSpend = forecastSpend * (0.85 + Math.random() * 0.3); // Actuals around 85-115% of forecast
      } else if (isRecentFuture) {
        // Recent future dates - show partial actuals for convergence visualization
        actualSpend = forecastSpend * (0.90 + Math.random() * 0.2); // Closer to forecast
      } else {
        // Future dates - no actuals
        actualSpend = undefined;
      }
      
      return {
        date: dateStr,
        forecastSpend,
        actualSpend
      };
    });
  };

  // Helper function to generate emissions forecast vs actual data
  const generateEmissionsForecastVsActualData = (timeframe: string): Array<{ date: string; forecastEmissions: number; actualEmissions?: number }> => {
    const { startDate, historicalCutoff, totalDays, historicalDays } = getMixedForecastDateRangeForTimeframe(timeframe);
    const start = new Date(startDate);
    const cutoff = new Date(historicalCutoff);
    
    return Array.from({ length: totalDays }, (_, i) => {
      const dateOffset = (totalDays - 1) * (i / (totalDays - 1));
      const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      
      // Generate forecast data for all dates (emissions in kgCO₂)
      const baseForecast = 200 + (i * 10); // Growing forecast starting at 200 kgCO₂
      const forecastEmissions = baseForecast + (Math.random() * 20 - 10); // Add some variance
      
      // Add actual emissions for past dates (historical portion) and some recent dates
      const isHistoricalDate = date <= cutoff;
      const isRecentFuture = date > cutoff && i < historicalDays + 5; // Show some actuals in the near future for convergence
      
      let actualEmissions: number | undefined;
      if (isHistoricalDate) {
        // Historical actuals - show real data with some variance
        actualEmissions = forecastEmissions * (0.85 + Math.random() * 0.3); // Actuals around 85-115% of forecast
      } else if (isRecentFuture) {
        // Recent future dates - show partial actuals for convergence visualization
        actualEmissions = forecastEmissions * (0.90 + Math.random() * 0.2); // Closer to forecast
      } else {
        // Future dates - no actuals
        actualEmissions = undefined;
      }
      
      return {
        date: dateStr,
        forecastEmissions,
        actualEmissions
      };
    });
  };

  // Generate random data for dashboard
  useEffect(() => {
    const generateRandomData = () => {
      try {
        setLoading(true);
        setError(null);
        
        // Get date range for the selected timeframe
        const dateRange = selectedPage === 'Wave Planner' 
          ? getForecastDateRangeForTimeframe(selectedTimeframe)
          : getDateRangeForTimeframe(selectedTimeframe);

        // Calculate number of days for chart data
        const start = new Date(dateRange.startDate);
        const end = new Date(dateRange.endDate);
        
        // Validate dates
        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
          throw new Error(`Invalid dates: start=${dateRange.startDate}, end=${dateRange.endDate}`);
        }
        
        const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        const chartDays = 30; // Fixed to 30 data points to match chart expectations
      // Generate random data that matches the format expected by transformKPIData
      const spendDeltaPct = Math.random() * 50 - 25; // Random between -25% to +25%
      const invocationsDeltaPct = Math.random() * 50 - 25;
      const latencyDeltaPct = Math.random() * 20 - 10; // Smaller range for this metric
      const emissionsDeltaPct = Math.random() * 50 - 25;

      const mockResponse = {
        kpis: {
          spend: {
            value: 14000 + Math.random() * 6000, // Random between 14k-20k
            deltaPct: spendDeltaPct,
            preliminary: false,
            trend: spendDeltaPct >= 0 ? 'up' : 'down' as 'up' | 'down'
          },
          invocations: {
            value: Math.round(300 + Math.random() * 200), // Random between 300-500, rounded
            deltaPct: invocationsDeltaPct,
            trend: invocationsDeltaPct >= 0 ? 'up' : 'down' as 'up' | 'down'
          },
          tokensOutPerInvocation: {
            value: 200 + Math.random() * 100, // Random between 200-300
            deltaPct: latencyDeltaPct,
            trend: latencyDeltaPct >= 0 ? 'up' : 'down' as 'up' | 'down'
          },
          tagCoverage: {
            value: 80 + Math.random() * 15, // Random between 80-95%
            deltaPts: emissionsDeltaPct,
            trend: emissionsDeltaPct >= 0 ? 'up' : 'down' as 'up' | 'down'
          }
        },
        charts: {
          dailySpend: Array.from({ length: chartDays }, (_, i) => {
            // Create evenly distributed dates across the timeframe
            const dateOffset = (daysDiff - 1) * (i / (chartDays - 1));
            const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
            return {
              date: date.toISOString().split('T')[0],
              cost: 200 + Math.random() * 400
            };
          }),
          dailyInvocations: Array.from({ length: chartDays }, (_, i) => {
            const dateOffset = (daysDiff - 1) * (i / (chartDays - 1));
            const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
            return {
              date: date.toISOString().split('T')[0],
              invocations: Math.floor(300 + Math.random() * 1000)
            };
          }),
          dailyTOI: Array.from({ length: chartDays }, (_, i) => {
            const dateOffset = (daysDiff - 1) * (i / (chartDays - 1));
            const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
            return {
              date: date.toISOString().split('T')[0],
              tokensPerInvocation: 400 + Math.random() * 200
            };
          }),
          dailyCoverage: Array.from({ length: chartDays }, (_, i) => {
            const dateOffset = (daysDiff - 1) * (i / (chartDays - 1));
            const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
            return {
              date: date.toISOString().split('T')[0],
              coveragePct: 80 + Math.random() * 15
            };
          }),
          dailyTokens: Array.from({ length: chartDays }, (_, i) => {
            const dateOffset = (daysDiff - 1) * (i / (chartDays - 1));
            const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
            return {
              date: date.toISOString().split('T')[0],
              tokens_in: Math.floor(8000 + Math.random() * 4000), // 8k-12k tokens in
              tokens_out: Math.floor(2000 + Math.random() * 2000)  // 2k-4k tokens out
            };
          }),
          dailyCostPerInvocation: Array.from({ length: chartDays }, (_, i) => {
            const dateOffset = (daysDiff - 1) * (i / (chartDays - 1));
            const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
            return {
              date: date.toISOString().split('T')[0],
              costPerInvocation: 0.002 + Math.random() * 0.003 // $0.002-$0.005 per invocation
            };
          }),
                      dailyErrorRates: Array.from({ length: chartDays }, (_, i) => {
              const dateOffset = (daysDiff - 1) * (i / (chartDays - 1));
              const date = new Date(start.getTime() + dateOffset * 24 * 60 * 60 * 1000);
              return {
                date: date.toISOString().split('T')[0],
                errorRate: Math.random() * 3, // 0-3% error rate
                throttleRate: Math.random() * 1.5 // 0-1.5% throttle rate
              };
            })
          }
        };

        // Generate forecast vs actual data for wave planner page
        const forecastActualData = selectedPage === 'Wave Planner' 
          ? generateMixedForecastVsActualData(selectedTimeframe)
          : generateForecastVsActualData(chartDays, start);
        setForecastVsActualData(forecastActualData);

        // Generate emissions forecast vs actual data for wave planner page
        const emissionsForecastActualData = selectedPage === 'Wave Planner' 
          ? generateEmissionsForecastVsActualData(selectedTimeframe)
          : [];
        setForecastVsActualEmissionsData(emissionsForecastActualData);

        // Use forecast data for wave planner page, otherwise transform the mock data
        if (selectedPage === 'Wave Planner') {
          const forecastKPIs = generateForecastKPIData();
          setKpiData(forecastKPIs);
        } else {
          const transformedData = transformKPIData(mockResponse.kpis, mockResponse.charts);
          setKpiData(transformedData);
        }
        setTokensData(mockResponse.charts.dailyTokens);
        setCostPerInvocationData(mockResponse.charts.dailyCostPerInvocation);
        setErrorRatesData(mockResponse.charts.dailyErrorRates);
        
        setLoading(false);
      } catch (err) {
        console.error('Error generating random data:', err);
        setError(`Failed to generate data for ${selectedTimeframe}. ${err instanceof Error ? err.message : 'Unknown error'}`);
        // Fall back to default data
        setKpiData(defaultData);
        setLoading(false);
      }
    };

    // Only generate data when on Overview or Wave Planner page
    if (selectedPage === 'Overview' || selectedPage === 'Wave Planner') {
      generateRandomData();
    }
  }, [selectedPage, selectedTimeframe]); // Added selectedTimeframe as dependency

  const handleAgentSelect = (agentId: number) => {
    setSelectedAgentId(agentId);
    // Get agent name from the rows data
    const agent = rows.find(row => row.id === agentId);
    if (agent) {
      setSelectedAgentName(agent.agent.name);
    }
  };

  // const handleBackToAgentExplorer = () => {
  //   setSelectedAgentId(null);
  //   setSelectedAgentName('');
  // };

  // Function to render content based on selected page
  const renderContent = () => {
    switch (selectedPage) {
      case 'Overview':
        return (
          <>
            {/* Error Alert */}
            {error && (
              <Alert severity="warning" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            
            {/* Loading State */}
            {loading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            )}
            
            {/* KPI Cards */}
            <Grid
              container
              spacing={2}
              columns={12}
              sx={{ 
                mt: '20px',
                mb: (theme) => theme.spacing(2) 
              }}
            >
              {kpiData.map((card, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard {...card} />
                </Grid>
              ))}
              <Grid size={{ xs: 12, md: 6 }}>
                <PageViewsBarChart 
                  title="Top Agents by Cost" 
                  stackedData={{
                    labels: ['HR\nAssistant', 'Marketing\nBot', 'Sales\nAssistant', 'Customer\nService', 'Technical\nSupport'],
                    foundationModel: [250000, 180000, 160000, 140000, 100000],
                    knowledgeBase: [100000, 110000, 100000, 90000, 70000]
                  }}
                  value="$1.3M"
                  trend={{ value: "-8%", type: "error" }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <PageViewsBarChart 
                  title="Cost by Foundation Model" 
                  colorVariant="secondary"
                  value="$590k"
                  trend={{ value: "+12%", type: "success" }}
                  awsAccountData={{
                    labels: ['Claude 3\nSonnet', 'GPT-4\nTurbo', 'Llama 2\n70B', 'Claude 3\nHaiku', 'Titan\nText'],
                    production: [120000, 80000, 60000, 50000, 30000],
                    staging: [80000, 70000, 40000, 30000, 20000],
                    development: [50000, 50000, 20000, 30000, 20000]
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <SessionsChart 
                  title="Prompt vs Completion Tokens" 
                  chartType="tokens"
                  formatType="number"
                  tokensData={tokensData}
                  dualValues={calculateTokenMetrics(tokensData)}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <SessionsChart 
                  title="Cost per Invocation" 
                  chartType="costPerInvocation"
                  costPerInvocationData={costPerInvocationData}
                  costMetrics={calculateCostPerInvocationMetrics(costPerInvocationData)}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <SessionsChart 
                  title="Error & Throttle Rate (%)" 
                  chartType="errorRates"
                  errorRatesData={errorRatesData}
                  errorMetrics={calculateErrorRateMetrics(errorRatesData)}
                />
              </Grid>
            </Grid>
            <Grid container spacing={2} columns={12}>
              <Grid size={{ xs: 12 }}>
                <ChartUserByCountry />
              </Grid>
            </Grid>
          </>
        );
      case 'Wave Planner':
        return (
          <>
            {/* Error Alert */}
            {error && (
              <Alert severity="warning" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            
            {/* Loading State */}
            {loading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            )}
            
            {/* KPI Cards */}
            <Grid
              container
              spacing={2}
              columns={12}
              sx={{ 
                mt: '20px',
                mb: (theme) => theme.spacing(2) 
              }}
            >
              {kpiData.map((card, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard {...card} />
                </Grid>
              ))}
              <Grid size={{ xs: 12, md: 6 }}>
                <PageViewsBarChart 
                  title="Forecast by Region" 
                  awsAccountData={{
                    labels: ['US\nEast-1', 'US\nWest-2', 'EU\nWest-1', 'AP\nSE-1', 'AP\nNE-1'],
                    production: [180000, 150000, 120000, 80000, 60000],
                    staging: [120000, 100000, 80000, 60000, 40000],
                    development: [80000, 70000, 50000, 40000, 30000]
                  }}
                  value="$1.5M"
                  trend={{ value: "+15%", type: "success" }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <PageViewsBarChart 
                  title="Forecast by Foundation Model" 
                  colorVariant="secondary"
                  value="$890k"
                  trend={{ value: "+18%", type: "success" }}
                  awsAccountData={{
                    labels: ['Claude 3\nSonnet', 'GPT-4\nTurbo', 'Llama 2\n70B', 'Claude 3\nHaiku', 'Titan\nText'],
                    production: [150000, 120000, 80000, 70000, 50000],
                    staging: [100000, 90000, 60000, 50000, 35000],
                    development: [70000, 60000, 40000, 35000, 25000]
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <SessionsChart 
                  title="Forecast vs Actual Spend" 
                  chartType="forecastVsActual"
                  formatType="currency"
                  forecastVsActualData={forecastVsActualData}
                  forecastMetrics={calculateForecastVsActualMetrics(forecastVsActualData)}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <SessionsChart 
                  title="Forecast vs Actual Emissions" 
                  chartType="forecastVsActualEmissions"
                  formatType="emissions"
                  forecastVsActualEmissionsData={forecastVsActualEmissionsData}
                  forecastMetrics={calculateEmissionsForecastVsActualMetrics(forecastVsActualEmissionsData)}
                />
              </Grid>
            </Grid>
          </>
        );
      case 'Agent Explorer':
        if (selectedAgentId !== null) {
          return <AgentDetail />;
        }
        return <AgentExplorer onAgentSelect={handleAgentSelect} />;
      case 'Knowledge Bases':
        return <KnowledgeBases />;
      case 'Analysis':
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Analysis</h2>
            <p>Dependency maps and modernization readiness analysis coming soon...</p>
          </div>
        );
      case 'Path Proposal':
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Path Proposal</h2>
            <p>Migration path recommendations and optimization strategies coming soon...</p>
          </div>
        );
      case 'Costs & Benefits':
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Costs & Benefits</h2>
            <p>TCO analysis, cost-benefit projections, and ROI calculations coming soon...</p>
          </div>
        );
      case 'Inputs':
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Inputs</h2>
            <p>Data sources: agents, CSVs, RV tools coming soon...</p>
          </div>
        );

      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: { sm: '100%', md: '1700px' } }}>
      {renderContent()}
      <Copyright sx={{ mt: 5, mb: 1 }} />
    </Box>
  );
}

/**
 * Transform API KPI data to StatCard format
 */
function transformKPIData(kpis: KPIData, charts: ChartData): StatCardProps[] {
  // Helper function to format currency
  const formatCurrency = (value: number): string => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`;
    } else {
      return `$${value.toFixed(0)}`;
    }
  };

  // Helper function to format large numbers
  const formatNumber = (value: number): string => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(0)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}k`;
    } else {
      return Math.round(value).toString();
    }
  };

  // Helper function to extract values from API response (let MUI handle the rest)
  const extractChartValues = (chartData: any[]): number[] => {
    return chartData.map(d => {
      if (typeof d === 'number') return d;
      if (d.cost !== undefined) return d.cost;
      if (d.invocations !== undefined) return Math.round(d.invocations / 100); // Scale down for chart display
      if (d.tokensPerInvocation !== undefined) return d.tokensPerInvocation;
      if (d.coveragePct !== undefined) return d.coveragePct || 0;
      return 0;
    });
  };



  return [
    {
      title: 'Spend',
      value: formatCurrency(kpis.spend.value),
      interval: kpis.spend.preliminary ? 'Preliminary' : '',
      trend: mapTrendForMetric('spend', kpis.spend.trend),
      data: extractChartValues(charts.dailySpend),
      deltaPct: kpis.spend.deltaPct,
    },
    {
      title: 'Invocations',
      value: formatNumber(kpis.invocations.value),
      interval: '',
      trend: mapTrendForMetric('invocations', kpis.invocations.trend),
      data: extractChartValues(charts.dailyInvocations),
      deltaPct: kpis.invocations.deltaPct,
    },
    {
      title: 'Latency (P90)',
      value: `${Math.round(kpis.tokensOutPerInvocation.value * 10).toLocaleString()} ms`,
      interval: '',
      trend: mapTrendForMetric('latency', kpis.tokensOutPerInvocation.trend),
      data: extractChartValues(charts.dailyTOI),
      deltaPct: kpis.tokensOutPerInvocation.deltaPct,
    },
    {
      title: 'Emissions',
      value: `${kpis.tokensOutPerInvocation.value.toFixed(0)} kgCO₂`,
      interval: '',
      trend: mapTrendForMetric('emissions', kpis.tokensOutPerInvocation.trend),
      data: extractChartValues(charts.dailyTOI),
      deltaPct: kpis.tokensOutPerInvocation.deltaPct,
    },
  ];
}
