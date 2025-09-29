import React, { useState, useEffect } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from '../api';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await getNotes();
      const data = res.data;
      const notesArray = Array.isArray(data) ? data : (Array.isArray(data.notes) ? data.notes : []);
      setNotes(notesArray);
    } catch (err) {
      console.error('Fetch notes error:', err?.response?.data || err.message);
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('profile');
    window.location.href = '/login';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingNote) {
        await updateNote(editingNote._id, { title, content });
      } else {
        await createNote({ title, content });
      }
      resetForm();
      await fetchNotes();
    } catch (err) {
      console.error('Save note error:', err?.response?.data || err.message);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setTitle(note.title || '');
    setContent(note.content || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try {
      await deleteNote(id);
      await fetchNotes();
    } catch (err) {
      console.error('Delete note error:', err?.response?.data || err.message);
    }
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setEditingNote(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-extrabold text-gradient bg-clip-text text-transparent from-indigo-500 via-purple-500 to-pink-500 animate-pulse">
          Notes Dashboard
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow-lg transition duration-300"
        >
          Logout
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 mb-8 transition-transform transform hover:scale-105"
      >
        <h3 className="text-xl font-semibold mb-4 text-indigo-600">
          {editingNote ? 'Edit Note' : 'Add Note'}
        </h3>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          required
          className="w-full mb-3 px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 outline-none transition"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
          required
          className="w-full mb-3 px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 outline-none transition min-h-[100px]"
        />
        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md shadow-md transition transform hover:scale-105"
          >
            {editingNote ? 'Update' : 'Create'}
          </button>
          {editingNote && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md shadow-md transition transform hover:scale-105"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Notes */}
      {loading ? (
        <p className="text-center text-gray-500 animate-pulse">Loading notes...</p>
      ) : notes.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">No notes yet 😢</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {notes.map((note) => (
              <motion.div
                key={note._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 p-4 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
              >
                <h4 className="text-xl font-bold text-purple-700">{note.title}</h4>
                <p className="text-gray-700 my-2">{note.content}</p>
                <small className="text-gray-500">
                  {note.createdAt ? new Date(note.createdAt).toLocaleString() : ''}
                </small>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handleEdit(note)}
                    className="bg-yellow-400 hover:bg-yellow-500 px-3 py-1 rounded-md text-white font-semibold transition"
                  >
                                        Edit ✏️

                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-white font-semibold transition"
                  > 
                    Delete ❌

                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
