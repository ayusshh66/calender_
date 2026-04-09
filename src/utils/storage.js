import { format } from "date-fns";

export function getMonthKey(date) {
  return `month-note-${format(date, "yyyy-MM")}`;
}

export function getRangeKey(start, end) {
  if (!start || !end) return null;
  return `range-note-${format(start, "yyyy-MM-dd")}_to_${format(end, "yyyy-MM-dd")}`;
}

export function saveMonthNote(date, note) {
  localStorage.setItem(getMonthKey(date), note);
}

export function loadMonthNote(date) {
  return localStorage.getItem(getMonthKey(date)) || "";
}

export function saveRangeNote(start, end, note) {
  const key = getRangeKey(start, end);
  if (!key) return;
  localStorage.setItem(key, note);
}

export function loadRangeNote(start, end) {
  const key = getRangeKey(start, end);
  if (!key) return "";
  return localStorage.getItem(key) || "";
}

export function deleteRangeNote(start, end) {
  const key = getRangeKey(start, end);
  if (!key) return;
  localStorage.removeItem(key);
}

export function updateRangeNote(start, end, newNote) {
  const key = getRangeKey(start, end);
  if (!key) return;
  localStorage.setItem(key, newNote);
}

export function saveSelectedRange(month, start, end) {
  const monthKey = `selected-range-${format(month, "yyyy-MM")}`;

  if (!start || !end) {
    localStorage.removeItem(monthKey);
    return;
  }

  localStorage.setItem(
    monthKey,
    JSON.stringify({
      start: start.toISOString(),
      end: end.toISOString(),
    })
  );
}

export function loadSelectedRange(month) {
  const monthKey = `selected-range-${format(month, "yyyy-MM")}`;
  const data = localStorage.getItem(monthKey);

  if (!data) return { start: null, end: null };

  try {
    const parsed = JSON.parse(data);
    return {
      start: parsed.start ? new Date(parsed.start) : null,
      end: parsed.end ? new Date(parsed.end) : null,
    };
  } catch {
    return { start: null, end: null };
  }
}

export function clearSelectedRange(month) {
  const monthKey = `selected-range-${format(month, "yyyy-MM")}`;
  localStorage.removeItem(monthKey);
}

export function getAllSavedRangeNotes() {
  const notes = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if (key && key.startsWith("range-note-")) {
      const value = localStorage.getItem(key);

      if (value && value.trim() !== "") {
        const raw = key.replace("range-note-", "");
        const [start, end] = raw.split("_to_");

        notes.push({
          key,
          start,
          end,
          note: value,
        });
      }
    }
  }

  notes.sort((a, b) => new Date(b.start) - new Date(a.start));

  return notes;
}