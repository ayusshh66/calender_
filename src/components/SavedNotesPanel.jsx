import { useEffect, useState } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAllSavedRangeNotes } from "../utils/storage";

function SavedNotesPanel({ refreshKey, onEditNote, onDeleteNote }) {
  const [savedNotes, setSavedNotes] = useState([]);

  useEffect(() => {
    const notes = getAllSavedRangeNotes();
    setSavedNotes(notes);
  }, [refreshKey]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Card className="rounded-3xl border-neutral-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Saved Notes</CardTitle>
          <p className="text-sm text-neutral-500">
            Manage your saved date-range notes.
          </p>
        </CardHeader>

        <CardContent>
          {savedNotes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-4 text-sm text-neutral-500">
              No saved range notes yet.
            </div>
          ) : (
            <div className="space-y-4">
              {savedNotes.map((item) => (
                <div
                  key={item.key}
                  className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <Badge>{format(new Date(item.start), "MMM d, yyyy")}</Badge>
                    <span className="text-sm text-neutral-400">to</span>
                    <Badge variant="outline">
                      {format(new Date(item.end), "MMM d, yyyy")}
                    </Badge>
                  </div>

                  <p className="mb-4 text-sm leading-6 text-neutral-700">
                    {item.note}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {/* <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEditNote(item.start, item.end)}
                    >
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </Button> */}

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => onDeleteNote(item.start, item.end)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default SavedNotesPanel;