import type { Note } from "./Note";
import NoteItem from "./NoteItem";

interface NoteListProps {
  notes: Note[];
  deleteNote: (id: number) => void;
}

export default function TodoList({ notes, deleteNote }: NoteListProps) {
  return (
    <div className="space-y-2 overflow-y-auto max-h-[400px] ">
      {notes.map((n) => (
        <NoteItem key={n.id} note={n} deleteNote={deleteNote}/>
      ))}
    </div>
  );
}