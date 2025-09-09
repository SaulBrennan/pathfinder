import * as React from 'react';
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-charts/themeAugmentation';
import type {} from '@mui/x-data-grid-pro/themeAugmentation';
import type {} from '@mui/x-tree-view/themeAugmentation';
import { alpha } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import AppNavbar from './components/AppNavbar';
import Header from './components/Header';
import MainGrid from './components/MainGrid';
import SideMenu from './components/SideMenu';
import AppTheme from './theme/AppTheme';
import {
  chartsCustomizations,
  dataDisplayCustomizations,
  datePickersCustomizations,
  treeViewCustomizations,
} from './theme/customizations';

const xThemeComponents = {
  ...chartsCustomizations,
  ...dataDisplayCustomizations,
  ...datePickersCustomizations,
  ...treeViewCustomizations,
};

export default function Dashboard(props: { disableCustomTheme?: boolean }) {
  const [selectedPage, setSelectedPage] = React.useState('Overview');
  const [selectedAgentId, setSelectedAgentId] = React.useState<number | null>(null);
  const [selectedAgentName, setSelectedAgentName] = React.useState<string>('');
  const [selectedTimeframe, setSelectedTimeframe] = React.useState<string>('last-7-days');

  const handlePageChange = (page: string) => {
    setSelectedPage(page);
    // Reset agent state when navigating to Agent Explorer
    if (page === 'Agent Explorer') {
      setSelectedAgentId(null);
      setSelectedAgentName('');
    }
  };

  const handleTimeframeChange = (timeframe: string) => {
    setSelectedTimeframe(timeframe);
  };

  return (
    <AppTheme {...props} themeComponents={xThemeComponents}>
      <CssBaseline enableColorScheme />
      <Box sx={{ display: 'flex' }}>
        <SideMenu selectedPage={selectedPage} setSelectedPage={handlePageChange} />
        <AppNavbar />
        {/* Main content */}
        <Box
          component="main"
          sx={(theme) => ({
            flexGrow: 1,
            backgroundColor: theme.vars
              ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
              : alpha(theme.palette.background.default, 1),
            overflow: 'auto',
          })}
        >
          <Stack
            spacing={2}
            sx={{
              alignItems: 'center',
              mx: 3,
              pb: 5,
              mt: { xs: 8, md: 0 },
            }}
          >
            <Header 
              selectedPage={selectedPage} 
              selectedAgentId={selectedAgentId}
              selectedAgentName={selectedAgentName}
              selectedTimeframe={selectedTimeframe}
              onTimeframeChange={handleTimeframeChange}
            />
            <MainGrid 
              selectedPage={selectedPage}
              selectedAgentId={selectedAgentId}
              selectedAgentName={selectedAgentName}
              selectedTimeframe={selectedTimeframe}
              setSelectedAgentId={setSelectedAgentId}
              setSelectedAgentName={setSelectedAgentName}
            />
          </Stack>
        </Box>
      </Box>
    </AppTheme>
  );
}
