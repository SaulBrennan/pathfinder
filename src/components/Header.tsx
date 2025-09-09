import * as React from 'react';
import Stack from '@mui/material/Stack';

import DateRangeDropdown from './DateRangeDropdown';
import AwsAccountDropdown from './AwsAccountDropdown';
import NavbarBreadcrumbs from './NavbarBreadcrumbs';
import AgentAggregationDropdown, { AgentAggregationType } from './AgentAggregationDropdown';

import ColorModeIconDropdown from '.././theme/ColorModeIconDropdown';



interface HeaderProps {
  selectedPage: string;
  selectedAgentId?: number | null;
  selectedAgentName?: string;
  selectedTimeframe?: string;
  onTimeframeChange?: (timeframe: string) => void;
}

export default function Header({ 
  selectedPage, 
  selectedAgentId, 
  selectedAgentName,
  selectedTimeframe,
  onTimeframeChange 
}: HeaderProps) {
  const [selectedAggregation, setSelectedAggregation] = React.useState<AgentAggregationType>('rolledUp');

  return (
    <Stack
      direction="row"
      sx={{
        display: { xs: 'none', md: 'flex' },
        width: '100%',
        alignItems: { xs: 'flex-start', md: 'center' },
        justifyContent: 'space-between',
        maxWidth: { sm: '100%', md: '1700px' },
        pt: 1.5,
      }}
      spacing={2}
    >
      <NavbarBreadcrumbs 
        selectedPage={selectedPage} 
        selectedAgentId={selectedAgentId}
        selectedAgentName={selectedAgentName}
      />
      <Stack direction="row" sx={{ gap: 1 }}>
        {selectedPage === 'Agent Explorer' && (
          <AgentAggregationDropdown 
            value={selectedAggregation} 
            onChange={setSelectedAggregation} 
          />
        )}
        <DateRangeDropdown 
          value={selectedTimeframe}
          onChange={onTimeframeChange}
          selectedPage={selectedPage}
        />
        <AwsAccountDropdown />
        <ColorModeIconDropdown />
      </Stack>
    </Stack>
  );
}
