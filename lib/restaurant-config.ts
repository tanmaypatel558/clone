// Restaurant Hours Configuration
// All times are in Pacific Time (PT) - California timezone

// Global time settings
export const PACIFIC_TIMEZONE = "America/Los_Angeles";
export const LUNCH_CUTOFF_TIME: string = process.env.NEXT_PUBLIC_LUNCH_CUTOFF_TIME || "02:00 PM";

export interface RestaurantHours {
  day: string;
  open: string;
  close: string;
  isOpen: boolean;
}

export const restaurantHours: RestaurantHours[] = [
  { day: "Sunday", open: "11:00 AM", close: "10:45 PM", isOpen: true },
  { day: "Monday", open: "11:00 AM", close: "10:45 PM", isOpen: true },
  { day: "Tuesday", open: "11:00 AM", close: "10:45 PM", isOpen: true },
  { day: "Wednesday", open: "11:00 AM", close: "10:45 PM", isOpen: true },
  { day: "Thursday", open: "11:00 AM", close: "10:45 PM", isOpen: true },
  { day: "Friday", open: "11:00 AM", close: "10:45 PM", isOpen: true },
  { day: "Saturday", open: "11:00 AM", close: "10:45 PM", isOpen: true },
];

// Convert time string to minutes for comparison
export const timeToMinutes = (timeStr: string): number => {
  const [time, period] = timeStr.split(' ');
  const [hours, minutes] = time.split(':').map(Number);
  let hour24 = hours;
  
  if (period === 'PM' && hours !== 12) {
    hour24 = hours + 12;
  } else if (period === 'AM' && hours === 12) {
    hour24 = 0;
  }
  
  return hour24 * 60 + minutes;
};

// Check if restaurant is currently open
export const isRestaurantOpen = (): boolean => {
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: PACIFIC_TIMEZONE }));
  const currentDay = pacificTime.toLocaleDateString('en-US', { weekday: 'long' });
  const currentTime = pacificTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  
  const todayHours = restaurantHours.find(h => h.day === currentDay);
  if (!todayHours || !todayHours.isOpen) return false;
  
  const currentMinutes = timeToMinutes(currentTime);
  const openMinutes = timeToMinutes(todayHours.open);
  const closeMinutes = timeToMinutes(todayHours.close);
  
  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
};

// Get next available time slots for scheduling
export const getAvailableTimeSlots = (selectedDate: Date): string[] => {
  const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
  const todayHours = restaurantHours.find(h => h.day === dayOfWeek);
  
  if (!todayHours || !todayHours.isOpen) return [];
  
  const slots: string[] = [];
  const openMinutes = timeToMinutes(todayHours.open);
  const closeMinutes = timeToMinutes(todayHours.close);
  
  // Generate 30-minute intervals
  for (let minutes = openMinutes; minutes < closeMinutes; minutes += 30) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
    const timeStr = `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
    slots.push(timeStr);
  }
  
  return slots;
};

// Check if a specific date and time is within restaurant hours
export const isTimeWithinHours = (date: Date, timeStr: string): boolean => {
  const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' });
  const todayHours = restaurantHours.find(h => h.day === dayOfWeek);
  
  if (!todayHours || !todayHours.isOpen) return false;
  
  const timeMinutes = timeToMinutes(timeStr);
  const openMinutes = timeToMinutes(todayHours.open);
  const closeMinutes = timeToMinutes(todayHours.close);
  
  return timeMinutes >= openMinutes && timeMinutes < closeMinutes;
};

// Get restaurant status message
export const getRestaurantStatus = (): { isOpen: boolean; message: string } => {
  const isOpen = isRestaurantOpen();
  
  if (isOpen) {
    return { isOpen: true, message: "Restaurant is open" };
  }
  
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: PACIFIC_TIMEZONE }));
  const currentDay = pacificTime.toLocaleDateString('en-US', { weekday: 'long' });
  const todayHours = restaurantHours.find(h => h.day === currentDay);
  
  if (!todayHours || !todayHours.isOpen) {
    return { isOpen: false, message: "Restaurant is closed today" };
  }
  
  return { isOpen: false, message: `Restaurant is closed. Opens ${todayHours.open}` };
};

// Get next opening time with day and time
export const getNextOpeningTime = (): { day: string; time: string; message: string } => {
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: PACIFIC_TIMEZONE }));
  const currentDay = pacificTime.toLocaleDateString('en-US', { weekday: 'long' });
  const currentTime = pacificTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  
  // Find today's hours
  const todayHours = restaurantHours.find(h => h.day === currentDay);
  
  // If restaurant is open today, return today's opening time
  if (todayHours && todayHours.isOpen) {
    const currentMinutes = timeToMinutes(currentTime);
    const openMinutes = timeToMinutes(todayHours.open);
    
    // If we're before opening time today, return today's opening
    if (currentMinutes < openMinutes) {
      return { 
        day: currentDay, 
        time: todayHours.open, 
        message: `Opens ${currentDay} at ${todayHours.open}` 
      };
    }
  }
  
  // Find next open day
  const currentDayIndex = restaurantHours.findIndex(h => h.day === currentDay);
  let nextOpenDay = null;
  
  // Check next 7 days starting from tomorrow
  for (let i = 1; i <= 7; i++) {
    const nextDayIndex = (currentDayIndex + i) % 7;
    const nextDay = restaurantHours[nextDayIndex];
    if (nextDay && nextDay.isOpen) {
      nextOpenDay = nextDay;
      break;
    }
  }
  
  if (nextOpenDay) {
    return { 
      day: nextOpenDay.day, 
      time: nextOpenDay.open, 
      message: `Opens ${nextOpenDay.day} at ${nextOpenDay.open}` 
    };
  }
  
  return { day: "Unknown", time: "Unknown", message: "Restaurant schedule unavailable" };
};

// Check if ASAP is available (restaurant is open and we're within operating hours)
export const isASAPAvailable = (): boolean => {
  return isRestaurantOpen();
};

// Check if current time is within 30 minutes of closing time
export const isWithin30MinutesOfClosing = (): boolean => {
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: PACIFIC_TIMEZONE }));
  const currentDay = pacificTime.toLocaleDateString('en-US', { weekday: 'long' });
  const currentTime = pacificTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  
  const todayHours = restaurantHours.find(h => h.day === currentDay);
  if (!todayHours || !todayHours.isOpen) return false;
  
  const currentMinutes = timeToMinutes(currentTime);
  const closeMinutes = timeToMinutes(todayHours.close);
  
  // Check if we're within 30 minutes of closing
  return (closeMinutes - currentMinutes) <= 30;
};

// Get time until closing (in minutes)
export const getMinutesUntilClosing = (): number => {
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: PACIFIC_TIMEZONE }));
  const currentDay = pacificTime.toLocaleDateString('en-US', { weekday: 'long' });
  const currentTime = pacificTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  
  const todayHours = restaurantHours.find(h => h.day === currentDay);
  if (!todayHours || !todayHours.isOpen) return 0;
  
  const currentMinutes = timeToMinutes(currentTime);
  const closeMinutes = timeToMinutes(todayHours.close);
  
  return Math.max(0, closeMinutes - currentMinutes);
};

// Check if current time is before 2 PM Pacific time
export const isBefore2PM = (): boolean => {
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: PACIFIC_TIMEZONE }));
  const currentTime = pacificTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  
  const currentMinutes = timeToMinutes(currentTime);
  const twoPM = timeToMinutes(LUNCH_CUTOFF_TIME);
  
    const result = currentMinutes < twoPM;
  
  return result;
};

// Test function to verify time slot generation
export const testTimeSlotGeneration = () => {
  // Test current time in Pacific timezone
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
  
  // Test restaurant status
  const isOpen = isRestaurantOpen();
  
  // Test ASAP availability
  const asapAvailable = isASAPAvailable();
  
  // Test closing soon status
  const closingSoon = isWithin30MinutesOfClosing();
  const minutesUntilClosing = getMinutesUntilClosing();
  
  // Test time slots for today
  const todaySlots = getAvailableTimeSlotsFiltered(pacificTime);
  
  // Test time slots for tomorrow
  const tomorrow = new Date(pacificTime);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowSlots = getAvailableTimeSlotsFiltered(tomorrow);
  
  // Test time slots for next week
  const nextWeek = new Date(pacificTime);
  nextWeek.setDate(nextWeek.getDate() + 7);
  const nextWeekSlots = getAvailableTimeSlotsFiltered(nextWeek);
};

// Get next available time slots filtered to exclude past times
export const getAvailableTimeSlotsFiltered = (selectedDate: Date): string[] => {
  const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
  const todayHours = restaurantHours.find(h => h.day === dayOfWeek);
  
  if (!todayHours || !todayHours.isOpen) {
    return [];
  }
  
  const slots: string[] = [];
  const openTime = todayHours.open; // e.g., "04:00 PM"
  const closeTime = todayHours.close; // e.g., "09:00 PM"
  
  // Parse opening time
  const [openTimeStr, openPeriod] = openTime.split(' ');
  const [openHours, openMinutes] = openTimeStr.split(':').map(Number);
  let openHour24 = openHours;
  if (openPeriod === 'PM' && openHours !== 12) openHour24 = openHours + 12;
  if (openPeriod === 'AM' && openHours === 12) openHour24 = 0;
  
  // Parse closing time
  const [closeTimeStr, closePeriod] = closeTime.split(' ');
  const [closeHours, closeMinutes] = closeTimeStr.split(':').map(Number);
  let closeHour24 = closeHours;
  if (closePeriod === 'PM' && closeHours !== 12) closeHour24 = closeHours + 12;
  if (closePeriod === 'AM' && closeHours === 12) closeHour24 = 0;
  
  // Calculate last pickup time (same as closing time)
  let lastPickupHour = closeHour24;
  let lastPickupMinute = closeMinutes;
  
  // Check if this is today and we need to filter out past times
  const now = new Date();
  const pacificTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
  
  // Compare dates by creating them in the same timezone
  const selectedDateStr = selectedDate.toLocaleDateString('en-US', { timeZone: "America/Los_Angeles" });
  const pacificDateStr = pacificTime.toLocaleDateString('en-US', { timeZone: "America/Los_Angeles" });
  const isToday = selectedDateStr === pacificDateStr;
  
  let startHour = openHour24;
  let startMinute = openMinutes;
  
  // If it's today, start from the next available 30-minute slot
  if (isToday) {
    const currentTimeStr = pacificTime.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
    const currentMinutes = timeToMinutes(currentTimeStr);
    
    // Find the next 30-minute slot
    let nextSlotMinutes = Math.ceil(currentMinutes / 30) * 30;
    const openMinutesTotal = openHour24 * 60 + openMinutes;
    
    // If the next slot is before opening time, start from opening time
    if (nextSlotMinutes < openMinutesTotal) {
      nextSlotMinutes = openMinutesTotal;
    }
    
    startHour = Math.floor(nextSlotMinutes / 60);
    startMinute = nextSlotMinutes % 30;
  }
  
  // Generate 30-minute intervals from start time to last pickup time
  let currentHour = startHour;
  let currentMinute = startMinute;
  
  const lastPickupMinutesTotal = lastPickupHour * 60 + lastPickupMinute;
  
  while (true) {
    const currentMinutesTotal = currentHour * 60 + currentMinute;
    
    // Stop if we've passed the last pickup time
    if (currentMinutesTotal > lastPickupMinutesTotal) {
      break;
    }
    
    // Format the time string
    const period = currentHour >= 12 ? 'PM' : 'AM';
    const displayHour = currentHour > 12 ? currentHour - 12 : currentHour === 0 ? 12 : currentHour;
    const timeStr = `${displayHour}:${currentMinute.toString().padStart(2, '0')} ${period}`;
    slots.push(timeStr);
    
    // Add 30 minutes
    currentMinute += 30;
    if (currentMinute >= 60) {
      currentHour += 1;
      currentMinute = 0;
    }
  }
  
  // Add the exact closing time as the last slot if it's not already included
  const closingTimeStr = `${lastPickupHour > 12 ? lastPickupHour - 12 : lastPickupHour === 0 ? 12 : lastPickupHour}:${lastPickupMinute.toString().padStart(2, '0')} ${lastPickupHour >= 12 ? 'PM' : 'AM'}`;
  if (!slots.includes(closingTimeStr)) {
    slots.push(closingTimeStr);
  }
  
  return slots;
};
