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

export default function WorldometerSection({ token }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchCountry, setSearchCountry] = useState("");
  const [searchRegion, setSearchRegion] = useState("");
  const [debouncedCountry, setDebouncedCountry] = useState("");
  const [debouncedRegion, setDebouncedRegion] = useState("");
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedCountry(searchCountry.trim()), 300);
    return () => clearTimeout(t);
  }, [searchCountry]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedRegion(searchRegion.trim()), 300);
    return () => clearTimeout(t);
  }, [searchRegion]);

  useEffect(() => {
    setLoading(true);
    setError("");
    (async () => {
      try {
        const params = new URLSearchParams();
        if (debouncedCountry) params.append("country", debouncedCountry);
        if (debouncedRegion) params.append("region", debouncedRegion);
        const url = `${API_BASE}/worldometer${params.toString() ? `?${params.toString()}` : ""}`;
        const res = await fetch(url, {
          credentials: "include",
        });
        const data = await parseJsonSafe(res, []);
        if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
        setRows(data);
      } catch (err) {
        setError(err.message || "Failed to load worldometer data");
      } finally {
        setLoading(false);
      }
    })();
  }, [debouncedCountry, debouncedRegion]);

  if (loading) return <div className="text-sm text-slate-300">Loading worldometer...</div>;
  if (error)
    return (
      <div className="rounded-xl border border-red-400/60 bg-red-900/40 p-4 text-red-100">
        {error}
      </div>
    );

  return (
<div className="space-y-8 p-4 bg-white">
  {/* Main Container */}
  <div className="relative overflow-hidden rounded-3xl bg-white p-8 border-2 border-black shadow-xl">
    <div className="relative">
      {/* Header Section */}
      <div className="mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-yellow-500 flex items-center justify-center shadow-lg border border-black">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Worldometer <span className="text-yellow-600">Statistics</span></h1>
                <p className="text-gray-600">Real-time global COVID-19 metrics with server-side filtering</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-xl bg-yellow-50 border-2 border-black mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Editable Fields:</span> TotalCases, TotalDeaths, ActiveCases, Region
                <span className="mx-4 text-red-600">●</span> Fatality Rate &gt;10% 
                <span className="mx-2 text-green-600">●</span> Fatality Rate &lt;0.5%
              </p>
            </div>
          </div>
        </div>

        {/* Search Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-2 border-black text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="Search by country name..."
              value={searchCountry}
              onChange={(e) => setSearchCountry(e.target.value)}
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <input
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-2 border-black text-gray-900 placeholder-yellow-600/70 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="Filter by region..."
              value={searchRegion}
              onChange={(e) => setSearchRegion(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Worldometer Cards Grid */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Global Metrics Dashboard</h2>
            <p className="text-gray-600">Click on a country card to edit data</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-gray-100 border-2 border-black">
              <span className="text-sm font-medium text-gray-700">
                Showing <span className="text-yellow-600 font-bold">{rows.length}</span> countries
              </span>
            </div>
          </div>
        </div>

        {/* Country Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {rows.map((w) => {
            const fatalityRate = w.totalCases ? (w.totalDeaths || 0) / w.totalCases : 0;
            const fatalityPct = fatalityRate * 100;
            
            const cardStyle = fatalityRate > 0.1 
              ? "border-red-500 bg-red-50" 
              : fatalityRate < 0.005 
              ? "border-green-500 bg-green-50" 
              : "border-gray-300 bg-gray-50";

            return (
              <div 
                key={w.id} 
                className={`group relative rounded-2xl border-2 ${cardStyle} p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}
              >
                {/* Country Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-200 border border-black flex items-center justify-center">
                      <span className="text-lg font-bold text-yellow-600">
                        {w.country?.charAt(0) || 'W'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{w.country || "Unknown"}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full border ${
                          fatalityRate > 0.1 
                            ? 'bg-red-100 text-red-700 border-red-300' 
                            : fatalityRate < 0.005 
                            ? 'bg-green-100 text-green-700 border-green-300' 
                            : 'bg-gray-200 text-gray-700 border-gray-400'
                        }`}>
                          {Number.isFinite(fatalityPct) ? `${fatalityPct.toFixed(2)}%` : "0%"} fatality
                        </span>
                        <span className="text-xs text-gray-500">{w.region || "Global"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Total Cases</p>
                    <p className="text-lg font-bold text-blue-600">{formatNumber(w.totalCases)}</p>
                    {w.newCases && w.newCases > 0 && (
                      <p className="text-xs text-yellow-600 mt-1">+{formatNumber(w.newCases)} new</p>
                    )}
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Active Cases</p>
                    <p className="text-lg font-bold text-green-600">{formatNumber(w.activeCases)}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Total Deaths</p>
                    <p className="text-lg font-bold text-red-600">{formatNumber(w.totalDeaths)}</p>
                    {w.newDeaths && w.newDeaths > 0 && (
                      <p className="text-xs text-red-600 mt-1">+{formatNumber(w.newDeaths)} new</p>
                    )}
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Total Recovered</p>
                    <p className="text-lg font-bold text-emerald-600">{formatNumber(w.totalRecovered)}</p>
                    {w.newRecovered && w.newRecovered > 0 && (
                      <p className="text-xs text-emerald-600 mt-1">+{formatNumber(w.newRecovered)} new</p>
                    )}
                  </div>
                </div>

                {/* Population and Additional Info */}
                <div className="mb-4 p-3 rounded-lg bg-gray-100 border-2 border-black">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600">Population</p>
                      <p className="text-sm font-medium text-gray-800">{formatNumber(w.population)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600">Case Rate</p>
                      <p className="text-sm font-medium text-gray-800">
                        {w.population && w.totalCases ? `${((w.totalCases / w.population) * 100).toFixed(2)}%` : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Button - Yellow Edit Button */}
                <div className="pt-4 border-t border-gray-300">
                  <button
                    onClick={() => {
                      setEditing(w.id);
                      setEditForm({ ...w });
                      setSaveError("");
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-500 hover:bg-yellow-600 border-2 border-black text-black font-medium transition-all duration-200 group"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span className="text-sm font-bold">Edit Data</span>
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
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border-2 border-black shadow-2xl">
        {/* Modal Header */}
        <div className="px-8 py-6 border-b-2 border-black bg-yellow-50 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-yellow-100 border-2 border-black">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900">Edit Worldometer Data</h4>
                <p className="text-gray-600">Update the statistics for this country</p>
              </div>
            </div>
            <button
              onClick={() => setEditing(null)}
              className="p-2 rounded-lg bg-gray-200 border-2 border-black hover:bg-gray-300 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Total Cases</label>
              <div className="relative">
                <NumberInput
                  value={editForm.totalCases}
                  onChange={(val) => setEditForm({ ...editForm, totalCases: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 border-black text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 border-2 border-black flex items-center justify-center">
                    <span className="text-blue-600 font-bold">TC</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Total Deaths</label>
              <div className="relative">
                <NumberInput
                  value={editForm.totalDeaths}
                  onChange={(val) => setEditForm({ ...editForm, totalDeaths: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 border-black text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-red-100 border-2 border-black flex items-center justify-center">
                    <span className="text-red-600 font-bold">TD</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Active Cases</label>
              <div className="relative">
                <NumberInput
                  value={editForm.activeCases}
                  onChange={(val) => setEditForm({ ...editForm, activeCases: val })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 border-black text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-green-100 border-2 border-black flex items-center justify-center">
                    <span className="text-green-600 font-bold">AC</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Region</label>
              <div className="relative">
                <input
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 border-black text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={editForm.region || ""}
                  onChange={(e) => setEditForm({ ...editForm, region: e.target.value })}
                  placeholder="Enter region"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 border-2 border-black flex items-center justify-center">
                    <span className="text-purple-600 font-bold">R</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {saveError && (
            <div className="mb-6 p-4 rounded-xl border-2 border-red-500 bg-red-100">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-red-700 font-medium">{saveError}</span>
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t-2 border-black">
            <button
              onClick={() => setEditing(null)}
              className="px-6 py-3.5 rounded-xl bg-gray-200 border-2 border-black text-gray-700 hover:bg-gray-300 font-medium transition-all duration-200"
            >
              Discard Changes
            </button>
            <button
              disabled={saving}
              onClick={async () => {
                setSaving(true);
                setSaveError("");
                try {
                  const res = await fetch(`${API_BASE}/worldometer/${editing}`, {
                    method: "PUT",
                    headers: {
                      "Content-Type": "application/json",
                      ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    },
                    credentials: "include",
                    body: JSON.stringify({ ...editForm, id: editing }),
                  });
                  const data = await parseJsonSafe(res, {});
                  if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
                  setRows((prev) => prev.map((row) => (row.id === editing ? data : row)));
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
                  <span>Save Changes</span>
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
