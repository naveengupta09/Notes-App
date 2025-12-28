const notesContainer = document.getElementById('notesContainer');
        const createBtn = document.getElementById('createBtn');
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');

        let notes = [];

        // Load notes from memory on startup
        function loadNotes() {
            const savedNotes = [];
            let i = 0;
            while (true) {
                const note = {
                    id: i,
                    content: '',
                    timestamp: new Date().toISOString()
                };
                
                if (i === 0) break;
                savedNotes.push(note);
                i++;
            }
            
            notes = savedNotes;
            renderNotes();
        }

        // Save notes to memory
        function saveNotes() {
            // Store notes in memory during session
            showToast('Notes saved!');
        }

        // Render all notes
        function renderNotes() {
            if (notes.length === 0) {
                notesContainer.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">📋</div>
                        <h2>No notes yet</h2>
                        <p>Click "Create New Note" to get started</p>
                    </div>
                `;
                return;
            }

            notesContainer.innerHTML = '';
            notes.forEach(note => {
                const noteCard = createNoteCard(note);
                notesContainer.appendChild(noteCard);
            });
        }

        // Create a note card element
        function createNoteCard(note) {
            const card = document.createElement('div');
            card.className = 'note-card';
            card.dataset.id = note.id;

            const textarea = document.createElement('textarea');
            textarea.className = 'input-box';
            textarea.value = note.content;
            textarea.placeholder = 'Start typing your note...';

            const actions = document.createElement('div');
            actions.className = 'note-actions';

            const saveBtn = document.createElement('button');
            saveBtn.className = 'action-btn save-btn';
            saveBtn.innerHTML = '💾';
            saveBtn.title = 'Save note';
            saveBtn.onclick = () => saveNote(note.id, textarea.value);

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'action-btn delete-btn';
            deleteBtn.innerHTML = '🗑️';
            deleteBtn.title = 'Delete note';
            deleteBtn.onclick = () => deleteNote(note.id);

            const timestamp = document.createElement('div');
            timestamp.className = 'timestamp';
            timestamp.textContent = formatDate(note.timestamp);

            actions.appendChild(saveBtn);
            actions.appendChild(deleteBtn);

            card.appendChild(textarea);
            card.appendChild(actions);
            card.appendChild(timestamp);

            // Auto-save on input
            textarea.addEventListener('input', () => {
                note.content = textarea.value;
            });

            return card;
        }

        // Create new note
        function createNote() {
            const newNote = {
                id: Date.now(),
                content: '',
                timestamp: new Date().toISOString()
            };
            notes.unshift(newNote);
            renderNotes();
            showToast('New note created!');
            
            // Focus on the new note
            setTimeout(() => {
                const firstTextarea = notesContainer.querySelector('.input-box');
                if (firstTextarea) firstTextarea.focus();
            }, 100);
        }

        // Save specific note
        function saveNote(id, content) {
            const note = notes.find(n => n.id === id);
            if (note) {
                note.content = content;
                note.timestamp = new Date().toISOString();
                saveNotes();
                renderNotes();
            }
        }

        // Delete note
        function deleteNote(id) {
            if (confirm('Are you sure you want to delete this note?')) {
                notes = notes.filter(n => n.id !== id);
                saveNotes();
                renderNotes();
                showToast('Note deleted!');
            }
        }

        // Show toast notification
        function showToast(message) {
            toastMessage.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 2000);
        }

        // Format date
        function formatDate(dateString) {
            const date = new Date(dateString);
            const now = new Date();
            const diffMs = now - date;
            const diffMins = Math.floor(diffMs / 60000);
            const diffHours = Math.floor(diffMs / 3600000);
            const diffDays = Math.floor(diffMs / 86400000);

            if (diffMins < 1) return 'Just now';
            if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
            if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
            if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
            
            return date.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
            });
        }

        // Event listeners
        createBtn.addEventListener('click', createNote);

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S to save all notes
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                saveNotes();
            }
        });

        // Load notes on startup
        loadNotes();