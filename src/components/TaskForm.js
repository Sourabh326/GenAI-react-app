import { useState } from 'react';

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || '',
    });

    setTitle('');
    setDescription('');
    setDueDate('');
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-lg shadow-black/20">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">New task</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">Add your next task</h2>
        <p className="mt-2 text-sm text-slate-400">Keep your day organized with a simple task entry.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-300">Task title</label>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            placeholder="Write a short task name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300">Description</label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows="3"
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            placeholder="Add details for this task"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300">Due date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Add task
        </button>
      </form>
    </div>
  );
}
