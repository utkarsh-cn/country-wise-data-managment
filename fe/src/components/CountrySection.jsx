import { useEffect, useMemo, useState } from "react";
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

export default function CountrySection({ token }) {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError("");
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/countries`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          credentials: "include",
        });
        const data = await parseJsonSafe(res, []);
        if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
        setCountries(data);
      } catch (err) {
        setError(err.message || "Failed to load countries");
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim().toLowerCase()), 300);
    return () => clearTimeout(t);
  }, [search]);

  const filteredCountries = useMemo(() => {
    if (!debouncedSearch) return countries;
    return countries.filter((c) => (c.countryRegion || "").toLowerCase().startsWith(debouncedSearch));
  }, [countries, debouncedSearch]);

  const totals = useMemo(
    () =>
      filteredCountries.reduce(
        (acc, c) => {
          acc.confirmed += c.confirmed || 0;
          acc.active += c.active || 0;
          acc.deaths += c.deaths || 0;
          acc.recovered += c.recovered || 0;
          return acc;
        },
        { confirmed: 0, active: 0, deaths: 0, recovered: 0 }
      ),
    [filteredCountries]
  );

  const totalRecovered = totals.confirmed - (totals.active + totals.deaths);

  if (loading) return <div className="text-sm text-slate-300">Loading countries...</div>;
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
                <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg border border-black">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">COVID-19 <span className="text-red-600">Dashboard</span></h1>
                <p className="text-gray-600">Real-time global pandemic statistics and monitoring</p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-96">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-2 border-black text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Search country name or region..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <span className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded border border-black">{filteredCountries.length} countries</span>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-xl bg-red-50 border-2 border-black mb-6">
          <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-gray-700">
              <span className="font-bold">Color Coding:</span> 
              <span className="mx-2 text-red-600">●</span> Fatality Rate &gt;10% 
              <span className="mx-2 text-green-600">●</span> Fatality Rate &lt;0.5% 
              <span className="ml-4">Click Edit button to modify country data</span>
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Cards - New Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { 
            label: "Confirmed Cases", 
            value: totals.confirmed, 
            color: "blue",
            icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
            trend: "+2.3%"
          },
          { 
            label: "Active Cases", 
            value: totals.active, 
            color: "green",
            icon: "M13 10V3L4 14h7v7l9-11h-7z",
            trend: "-1.5%"
          },
          { 
            label: "Total Deaths", 
            value: totals.deaths, 
            color: "red",
            icon: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
            trend: "+0.8%"
          },
          { 
            label: "Recovered", 
            value: totalRecovered, 
            color: "emerald",
            icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
            trend: "+3.2%"
          },
        ].map((stat, index) => (
          <div key={index} className={`group relative overflow-hidden rounded-2xl border-2 ${
            stat.color === 'blue' ? 'border-blue-400 bg-blue-50' :
            stat.color === 'green' ? 'border-green-400 bg-green-50' :
            stat.color === 'red' ? 'border-red-400 bg-red-50' :
            'border-emerald-400 bg-emerald-50'
          } p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}>
            <div className="absolute top-4 right-4">
              <div className={`w-12 h-12 rounded-xl border border-black ${
                stat.color === 'blue' ? 'bg-blue-100' :
                stat.color === 'green' ? 'bg-green-100' :
                stat.color === 'red' ? 'bg-red-100' :
                'bg-emerald-100'
              } flex items-center justify-center`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'green' ? 'text-green-600' :
                  stat.color === 'red' ? 'text-red-600' :
                  'text-emerald-600'
                }`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                </svg>
              </div>
            </div>
            
            <div className="mb-2">
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">{stat.label}</p>
            </div>
            
            <div className="flex items-end justify-between">
              <div>
                <p className={`text-3xl font-bold ${
                  stat.color === 'blue' ? 'text-blue-700' :
                  stat.color === 'green' ? 'text-green-700' :
                  stat.color === 'red' ? 'text-red-700' :
                  'text-emerald-700'
                }`}>
                  {formatNumber(stat.value)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded-full border ${
                    stat.trend.startsWith('+') 
                      ? 'bg-green-100 text-green-700 border-green-300' 
                      : 'bg-red-100 text-red-700 border-red-300'
                  }`}>
                    {stat.trend}
                  </span>
                  <span className="text-xs text-gray-500">from yesterday</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-300">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Global Total</span>
                <span className="text-gray-500">Updated: Today</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Countries Data Section - Card Grid Layout */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Country Statistics</h2>
            <p className="text-gray-600">Click on a country card to view details</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-gray-100 border-2 border-black">
              <span className="text-sm font-medium text-gray-700">
                Showing <span className="text-red-600 font-bold">{filteredCountries.length}</span> of {countries.length} countries
              </span>
            </div>
          </div>
        </div>

        {/* Country Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCountries.map((c) => {
            const confirmed = c.confirmed || 0;
            const deaths = c.deaths || 0;
            const active = c.active || 0;
            const recoveredCalc = Math.max(0, confirmed - (active + deaths));
            const fatalityRate = confirmed > 0 ? deaths / confirmed : 0;
            
            const cardStyle = fatalityRate > 0.1 
              ? "border-red-500 bg-red-50" 
              : fatalityRate < 0.005 
              ? "border-green-500 bg-green-50" 
              : "border-gray-300 bg-gray-50";

            return (
              <div 
                key={c.countryRegion} 
                className={`group relative rounded-2xl border-2 ${cardStyle} p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}
              >
                {/* Country Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-200 border border-black flex items-center justify-center">
                      <span className="text-lg font-bold text-red-600">
                        {c.countryRegion.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{c.countryRegion}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full border ${
                          fatalityRate > 0.1 
                            ? 'bg-red-100 text-red-700 border-red-300' 
                            : fatalityRate < 0.005 
                            ? 'bg-green-100 text-green-700 border-green-300' 
                            : 'bg-gray-200 text-gray-700 border-gray-400'
                        }`}>
                          {(fatalityRate * 100).toFixed(2)}% fatality
                        </span>
                        <span className="text-xs text-gray-500">{c.whoRegion || "Global"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Confirmed</p>
                    <p className="text-lg font-bold text-blue-600">{formatNumber(confirmed)}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Active</p>
                    <p className="text-lg font-bold text-green-600">{formatNumber(active)}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Recovered</p>
                    <p className="text-lg font-bold text-emerald-600">{formatNumber(recoveredCalc)}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border-2 border-black">
                    <p className="text-xs text-gray-600 mb-1">Deaths</p>
                    <p className="text-lg font-bold text-red-600">{formatNumber(deaths)}</p>
                  </div>
                </div>

                {/* Action Button - Yellow Edit Button */}
                <div className="pt-4 border-t border-gray-300">
                  <button
                    onClick={() => {
                      setEditing(c.countryRegion);
                      setEditForm({ ...c });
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
{/* Edit Modal */}
{editing && (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-md">
    <div className="relative w-full max-w-2xl bg-gray-900 rounded-3xl border-2 border-black shadow-2xl">
      {/* Modal Header */}
      <div className="px-8 py-6 border-b-2 border-black bg-red-700 rounded-t-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-yellow-500 border-2 border-black">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-white">Edit Data for <span className="text-yellow-300">{editing}</span></h4>
              <p className="text-gray-200">Update the statistics for this country</p>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Confirmed Cases</label>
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
            <label className="text-sm font-medium text-white">Active Cases</label>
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
            <label className="text-sm font-medium text-white">WHO Region</label>
            <div className="relative">
              <input
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-800 border-2 border-purple-500 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={editForm.whoRegion || ""}
                onChange={(e) => setEditForm({ ...editForm, whoRegion: e.target.value })}
                placeholder="Enter region"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <div className="w-8 h-8 rounded-lg bg-purple-600 border-2 border-black flex items-center justify-center">
                  <span className="text-white font-bold">R</span>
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
                const res = await fetch(`${API_BASE}/countries/${editing}`, {
                  method: "PUT",
                  headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                  },
                  credentials: "include",
                  body: JSON.stringify({ ...editForm, countryRegion: editing }),
                });
                const data = await parseJsonSafe(res, {});
                if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
                setCountries((prev) =>
                  prev.map((c) => (c.countryRegion === editing ? data : c))
                );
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
