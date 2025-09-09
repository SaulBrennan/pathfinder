/**
 * Date utility functions for timeframe calculations
 */

export interface TimeframeOption {
  label: string;
  value: string;
  startDate: Date;
  endDate: Date;
}

/**
 * Get start and end dates for different timeframe options
 */
export function getTimeframeOptions(): TimeframeOption[] {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  // Last 7 days (including today)
  const last7Days = new Date(today);
  last7Days.setDate(last7Days.getDate() - 6);
  
  // Last 30 days (including today)
  const last30Days = new Date(today);
  last30Days.setDate(last30Days.getDate() - 29);
  
  // This month (from 1st to today)
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  
  // Last month (full month)
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
  
  // This quarter
  const thisQuarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
  
  // Last quarter
  const lastQuarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3 - 3, 1);
  const lastQuarterEnd = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 0);
  
  // This year (from Jan 1st to today)
  const thisYearStart = new Date(now.getFullYear(), 0, 1);

  return [
    {
      label: 'Last 7 days',
      value: 'last-7-days',
      startDate: last7Days,
      endDate: today
    },
    {
      label: 'Last 30 days',
      value: 'last-30-days',
      startDate: last30Days,
      endDate: today
    },
    {
      label: 'This month',
      value: 'this-month',
      startDate: thisMonthStart,
      endDate: today
    },
    {
      label: 'Last month',
      value: 'last-month',
      startDate: lastMonthStart,
      endDate: lastMonthEnd
    },
    {
      label: 'This quarter',
      value: 'this-quarter',
      startDate: thisQuarterStart,
      endDate: today
    },
    {
      label: 'Last quarter',
      value: 'last-quarter',
      startDate: lastQuarterStart,
      endDate: lastQuarterEnd
    },
    {
      label: 'This year',
      value: 'this-year',
      startDate: thisYearStart,
      endDate: today
    }
  ];
}

/**
 * Get timeframe option by value
 */
export function getTimeframeByValue(value: string): TimeframeOption | undefined {
  return getTimeframeOptions().find(option => option.value === value);
}

/**
 * Format date to YYYY-MM-DD string for API calls
 */
export function formatDateForAPI(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Get date range for a specific timeframe
 */
export function getDateRangeForTimeframe(timeframe: string): { startDate: string; endDate: string } {
  const option = getTimeframeByValue(timeframe);
  
  if (!option) {
    // Fallback to last 7 days
    const fallback = getTimeframeByValue('last-7-days')!;
    return {
      startDate: formatDateForAPI(fallback.startDate),
      endDate: formatDateForAPI(fallback.endDate)
    };
  }
  
  return {
    startDate: formatDateForAPI(option.startDate),
    endDate: formatDateForAPI(option.endDate)
  };
}

/**
 * Get human-readable date range description
 */
export function getDateRangeDescription(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  const formatOptions: Intl.DateTimeFormatOptions = { 
    month: 'short', 
    day: 'numeric',
    year: start.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
  };
  
  if (startDate === endDate) {
    return start.toLocaleDateString('en-US', formatOptions);
  }
  
  return `${start.toLocaleDateString('en-US', formatOptions)} - ${end.toLocaleDateString('en-US', formatOptions)}`;
}

/**
 * Check if a timeframe includes recent data (for showing "preliminary" warnings)
 */
export function isTimeframeRecent(timeframe: string): boolean {
  const recentTimeframes = ['last-7-days'];
  return recentTimeframes.includes(timeframe);
}

/**
 * Get the best timeframe for available data
 * This function can be enhanced to check what data is actually available
 */
export function getBestTimeframeForData(): string {
  // For now, default to last 7 days as it's most likely to have data
  // You can enhance this to actually check your DynamoDB data availability
  return 'last-7-days';
}

/**
 * Get forecast timeframe options with forward-looking labels
 */
export function getForecastTimeframeOptions(): TimeframeOption[] {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  // Next 7 days
  const next7DaysStart = new Date(today);
  next7DaysStart.setDate(next7DaysStart.getDate() + 1);
  const next7DaysEnd = new Date(today);
  next7DaysEnd.setDate(next7DaysEnd.getDate() + 7);
  
  // Next 30 days
  const next30DaysStart = new Date(today);
  next30DaysStart.setDate(next30DaysStart.getDate() + 1);
  const next30DaysEnd = new Date(today);
  next30DaysEnd.setDate(next30DaysEnd.getDate() + 30);
  
  // Rest of this month
  const restOfMonthStart = new Date(today);
  restOfMonthStart.setDate(restOfMonthStart.getDate() + 1);
  const restOfMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  // Next month (full month)
  const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const nextMonthEnd = new Date(now.getFullYear(), now.getMonth() + 2, 0);
  
  // Rest of this quarter
  const restOfQuarterStart = new Date(today);
  restOfQuarterStart.setDate(restOfQuarterStart.getDate() + 1);
  const currentQuarter = Math.floor(now.getMonth() / 3);
  const restOfQuarterEnd = new Date(now.getFullYear(), (currentQuarter + 1) * 3, 0);
  
  // Next quarter (full quarter)
  const nextQuarter = Math.floor(now.getMonth() / 3) + 1;
  const nextQuarterStart = new Date(now.getFullYear(), nextQuarter * 3, 1);
  const nextQuarterEnd = new Date(now.getFullYear(), (nextQuarter + 1) * 3, 0);
  
  // Rest of this year
  const restOfYearStart = new Date(today);
  restOfYearStart.setDate(restOfYearStart.getDate() + 1);
  const restOfYearEnd = new Date(now.getFullYear(), 11, 31);

  return [
    {
      label: 'Next 7 days',
      value: 'last-7-days',
      startDate: next7DaysStart,
      endDate: next7DaysEnd
    },
    {
      label: 'Next 30 days',
      value: 'last-30-days',
      startDate: next30DaysStart,
      endDate: next30DaysEnd
    },
    {
      label: 'Rest of this month',
      value: 'this-month',
      startDate: restOfMonthStart,
      endDate: restOfMonthEnd
    },
    {
      label: 'Next month',
      value: 'last-month',
      startDate: nextMonthStart,
      endDate: nextMonthEnd
    },
    {
      label: 'Rest of this quarter',
      value: 'this-quarter',
      startDate: restOfQuarterStart,
      endDate: restOfQuarterEnd
    },
    {
      label: 'Next quarter',
      value: 'last-quarter',
      startDate: nextQuarterStart,
      endDate: nextQuarterEnd
    },
    {
      label: 'Rest of this year',
      value: 'this-year',
      startDate: restOfYearStart,
      endDate: restOfYearEnd
    }
  ];
}

/**
 * Get forward-looking date range for forecast timeframes
 */
export function getForecastDateRangeForTimeframe(timeframe: string): { startDate: string; endDate: string } {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  let startDate: Date;
  let endDate: Date;
  
  switch (timeframe) {
    case 'last-7-days':
      // Next 7 days
      startDate = new Date(today);
      startDate.setDate(startDate.getDate() + 1); // Start from tomorrow
      endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 7);
      break;
      
    case 'last-30-days':
      // Next 30 days
      startDate = new Date(today);
      startDate.setDate(startDate.getDate() + 1);
      endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 30);
      break;
      
    case 'this-month':
      // Rest of this month
      startDate = new Date(today);
      startDate.setDate(startDate.getDate() + 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0); // Last day of current month
      break;
      
    case 'last-month':
      // Next month (full month)
      startDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 2, 0);
      break;
      
    case 'this-quarter':
      // Rest of this quarter
      startDate = new Date(today);
      startDate.setDate(startDate.getDate() + 1);
      const currentQuarter = Math.floor(now.getMonth() / 3);
      endDate = new Date(now.getFullYear(), (currentQuarter + 1) * 3, 0);
      break;
      
    case 'last-quarter':
      // Next quarter (full quarter)
      const nextQuarter = Math.floor(now.getMonth() / 3) + 1;
      startDate = new Date(now.getFullYear(), nextQuarter * 3, 1);
      endDate = new Date(now.getFullYear(), (nextQuarter + 1) * 3, 0);
      break;
      
    case 'this-year':
      // Rest of this year
      startDate = new Date(today);
      startDate.setDate(startDate.getDate() + 1);
      endDate = new Date(now.getFullYear(), 11, 31); // Dec 31st of current year
      break;
      
    default:
      // Default to next 7 days
      startDate = new Date(today);
      startDate.setDate(startDate.getDate() + 1);
      endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 7);
      break;
  }
  
  return {
    startDate: formatDateForAPI(startDate),
    endDate: formatDateForAPI(endDate)
  };
}

/**
 * Get mixed historical/forecast date range for forecast timeframes
 * First 25% of the period shows historical actuals, then forecast data
 */
export function getMixedForecastDateRangeForTimeframe(timeframe: string): { 
  startDate: string; 
  endDate: string; 
  historicalCutoff: string;
  totalDays: number;
  historicalDays: number;
} {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  let totalDays: number;
  let endDate: Date;
  
  switch (timeframe) {
    case 'last-7-days':
      totalDays = 7;
      endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 7);
      break;
      
    case 'last-30-days':
      totalDays = 30;
      endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 30);
      break;
      
    case 'this-month':
      // Calculate days remaining in current month plus days passed
      const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      const daysPassed = now.getDate();
      totalDays = daysInMonth;
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      break;
      
    case 'last-month':
      // Next month (full month)
      const nextMonth = now.getMonth() + 1;
      const nextYear = nextMonth > 11 ? now.getFullYear() + 1 : now.getFullYear();
      const adjustedMonth = nextMonth > 11 ? 0 : nextMonth;
      totalDays = new Date(nextYear, adjustedMonth + 1, 0).getDate();
      endDate = new Date(nextYear, adjustedMonth + 1, 0);
      break;
      
    case 'this-quarter':
      // Rest of this quarter
      const currentQuarter = Math.floor(now.getMonth() / 3);
      const quarterEndMonth = (currentQuarter + 1) * 3 - 1;
      const quarterEnd = new Date(now.getFullYear(), quarterEndMonth + 1, 0);
      totalDays = Math.ceil((quarterEnd.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)) + Math.ceil(today.getTime() / (1000 * 60 * 60 * 24)) - Math.ceil(new Date(now.getFullYear(), currentQuarter * 3, 1).getTime() / (1000 * 60 * 60 * 24));
      endDate = quarterEnd;
      break;
      
    case 'last-quarter':
      // Next quarter (full quarter)
      totalDays = 90; // Approximate quarter length
      const nextQuarter = Math.floor(now.getMonth() / 3) + 1;
      endDate = new Date(now.getFullYear(), (nextQuarter + 1) * 3, 0);
      break;
      
    case 'this-year':
      // Rest of this year
      const yearEnd = new Date(now.getFullYear(), 11, 31);
      totalDays = Math.ceil((yearEnd.getTime() - new Date(now.getFullYear(), 0, 1).getTime()) / (1000 * 60 * 60 * 24)) + 1;
      endDate = yearEnd;
      break;
      
    default:
      totalDays = 7;
      endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 7);
      break;
  }
  
  // Calculate 25% for historical data
  const historicalDays = Math.ceil(totalDays * 0.25);
  
  // Start date is 25% of the total period in the past
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - historicalDays);
  
  // Historical cutoff is today
  const historicalCutoff = formatDateForAPI(today);
  
  return {
    startDate: formatDateForAPI(startDate),
    endDate: formatDateForAPI(endDate),
    historicalCutoff,
    totalDays,
    historicalDays
  };
}
