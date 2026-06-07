import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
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
        <div key={task.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', marginBottom: '10px', background: '#f9f9f9', borderRadius: '8px', border: '1px solid #eee' }}>
          <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
          <span style={{ flex: 1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? '#999' : '#000' }}>{task.text}</span>
          <button onClick={() => deleteTask(task.id)}
            style={{ background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer' }}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
