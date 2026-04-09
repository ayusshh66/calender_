import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import DayCell from "./DayCell";
import { getWeekDays } from "../utils/calendar";

function CalendarGrid({
  currentMonth,
  days,
  rangeStart,
  rangeEnd,
  onDateClick,
}) {
  const weekDays = getWeekDays();

  return (
    <motion.div
      key={currentMonth.toISOString()}
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="rounded-3xl border-neutral-200 shadow-sm">
        <CardContent className="p-4 sm:p-5">
          <div className="mb-3 grid grid-cols-7 gap-2">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center text-xs font-semibold uppercase tracking-wide text-neutral-500 sm:text-sm"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <DayCell
                key={day.toISOString()}
                day={day}
                currentMonth={currentMonth}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                onClick={() => onDateClick(day)}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default CalendarGrid;