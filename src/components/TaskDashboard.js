import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function TaskDashboard({ user, tasks, onAddTask, onToggleComplete, onDeleteTask, onLogout }) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-6">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-black/20 backdrop-blur-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Task manager</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Hello, {user}</h1>
              <p className="mt-2 max-w-2xl text-slate-400">
                Keep your day productive with a clean task board, quick status updates, and an easy login flow.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="rounded-3xl bg-slate-950/95 px-5 py-4 text-slate-200 shadow-inner shadow-black/20">
                <p className="text-sm text-slate-400">Completed</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-300">{completedCount}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/95 px-5 py-4 text-slate-200 shadow-inner shadow-black/20">
                <p className="text-sm text-slate-400">Pending</p>
                <p className="mt-2 text-2xl font-semibold text-sky-300">{pendingCount}</p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-3xl border border-slate-700 bg-slate-800/90 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_0.95fr]">
          <main className="space-y-6">
            <section className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-6 shadow-2xl shadow-black/20">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Your roadmap</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Today's tasks</h2>
                </div>
                <p className="text-sm text-slate-400">Manage your daily workload with ease.</p>
              </div>

              <div className="mt-6">
                <TaskList tasks={tasks} onToggleComplete={onToggleComplete} onDeleteTask={onDeleteTask} />
              </div>
            </section>
          </main>

          <aside className="space-y-6">
            <TaskForm onAddTask={onAddTask} />

            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-6 text-slate-300 shadow-2xl shadow-black/20">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Quick tips</p>
              <ul className="mt-4 space-y-3 text-sm leading-6">
                <li>• Add one task at a time for a cleaner workflow.</li>
                <li>• Mark completed items so you can track progress quickly.</li>
                <li>• Delete tasks that are no longer relevant to stay focused.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
