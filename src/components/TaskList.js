export default function TaskList({ tasks, onToggleComplete, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/75 p-8 text-center text-slate-400">
        <p className="text-lg font-medium text-slate-100">No tasks yet</p>
        <p className="mt-2 text-sm">Add a new task using the form to the right and it will appear here instantly.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {tasks.map((task) => (
        <li
          key={task.id}
          className={`rounded-3xl border border-slate-800 bg-slate-900/90 p-5 transition ${task.completed ? 'opacity-80' : 'shadow-xl shadow-black/10'}`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                <span className={`rounded-full px-3 py-1 ${task.completed ? 'bg-emerald-500/15 text-emerald-300' : 'bg-slate-800 text-slate-300'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
                {task.dueDate && <span> Due {task.dueDate}</span>}
              </div>
              <h3 className="break-words text-xl font-semibold text-white">{task.title}</h3>
              <p className="text-slate-400">{task.description || 'No additional details added.'}</p>
            </div>

            <div className="flex flex-col gap-3 sm:items-end">
              <button
                type="button"
                onClick={() => onToggleComplete(task.id)}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${task.completed ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400' : 'bg-sky-500 text-slate-950 hover:bg-sky-400'}`}
              >
                {task.completed ? 'Mark pending' : 'Mark complete'}
              </button>
              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20"
              >
                Delete
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
