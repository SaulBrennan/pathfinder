import * as React from 'react';
import Box from '@mui/material/Box';
import IconButton, { IconButtonOwnProps } from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import PersonIcon from '@mui/icons-material/Person';

export type AgentAggregationType = 'individual' | 'rolledUp';

interface AgentAggregationDropdownProps extends IconButtonOwnProps {
  value: AgentAggregationType;
  onChange: (aggregationType: AgentAggregationType) => void;
}

export default function AgentAggregationDropdown({
  value,
  onChange,
  ...props
}: AgentAggregationDropdownProps) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };
  
  const handleAggregation = (targetAggregation: AgentAggregationType) => () => {
    onChange(targetAggregation);
    handleClose();
  };

  const icon = {
    individual: <PersonIcon />,
    rolledUp: <AccountTreeIcon />,
  }[value];

  return (
    <React.Fragment>
      <IconButton
        onClick={handleClick}
        disableRipple
        size="small"
        aria-controls={open ? 'aggregation-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        {...props}
      >
        {icon}
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="aggregation-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            variant: 'outlined',
            elevation: 0,
            sx: {
              my: '4px',
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem selected={value === 'individual'} onClick={handleAggregation('individual')}>
          Individual
        </MenuItem>
        <MenuItem selected={value === 'rolledUp'} onClick={handleAggregation('rolledUp')}>
          Rolled Up
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
}
