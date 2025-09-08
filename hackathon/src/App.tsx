import { useEffect, useState } from "react";
import type { Note } from "./components/Note";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note: string) => {
    const newTodo: Note = {
      id: Date.now(),
      note: note,
    };
    setNotes([newTodo, ...notes]);
  };


  const deleteNote = (id: number) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-black text-white shadow rounded-[12px] max-h-[600px]">
      <NoteForm addNote={addNote} />
      <div className="p-4 ">
        <NoteList notes={notes} deleteNote={deleteNote}/>
      </div>
    </div>
  );
}