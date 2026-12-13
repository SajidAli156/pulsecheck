import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Activity,
  CheckCircle2,
  AlertCircle,
  //Clock3,
  RefreshCw,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import api from "../services/api";

function MonitorDetails({ monitor, onBack }) {
  const [checks, setChecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadChecks() {
      try {
        const response = await api.get(`/monitors/${monitor._id}/checks`);

        if (!ignore) {
          setChecks(response.data.data || []);
          setError("");
        }
      } catch (err) {
        console.error("Failed to fetch monitor history:", err);

        if (!ignore) {
          setError(
            err.response?.data?.message || "Unable to load monitoring history.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadChecks();

    return () => {
      ignore = true;
    };
  }, [monitor._id]);

  const handleRefresh = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(`/monitors/${monitor._id}/checks`);

      setChecks(response.data.data || []);
    } catch (err) {
      console.error("Failed to refresh monitor history:", err);

      setError(
        err.response?.data?.message || "Unable to refresh monitoring history.",
      );
    } finally {
      setLoading(false);
    }
  };

  const successfulChecks = checks.filter(
    (check) => check.status === "up",
  ).length;

  const failedChecks = checks.filter((check) => check.status === "down").length;

  const availability =
    checks.length > 0
      ? ((successfulChecks / checks.length) * 100).toFixed(2)
      : null;

  const responseTimes = checks
    .filter(
      (check) =>
        typeof check.responseTime === "number" &&
        Number.isFinite(check.responseTime),
    )
    .map((check) => check.responseTime);

  const averageResponseTime =
    responseTimes.length > 0
      ? Math.round(
          responseTimes.reduce((sum, time) => sum + time, 0) /
            responseTimes.length,
        )
      : null;

  // The API returns recent checks first.
  // Reverse them so the chart displays oldest to newest.

  const chartData = [...checks]
    .reverse()
    .filter(
      (check) =>
        typeof check.responseTime === "number" &&
        Number.isFinite(check.responseTime),
    )
    .map((check) => ({
      time: new Date(check.checkedAt).toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      responseTime: check.responseTime,
    }));

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleString();
  };

  const getStatusStyles = (status) => {
    return status === "up"
      ? "bg-emerald-500/10 text-emerald-400"
      : "bg-red-500/10 text-red-400";
  };

  return (
    <div className="min-h-screen bg-[#090f1d] px-8 py-7 text-white">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={onBack}
          className="mb-7 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{monitor.name}</h1>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  !monitor.isActive
                    ? "bg-amber-500/10 text-amber-400"
                    : monitor.status === "up"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : monitor.status === "down"
                        ? "bg-red-500/10 text-red-400"
                        : "bg-slate-500/10 text-slate-400"
                }`}
              >
                {!monitor.isActive
                  ? "Paused"
                  : monitor.status === "up"
                    ? "Up"
                    : monitor.status === "down"
                      ? "Down"
                      : "Unknown"}
              </span>
            </div>

            <p className="mt-2 break-all text-sm text-slate-400">
              {monitor.url}
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh History
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-xl border border-slate-800 bg-[#111b2e] p-5">
            <p className="text-sm text-slate-400">Total Checks</p>
            <h2 className="mt-4 text-3xl font-bold">
              {loading ? "..." : checks.length}
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              Recorded monitoring checks
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#111b2e] p-5">
            <p className="text-sm text-slate-400">Successful Checks</p>
            <h2 className="mt-4 text-3xl font-bold text-emerald-400">
              {loading ? "..." : successfulChecks}
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              API responded successfully
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#111b2e] p-5">
            <p className="text-sm text-slate-400">Failed Checks</p>
            <h2 className="mt-4 text-3xl font-bold text-red-400">
              {loading ? "..." : failedChecks}
            </h2>
            <p className="mt-2 text-xs text-slate-500">API returned an error</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#111b2e] p-5">
            <p className="text-sm text-slate-400">Average Response Time</p>
            <h2 className="mt-4 text-3xl font-bold text-purple-400">
              {loading
                ? "..."
                : averageResponseTime !== null
                  ? `${averageResponseTime} ms`
                  : "—"}
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              Across recorded checks
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#111b2e] p-5">
          <p className="text-sm text-slate-400">Availability</p>

          <h2 className="mt-4 text-3xl font-bold text-emerald-400">
            {loading ? "..." : availability !== null ? `${availability}%` : "—"}
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Based on the latest 50 checks
          </p>
        </div>

        <section className="mb-8 rounded-xl border border-slate-800 bg-[#111b2e] p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <Activity size={19} className="text-blue-400" />
              <h2 className="font-semibold">Response Time History</h2>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              API response time across recent monitoring checks.
            </p>
          </div>

          {loading ? (
            <div className="flex h-72 items-center justify-center text-sm text-slate-400">
              Loading chart data...
            </div>
          ) : chartData.length === 0 ? (
            <div className="flex h-72 items-center justify-center text-sm text-slate-400">
              No response-time history available yet.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={chartData}
                margin={{ top: 10, right: 20, left: 5, bottom: 5 }}
              >
                <CartesianGrid stroke="#263449" strokeDasharray="3 3" />

                <XAxis
                  dataKey="time"
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                  angle={-25}
                  textAnchor="end"
                  height={65}
                  interval="preserveStartEnd"
                />

                <YAxis
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  unit=" ms"
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#172338",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value) => [`${value} ms`, "Response Time"]}
                />

                <Line
                  type="monotone"
                  dataKey="responseTime"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#3b82f6" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-800 bg-[#111b2e]">
          <div className="border-b border-slate-800 px-6 py-5">
            <h2 className="font-semibold">Recent Monitoring Activity</h2>
            <p className="mt-1 text-xs text-slate-500">
              Latest recorded checks for this endpoint.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Status Code</th>
                  <th className="px-6 py-4 font-medium">Response Time</th>
                  <th className="px-6 py-4 font-medium">Checked At</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-12 text-center text-sm text-slate-400"
                    >
                      Loading history...
                    </td>
                  </tr>
                ) : checks.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-12 text-center text-sm text-slate-400"
                    >
                      No monitoring activity found.
                    </td>
                  </tr>
                ) : (
                  checks.map((check) => (
                    <tr
                      key={check._id}
                      className="border-b border-slate-800/70 last:border-0"
                    >
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${getStatusStyles(check.status)}`}
                        >
                          {check.status === "up" ? (
                            <CheckCircle2 size={13} />
                          ) : (
                            <AlertCircle size={13} />
                          )}
                          {check.status.toUpperCase()}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-300">
                        {check.statusCode ?? "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-300">
                        {typeof check.responseTime === "number"
                          ? `${check.responseTime} ms`
                          : "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-400">
                        {formatDate(check.checkedAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-600">
          PulseCheck · API Health Monitoring Platform
        </p>
      </div>
    </div>
  );
}

export default MonitorDetails;
