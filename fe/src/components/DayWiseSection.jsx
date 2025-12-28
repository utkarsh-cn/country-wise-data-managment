import { useEffect, useState } from "react";
import { API_BASE, parseJsonSafe } from "../utils/api";
import { formatNumber } from "../utils/format";

function NumberInput({ label, value, onChange }) {
  return (
    <label className="text-sm text-slate-200 space-y-1">
      <span>{label}</span>
      <input
        className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        type="number"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
      />
    </label>
  );
}

export default function DayWiseSection({ token }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [searchText, setSearchText] = useState("");
  const [debouncedDate, setDebouncedDate] = useState("");
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    const next = (searchDate || searchText).trim();
    const t = setTimeout(() => setDebouncedDate(next), 300);
    return () => clearTimeout(t);
  }, [searchDate, searchText]);

  useEffect(() => {
    setLoading(true);
    setError("");
    (async () => {
      try {
        const params = new URLSearchParams();
        if (debouncedDate) params.append("date", debouncedDate);
        const url = `${API_BASE}/day-wise${params.toString() ? `?${params.toString()}` : ""}`;
        const res = await fetch(url, { credentials: "include" });
        const data = await parseJsonSafe(res, []);
        if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
        setRows(data);
      } catch (err) {
        setError(err.message || "Failed to load day-wise data");
      } finally {
        setLoading(false);
      }
    })();
  }, [debouncedDate]);

  if (loading) return <div className="text-sm text-slate-300">Loading day-wise...</div>;
  if (error)
    return (
      <div className="rounded-xl border border-red-400/60 bg-red-900/40 p-4 text-red-100">
        {error}
      </div>
    );

  return (
<div className="space-y-8 p-4 bg-white">
  {/* Main Container */}
  <div className="relative p-8 rounded-3xl bg-white border-2 border-black shadow-xl">
    <div className="relative">
      {/* Header Section */}
      <div className="mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg border border-black">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-blue-500 border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Time Series <span className="text-emerald-600">Analytics</span></h1>
                <p className="text-gray-600">Daily progression of COVID-19 statistics with temporal analysis</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-xl bg-emerald-50 border-2 border-black mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Search Tips:</span> Use date picker or type date prefix (e.g., 2020-03). 
                <span className="mx-4 text-blue-600">●</span> All fields are editable
                <span className="mx-2 text-emerald-600">●</span> Real-time updates available
              </p>
            </div>
          </div>
        </div>

        {/* Search Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="date"
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-2 border-black text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={searchDate}
              onChange={(e) => setSearchDate(e.target.value)}
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-2 border-black text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Search by date prefix (YYYY-MM)..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Day Wise Cards Grid */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Daily Progression Timeline</h2>
            <p className="text-gray-600">Click on a date card to view and edit detailed statistics</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-gray-100 border-2 border-black">
              <span className="text-sm font-medium text-gray-700">
                Showing <span className="text-emerald-600 font-bold">{rows.length}</span> days
              </span>
            </div>
          </div>
        </div>

        {/* Date Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rows.map((row) => {
            const deathRate = row.confirmed ? (row.deaths / row.confirmed) * 100 : 0;
            const recoveryRate = row.confirmed ? (row.recovered / row.confirmed) * 100 : 0;
            
            return (
              <div 
                key={row.date} 
                className="group relative rounded-2xl border-2 border-gray-300 bg-gray-50 p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              >
                {/* Date Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-200 border border-black flex items-center justify-center">
                      <span className="text-lg font-bold text-emerald-600">
                        {new Date(row.date).getDate()}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{row.date}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-1 rounded-full bg-gray-200 text-gray-700 border border-gray-400">
                          Day {rows.indexOf(row) + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Confirmed</p>
                    <p className="text-lg font-bold text-blue-600">{formatNumber(row.confirmed)}</p>
                    {row.newCases && row.newCases > 0 && (
                      <p className="text-xs text-blue-600 mt-1">+{formatNumber(row.newCases)} new</p>
                    )}
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Deaths</p>
                    <p className="text-lg font-bold text-red-600">{formatNumber(row.deaths)}</p>
                    {row.newDeaths && row.newDeaths > 0 && (
                      <p className="text-xs text-red-600 mt-1">+{formatNumber(row.newDeaths)} new</p>
                    )}
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Recovered</p>
                    <p className="text-lg font-bold text-emerald-600">{formatNumber(row.recovered)}</p>
                    {row.newRecovered && row.newRecovered > 0 && (
                      <p className="text-xs text-emerald-600 mt-1">+{formatNumber(row.newRecovered)} new</p>
                    )}
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Active</p>
                    <p className="text-lg font-bold text-green-600">{formatNumber(row.active)}</p>
                  </div>
                </div>

                {/* Rate Indicators */}
                <div className="mb-4 p-3 rounded-lg bg-gray-100 border-2 border-black">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-600">Death Rate</p>
                      <p className="text-sm font-medium text-red-600">{deathRate.toFixed(2)}%</p>
                      <div className="mt-1 h-1.5 w-full bg-gray-300 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 rounded-full" style={{ width: `${Math.min(deathRate, 100)}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Recovery Rate</p>
                      <p className="text-sm font-medium text-emerald-600">{recoveryRate.toFixed(2)}%</p>
                      <div className="mt-1 h-1.5 w-full bg-gray-300 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(recoveryRate, 100)}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Metrics */}
                <div className="mb-4 grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center p-2 rounded bg-gray-200 border border-black">
                    <p className="text-gray-600">Countries</p>
                    <p className="text-gray-900 font-semibold">{formatNumber(row.numberOfCountries)}</p>
                  </div>
                  <div className="text-center p-2 rounded bg-gray-200 border border-black">
                    <p className="text-gray-600">Deaths/100 Cases</p>
                    <p className="text-gray-900 font-semibold">{formatNumber(row.deathsPer100Cases)}</p>
                  </div>
                  <div className="text-center p-2 rounded bg-gray-200 border border-black">
                    <p className="text-gray-600">Recovered/100 Cases</p>
                    <p className="text-gray-900 font-semibold">{formatNumber(row.recoveredPer100Cases)}</p>
                  </div>
                </div>

                {/* Action Button - Yellow Edit Button */}
                <div className="pt-4 border-t border-gray-300">
                  <button
                    onClick={() => {
                      setEditing(row.date);
                      setEditForm({ ...row });
                      setSaveError("");
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-500 hover:bg-yellow-600 border-2 border-black text-black font-medium transition-all duration-200 group"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span className="text-sm font-bold">Edit Daily Data</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </div>

  {/* Edit Modal */}
  {editing && (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-gray-900 rounded-3xl border-2 border-black shadow-2xl">
        {/* Modal Header */}
        <div className="px-8 py-6 border-b-2 border-black bg-emerald-700 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-yellow-500 border-2 border-black">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white">Edit Daily Data for <span className="text-yellow-300">{editing}</span></h4>
                <p className="text-gray-200">Update the statistics for this specific day</p>
              </div>
            </div>
            <button
              onClick={() => setEditing(null)}
              className="p-2 rounded-lg bg-gray-800 border-2 border-black hover:bg-gray-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Confirmed</label>
              <div className="relative">
                <NumberInput
                  value={editForm.confirmed}
                  onChange={(val) => setEditForm({ ...editForm, confirmed: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-blue-500 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">C</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Deaths</label>
              <div className="relative">
                <NumberInput
                  value={editForm.deaths}
                  onChange={(val) => setEditForm({ ...editForm, deaths: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-red-500 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-red-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">D</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Recovered</label>
              <div className="relative">
                <NumberInput
                  value={editForm.recovered}
                  onChange={(val) => setEditForm({ ...editForm, recovered: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-emerald-500 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">R</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Active</label>
              <div className="relative">
                <NumberInput
                  value={editForm.active}
                  onChange={(val) => setEditForm({ ...editForm, active: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-green-500 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-green-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">New cases</label>
              <div className="relative">
                <NumberInput
                  value={editForm.newCases}
                  onChange={(val) => setEditForm({ ...editForm, newCases: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-blue-500 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">NC</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">New deaths</label>
              <div className="relative">
                <NumberInput
                  value={editForm.newDeaths}
                  onChange={(val) => setEditForm({ ...editForm, newDeaths: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-red-500 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-red-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">ND</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">New recovered</label>
              <div className="relative">
                <NumberInput
                  value={editForm.newRecovered}
                  onChange={(val) => setEditForm({ ...editForm, newRecovered: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-emerald-500 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">NR</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Deaths / 100 Cases</label>
              <div className="relative">
                <NumberInput
                  value={editForm.deathsPer100Cases}
                  onChange={(val) => setEditForm({ ...editForm, deathsPer100Cases: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-red-500 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-red-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">D/C</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Recovered / 100 Cases</label>
              <div className="relative">
                <NumberInput
                  value={editForm.recoveredPer100Cases}
                  onChange={(val) => setEditForm({ ...editForm, recoveredPer100Cases: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-emerald-500 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">R/C</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Deaths / 100 Recovered</label>
              <div className="relative">
                <NumberInput
                  value={editForm.deathsPer100Recovered}
                  onChange={(val) => setEditForm({ ...editForm, deathsPer100Recovered: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-red-500 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-red-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">D/R</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">No. of countries</label>
              <div className="relative">
                <NumberInput
                  value={editForm.numberOfCountries}
                  onChange={(val) => setEditForm({ ...editForm, numberOfCountries: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-purple-500 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-purple-600 border-2 border-black flex items-center justify-center">
                    <span className="text-white font-bold">CT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {saveError && (
            <div className="mb-6 p-4 rounded-xl border-2 border-red-500 bg-red-900">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-white font-medium">{saveError}</span>
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t-2 border-black">
            <button
              onClick={() => setEditing(null)}
              className="px-6 py-3.5 rounded-xl bg-gray-800 border-2 border-black text-white hover:bg-gray-700 font-medium transition-all duration-200"
            >
              Discard Changes
            </button>
            <button
              disabled={saving}
              onClick={async () => {
                setSaving(true);
                setSaveError("");
                try {
                  const res = await fetch(`${API_BASE}/day-wise/${editing}`, {
                    method: "PUT",
                    headers: {
                      "Content-Type": "application/json",
                      ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    },
                    credentials: "include",
                    body: JSON.stringify({ ...editForm, date: editing }),
                  });
                  const data = await parseJsonSafe(res, {});
                  if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
                  setRows((prev) => prev.map((r) => (r.date === editing ? data : r)));
                  setEditing(null);
                } catch (err) {
                  setSaveError(err.message || "Failed to save changes");
                } finally {
                  setSaving(false);
                }
              }}
              className="group relative px-8 py-3.5 rounded-xl bg-yellow-500 hover:bg-yellow-600 border-2 border-black text-black font-bold transition-all duration-300 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Saving Changes...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Save Daily Data</span>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )}
</div>
  );
}
