import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { BarChart } from '@mui/x-charts/BarChart';
import { useTheme } from '@mui/material/styles';

interface PageViewsBarChartProps {
  title?: string;
  data?: {
    labels: string[];
    values: number[];
  };
  stackedData?: {
    labels: string[];
    foundationModel: number[];
    knowledgeBase: number[];
  };
  awsAccountData?: {
    labels: string[];
    production: number[];
    staging: number[];
    development: number[];
  };
  colorVariant?: 'primary' | 'secondary';
  value?: string;
  trend?: {
    value: string;
    type: 'success' | 'error';
  };
}

export default function PageViewsBarChart({ 
  title = "Page views and downloads", 
  data,
  stackedData,
  awsAccountData,
  colorVariant = 'primary',
  value = "$1.3M",
  trend = { value: "-8%", type: "error" }
}: PageViewsBarChartProps) {
  const theme = useTheme();
  
  // Default data for agents
  const defaultData = {
    labels: ['HR\nAssistant', 'Marketing\nBot', 'Sales\nAssistant', 'Customer\nService', 'Technical\nSupport'],
    values: [350000, 290000, 260000, 230000, 170000]
  };
  
  const chartData = data || defaultData;
  
  // Default stacked data for agents
  const defaultStackedData = {
    labels: ['HR\nAssistant', 'Marketing\nBot', 'Sales\nAssistant', 'Customer\nService', 'Technical\nSupport'],
    foundationModel: [250000, 180000, 160000, 140000, 100000],
    knowledgeBase: [100000, 110000, 100000, 90000, 70000]
  };
  
  // Default AWS account data for foundation models
  const defaultAwsAccountData = {
    labels: ['Claude 3\nSonnet', 'GPT-4\nTurbo', 'Llama 2\n70B', 'Claude 3\nHaiku', 'Titan\nText'],
    production: [120000, 80000, 60000, 50000, 30000],
    staging: [80000, 70000, 40000, 30000, 20000],
    development: [50000, 50000, 20000, 30000, 20000]
  };
  
  const currentStackedData = stackedData || defaultStackedData;
  const currentAwsAccountData = awsAccountData || defaultAwsAccountData;
  const isStacked = !!stackedData;
  const isAwsStacked = !!awsAccountData;
  
  const colorPalette = colorVariant === 'secondary' 
    ? [
        (theme.vars || theme).palette.secondary.dark,
        (theme.vars || theme).palette.secondary.main,
        (theme.vars || theme).palette.secondary.light,
      ]
    : [
        (theme.vars || theme).palette.primary.dark,
        (theme.vars || theme).palette.primary.main,
        (theme.vars || theme).palette.primary.light,
      ];
  return (
    <Card variant="outlined" sx={{ width: '100%' }}>
      <CardContent>
        <Typography component="h2" variant="subtitle2" gutterBottom>
          {title}
        </Typography>
        <Stack sx={{ justifyContent: 'space-between' }}>
          <Stack
            direction="row"
            sx={{
              alignContent: { xs: 'center', sm: 'flex-start' },
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Typography variant="h4" component="p">
              {value}
            </Typography>
            <Chip size="small" color={trend.type} label={trend.value} />
          </Stack>
        </Stack>
        <BarChart
          borderRadius={8}
          colors={colorPalette}
          xAxis={[
            {
              scaleType: 'band',
              categoryGapRatio: 0.5,
              data: isAwsStacked ? currentAwsAccountData.labels : (isStacked ? currentStackedData.labels : chartData.labels),
              height: 24,
            },
          ]}
          yAxis={[{ 
            width: 60,
            valueFormatter: (value) => `$${(value / 1000).toFixed(0)}k`
          }]}
          series={isAwsStacked ? [
            {
              id: 'production',
              label: 'Production',
              data: currentAwsAccountData.production,
              stack: 'aws-accounts',
              valueFormatter: (value) => `$${value.toLocaleString()}`,
            },
            {
              id: 'staging',
              label: 'Staging',
              data: currentAwsAccountData.staging,
              stack: 'aws-accounts',
              valueFormatter: (value) => `$${value.toLocaleString()}`,
            },
            {
              id: 'development',
              label: 'Development',
              data: currentAwsAccountData.development,
              stack: 'aws-accounts',
              valueFormatter: (value) => `$${value.toLocaleString()}`,
            },
          ] : isStacked ? [
            {
              id: 'foundation-model',
              label: 'Foundation Model',
              data: currentStackedData.foundationModel,
              stack: 'cost',
              valueFormatter: (value) => `$${value.toLocaleString()}`,
            },
            {
              id: 'knowledge-base',
              label: 'Knowledge Base',
              data: currentStackedData.knowledgeBase,
              stack: 'cost',
              valueFormatter: (value) => `$${value.toLocaleString()}`,
            },
          ] : [
            {
              id: 'agent-spend',
              label: 'Spend',
              data: chartData.values,
              valueFormatter: (value) => `$${value.toLocaleString()}`,
            },
          ]}
          height={250}
          margin={{ left: 0, right: 0, top: 20, bottom: 0 }}
          grid={{ horizontal: true }}
          hideLegend
        />
      </CardContent>
    </Card>
  );
}
