import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';

import { useDrawingArea } from '@mui/x-charts/hooks';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

// Removed flag imports as they're no longer needed for account-based chart

const data = [
  { 
    id: 'prod-master',
    label: 'Production - Org Master', 
    value: 8200,
    accountId: '123456789012',
    invocations: 12400
  },
  { 
    id: 'prod-eu',
    label: 'Production - EU Region', 
    value: 4100,
    accountId: '987654321098',
    invocations: 8200
  },
  { 
    id: 'staging',
    label: 'Staging - Shared Services', 
    value: 1250,
    accountId: '112233445566',
    invocations: 2500
  },
  { 
    id: 'dev-ds',
    label: 'Development - Data Science', 
    value: 750,
    accountId: '998877665544',
    invocations: 1500
  },
  { 
    id: 'sandbox',
    label: 'Sandbox - Experimentation', 
    value: 150,
    accountId: '556677889900',
    invocations: 300
  },
];

const accounts = [
  {
    name: 'Production - Org Master',
    value: 56,
    accountId: '123456789012',
    color: 'hsl(220, 25%, 65%)',
  },
  {
    name: 'Production - EU Region',
    value: 28,
    accountId: '987654321098',
    color: 'hsl(220, 25%, 45%)',
  },
  {
    name: 'Staging - Shared Services',
    value: 9,
    accountId: '112233445566',
    color: 'hsl(220, 25%, 30%)',
  },
  {
    name: 'Development - Data Science',
    value: 5,
    accountId: '998877665544',
    color: 'hsl(220, 25%, 20%)',
  },
  {
    name: 'Sandbox - Experimentation',
    value: 2,
    accountId: '556677889900',
    color: 'hsl(220, 25%, 15%)',
  },
];

interface StyledTextProps {
  variant: 'primary' | 'secondary';
}

const StyledText = styled('text', {
  shouldForwardProp: (prop) => prop !== 'variant',
})<StyledTextProps>(({ theme }) => ({
  textAnchor: 'middle',
  dominantBaseline: 'central',
  fill: (theme.vars || theme).palette.text.secondary,
  variants: [
    {
      props: {
        variant: 'primary',
      },
      style: {
        fontSize: theme.typography.h5.fontSize,
      },
    },
    {
      props: ({ variant }) => variant !== 'primary',
      style: {
        fontSize: theme.typography.body2.fontSize,
      },
    },
    {
      props: {
        variant: 'primary',
      },
      style: {
        fontWeight: theme.typography.h5.fontWeight,
      },
    },
    {
      props: ({ variant }) => variant !== 'primary',
      style: {
        fontWeight: theme.typography.body2.fontWeight,
      },
    },
  ],
}));

interface PieCenterLabelProps {
  primaryText: string;
  secondaryText: string;
}

function PieCenterLabel({ primaryText, secondaryText }: PieCenterLabelProps) {
  const { width, height, left, top } = useDrawingArea();
  const primaryY = top + height / 2 - 10;
  const secondaryY = primaryY + 24;

  return (
    <React.Fragment>
      <StyledText variant="primary" x={left + width / 2} y={primaryY}>
        {primaryText}
      </StyledText>
      <StyledText variant="secondary" x={left + width / 2} y={secondaryY}>
        {secondaryText}
      </StyledText>
    </React.Fragment>
  );
}

const colors = [
  'hsl(220, 20%, 65%)',
  'hsl(220, 20%, 42%)',
  'hsl(220, 20%, 35%)',
  'hsl(220, 20%, 25%)',
  'hsl(220, 20%, 15%)',
];

export default function ChartUserByCountry() {
  const totalCost = data.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <Card
      variant="outlined"
      sx={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}
    >
      <CardContent>
        <Typography component="h2" variant="subtitle2">
          Spend by Account
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <PieChart
            colors={colors}
            margin={{
              left: 80,
              right: 80,
              top: 80,
              bottom: 80,
            }}
            series={[
              {
                data: data.map(item => ({
                  ...item,
                  formattedValue: `$${item.value.toLocaleString()}`
                })),
                innerRadius: 75,
                outerRadius: 100,
                paddingAngle: 0,
                highlightScope: { fade: 'global', highlight: 'item' },
                valueFormatter: (value) => `$${value.value?.toLocaleString()}`,
              },
            ]}
            height={260}
            width={260}
            hideLegend
          >
            <PieCenterLabel primaryText={`$${(totalCost / 1000).toFixed(1)}K`} secondaryText="Total" />
          </PieChart>
        </Box>
        {accounts.map((account, index) => (
          <Stack
            key={index}
            direction="row"
            sx={{ alignItems: 'center', gap: 2, pb: 2 }}
          >
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                backgroundColor: account.color,
                flexShrink: 0,
              }}
            />
            <Stack sx={{ gap: 1, flexGrow: 1 }}>
              <Stack
                direction="row"
                sx={{
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: '500' }}>
                  {account.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {account.value}%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                aria-label="Account spend percentage"
                value={account.value}
                sx={{
                  [`& .${linearProgressClasses.bar}`]: {
                    backgroundColor: account.color,
                  },
                }}
              />
            </Stack>
          </Stack>
        ))}
      </CardContent>
    </Card>
  );
}
