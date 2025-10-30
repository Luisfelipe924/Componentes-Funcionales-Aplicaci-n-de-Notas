import {useState } from "react";

function NoteForm({ addNote }) {
    const [text, setText] = useState("");
    const [priority, setPriority] = useState("Baja");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() === "") return;
        addNote(text, priority);
        setText("");
        setPriority("Baja");
    };

    return (
        <form onSubmit={handleSubmit} className="note-form">
            <input
                type="text"
                placeholder="Escriba tu nota"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="Alta">Alta</option>
                <option value="Media">Media</option>
                <option value="Baja">Baja</option>
            </select>
            <button type="submit">Agregar Nota</button>
        </form>
    );
}

export default NoteForm;