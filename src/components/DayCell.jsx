import { motion } from "framer-motion";
import {
  formatDayNumber,
  isCurrentMonth,
  isDateInRange,
  isSameDate,
  isTodayDate,
} from "../utils/calendar";

function DayCell({ day, currentMonth, rangeStart, rangeEnd, onClick }) {
  const isOutside = !isCurrentMonth(day, currentMonth);
  const isStart = isSameDate(day, rangeStart);
  const isEnd = isSameDate(day, rangeEnd);
  const inRange = isDateInRange(day, rangeStart, rangeEnd);
  const isToday = isTodayDate(day);

  let classes =
    "relative flex aspect-square items-center justify-center rounded-2xl border text-sm font-semibold transition-all duration-200";

  let textClasses = "";

  if (isOutside) {
    classes += " border-transparent bg-neutral-50 text-neutral-300";
    textClasses = "text-neutral-300";
  } else {
    classes += " border-neutral-200 bg-white hover:border-sky-300 hover:bg-sky-50";
    textClasses = "text-neutral-800";
  }

  if (inRange) {
    classes += " border-sky-200 bg-sky-50";
    textClasses = "text-sky-700";
  }

  if (isStart || isEnd) {
    classes += " border-sky-600 bg-sky-600 shadow-md";
    textClasses = "text-white";
  }

  if (isToday && !isStart && !isEnd) {
    classes += " ring-2 ring-sky-300";
  }

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={classes}
    >
      <span className={textClasses}>{formatDayNumber(day)}</span>

      {isToday && !isStart && !isEnd && (
        <span className="absolute bottom-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
      )}
    </motion.button>
  );
}

export default DayCell;