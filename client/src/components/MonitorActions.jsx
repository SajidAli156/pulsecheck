
import { useState } from "react";
import { MoreHorizontal, Pause, Play, Trash2 } from "lucide-react";

function MonitorActions({
  monitor,
  onToggleStatus,
  onDelete,
  loading,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(false);
    onToggleStatus(monitor);
  };

  const handleDelete = () => {
    setIsOpen(false);

    const confirmed = window.confirm(
      `Are you sure you want to delete "${monitor.name}"? This action cannot be undone.`
    );

    if (confirmed) {
      onDelete(monitor);
    }
  };

  return (
    <div className="relative flex justify-end">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        disabled={loading}
        className="rounded-lg p-2 text-slate-400 hover:bg-slate-700 hover:text-white disabled:opacity-50"
      >
        <MoreHorizontal size={19} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-10 z-20 w-44 rounded-lg border border-slate-700 bg-[#172338] py-1 shadow-xl">
          <button
            type="button"
            onClick={handleToggle}
            disabled={loading}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-slate-300 hover:bg-slate-700"
          >
            {monitor.isActive ? (
              <>
                <Pause size={16} />
                Pause Monitor
              </>
            ) : (
              <>
                <Play size={16} />
                Resume Monitor
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={loading}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-400 hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Delete Monitor
          </button>
        </div>
      )}
    </div>
  );
}

export default MonitorActions;
