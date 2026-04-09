import { useEffect, useMemo, useState } from "react";
import { addMonths, subMonths, isSameDay } from "date-fns";
import { motion } from "framer-motion";
import HeroSection from "./HeroSection";
import MonthHeader from "./MonthHeader";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import SavedNotesPanel from "./SavedNotesPanel";
import { getCalendarDays } from "../utils/calendar";
import {
  loadMonthNote,
  loadRangeNote,
  saveMonthNote,
  saveRangeNote,
  saveSelectedRange,
  loadSelectedRange,
  deleteRangeNote,
  clearSelectedRange,
} from "../utils/storage";

function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [monthNote, setMonthNote] = useState("");
  const [rangeNote, setRangeNote] = useState("");
  const [notesRefreshKey, setNotesRefreshKey] = useState(0);

  const days = useMemo(() => getCalendarDays(currentMonth), [currentMonth]);

  function handlePrevMonth() {
    setCurrentMonth((prev) => subMonths(prev, 1));
  }

  function handleNextMonth() {
    setCurrentMonth((prev) => addMonths(prev, 1));
  }

  function handleResetSelection() {
    setRangeStart(null);
    setRangeEnd(null);
    setRangeNote("");
    clearSelectedRange(currentMonth);
  }

  function handleDateClick(day) {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
      return;
    }

    if (day < rangeStart) {
      setRangeEnd(rangeStart);
      setRangeStart(day);
    } else {
      setRangeEnd(day);
    }
  }

  function handleEditSavedNote(start, end) {
    const startDate = new Date(start);
    const endDate = new Date(end);

    setCurrentMonth(startDate);
    setRangeStart(startDate);
    setRangeEnd(endDate);

    const existingNote = loadRangeNote(startDate, endDate);
    setRangeNote(existingNote);
  }

  function handleDeleteSavedNote(start, end) {
    const startDate = new Date(start);
    const endDate = new Date(end);

    deleteRangeNote(startDate, endDate);

    if (
      rangeStart &&
      rangeEnd &&
      isSameDay(rangeStart, startDate) &&
      isSameDay(rangeEnd, endDate)
    ) {
      setRangeStart(null);
      setRangeEnd(null);
      setRangeNote("");
      clearSelectedRange(currentMonth);
    }

    setNotesRefreshKey((prev) => prev + 1);
  }

  useEffect(() => {
    const savedMonthNote = loadMonthNote(currentMonth);
    setMonthNote(savedMonthNote);

    const savedRange = loadSelectedRange(currentMonth);
    setRangeStart(savedRange.start);
    setRangeEnd(savedRange.end);
  }, [currentMonth]);

  useEffect(() => {
    if (rangeStart && rangeEnd) {
      const savedRangeNote = loadRangeNote(rangeStart, rangeEnd);
      setRangeNote(savedRangeNote);
    } else {
      setRangeNote("");
    }
  }, [rangeStart, rangeEnd]);

  useEffect(() => {
    saveMonthNote(currentMonth, monthNote);
  }, [currentMonth, monthNote]);

  useEffect(() => {
    saveSelectedRange(currentMonth, rangeStart, rangeEnd);
  }, [currentMonth, rangeStart, rangeEnd]);

  useEffect(() => {
    if (rangeStart && rangeEnd) {
      saveRangeNote(rangeStart, rangeEnd, rangeNote);
      setNotesRefreshKey((prev) => prev + 1);
    }
  }, [rangeStart, rangeEnd, rangeNote]);

  return (
    <div className="min-h-screen bg-neutral-100 px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-6xl"
      >
        <div className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-2xl">
          <HeroSection currentMonth={currentMonth} />

          <div className="px-4 py-5 sm:px-6 lg:px-8">
            <MonthHeader
              currentMonth={currentMonth}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              onResetSelection={handleResetSelection}
            />

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
              <NotesPanel
                currentMonth={currentMonth}
                monthNote={monthNote}
                setMonthNote={setMonthNote}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                rangeNote={rangeNote}
                setRangeNote={setRangeNote}
              />

              <CalendarGrid
                currentMonth={currentMonth}
                days={days}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                onDateClick={handleDateClick}
              />
            </div>

            <div className="mt-6">
              <SavedNotesPanel
                refreshKey={notesRefreshKey}
                onEditNote={handleEditSavedNote}
                onDeleteNote={handleDeleteSavedNote}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default CalendarPage;