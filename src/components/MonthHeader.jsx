import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatMonthYear } from "../utils/calendar";

function MonthHeader({ currentMonth, onPrevMonth, onNextMonth, onResetSelection }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-2xl font-bold text-neutral-900">
          {formatMonthYear(currentMonth)}
        </h2>
        <p className="text-sm text-neutral-500">
          Select a date range and add notes for your plans.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={onPrevMonth}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Prev
        </Button>

        <Button variant="outline" onClick={onNextMonth}>
          Next
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>

        <Button variant="secondary" onClick={onResetSelection}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>
    </div>
  );
}

export default MonthHeader;