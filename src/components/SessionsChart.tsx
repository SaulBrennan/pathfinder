// import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { LineChart } from '@mui/x-charts/LineChart';

function AreaGradient({ color, id }: { color: string; id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity={0.5} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
  );
}

function getDaysInMonth(month: number, year: number) {
  const date = new Date(year, month, 0);
  const monthName = date.toLocaleDateString('en-US', {
    month: 'short',
  });
  const daysInMonth = date.getDate();
  const days = [];
  let i = 1;
  while (days.length < daysInMonth) {
    days.push(`${monthName} ${i}`);
    i += 1;
  }
  return days;
}

interface SessionsChartProps {
  title?: string;
  formatType?: 'currency' | 'number' | 'emissions';
  displayValue?: string;
  chartType?: 'stacked' | 'single' | 'tokens' | 'costPerInvocation' | 'errorRates' | 'forecastVsActual' | 'forecastVsActualEmissions';
  tokensData?: Array<{ date: string; tokens_in: number; tokens_out: number }>;
  costPerInvocationData?: Array<{ date: string; costPerInvocation: number }>;
  errorRatesData?: Array<{ date: string; errorRate: number; throttleRate: number }>;
  forecastVsActualData?: Array<{ date: string; forecastSpend: number; actualSpend?: number }>;
  forecastVsActualEmissionsData?: Array<{ date: string; forecastEmissions: number; actualEmissions?: number }>;
  dualValues?: {
    prompt: { value: string; trend: string };
    completion: { value: string; trend: string };
  };
  costMetrics?: {
    value: string;
    trend: string;
  };
  errorMetrics?: {
    errorRate: string;
    throttleRate: string;
  };
  forecastMetrics?: {
    totalForecast: string;
    actualConvergence: string;
    trend: string;
  };
}

export default function SessionsChart({ 
  title = "Sessions", 
  formatType = 'currency',
  displayValue,
  chartType = 'stacked',
  tokensData,
  costPerInvocationData,
  errorRatesData,
  forecastVsActualData,
  forecastVsActualEmissionsData,
  dualValues,
  costMetrics,
  errorMetrics,
  forecastMetrics
}: SessionsChartProps) {
  const theme = useTheme();
  const data = getDaysInMonth(4, 2024);

  // For tokens chart, use the actual dates from tokensData
  // For cost per invocation chart, use the actual dates from costPerInvocationData
  // For error rates chart, use the actual dates from errorRatesData
  // For forecast vs actual chart, use the actual dates from forecastVsActualData
  // For emissions forecast vs actual chart, use the actual dates from forecastVsActualEmissionsData
  const xAxisData = chartType === 'tokens' && tokensData 
    ? tokensData.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      })
    : chartType === 'costPerInvocation' && costPerInvocationData
    ? costPerInvocationData.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      })
    : chartType === 'errorRates' && errorRatesData
    ? errorRatesData.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      })
    : chartType === 'forecastVsActual' && forecastVsActualData
    ? forecastVsActualData.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      })
    : chartType === 'forecastVsActualEmissions' && forecastVsActualEmissionsData
    ? forecastVsActualEmissionsData.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      })
    : data;

  const colorPalette = [
    theme.palette.primary.light,
    theme.palette.primary.main,
    theme.palette.primary.dark,
  ];

  return (
    <Card variant="outlined" sx={{ width: '100%' }}>
      <CardContent>
        <Typography component="h2" variant="subtitle2" gutterBottom>
          {title}
        </Typography>
        <Stack sx={{ justifyContent: 'space-between' }}>
          {chartType === 'tokens' && dualValues ? (
            <Stack spacing={1}>
              <Stack
                direction="row"
                sx={{
                  alignContent: { xs: 'center', sm: 'flex-start' },
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Typography variant="h6" component="p">
                  {dualValues.prompt.value}
                </Typography>
                <Chip 
                  size="small" 
                  color={dualValues.prompt.trend.startsWith('+') ? 'success' : 'error'} 
                  label={dualValues.prompt.trend} 
                />
                <Typography variant="body2" color="text.secondary">
                  vs
                </Typography>
                <Typography variant="h6" component="p">
                  {dualValues.completion.value}
                </Typography>
                <Chip 
                  size="small" 
                  color={dualValues.completion.trend.startsWith('+') ? 'success' : 'error'} 
                  label={dualValues.completion.trend} 
                />
              </Stack>
            </Stack>
                    ) : chartType === 'costPerInvocation' && costMetrics ? (
            <Stack
              direction="row"
              sx={{
                alignContent: { xs: 'center', sm: 'flex-start' },
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Typography variant="h4" component="p">
                {costMetrics.value}
              </Typography>
              <Chip 
                size="small" 
                color={costMetrics.trend.startsWith('+') ? 'error' : 'success'} 
                label={costMetrics.trend} 
              />
              </Stack>
          ) : chartType === 'errorRates' && errorMetrics ? (
            <Stack
              direction="row"
              sx={{
                alignContent: { xs: 'center', sm: 'flex-start' },
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Typography variant="h6" component="p">
                Errors
              </Typography>
              <Chip 
                size="small" 
                color="error" 
                label={errorMetrics.errorRate} 
              />
              <Typography variant="body2" color="text.secondary">
                vs
              </Typography>
              <Typography variant="h6" component="p">
                Throttles
              </Typography>
              <Chip 
                size="small" 
                color="error" 
                label={errorMetrics.throttleRate} 
              />
            </Stack>
                     ) : chartType === 'forecastVsActual' && forecastMetrics ? (
             <Stack
               direction="row"
               sx={{
                 alignContent: { xs: 'center', sm: 'flex-start' },
                 alignItems: 'center',
                 gap: 1,
               }}
             >
               <Typography variant="h4" component="p">
                 {forecastMetrics.totalForecast}
               </Typography>
               <Chip 
                 size="small" 
                 color={forecastMetrics.trend.startsWith('+') ? 'success' : 'error'} 
                 label={forecastMetrics.trend} 
               />
               <Typography variant="body2" color="text.secondary">
                 Convergence: {forecastMetrics.actualConvergence}
               </Typography>
             </Stack>
           ) : chartType === 'forecastVsActualEmissions' && forecastMetrics ? (
             <Stack
               direction="row"
               sx={{
                 alignContent: { xs: 'center', sm: 'flex-start' },
                 alignItems: 'center',
                 gap: 1,
               }}
             >
               <Typography variant="h4" component="p">
                 {forecastMetrics.totalForecast}
               </Typography>
               <Chip 
                 size="small" 
                 color={forecastMetrics.trend.startsWith('+') ? 'success' : 'error'} 
                 label={forecastMetrics.trend} 
               />
               <Typography variant="body2" color="text.secondary">
                 Convergence: {forecastMetrics.actualConvergence}
               </Typography>
             </Stack>
           ) : (
            <Stack
              direction="row"
              sx={{
                alignContent: { xs: 'center', sm: 'flex-start' },
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Typography variant="h4" component="p">
                {displayValue || (formatType === 'currency' ? '$13.3k' : '13,277')}
              </Typography>
              <Chip size="small" color="success" label="+35%" />
            </Stack>
          )}
        </Stack>
        <LineChart
          colors={colorPalette}
          xAxis={[
            {
              scaleType: 'point',
              data: xAxisData,
              tickInterval: (_, i) => (i + 1) % 5 === 0,
              height: 24,
            },
          ]}
                     yAxis={[{ 
             width: 60,
             valueFormatter: (value: number) => chartType === 'tokens'
               ? `${(value / 1000).toFixed(0)}k`
               : chartType === 'costPerInvocation'
                 ? `$${value.toFixed(4)}`
                 : chartType === 'errorRates'
                   ? `${value.toFixed(1)}%`
                   : chartType === 'forecastVsActual'
                     ? `$${(value / 1000).toFixed(0)}k`
                     : chartType === 'forecastVsActualEmissions'
                       ? `${value.toFixed(0)} kgCO₂`
                       : formatType === 'currency' 
                         ? `$${(value / 1000).toFixed(0)}k`
                         : `${(value / 1000).toFixed(0)}k`
           }]}
          series={chartType === 'tokens' ? [
            {
              id: 'tokens_in',
              label: 'Prompt Tokens',
              showMark: false,
              curve: 'linear',
              valueFormatter: (value: number | null) => value ? `${value.toLocaleString()} tokens` : '0 tokens',
              data: tokensData ? tokensData.map(d => d.tokens_in) : [],
            },
            {
              id: 'tokens_out',
              label: 'Completion Tokens',
              showMark: false,
              curve: 'linear',
              valueFormatter: (value: number | null) => value ? `${value.toLocaleString()} tokens` : '0 tokens',
              data: tokensData ? tokensData.map(d => d.tokens_out) : [],
            },
          ] : chartType === 'costPerInvocation' ? [
            {
              id: 'costPerInvocation',
              label: 'Cost per Invocation',
              showMark: false,
              curve: 'linear',
              area: true,
              valueFormatter: (value: number | null) => value ? `$${value.toFixed(4)}` : '$0.0000',
              data: costPerInvocationData ? costPerInvocationData.map(d => d.costPerInvocation) : [],
            },
          ] : chartType === 'errorRates' ? [
            {
              id: 'errorRate',
              label: 'Error Rate',
              showMark: false,
              curve: 'linear',
              color: theme.palette.error.main,
              valueFormatter: (value: number | null) => value ? `${value.toFixed(1)}%` : '0.0%',
              data: errorRatesData ? errorRatesData.map(d => d.errorRate) : [],
            },
            {
              id: 'throttleRate',
              label: 'Throttle Rate',
              showMark: false,
              curve: 'linear',
              color: theme.palette.warning.main,
              valueFormatter: (value: number | null) => value ? `${value.toFixed(1)}%` : '0.0%',
              data: errorRatesData ? errorRatesData.map(d => d.throttleRate) : [],
            },
          ] : chartType === 'forecastVsActual' ? [
            {
              id: 'forecastSpend',
              label: 'Forecast Spend',
              showMark: false,
              curve: 'linear',
              area: true,
              color: theme.palette.primary.light,
              valueFormatter: (value: number | null) => value ? `$${value.toLocaleString()}` : '$0',
              data: forecastVsActualData ? forecastVsActualData.map(d => d.forecastSpend) : [],
            },
            {
              id: 'actualSpend',
              label: 'Actual Spend',
              showMark: true,
              curve: 'linear',
              color: theme.palette.secondary.main,
              valueFormatter: (value: number | null) => value ? `$${value.toLocaleString()}` : 'No data',
              data: forecastVsActualData ? forecastVsActualData.map(d => d.actualSpend || null) : [],
            },
          ] : chartType === 'forecastVsActualEmissions' ? [
            {
              id: 'forecastEmissions',
              label: 'Forecast Emissions',
              showMark: false,
              curve: 'linear',
              area: true,
              color: theme.palette.primary.light,
              valueFormatter: (value: number | null) => value ? `${value.toFixed(1)} kgCO₂` : '0 kgCO₂',
              data: forecastVsActualEmissionsData ? forecastVsActualEmissionsData.map(d => d.forecastEmissions) : [],
            },
            {
              id: 'actualEmissions',
              label: 'Actual Emissions',
              showMark: true,
              curve: 'linear',
              color: theme.palette.secondary.main,
              valueFormatter: (value: number | null) => value ? `${value.toFixed(1)} kgCO₂` : 'No data',
              data: forecastVsActualEmissionsData ? forecastVsActualEmissionsData.map(d => d.actualEmissions || null) : [],
            },
          ] : chartType === 'single' ? [
            {
              id: 'volume',
              label: 'Volume',
              showMark: false,
              curve: 'linear',
              area: true,
              valueFormatter: (value: number | null) => value 
                ? (formatType === 'currency' ? `$${value.toLocaleString()}` : value.toLocaleString())
                : (formatType === 'currency' ? '$0' : '0'),
              data: [
                15000, 18000, 16500, 22000, 19500, 25000, 28000, 24000, 30000, 32000, 27000, 35000,
                38000, 41000, 37000, 43000, 39000, 45000, 48000, 52000, 49000, 55000, 58000,
                61000, 59000, 63000, 66000, 68000, 71000, 75000,
              ],
            },
          ] : [
            {
              id: 'actuals',
              label: 'Actuals',
              showMark: false,
              curve: 'linear',
              stack: 'total',
              area: true,
              stackOrder: 'ascending',
              valueFormatter: (value: number | null) => value 
                ? (formatType === 'currency' ? `$${value.toLocaleString()}` : value.toLocaleString())
                : (formatType === 'currency' ? '$0' : '0'),
              data: [
                300, 900, 600, 1200, 1500, 1800, 2400, 2100, 2700, 3000, 1800, 3300,
                3600, 3900, 4200, 4500, 3900, 4800, 5100, 5400, 4800, 5700, 6000,
                6300, 6600, 6900, 7200, 7500, 7800, 8100,
              ],
            },
            {
              id: 'forecast',
              label: 'Forecast',
              showMark: false,
              curve: 'linear',
              stack: 'total',
              area: true,
              stackOrder: 'ascending',
              valueFormatter: (value: number | null) => value 
                ? (formatType === 'currency' ? `$${value.toLocaleString()}` : value.toLocaleString())
                : (formatType === 'currency' ? '$0' : '0'),
              data: [
                500, 900, 700, 1400, 1100, 1700, 2300, 2000, 2600, 2900, 2300, 3200,
                3500, 3800, 4100, 4400, 2900, 4700, 5000, 5300, 5600, 5900, 6200,
                6500, 5600, 6800, 7100, 7400, 7700, 8000,
              ],
            },
            {
              id: 'budget',
              label: 'Budget',
              showMark: false,
              curve: 'linear',
              stack: 'total',
              stackOrder: 'ascending',
              valueFormatter: (value: number | null) => value 
                ? (formatType === 'currency' ? `$${value.toLocaleString()}` : value.toLocaleString())
                : (formatType === 'currency' ? '$0' : '0'),
              data: [
                1000, 1500, 1200, 1700, 1300, 2000, 2400, 2200, 2600, 2800, 2500,
                3000, 3400, 3700, 3200, 3900, 4100, 3500, 4300, 4500, 4000, 4700,
                5000, 5200, 4800, 5400, 5600, 5900, 6100, 6300,
              ],
              area: true,
            },
          ]}
          height={250}
          margin={{ left: 0, right: 20, top: 20, bottom: 0 }}
          grid={{ horizontal: true }}
          sx={chartType === 'tokens' ? {
            // No specific styling needed for tokens chart
          } : chartType === 'costPerInvocation' ? {
            '& .MuiAreaElement-series-costPerInvocation': {
              fill: "url('#costPerInvocation')",
            },
          } : chartType === 'single' ? {
            '& .MuiAreaElement-series-volume': {
              fill: "url('#volume')",
            },
          } : chartType === 'forecastVsActual' ? {
            '& .MuiAreaElement-series-forecastSpend': {
              fill: "url('#forecastSpend')",
            },
          } : chartType === 'forecastVsActualEmissions' ? {
            '& .MuiAreaElement-series-forecastEmissions': {
              fill: "url('#forecastEmissions')",
            },
          } : {
            '& .MuiAreaElement-series-budget': {
              fill: "url('#budget')",
            },
            '& .MuiAreaElement-series-forecast': {
              fill: "url('#forecast')",
            },
            '& .MuiAreaElement-series-actuals': {
              fill: "url('#actuals')",
            },
          }}
          hideLegend={chartType !== 'tokens' && chartType !== 'errorRates' && chartType !== 'forecastVsActual' && chartType !== 'forecastVsActualEmissions'}
        >
          {chartType === 'single' ? (
            <AreaGradient color={theme.palette.primary.main} id="volume" />
          ) : chartType === 'costPerInvocation' ? (
            <AreaGradient color={theme.palette.primary.main} id="costPerInvocation" />
          ) : chartType === 'forecastVsActual' ? (
            <AreaGradient color={theme.palette.primary.main} id="forecastSpend" />
          ) : chartType === 'forecastVsActualEmissions' ? (
            <AreaGradient color={theme.palette.primary.main} id="forecastEmissions" />
          ) : chartType === 'tokens' ? (
            // No gradients needed for tokens chart
            null
          ) : (
            <>
              <AreaGradient color={theme.palette.primary.dark} id="budget" />
              <AreaGradient color={theme.palette.primary.main} id="forecast" />
              <AreaGradient color={theme.palette.primary.light} id="actuals" />
            </>
          )}
        </LineChart>
      </CardContent>
    </Card>
  );
}
