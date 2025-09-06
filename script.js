document.addEventListener('DOMContentLoaded', () => {
    const noteInput = document.getElementById('note-input');
    const addNoteBtn = document.getElementById('add-note-btn');
    const notesContainer = document.getElementById('notes-container');

    let notes = getNotes();

    function getNotes() {
        const notes = localStorage.getItem('notes');
        return notes ? JSON.parse(notes) : [];
    }

    function saveNotes() {
        localStorage.setItem('notes', JSON.stringify(notes));
    }

    function createNoteElement(note) {
        const noteElement = document.createElement('div');
        noteElement.classList.add('note');

        const textarea = document.createElement('textarea');
        textarea.value = note.content;
        textarea.addEventListener('change', () => {
            note.content = textarea.value;
            saveNotes();
        });

        const actions = document.createElement('div');
        actions.classList.add('note-actions');

        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.innerText = 'Delete';
        deleteBtn.addEventListener('click', () => {
            notes = notes.filter(n => n.id !== note.id);
            saveNotes();
            renderNotes();
        });

        actions.appendChild(deleteBtn);
        noteElement.appendChild(textarea);
        noteElement.appendChild(actions);

        return noteElement;
    }

    function renderNotes() {
        notesContainer.innerHTML = '';
        notes.forEach(note => {
            const noteElement = createNoteElement(note);
            notesContainer.appendChild(noteElement);
        });
    }

    addNoteBtn.addEventListener('click', () => {
        const content = noteInput.value.trim();
        if (content) {
            const newNote = {
                id: Date.now(),
                content: content
            };
            notes.push(newNote);
            saveNotes();
            renderNotes();
            noteInput.value = '';
        }
    });

    renderNotes();
});
