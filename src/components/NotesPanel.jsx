import { motion } from "framer-motion";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getRangeDaysCount, getRangeLabel } from "../utils/calendar";

function NotesPanel({
  currentMonth,
  monthNote,
  setMonthNote,
  rangeStart,
  rangeEnd,
  rangeNote,
  setRangeNote,
}) {
  const hasRange = rangeStart && rangeEnd;
  const daysCount = getRangeDaysCount(rangeStart, rangeEnd);

  return (
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Card className="rounded-3xl border-neutral-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Notes</CardTitle>
          <p className="text-sm text-neutral-500">
            Save your monthly reminders and selected date range plans.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-neutral-900">
                Month Note
              </h3>
              <Badge variant="secondary">
                {format(currentMonth, "MMMM yyyy")}
              </Badge>
            </div>

            <Textarea
              placeholder="Write notes for this month..."
              value={monthNote}
              onChange={(e) => setMonthNote(e.target.value)}
              className="min-h-[120px] resize-none rounded-2xl"
            />
          </div>

          <Separator />

          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-neutral-900">
                Selected Range
              </h3>

              {hasRange && (
                <>
                  <Badge>{getRangeLabel(rangeStart, rangeEnd)}</Badge>
                  <Badge variant="outline">{daysCount} days</Badge>
                </>
              )}
            </div>

            {!hasRange ? (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-4 text-sm text-neutral-500">
                Select a start date and an end date to attach a note.
              </div>
            ) : (
              <Textarea
                placeholder="Write a note for this selected date range..."
                value={rangeNote}
                onChange={(e) => setRangeNote(e.target.value)}
                className="min-h-[140px] resize-none rounded-2xl"
              />
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default NotesPanel;