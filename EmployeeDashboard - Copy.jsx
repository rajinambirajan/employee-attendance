import React, { useEffect, useState } from "react";
import api from "../api";
import useAuth from "../store/auth";
import { useNavigate } from "react-router-dom";

export default function EmployeeDashboard() {
  const { user, logout } = useAuth();
  const [today, setToday] = useState(null);
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("info"); // "info" | "error"
  const navigate = useNavigate();

  const reload = async () => {
    try {
      const { data } = await api.get("/attendance/my-history");
      setHistory(data);
      const todayStr = new Date().toISOString().slice(0, 10);
      const t = data.find((d) => d.date === todayStr);
      setToday(t || null);
    } catch (err) {
      console.error("MY HISTORY ERROR", err);
    }
  };

  useEffect(() => {
    reload();
  }, []);

  const checkIn = async () => {
    try {
      const { data } = await api.post("/attendance/checkin");
      setToday(data);
      setMsgType("info");
      setMsg("Checked in successfully.");
      reload();
    } catch (err) {
      setMsgType("error");
      setMsg(err.response?.data?.message || "Check-in failed.");
    }
  };

  const checkOut = async () => {
    try {
      const { data } = await api.post("/attendance/checkout");
      setToday(data);
      setMsgType("info");
      setMsg("Checked out successfully.");
      reload();
    } catch (err) {
      setMsgType("error");
      setMsg(err.response?.data?.message || "Check-out failed.");
    }
  };

  const messageClasses =
    msgType === "error"
      ? "bg-rose-50 border-rose-200 text-rose-700"
      : "bg-slate-50 border-slate-200 text-slate-700";

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Employee Dashboard
            </h1>
            <p className="text-xs text-slate-500">
              Welcome, <span className="font-medium">{user?.name}</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">{user?.email}</p>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="mt-1 inline-flex items-center rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Today card */}
          <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-700 mb-3">
              Today&apos;s Status
            </h2>
            {today ? (
              <div className="space-y-1 text-sm text-slate-700">
                <p>
                  <span className="font-medium">Check In: </span>
                  {today.checkInTime
                    ? new Date(today.checkInTime).toLocaleTimeString()
                    : "-"}
                </p>
                <p>
                  <span className="font-medium">Check Out: </span>
                  {today.checkOutTime
                    ? new Date(today.checkOutTime).toLocaleTimeString()
                    : "-"}
                </p>
                <p>
                  <span className="font-medium">Total Hours: </span>
                  {today.totalHours ?? "-"}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                You have not checked in.
              </p>
            )}
          </div>

          {/* Actions card */}
          <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-100 md:col-span-2">
            <h2 className="text-sm font-semibold text-slate-700 mb-3">
              Actions
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={checkIn}
                className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-600"
              >
                Check In
              </button>
              <button
                onClick={checkOut}
                className="inline-flex items-center rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-rose-600"
              >
                Check Out
              </button>
            </div>

            {msg && (
              <p
                className={`mt-3 text-xs rounded-lg px-3 py-2 inline-block border ${messageClasses}`}
              >
                {msg}
              </p>
            )}
          </div>
        </div>

        {/* History table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-700">
              Attendance History
            </h2>
            <p className="text-xs text-slate-400">
              Showing last {history.length} records
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left bg-slate-50 border-b border-slate-200">
                  <th className="px-3 py-2 font-semibold text-slate-600">
                    Date
                  </th>
                  <th className="px-3 py-2 font-semibold text-slate-600">
                    Check In
                  </th>
                  <th className="px-3 py-2 font-semibold text-slate-600">
                    Check Out
                  </th>
                  <th className="px-3 py-2 font-semibold text-slate-600">
                    Total Hours
                  </th>
                </tr>
              </thead>
              <tbody>
                {history.length === 0 && (
                  <tr>
                    <td
                      className="px-3 py-4 text-slate-500 text-xs"
                      colSpan={4}
                    >
                      No attendance records yet.
                    </td>
                  </tr>
                )}
                {history.map((h) => (
                  <tr
                    key={h._id}
                    className="border-b border-slate-100 hover:bg-slate-50/50"
                  >
                    <td className="px-3 py-2 text-slate-700">{h.date}</td>
                    <td className="px-3 py-2 text-slate-700">
                      {h.checkInTime
                        ? new Date(h.checkInTime).toLocaleTimeString()
                        : "-"}
                    </td>
                    <td className="px-3 py-2 text-slate-700">
                      {h.checkOutTime
                        ? new Date(h.checkOutTime).toLocaleTimeString()
                        : "-"}
                    </td>
                    <td className="px-3 py-2 text-slate-700">
                      {h.totalHours ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
