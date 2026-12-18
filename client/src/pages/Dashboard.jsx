import { useEffect, useState } from "react";

import {
  Server,
  CheckCircle2,
  AlertCircle,
  Clock3,
  Plus,
  RefreshCw,
  Search,
  Bell,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import api from "../services/api";
import AddMonitorModal from "../components/AddMonitorModal";
import MonitorActions from "../components/MonitorActions";
import MonitorDetails from "../components/MonitorDetails";

function Dashboard() {
  const [monitors, setMonitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [selectedMonitor, setSelectedMonitor] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadMonitors() {
      try {
        const response = await api.get("/monitors");

        if (!ignore) {
          setMonitors(response.data.data);
          setError("");
        }
      } catch (err) {
        console.error("Failed to fetch monitors:", err);

        if (!ignore) {
          setError(
            err.response?.data?.message ||
              "Unable to load monitors. Please check your backend connection.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadMonitors();

    return () => {
      ignore = true;
    };
  }, []);

  // Automatically refresh monitor data every 30 seconds.
  useEffect(() => {
    let isFetching = false;

    const intervalId = window.setInterval(async () => {
      if (isFetching) return;

      isFetching = true;

      try {
        const response = await api.get("/monitors");

        setMonitors(response.data.data);
        setError("");
      } catch (err) {
        console.error("Automatic refresh failed:", err);

        setError(
          err.response?.data?.message ||
            "Unable to automatically refresh monitor data.",
        );
      } finally {
        isFetching = false;
      }
    }, 30000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/monitors");
      setMonitors(response.data.data);
    } catch (err) {
      console.error("Failed to refresh monitors:", err);

      setError(
        err.response?.data?.message ||
          "Unable to refresh monitors. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (monitor) => {
    setActionLoadingId(monitor._id);
    setError("");

    try {
      await api.put(`/monitors/${monitor._id}`, {
        isActive: !monitor.isActive,
      });

      await handleRefresh();
    } catch (err) {
      console.error("Failed to update monitor:", err);

      setError(
        err.response?.data?.message || "Unable to update monitor status.",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteMonitor = async (monitor) => {
    setActionLoadingId(monitor._id);
    setError("");

    try {
      await api.delete(`/monitors/${monitor._id}`);

      if (selectedMonitor?._id === monitor._id) {
        setSelectedMonitor(null);
      }

      await handleRefresh();
    } catch (err) {
      console.error("Failed to delete monitor:", err);

      setError(err.response?.data?.message || "Unable to delete monitor.");
    } finally {
      setActionLoadingId(null);
    }
  };

  const totalMonitors = monitors.length;

  const operationalMonitors = monitors.filter(
    (monitor) => monitor.isActive && monitor.status === "up",
  ).length;

  const failingMonitors = monitors.filter(
    (monitor) => monitor.isActive && monitor.status === "down",
  ).length;

  const responseTimes = monitors
    .map((monitor) => monitor.lastResponseTime)
    .filter((time) => typeof time === "number" && Number.isFinite(time));

  const averageResponseTime =
    responseTimes.length > 0
      ? Math.round(
          responseTimes.reduce((total, time) => total + time, 0) /
            responseTimes.length,
        )
      : null;

  const formatLastChecked = (date) => {
    if (!date) return "Never checked";
    return new Date(date).toLocaleString();
  };

  const getMonitorStatus = (monitor) => {
    if (!monitor.isActive) return "Paused";
    if (monitor.status === "up") return "Up";
    if (monitor.status === "down") return "Down";
    return "Unknown";
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "Up":
        return "bg-emerald-500/10 text-emerald-400";
      case "Down":
        return "bg-red-500/10 text-red-400";
      case "Paused":
        return "bg-amber-500/10 text-amber-400";
      default:
        return "bg-slate-500/10 text-slate-400";
    }
  };

  // Show the selected monitor's details when one is selected.
  if (selectedMonitor) {
    const currentMonitor = monitors.find(
      (monitor) => monitor._id === selectedMonitor._id,
    );

    if (currentMonitor) {
      return (
        <MonitorDetails
          monitor={currentMonitor}
          onBack={() => setSelectedMonitor(null)}
        />
      );
    }
  }

  return (
    <div className="flex min-h-screen bg-[#090f1d] text-white">
      <Sidebar />

      <main className="min-w-0 flex-1 px-8 py-7">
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

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              <Plus size={18} />
              Add Monitor
            </button>
          </div>
        </header>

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
              value={loading ? "..." : totalMonitors}
              description="All configured endpoints"
              icon={Server}
              iconColor="text-blue-400"
            />

            <StatCard
              title="Operational"
              value={loading ? "..." : operationalMonitors}
              description="Currently responding"
              icon={CheckCircle2}
              iconColor="text-emerald-400"
            />

            <StatCard
              title="Failing"
              value={loading ? "..." : failingMonitors}
              description="Need your attention"
              icon={AlertCircle}
              iconColor="text-red-400"
            />

            <StatCard
              title="Avg. Response Time"
              value={
                loading
                  ? "..."
                  : averageResponseTime !== null
                    ? `${averageResponseTime} ms`
                    : "—"
              }
              description="Across checked endpoints"
              icon={Clock3}
              iconColor="text-purple-400"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-800 bg-[#111b2e]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-5">
            <div>
              <h2 className="font-semibold">Your Monitors</h2>
              <p className="mt-1 text-xs text-slate-500">
                Monitor the health of your API endpoints.
              </p>
            </div>

            <button
              onClick={handleRefresh}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>

          {error && (
            <div className="m-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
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
                {loading ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-12 text-center text-sm text-slate-400"
                    >
                      Loading monitors...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-12 text-center text-sm text-slate-500"
                    >
                      Could not load monitor data.
                    </td>
                  </tr>
                ) : monitors.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-12 text-center text-sm text-slate-400"
                    >
                      No monitors found. Add your first monitor to get started.
                    </td>
                  </tr>
                ) : (
                  monitors.map((monitor) => {
                    const status = getMonitorStatus(monitor);

                    return (
                      <tr
                        key={monitor._id}
                        className="border-b border-slate-800/70 last:border-0 hover:bg-slate-800/30"
                      >
                        <td className="px-6 py-5">
                          <button
                            type="button"
                            onClick={() => setSelectedMonitor(monitor)}
                            className="text-left"
                          >
                            <p className="text-sm font-medium text-blue-400 transition hover:text-blue-300">
                              {monitor.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {monitor.url}
                            </p>
                          </button>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${getStatusStyles(status)}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                status === "Up"
                                  ? "bg-emerald-400"
                                  : status === "Down"
                                    ? "bg-red-400"
                                    : status === "Paused"
                                      ? "bg-amber-400"
                                      : "bg-slate-400"
                              }`}
                            />
                            {status}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-300">
                          {typeof monitor.lastResponseTime === "number"
                            ? `${monitor.lastResponseTime} ms`
                            : "—"}
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-400">
                          {formatLastChecked(monitor.lastCheckedAt)}
                        </td>

                        <td className="px-6 py-5 text-right">
                          <MonitorActions
                            monitor={monitor}
                            onToggleStatus={handleToggleStatus}
                            onDelete={handleDeleteMonitor}
                            loading={actionLoadingId === monitor._id}
                          />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-800 px-6 py-4 text-xs text-slate-500">
            {loading
              ? "Loading monitor information..."
              : `Showing ${monitors.length} monitors`}
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-600">
          PulseCheck · API Health Monitoring Platform
        </p>
      </main>

      <AddMonitorModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onMonitorAdded={handleRefresh}
      />
    </div>
  );
}

export default Dashboard;
