import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'daymark-tasks-v1';
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function readTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function startOfWeek(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return start;
}

function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [filter, setFilter] = useState('all');
  const [text, setText] = useState('');
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const today = useMemo(() => {
    const value = new Date();
    value.setHours(0, 0, 0, 0);
    return value;
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const completed = tasks.filter((task) => task.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });

  function addTask(event) {
    event.preventDefault();
    const nextText = text.trim();
    if (!nextText) return;
    setTasks((current) => [{ id: crypto.randomUUID(), text: nextText, done: false }, ...current]);
    setText('');
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  const monthLabel = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(weekStart);
  const displayDate = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(today);

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand"><div className="brand-mark">✓</div>daymark</div>
        <div className="date">{displayDate}</div>
        <div className="avatar" aria-label="Your profile">JD</div>
      </header>

      <div className="layout">
        <section>
          <div className="intro">
            <div className="eyebrow">Your personal space</div>
            <h1>Make today <span>count.</span></h1>
            <p className="sub">A clear mind starts with a clear list.</p>
          </div>

          <div className="progress-card">
            <div className="progress-icon">✳</div>
            <div className="progress-copy">
              <strong>{tasks.length ? (progress === 100 ? 'Beautifully done' : `${tasks.length - completed} thing${tasks.length - completed === 1 ? '' : 's'} in progress`) : 'A fresh start'}</strong>
              <small>{tasks.length ? (progress === 100 ? 'You showed up for yourself today. Well done.' : `${completed} complete · ${progress}% of your list`) : 'Small steps add up. Pick one thing to begin.'}</small>
              <div className="bar"><span style={{ width: `${progress}%` }} /></div>
            </div>
            <div className="progress-count">{completed} / {tasks.length}</div>
          </div>

          <div className="section-head">
            <div className="section-title">Today <span>{tasks.length ? `· ${tasks.length}` : ''}</span></div>
            <div className="filters" role="group" aria-label="Filter tasks">
              {[['all', 'All'], ['active', 'To do'], ['done', 'Done']].map(([value, label]) => (
                <button key={value} className={`filter ${filter === value ? 'active' : ''}`} onClick={() => setFilter(value)}>{label}</button>
              ))}
            </div>
          </div>

          <form className="add-row" onSubmit={addTask}>
            <input value={text} onChange={(event) => setText(event.target.value)} maxLength={160} placeholder="What needs doing?" aria-label="New task" />
            <button className="add-button" type="submit">+ Add task</button>
          </form>

          <div className="tasks" aria-live="polite">
            {visibleTasks.length ? visibleTasks.map((task) => (
              <article className={`task ${task.done ? 'done' : ''}`} key={task.id}>
                <button className="check" aria-label={task.done ? 'Mark task incomplete' : 'Complete task'} onClick={() => toggleTask(task.id)} />
                <div className="task-main"><div className="task-text">{task.text}</div><div className="task-meta"><span className="tag personal">Personal</span><span className="due">Today</span></div></div>
                <button className="delete" aria-label="Delete task" onClick={() => deleteTask(task.id)}>×</button>
              </article>
            )) : (
              <div className="empty"><span>{filter === 'done' ? '✧' : '☁'}</span>{filter === 'done' ? 'Nothing completed yet. You’ve got this.' : filter === 'active' ? 'All caught up. Enjoy the breathing room.' : 'Your list is clear. Add a task to get started.'}</div>
            )}
          </div>
        </section>

        <aside>
          <div className="quote"><div className="quote-mark">“</div><p>You don't have to see the whole staircase, just take the first step.</p><small>— Martin Luther King Jr.</small></div>
          <div className="week">
            <div className="week-head"><span>{monthLabel}</span><button aria-label="Next week" onClick={() => setWeekStart((current) => { const next = new Date(current); next.setDate(next.getDate() + 7); return next; })}>›</button></div>
            <div className="days">{weekdays.map((day, index) => {
              const date = new Date(weekStart);
              date.setDate(date.getDate() + index);
              const isToday = date.getTime() === today.getTime();
              return <div className="day-column" key={day}><div className="day-label">{day}</div><div className={`day ${isToday ? 'today' : ''}`}>{date.getDate()}</div></div>;
            })}</div>
          </div>
          <div className="tip"><div className="tip-icon">☀</div><div><strong>A gentle reminder</strong><p>Give yourself permission to focus on one thing at a time. You're doing just fine.</p></div></div>
          <button className="clear" onClick={() => setTasks((current) => current.filter((task) => !task.done))}>Clear completed tasks</button>
        </aside>
      </div>
    </main>
  );
}

export default App;
