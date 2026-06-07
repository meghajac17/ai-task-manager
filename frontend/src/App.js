import React, { useState, useEffect } from 'react';
import './App.css';

const API = 'http://localhost:5001';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    fetch(`${API}/tasks`)
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = async () => {
    if (!input.trim()) return;
    const res = await fetch(`${API}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: input })
    });
    const newTask = await res.json();
    setTasks([newTask, ...tasks]);
    setInput('');
  };

  const toggleTask = async (id, done) => {
    const res = await fetch(`${API}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !done })
    });
    const updated = await res.json();
    setTasks(tasks.map(t => t._id === id ? updated : t));
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter(t => t._id !== id));
  };

  const getAISuggestions = async () => {
    if (tasks.length === 0) return alert('Add some tasks first!');
    setLoadingAI(true);
    setSuggestion('');
    const res = await fetch(`${API}/ai/suggest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tasks })
    });
    const data = await res.json();
    setSuggestion(data.suggestion);
    setLoadingAI(false);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '60px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      <h1>🧠 AI Task Manager</h1>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
          style={{ flex: 1, padding: '10px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <button onClick={addTask}
          style={{ padding: '10px 20px', background: '#4F46E5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
          Add
        </button>
      </div>
      {tasks.length === 0 && <p style={{ color: '#888' }}>No tasks yet. Add one above!</p>}
      {tasks.map(task => (
        <div key={task._id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', marginBottom: '10px', background: '#f9f9f9', borderRadius: '8px', border: '1px solid #eee' }}>
          <input type="checkbox" checked={task.done} onChange={() => toggleTask(task._id, task.done)} />
          <span style={{ flex: 1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? '#999' : '#000' }}>{task.text}</span>
          <button onClick={() => deleteTask(task._id)}
            style={{ background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer' }}>
            ✕
          </button>
        </div>
      ))}
      <button onClick={getAISuggestions} disabled={loadingAI}
        style={{ marginTop: '20px', width: '100%', padding: '12px', background: loadingAI ? '#ccc' : '#059669', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
        {loadingAI ? '🤖 Thinking...' : '✨ Get AI Suggestions'}
      </button>
      {suggestion && (
        <div style={{ marginTop: '20px', padding: '16px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 10px', color: '#166534' }}>🤖 AI Suggestions</h3>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'sans-serif', color: '#166534' }}>{suggestion}</pre>
        </div>
      )}
    </div>
  );
}

export default App;