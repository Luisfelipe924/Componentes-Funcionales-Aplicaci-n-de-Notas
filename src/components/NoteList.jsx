function NoteList({ notes = [], deleteNote }) {
    return (
    <div className="note-list">
    {notes.length === 0 ? (
        <p>No hay notas</p>
    ) : (
        notes.map((note) => (
        <div key={note.id} className="note-item">
            <span>
            {note.text} - <b>{note.priority}</b>
            </span>
            <button onClick={() => deleteNote(note.id)}>Eliminar</button>
        </div>
        ))
    )}
    </div>
);
}

export default NoteList;