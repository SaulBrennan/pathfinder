import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import { DataGrid, GridCellParams, GridRowsProp, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Custom cell renderers for agent data
function renderNameCell(params: GridCellParams) {
  if (!params.value) return '';
  
  const value = params.value as { name: string; arn: string };
  
  return (
    <Tooltip title={`ARN: ${value.arn}`} arrow>
      <Typography
        component="button"
        variant="body2"
        onClick={() => console.log(`Navigate to agent: ${value.name}`)}
        sx={{ 
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          textAlign: 'left', 
          fontWeight: 500,
          color: 'text.primary',
          textDecoration: 'none',
          fontFamily: 'inherit',
          fontSize: 'inherit',
          '&:hover': {
            color: 'primary.main',
            textDecoration: 'none'
          },
          '&:focus': {
            outline: 'none',
            color: 'primary.main'
          }
        }}
      >
        {value.name}
      </Typography>
    </Tooltip>
  );
}

function renderParentAgentCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">-</Typography>;
  
  const value = params.value as { name: string; arn: string };
  
  return (
    <Tooltip title={`ARN: ${value.arn}`} arrow>
      <Typography
        component="button"
        variant="body2"
        onClick={() => console.log(`Navigate to parent agent: ${value.name}`)}
        sx={{ 
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          color: 'text.primary',
          textDecoration: 'none',
          fontFamily: 'inherit',
          fontSize: 'inherit',
          textAlign: 'left',
          '&:hover': {
            color: 'primary.main',
            textDecoration: 'none'
          },
          '&:focus': {
            outline: 'none',
            color: 'primary.main'
          }
        }}
      >
        {value.name}
      </Typography>
    </Tooltip>
  );
}

function renderAccountCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">-</Typography>;
  
  return (
    <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
      {params.value}
    </Typography>
  );
}

function renderRegionCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">-</Typography>;
  
  return (
    <Chip
      label={params.value}
      size="small"
      variant="outlined"
      sx={{ 
        fontSize: '0.75rem', 
        height: '20px',
        fontFamily: 'monospace'
      }}
    />
  );
}

function renderFoundationModelCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">-</Typography>;
  
  return (
    <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>
      {params.value}
    </Typography>
  );
}

function renderCostCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">$0.00</Typography>;
  
  const value = params.value as number;
  
  return (
    <Typography
      component="button"
      variant="body2"
      onClick={() => console.log(`View cost details: $${value}`)}
      sx={{ 
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        fontWeight: 500,
        color: 'text.primary',
        textDecoration: 'none',
        fontFamily: 'inherit',
        fontSize: 'inherit',
        '&:hover': {
          color: 'primary.main',
          textDecoration: 'none'
        },
        '&:focus': {
          outline: 'none',
          color: 'primary.main'
        }
      }}
    >
      ${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
    </Typography>
  );
}

function renderTrendCell(params: GridCellParams) {
  if (!params.value) return '';
  
  const value = params.value as { cost: number; trend: number[] };
  if (!value.trend) return '';
  
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <SparkLineChart
        data={value.trend}
        width={60}
        height={20}
        plotType="line"
        showHighlight={false}
        showTooltip={false}
        color="hsl(210, 98%, 42%)"
      />
    </Box>
  );
}

function renderNumberCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">0</Typography>;
  
  const value = params.value as number;
  return <Typography variant="body2">{value.toLocaleString()}</Typography>;
}

function renderCurrencyCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">$0.00</Typography>;
  
  const value = params.value as number;
  return <Typography variant="body2">{`$${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}</Typography>;
}

function renderPercentageCell(params: GridCellParams) {
  if (params.value === null || params.value === undefined) return <Typography variant="body2">0.0%</Typography>;
  
  const value = params.value as number;
  return <Typography variant="body2">{`${value.toFixed(1)}%`}</Typography>;
}

function renderLatencyCell(params: GridCellParams) {
  if (!params.value) return <Typography variant="body2">-</Typography>;
  
  const value = params.value as number;
  return <Typography variant="body2">{`${value.toFixed(0)}ms`}</Typography>;
}

export const columns: GridColDef[] = [
  {
    field: 'name',
    headerName: 'Name',
    flex: 1.5,
    minWidth: 200,
    renderCell: renderNameCell,
    filterable: true,
  },
  {
    field: 'parentAgent',
    headerName: 'Parent Agent',
    flex: 1.2,
    minWidth: 150,
    renderCell: renderParentAgentCell,
    filterable: true,
  },
  {
    field: 'account',
    headerName: 'Account',
    flex: 1,
    minWidth: 120,
    renderCell: renderAccountCell,
    filterable: true,
  },
  {
    field: 'region',
    headerName: 'Region',
    flex: 0.8,
    minWidth: 100,
    renderCell: renderRegionCell,
    filterable: true,
  },
  {
    field: 'foundationModel',
    headerName: 'Foundation Model',
    flex: 1.6,
    minWidth: 200,
    renderCell: renderFoundationModelCell,
    filterable: true,
  },
  {
    field: 'totalCost',
    headerName: 'Total Cost',
    flex: 1.2,
    minWidth: 130,
    renderCell: renderCostCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'trend',
    headerName: 'Trend',
    flex: 0.8,
    minWidth: 80,
    renderCell: renderTrendCell,
    sortable: false,
    headerAlign: 'center',
    align: 'center',
    valueGetter: (value, row) => row.totalCost,
  },
  {
    field: 'directCost',
    headerName: 'Direct Cost',
    flex: 1.2,
    minWidth: 130,
    renderCell: renderCostCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'indirectCost',
    headerName: 'Indirect Cost',
    flex: 1.2,
    minWidth: 130,
    renderCell: renderCostCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'invocations',
    headerName: 'Invocations',
    flex: 1.1,
    minWidth: 120,
    renderCell: renderNumberCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'tokensIn',
    headerName: 'Tokens In',
    flex: 1.1,
    minWidth: 120,
    renderCell: renderNumberCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'tokensOut',
    headerName: 'Tokens Out',
    flex: 1.1,
    minWidth: 120,
    renderCell: renderNumberCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'costPerInvocation',
    headerName: 'Invocation',
    flex: 1.1,
    minWidth: 120,
    renderCell: renderCurrencyCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'tokensPerInvocation',
    headerName: 'Tokens / Invoc.',
    flex: 1.2,
    minWidth: 130,
    renderCell: renderNumberCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'latencyP90',
    headerName: 'Latency (P90)',
    flex: 1.1,
    minWidth: 120,
    renderCell: renderLatencyCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'errorRate',
    headerName: 'Error',
    flex: 0.9,
    minWidth: 100,
    renderCell: renderPercentageCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
  {
    field: 'throttleRate',
    headerName: 'Throttle',
    flex: 1,
    minWidth: 110,
    renderCell: renderPercentageCell,
    type: 'number',
    headerAlign: 'left',
    align: 'left',
  },
];

// Generate mock cost trend data
function generateCostTrend(base: number): number[] {
  const trend = [];
  let current = base * 0.7; // Start at 70% of current MTD
  for (let i = 0; i < 14; i++) {
    current += (Math.random() - 0.4) * base * 0.05; // Some randomness
    trend.push(Math.max(0, current));
  }
  return trend;
}

export const rows: GridRowsProp = [
  {
    id: 1,
    name: { name: 'Customer Support Agent', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/ABCD1234' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'anthropic.claude-3-sonnet-20240229-v1:0',
    totalCost: { cost: 2847.32, trend: generateCostTrend(2847.32) },
    directCost: 2135.49,
    indirectCost: 711.83,
    invocations: 45230,
    tokensIn: 1567890,
    tokensOut: 15467890,
    costPerInvocation: 0.063,
    tokensPerInvocation: 376,
    latencyP90: 1250,
    errorRate: 0.8,
    throttleRate: 0.2,
  },
  {
    id: 2,
    name: { name: 'Sales Assistant', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/EFGH5678' },
    parentAgent: { name: 'Customer Support Agent', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/ABCD1234' },
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'anthropic.claude-3-haiku-20240307-v1:0',
    totalCost: { cost: 1234.56, trend: generateCostTrend(1234.56) },
    directCost: 925.92,
    indirectCost: 308.64,
    invocations: 23450,
    tokensIn: 789012,
    tokensOut: 6003456,
    costPerInvocation: 0.053,
    tokensPerInvocation: 289,
    latencyP90: 890,
    errorRate: 1.2,
    throttleRate: 0.5,
  },
  {
    id: 3,
    name: { name: 'Documentation Helper', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/IJKL9012' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-west-2',
    foundationModel: 'amazon.titan-text-premier-v1:0',
    totalCost: { cost: 567.89, trend: generateCostTrend(567.89) },
    directCost: 425.92,
    indirectCost: 141.97,
    invocations: 12340,
    tokensIn: 456789,
    tokensOut: 6321456,
    costPerInvocation: 0.046,
    tokensPerInvocation: 549,
    latencyP90: 2100,
    errorRate: 2.1,
    throttleRate: 1.8,
  },
  {
    id: 4,
    name: { name: 'Content Moderator', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/MNOP3456' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'anthropic.claude-3-opus-20240229-v1:0',
    totalCost: { cost: 4123.67, trend: generateCostTrend(4123.67) },
    directCost: 3092.75,
    indirectCost: 1030.92,
    invocations: 67890,
    tokensIn: 2345678,
    tokensOut: 8678901,
    costPerInvocation: 0.061,
    tokensPerInvocation: 162,
    latencyP90: 890,
    errorRate: 0.3,
    throttleRate: 0.1,
  },
  {
    id: 5,
    name: { name: 'Data Analysis Agent', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/QRST7890' },
    parentAgent: { name: 'Content Moderator', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/MNOP3456' },
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'anthropic.claude-3-sonnet-20240229-v1:0',
    totalCost: { cost: 3456.78, trend: generateCostTrend(3456.78) },
    directCost: 2592.59,
    indirectCost: 864.19,
    invocations: 34560,
    tokensIn: 1234567,
    tokensOut: 15345678,
    costPerInvocation: 0.100,
    tokensPerInvocation: 480,
    latencyP90: 1560,
    errorRate: 1.5,
    throttleRate: 0.8,
  },
  {
    id: 6,
    name: { name: 'Marketing Campaign Bot', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/UVWX1234' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-west-2',
    foundationModel: 'anthropic.claude-3-haiku-20240307-v1:0',
    totalCost: { cost: 876.54, trend: generateCostTrend(876.54) },
    directCost: 657.41,
    indirectCost: 219.13,
    invocations: 19870,
    tokensIn: 678901,
    tokensOut: 5701234,
    costPerInvocation: 0.044,
    tokensPerInvocation: 321,
    latencyP90: 1100,
    errorRate: 1.8,
    throttleRate: 0.9,
  },
  {
    id: 7,
    name: { name: 'Research Assistant', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/YZAB5678' },
    parentAgent: null,
    account: '123456789012',
    region: 'eu-west-1',
    foundationModel: 'amazon.titan-text-premier-v1:0',
    totalCost: { cost: 2109.43, trend: generateCostTrend(2109.43) },
    directCost: 1582.07,
    indirectCost: 527.36,
    invocations: 15670,
    tokensIn: 890123,
    tokensOut: 12345678,
    costPerInvocation: 0.135,
    tokensPerInvocation: 845,
    latencyP90: 3200,
    errorRate: 3.2,
    throttleRate: 2.1,
  },
  {
    id: 8,
    name: { name: 'HR Assistant', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/CDEF9012' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'anthropic.claude-3-sonnet-20240229-v1:0',
    totalCost: { cost: 654.32, trend: generateCostTrend(654.32) },
    directCost: 490.74,
    indirectCost: 163.58,
    invocations: 8790,
    tokensIn: 234567,
    tokensOut: 3123456,
    costPerInvocation: 0.074,
    tokensPerInvocation: 382,
    latencyP90: 980,
    errorRate: 0.9,
    throttleRate: 0.3,
  },
  {
    id: 9,
    name: { name: 'Security Compliance Bot', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/GHIJ3456' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'anthropic.claude-3-opus-20240229-v1:0',
    totalCost: { cost: 3821.47, trend: generateCostTrend(3821.47) },
    directCost: 2866.10,
    indirectCost: 955.37,
    invocations: 156780,
    tokensIn: 4567890,
    tokensOut: 29678901,
    costPerInvocation: 0.024,
    tokensPerInvocation: 218,
    latencyP90: 650,
    errorRate: 0.4,
    throttleRate: 0.2,
  },
  {
    id: 10,
    name: { name: 'Translation Helper', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/KLMN7890' },
    parentAgent: { name: 'HR Assistant', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/CDEF9012' },
    account: '123456789012',
    region: 'us-west-2',
    foundationModel: 'anthropic.claude-3-haiku-20240307-v1:0',
    totalCost: { cost: 1876.93, trend: generateCostTrend(1876.93) },
    directCost: 1407.70,
    indirectCost: 469.23,
    invocations: 67234,
    tokensIn: 2345678,
    tokensOut: 28456789,
    costPerInvocation: 0.028,
    tokensPerInvocation: 458,
    latencyP90: 1200,
    errorRate: 1.1,
    throttleRate: 0.6,
  },
  {
    id: 11,
    name: { name: 'Financial Advisor Bot', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/OPQR1234' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'amazon.titan-text-premier-v1:0',
    totalCost: { cost: 5234.18, trend: generateCostTrend(5234.18) },
    directCost: 3925.64,
    indirectCost: 1308.54,
    invocations: 34521,
    tokensIn: 1567890,
    tokensOut: 30789012,
    costPerInvocation: 0.152,
    tokensPerInvocation: 937,
    latencyP90: 2800,
    errorRate: 2.8,
    throttleRate: 1.9,
  },
  {
    id: 12,
    name: { name: 'Legal Document Processor', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/STUV5678' },
    parentAgent: { name: 'Financial Advisor Bot', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/OPQR1234' },
    account: '123456789012',
    region: 'eu-west-1',
    foundationModel: 'anthropic.claude-3-sonnet-20240229-v1:0',
    totalCost: { cost: 4567.82, trend: generateCostTrend(4567.82) },
    directCost: 3425.87,
    indirectCost: 1141.95,
    invocations: 23456,
    tokensIn: 1234567,
    tokensOut: 29123456,
    costPerInvocation: 0.195,
    tokensPerInvocation: 1284,
    latencyP90: 3400,
    errorRate: 3.1,
    throttleRate: 2.3,
  },
  {
    id: 13,
    name: { name: 'Inventory Management AI', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/WXYZ9012' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-west-2',
    foundationModel: 'anthropic.claude-3-haiku-20240307-v1:0',
    totalCost: { cost: 987.65, trend: generateCostTrend(987.65) },
    directCost: 740.74,
    indirectCost: 246.91,
    invocations: 89123,
    tokensIn: 3456789,
    tokensOut: 14890123,
    costPerInvocation: 0.011,
    tokensPerInvocation: 206,
    latencyP90: 750,
    errorRate: 0.6,
    throttleRate: 0.4,
  },
  {
    id: 14,
    name: { name: 'Quality Assurance Bot', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/ABCD5678' },
    parentAgent: { name: 'Inventory Management AI', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/WXYZ9012' },
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'amazon.titan-text-premier-v1:0',
    totalCost: { cost: 2345.67, trend: generateCostTrend(2345.67) },
    directCost: 1759.25,
    indirectCost: 586.42,
    invocations: 45678,
    tokensIn: 1234567,
    tokensOut: 24356789,
    costPerInvocation: 0.051,
    tokensPerInvocation: 561,
    latencyP90: 1800,
    errorRate: 2.4,
    throttleRate: 1.6,
  },
  {
    id: 15,
    name: { name: 'Training Content Creator', arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/EFGH9012' },
    parentAgent: null,
    account: '123456789012',
    region: 'us-east-1',
    foundationModel: 'anthropic.claude-3-opus-20240229-v1:0',
    totalCost: { cost: 6789.34, trend: generateCostTrend(6789.34) },
    directCost: 5092.01,
    indirectCost: 1697.33,
    invocations: 12987,
    tokensIn: 567890,
    tokensOut: 24356789,
    costPerInvocation: 0.523,
    tokensPerInvocation: 1920,
    latencyP90: 4200,
    errorRate: 4.2,
    throttleRate: 3.1,
  },
];

interface AgentExplorerProps {
  onAgentSelect: (agentId: number) => void;
}

export default function AgentExplorer({ onAgentSelect }: AgentExplorerProps) {
  return (
    <Box sx={{ width: '100%', mt: '20px' }}>
      <Card variant="outlined" sx={{ width: '100%' }}>
        <CardContent>
          <Paper sx={{ height: 600, width: '100%' }}>
            <DataGrid
              rows={rows}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: { page: 0, pageSize: 10 },
                },
              }}
              pageSizeOptions={[5, 10, 25, 50]}
              density="compact"
              onRowClick={(params) => onAgentSelect(params.id as number)}
              slots={{
                toolbar: GridToolbar,
              }}
              slotProps={{
                toolbar: {
                  showQuickFilter: true,
                  quickFilterProps: { debounceMs: 500 },
                },
              }}
              sx={{
                '& .MuiDataGrid-toolbarContainer': {
                  p: 2,
                  borderBottom: 1,
                  borderColor: 'divider',
                },
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: 'grey.100',
                  borderBottom: '2px solid',
                  borderBottomColor: 'divider',
                  position: 'sticky',
                  top: 0,
                  zIndex: 1,
                },
                '& .MuiDataGrid-columnHeader': {
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: 'text.primary',
                },
                '& .MuiDataGrid-columnHeaderTitle': {
                  fontWeight: 600,
                },
                '& .MuiDataGrid-row': {
                  cursor: 'pointer',
                  borderBottom: '1px solid',
                  borderBottomColor: 'divider',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                },
                '& .MuiDataGrid-cell': {
                  display: 'flex',
                  alignItems: 'center',
                  borderBottom: 'none', // Remove default cell borders since we're using row borders
                },
              }}
            />
          </Paper>
        </CardContent>
      </Card>
    </Box>
  );
}
