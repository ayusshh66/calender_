import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameDay,
  isWithinInterval,
  format,
  isSameMonth,
  isToday,
} from "date-fns";

export function getCalendarDays(currentMonth) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  return eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });
}

export function isSameDate(date1, date2) {
  if (!date1 || !date2) return false;
  return isSameDay(date1, date2);
}

export function isDateInRange(day, start, end) {
  if (!start || !end) return false;
  return isWithinInterval(day, { start, end });
}

export function formatMonthYear(date) {
  return format(date, "MMMM yyyy");
}

export function formatDayNumber(date) {
  return format(date, "d");
}

export function isCurrentMonth(day, currentMonth) {
  return isSameMonth(day, currentMonth);
}

export function isTodayDate(day) {
  return isToday(day);
}

export function getWeekDays() {
  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
}

export function getRangeLabel(start, end) {
  if (!start || !end) return "No range selected";
  return `${format(start, "MMM d")} - ${format(end, "MMM d, yyyy")}`;
}

export function getRangeDaysCount(start, end) {
  if (!start || !end) return 0;
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
  return diff;
}