import * as React from 'react';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import CalendarTodayRoundedIcon from '@mui/icons-material/CalendarTodayRounded';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { 
  getTimeframeOptions, 
  getForecastTimeframeOptions,
  getDateRangeDescription, 
  formatDateForAPI,
  TimeframeOption 
} from '../utils/dateUtils';

interface DateRangeDropdownProps {
  value?: string;
  onChange?: (value: string) => void;
  selectedPage?: string;
}

export default function DateRangeDropdown({ 
  value = 'last-7-days', 
  onChange,
  selectedPage
}: DateRangeDropdownProps) {
  
  // Set default value based on selected page
  const getDefaultValue = () => {
    if (selectedPage === 'Knowledge Bases' || selectedPage === 'Agent Explorer') {
      return 'last-30-days';
    }
    return value;
  };
  
  const [selectedRange, setSelectedRange] = React.useState<string>(getDefaultValue());

  const handleChange = (event: SelectChangeEvent<string>) => {
    const newValue = event.target.value;
    setSelectedRange(newValue);
    onChange?.(newValue);
  };

  // Use forecast timeframe options for Forecast page, regular options for others
  const timeframeOptions = selectedPage === 'Forecast' 
    ? getForecastTimeframeOptions() 
    : getTimeframeOptions();

  const selectedOption = timeframeOptions.find(option => option.value === selectedRange);
  const dateRangeDescription = selectedOption 
    ? getDateRangeDescription(
        formatDateForAPI(selectedOption.startDate),
        formatDateForAPI(selectedOption.endDate)
      )
    : '';

  return (
    <FormControl size="small">
      <Select
        value={selectedRange}
        onChange={handleChange}
        displayEmpty
        sx={{
          minWidth: 180,
          '& .MuiSelect-select': {
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            paddingTop: 1,
            paddingBottom: 1,
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'divider',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.main',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.main',
          },
        }}
        renderValue={() => (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarTodayRoundedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Box>
              <Typography variant="body2" sx={{ whiteSpace: 'nowrap' }}>
                {selectedOption?.label || 'Select Range'}
              </Typography>
              {dateRangeDescription && (
                <Typography 
                  variant="caption" 
                  sx={{ 
                    color: 'text.secondary',
                    display: 'block',
                    fontSize: '0.7rem',
                    lineHeight: 1
                  }}
                >
                  {dateRangeDescription}
                </Typography>
              )}
            </Box>
          </Box>
        )}
      >
        {timeframeOptions.map((option: TimeframeOption) => (
          <MenuItem key={option.value} value={option.value}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {option.label}
              </Typography>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
