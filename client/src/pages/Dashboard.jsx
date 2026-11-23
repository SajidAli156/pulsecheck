
import {
  //Activity,
  Server,
  CheckCircle2,
  AlertCircle,
  Clock3,
  Plus,
  RefreshCw,
  Search,
  Bell,
  MoreHorizontal,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

const sampleMonitors = [
  {
    name: "Production API",
    url: "https://api.example.com",
    status: "Up",
    responseTime: "124 ms",
    lastChecked: "Just now",
  },
  {
    name: "Authentication Service",
    url: "https://auth.example.com",
    status: "Up",
    responseTime: "89 ms",
    lastChecked: "30 sec ago",
  },
  {
    name: "Payment Gateway",
    url: "https://payments.example.com",
    status: "Down",
    responseTime: "—",
    lastChecked: "1 min ago",
  },
];

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#090f1d] text-white">
      <Sidebar />

      <main className="min-w-0 flex-1 px-8 py-7">
        {/* Header */}
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">
              Monitor and manage your API performance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-lg border border-slate-700 p-2.5 text-slate-400 hover:bg-slate-800">
              <Search size={19} />
            </button>

            <button className="rounded-lg border border-slate-700 p-2.5 text-slate-400 hover:bg-slate-800">
              <Bell size={19} />
            </button>

            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500">
              <Plus size={18} />
              Add Monitor
            </button>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-9">
          <div className="mb-4">
            <h2 className="text-lg font-semibold">Overview</h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick look at your monitored services.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Monitors"
              value="12"
              description="All configured endpoints"
              icon={Server}
              iconColor="text-blue-400"
            />

            <StatCard
              title="Operational"
              value="10"
              description="Currently responding"
              icon={CheckCircle2}
              iconColor="text-emerald-400"
            />

            <StatCard
              title="Failing"
              value="2"
              description="Need your attention"
              icon={AlertCircle}
              iconColor="text-red-400"
            />

            <StatCard
              title="Avg. Response Time"
              value="186 ms"
              description="Across monitored endpoints"
              icon={Clock3}
              iconColor="text-purple-400"
            />
          </div>
        </section>

        {/* Monitor table */}
        <section className="overflow-hidden rounded-xl border border-slate-800 bg-[#111b2e]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-5">
            <div>
              <h2 className="font-semibold">Your Monitors</h2>
              <p className="mt-1 text-xs text-slate-500">
                Monitor the health of your API endpoints.
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800">
              <RefreshCw size={14} />
              Refresh
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4 font-medium">Monitor</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Response Time</th>
                  <th className="px-6 py-4 font-medium">Last Checked</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>

              <tbody>
                {sampleMonitors.map((monitor) => (
                  <tr
                    key={monitor.name}
                    className="border-b border-slate-800/70 last:border-0 hover:bg-slate-800/30"
                  >
                    <td className="px-6 py-5">
                      <p className="text-sm font-medium text-white">
                        {monitor.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {monitor.url}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                          monitor.status === "Up"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            monitor.status === "Up"
                              ? "bg-emerald-400"
                              : "bg-red-400"
                          }`}
                        />
                        {monitor.status}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm text-slate-300">
                      {monitor.responseTime}
                    </td>

                    <td className="px-6 py-5 text-sm text-slate-400">
                      {monitor.lastChecked}
                    </td>

                    <td className="px-6 py-5 text-right">
                      <button className="text-slate-500 hover:text-white">
                        <MoreHorizontal size={19} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-800 px-6 py-4 text-xs text-slate-500">
            Showing {sampleMonitors.length} sample monitors
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-600">
          PulseCheck · API Health Monitoring Platform
        </p>
      </main>
    </div>
  );
}

export default Dashboard;
