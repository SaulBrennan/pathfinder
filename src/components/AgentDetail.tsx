import * as React from 'react';
import {
  Box,
  Typography,
  Chip,
  Grid,
  Card,
  CardContent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControlLabel,
  Switch,
  TextField,
  InputAdornment,
  Divider,
} from '@mui/material';
import {
  Search,
} from '@mui/icons-material';
import { LineChart, BarChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';



// Mock data for the agent detail view
const mockAgentData = {
  id: 1,
  name: 'Customer Support Agent',
  arn: 'arn:aws:bedrock:us-east-1:123456789012:agent/ABCD1234',
  aliases: ['prod-v2', 'staging-v2', 'dev-v2'],
  linkedKBs: ['Customer FAQ', 'Product Docs', 'Troubleshooting Guide'],
  lastSync: '2024-12-19T14:30:00Z',
  mtdCost: 2847.32,
  mtdCostChange: 12.5,
  invocations: 45230,
  invocationsChange: -3.2,
  avgTokensIn: 125,
  avgTokensOut: 342,
  forecastEOM: 4271.98,
  budgetStatus: 'warning', // 'good', 'warning', 'danger'
};

// Mock chart data
const dailyCostData = Array.from({ length: 30 }, (_, i) => ({
  date: `Dec ${i + 1}`,
  cost: Math.random() * 200 + 50,
  totalTokens: Math.random() * 50000 + 20000,
  tokensIn: Math.random() * 20000 + 8000,
  tokensOut: Math.random() * 30000 + 12000,
}));



const modelMixData = Array.from({ length: 30 }, (_, i) => ({
  date: `Dec ${i + 1}`,
  'Claude-3-Sonnet': Math.random() * 100,
  'Claude-3-Haiku': Math.random() * 80,
  'Titan-Text': Math.random() * 60,
}));

const costPerInvocationData = Array.from({ length: 30 }, (_, i) => ({
  date: `Dec ${i + 1}`,
  p50: Math.random() * 0.05 + 0.02,
  p90: Math.random() * 0.15 + 0.08,
  p99: Math.random() * 0.5 + 0.2,
}));

const sessionLogs = Array.from({ length: 50 }, (_, i) => ({
  id: `req-${i + 1}`,
  timestamp: new Date(Date.now() - i * 1000 * 60 * Math.random() * 60),
  model: ['anthropic.claude-3-sonnet', 'anthropic.claude-3-haiku', 'amazon.titan-text'][Math.floor(Math.random() * 3)],
  tokensIn: Math.floor(Math.random() * 1000 + 100),
  tokensOut: Math.floor(Math.random() * 2000 + 200),
  estCost: Math.random() * 0.5 + 0.02,
  kbsUsed: ['Customer FAQ', 'Product Docs'].slice(0, Math.floor(Math.random() * 2) + 1),
  requestId: `${Math.random().toString(36).substring(2, 8)}`,
}));



export default function AgentDetail() {
  const [showTokensSplit, setShowTokensSplit] = React.useState(false);
  const [sessionFilter, setSessionFilter] = React.useState('');

  const filteredSessions = sessionLogs.filter(session =>
    session.model.toLowerCase().includes(sessionFilter.toLowerCase()) ||
    session.requestId.toLowerCase().includes(sessionFilter.toLowerCase()) ||
    session.kbsUsed.some(kb => kb.toLowerCase().includes(sessionFilter.toLowerCase()))
  );



  const getBudgetStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'success';
      case 'warning': return 'warning';
      case 'danger': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ width: '100%', mt: '20px' }}>
      {/* Header Bar */}
      <Card variant="outlined" sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
          {mockAgentData.name}
        </Typography>

        <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <Box>
            <Typography variant="subtitle2" sx={{ display: 'block', mb: 1, fontWeight: 600 }}>
              Aliases
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {mockAgentData.aliases.map((alias) => (
                <Chip
                  key={alias}
                  label={alias}
                  size="small"
                  clickable
                  variant="outlined"
                  onClick={() => console.log('Filter by alias:', alias)}
                />
              ))}
            </Stack>
          </Box>
          
          <Box>
            <Typography variant="subtitle2" sx={{ display: 'block', mb: 1, fontWeight: 600 }}>
              Linked Knowledge Bases
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {mockAgentData.linkedKBs.map((kb) => (
                <Chip
                  key={kb}
                  label={kb}
                  size="small"
                  clickable
                  variant="outlined"
                  onClick={() => console.log('Navigate to KB:', kb)}
                />
              ))}
            </Stack>
          </Box>
        </Box>
      </Card>

      {/* Summary Cards Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card variant="outlined" sx={{ height: '100%', flexGrow: 1 }}>
            <CardContent>
              <Typography component="h2" variant="subtitle2" gutterBottom>
                MTD Cost
              </Typography>
              <Stack
                direction="column"
                sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
              >
                <Stack sx={{ justifyContent: 'space-between' }}>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Typography variant="h4" component="p">
                      ${mockAgentData.mtdCost.toLocaleString()}
                    </Typography>
                    <Chip 
                      size="small" 
                      color={mockAgentData.mtdCostChange > 0 ? 'error' : 'success'} 
                      label={`${mockAgentData.mtdCostChange > 0 ? '+' : ''}${mockAgentData.mtdCostChange}%`} 
                    />
                  </Stack>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card variant="outlined" sx={{ height: '100%', flexGrow: 1 }}>
            <CardContent>
              <Typography component="h2" variant="subtitle2" gutterBottom>
                Invocations
              </Typography>
              <Stack
                direction="column"
                sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
              >
                <Stack sx={{ justifyContent: 'space-between' }}>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Typography variant="h4" component="p">
                      {mockAgentData.invocations.toLocaleString()}
                    </Typography>
                    <Chip 
                      size="small" 
                      color={mockAgentData.invocationsChange > 0 ? 'error' : 'success'} 
                      label={`${mockAgentData.invocationsChange > 0 ? '+' : ''}${mockAgentData.invocationsChange}%`} 
                    />
                  </Stack>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card variant="outlined" sx={{ height: '100%', flexGrow: 1 }}>
            <CardContent>
              <Typography component="h2" variant="subtitle2" gutterBottom>
                Avg Tokens In / Out
              </Typography>
              <Stack
                direction="column"
                sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
              >
                <Stack sx={{ justifyContent: 'space-between' }}>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Typography variant="h4" component="p">
                      {mockAgentData.avgTokensIn} / {mockAgentData.avgTokensOut}
                    </Typography>
                    <Chip 
                      size="small" 
                      color="default" 
                      label="p50" 
                    />
                  </Stack>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card variant="outlined" sx={{ height: '100%', flexGrow: 1 }}>
            <CardContent>
              <Typography component="h2" variant="subtitle2" gutterBottom>
                Forecast EOM Spend
              </Typography>
              <Stack
                direction="column"
                sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
              >
                <Stack sx={{ justifyContent: 'space-between' }}>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Typography variant="h4" component="p">
                      ${mockAgentData.forecastEOM.toLocaleString()}
                    </Typography>
                    <Chip 
                      size="small" 
                      color={getBudgetStatusColor(mockAgentData.budgetStatus) as any} 
                      label={mockAgentData.budgetStatus} 
                    />
                  </Stack>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Card variant="outlined" sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Performance Analytics
        </Typography>
        
        {/* Chart 1 - Daily Cost & Tokens */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
              Daily Cost & Tokens
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={showTokensSplit}
                  onChange={(e) => setShowTokensSplit(e.target.checked)}
                  size="small"
                />
              }
              label="Split Tokens In/Out"
            />
          </Box>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyCostData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis yAxisId="cost" orientation="left" />
              <YAxis yAxisId="tokens" orientation="right" />
              <Tooltip />
              <Bar yAxisId="cost" dataKey="cost" fill="#1976d2" />
              {showTokensSplit ? (
                <>
                  <Line yAxisId="tokens" type="monotone" dataKey="tokensIn" stroke="#ff9800" strokeWidth={2} />
                  <Line yAxisId="tokens" type="monotone" dataKey="tokensOut" stroke="#4caf50" strokeWidth={2} />
                </>
              ) : (
                <Line yAxisId="tokens" type="monotone" dataKey="totalTokens" stroke="#ff9800" strokeWidth={2} />
              )}
            </BarChart>
          </ResponsiveContainer>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Chart 2 - Model Mix Over Time */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 2 }}>
            Model Mix Over Time
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={modelMixData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area dataKey="Claude-3-Sonnet" stackId="1" fill="#1976d2" />
              <Area dataKey="Claude-3-Haiku" stackId="1" fill="#ff9800" />
              <Area dataKey="Titan-Text" stackId="1" fill="#4caf50" />
            </AreaChart>
          </ResponsiveContainer>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Chart 3 - Cost per Invocation */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 2 }}>
            Cost per Invocation (p50/p90/p99)
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={costPerInvocationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${Number(value).toFixed(4)}`, '']} />
              <Line type="monotone" dataKey="p50" stroke="#4caf50" strokeWidth={2} />
              <Line type="monotone" dataKey="p90" stroke="#ff9800" strokeWidth={2} />
              <Line type="monotone" dataKey="p99" stroke="#f44336" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </Card>

      {/* Tables Section */}
      <Grid container spacing={3}>
        {/* Session Logs */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card variant="outlined" sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                Session Logs
              </Typography>
              <TextField
                size="small"
                placeholder="Search logs..."
                value={sessionFilter}
                onChange={(e) => setSessionFilter(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
            
            <TableContainer sx={{ maxHeight: 400 }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Timestamp</TableCell>
                    <TableCell>Model</TableCell>
                    <TableCell align="right">Tokens In</TableCell>
                    <TableCell align="right">Tokens Out</TableCell>
                    <TableCell align="right">Est Cost</TableCell>
                    <TableCell>KBs Used</TableCell>
                    <TableCell>Request ID</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredSessions.slice(0, 20).map((session) => (
                    <TableRow key={session.id} hover>
                      <TableCell>
                        {session.timestamp.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                          {session.model.split('.').pop()}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">{session.tokensIn.toLocaleString()}</TableCell>
                      <TableCell align="right">{session.tokensOut.toLocaleString()}</TableCell>
                      <TableCell align="right">${session.estCost.toFixed(4)}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={0.5}>
                          {session.kbsUsed.map((kb) => (
                            <Chip key={kb} label={kb} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 18 }} />
                          ))}
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                          {session.requestId}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
