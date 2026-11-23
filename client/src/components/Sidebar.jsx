
import {
  Activity,
  LayoutDashboard,
  Server,
  Settings,
  CircleHelp,
  Zap,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Monitors", icon: Server, active: false },
];

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-slate-800 bg-[#0d1424] px-5 py-6">
      {/* Brand */}
      <div className="mb-12 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
          <Activity size={23} className="text-white" />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            PulseCheck
          </h1>
          <p className="text-xs text-slate-500">API Monitoring</p>
        </div>
      </div>

      {/* Navigation */}
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href="#"
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                item.active
                  ? "bg-blue-500/10 text-blue-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </a>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="mt-auto space-y-2">
        <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="mb-3 flex items-center gap-2 text-blue-400">
            <Zap size={17} />
            <span className="text-sm font-semibold">System status</span>
          </div>
          <p className="text-xs leading-5 text-slate-400">
            Your monitoring workspace is ready.
          </p>
        </div>

        <a
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <CircleHelp size={19} />
          Help & Support
        </a>

        <a
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <Settings size={19} />
          Settings
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;