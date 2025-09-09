import React from 'react';
import {
  FormControl,
  Select,
  MenuItem,
  Typography,
  SelectChangeEvent,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { 
  getTimeframeOptions, 
  getDateRangeDescription, 
  formatDateForAPI,
  TimeframeOption 
} from '../utils/dateUtils';

interface TimeframeSelectorProps {
  value: string;
  onChange: (timeframe: string) => void;
  size?: 'small' | 'medium';
}

export default function TimeframeSelector({
  value,
  onChange,
  size = 'medium'
}: TimeframeSelectorProps) {
  const theme = useTheme();
  const timeframeOptions = getTimeframeOptions();
  
  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value);
  };

  const selectedOption = timeframeOptions.find(option => option.value === value);
  const dateRangeDescription = selectedOption 
    ? getDateRangeDescription(
        formatDateForAPI(selectedOption.startDate),
        formatDateForAPI(selectedOption.endDate)
      )
    : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <FormControl size={size} sx={{ minWidth: 180 }}>
        <Select
          value={value}
          onChange={handleChange}
          displayEmpty
          sx={{
            backgroundColor: theme.palette.background.paper,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.divider,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
            },
            '& .MuiSelect-select': {
              fontStyle: 'italic',
              fontSize: '0.875rem'
            },
          }}
        >
          {timeframeOptions.map((option: TimeframeOption) => (
            <MenuItem key={option.value} value={option.value}>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {option.label}
              </Typography>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      
      {dateRangeDescription && (
        <Typography 
          variant="caption" 
          sx={{ 
            color: 'text.secondary',
            fontSize: '0.65rem',
            fontStyle: 'italic',
            textAlign: 'center'
          }}
        >
          {dateRangeDescription}
        </Typography>
      )}
    </div>
  );
}
