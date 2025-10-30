import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Filter from "./components/Filter";
import "./App.css";

function App () {
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState("Todas");


  const addNote = (text, priority)  => {
    const newNote = { id: Date.now (), text, priority };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const filteredNotes =
    filter === "Todas"
      ? notes
      : notes.filter(
        (note) => note.priority.toLowerCase() === filter.toLowerCase() 
      );

  return (
    <div className="app-container">
      <h1>Notas</h1>
      <NoteForm  addNote={addNote}/>
      <Filter setFilter={setFilter}/>
      <NoteList notes={filteredNotes} deleteNote={deleteNote} />
    </div>
  );
}

export default App;
