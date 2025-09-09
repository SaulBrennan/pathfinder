import * as React from 'react';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Chip from '@mui/material/Chip';

const StyledSelect = styled(Select)(({ theme }) => ({
  minWidth: 250,
  '& .MuiSelect-select': {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    flexWrap: 'wrap',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.divider,
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main,
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main,
  },
}));

export interface AwsAccountOption {
  value: string;
  label: string;
}

const awsAccountOptions: AwsAccountOption[] = [
  { "label": "Production - Org Master", "value": "123456789012" },
  { "label": "Production - EU Region", "value": "987654321098" },
  { "label": "Staging - Shared Services", "value": "112233445566" },
  { "label": "Development - Data Science", "value": "998877665544" },
  { "label": "Sandbox - Experimentation", "value": "556677889900" }
];

interface AwsAccountDropdownProps {
  value?: string[];
  onChange?: (value: string[]) => void;
  options?: AwsAccountOption[];
}

export default function AwsAccountDropdown({ 
  value = ['123456789012'], 
  onChange,
  options = awsAccountOptions 
}: AwsAccountDropdownProps) {
  const [selectedAccounts, setSelectedAccounts] = React.useState<string[]>(value);

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const newValue = typeof event.target.value === 'string' 
      ? event.target.value.split(',') 
      : event.target.value;
    setSelectedAccounts(newValue);
    onChange?.(newValue);
  };

  const getDisplayText = () => {
    if (selectedAccounts.length === 0) return 'Select Accounts';
    if (selectedAccounts.length === 1) {
      const account = options.find(option => option.value === selectedAccounts[0]);
      return account?.label || 'Unknown Account';
    }
    return `${selectedAccounts.length} accounts selected`;
  };

  const renderChips = () => {
    if (selectedAccounts.length <= 1) return null;
    
    return selectedAccounts.slice(0, 2).map((accountId) => {
      const account = options.find(option => option.value === accountId);
      return (
        <Chip
          key={accountId}
          label={account?.label.split(' - ')[0] || accountId}
          size="small"
          sx={{ 
            height: 20, 
            fontSize: '0.7rem',
            '& .MuiChip-label': { px: 1 }
          }}
        />
      );
    });
  };

  return (
    <FormControl size="small">
      <StyledSelect
        multiple
        value={selectedAccounts}
        onChange={handleChange}
        displayEmpty
        renderValue={() => (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
            <AccountTreeIcon sx={{ fontSize: 16, color: 'text.secondary', flexShrink: 0 }} />
            {selectedAccounts.length <= 1 ? (
              <Typography variant="body2" sx={{ whiteSpace: 'nowrap' }}>
                {getDisplayText()}
              </Typography>
            ) : (
              <>
                {renderChips()}
                {selectedAccounts.length > 2 && (
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                    +{selectedAccounts.length - 2} more
                  </Typography>
                )}
              </>
            )}
          </Box>
        )}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            <Checkbox checked={selectedAccounts.includes(option.value)} />
            <ListItemText 
              primary={
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {option.label}
                </Typography>
              }
              secondary={
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Account ID: {option.value}
                </Typography>
              }
            />
          </MenuItem>
        ))}
      </StyledSelect>
    </FormControl>
  );
}
