import React, { useEffect, useState } from "react";
import api from "../api";
import useAuth from "../store/auth";
import { useNavigate } from "react-router-dom";

export default function ManagerDashboard() {
  const { user, logout } = useAuth();
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  const fetchAll = async () => {
    const { data } = await api.get("/attendance/all");
    setList(data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Manager Dashboard
            </h1>
            <p className="text-xs text-slate-500">
              Logged in as <span className="font-medium">{user?.name}</span>
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="inline-flex items-center rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-700">
              All Attendance Records
            </h2>
            <p className="text-xs text-slate-400">
              Total records: {list.length}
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
                    Employee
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
                {list.length === 0 && (
                  <tr>
                    <td
                      className="px-3 py-4 text-slate-500 text-xs"
                      colSpan={5}
                    >
                      No attendance records found.
                    </td>
                  </tr>
                )}
                {list.map((l) => (
                  <tr
                    key={l._id}
                    className="border-b border-slate-100 hover:bg-slate-50/50"
                  >
                    <td className="px-3 py-2 text-slate-700">{l.date}</td>
                    <td className="px-3 py-2 text-slate-700">
                      {l.userId?.name}{" "}
                      {l.userId?.employeeId && (
                        <span className="text-xs text-slate-400">
                          ({l.userId.employeeId})
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-slate-700">
                      {l.checkInTime
                        ? new Date(l.checkInTime).toLocaleTimeString()
                        : "-"}
                    </td>
                    <td className="px-3 py-2 text-slate-700">
                      {l.checkOutTime
                        ? new Date(l.checkOutTime).toLocaleTimeString()
                        : "-"}
                    </td>
                    <td className="px-3 py-2 text-slate-700">
                      {l.totalHours ?? "-"}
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
