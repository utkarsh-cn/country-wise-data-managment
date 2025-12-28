import { useState } from "react";
import CountrySection from "../components/CountrySection";
import WorldometerSection from "../components/WorldometerSection";
import DayWiseSection from "../components/DayWiseSection";
import CovidDataSection from "../components/CovidDataSection";

export default function Dashboard({ token, onLogout }) {
  const [activeTab, setActiveTab] = useState("country");

  return (
<div className="space-y-8 p-4 bg-white">
  {/* Main Container */}
  <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-black">
    
    {/* Header Section */}
    <div className="text-center mb-10">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-red-600 to-red-700 mb-6 shadow-lg shadow-red-500/30 mx-auto border border-black">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      </div>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-3">
        COVID-19 Analytics Dashboard
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Comprehensive data visualization and monitoring platform for tracking global pandemic statistics
      </p>
    </div>

    {/* Divider */}
    <div className="relative my-8">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t-2 border-black"></div>
      </div>
      <div className="relative flex justify-center">
        <span className="px-4 bg-white text-red-600 text-sm font-bold">
          Data Navigation
        </span>
      </div>
    </div>

    {/* Navigation Tabs - Vertical Layout */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      {[
        { 
          id: "country", 
          label: "Country Data", 
          desc: "Nation-wise statistics and comparisons",
          icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        },
        { 
          id: "worldometer", 
          label: "Global Metrics", 
          desc: "Worldometer real-time statistics",
          icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        },
        { 
          id: "daywise", 
          label: "Time Analysis", 
          desc: "Daily trends and progression charts",
          icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        },
        { 
          id: "coviddata", 
          label: "API Explorer", 
          desc: "Raw data and API endpoints",
          icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        },
      ].map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 transform hover:-translate-y-1 ${
              active
                ? "border-red-600 bg-red-50 shadow-lg"
                : "border-gray-300 bg-gray-50 hover:border-red-400 hover:bg-red-50/30"
            }`}
          >
            {/* Active Indicator */}
            {active && (
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-600 flex items-center justify-center border border-black">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
            
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Icon */}
              <div className={`p-3 rounded-xl border ${
                active ? "bg-red-100 border-red-300" : "bg-white border-gray-300 group-hover:border-red-300"
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${
                  active ? "text-red-600" : "text-gray-600 group-hover:text-red-600"
                }`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                </svg>
              </div>
              
              {/* Content */}
              <div className="space-y-2">
                <h3 className={`text-xl font-bold ${
                  active ? "text-red-700" : "text-gray-800 group-hover:text-red-700"
                }`}>
                  {tab.label}
                </h3>
                <p className={`text-sm ${
                  active ? "text-red-600" : "text-gray-600 group-hover:text-red-600"
                }`}>
                  {tab.desc}
                </p>
              </div>
              
              {/* Status Badge */}
              <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
                active
                  ? "bg-red-600 text-white border-red-700"
                  : "bg-gray-200 text-gray-700 border-gray-400 group-hover:bg-red-100 group-hover:text-red-700 group-hover:border-red-400"
              }`}>
                {active ? "Active View" : "Click to View"}
              </div>
            </div>
          </button>
        );
      })}
    </div>

    {/* Current Selection & Controls */}
    <div className="bg-red-50 rounded-2xl p-6 border-2 border-black mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${
              activeTab === "country" ? "bg-green-600 animate-pulse" :
              activeTab === "worldometer" ? "bg-blue-600" :
              activeTab === "daywise" ? "bg-amber-600" :
              "bg-purple-600"
            }`}></div>
            <h3 className="text-xl font-bold text-gray-900">
              Selected: <span className="text-red-600">
                {activeTab === "country" && "Country Data Analysis"}
                {activeTab === "worldometer" && "Global Statistics Dashboard"}
                {activeTab === "daywise" && "Temporal Trend Analysis"}
                {activeTab === "coviddata" && "API Data Explorer"}
              </span>
            </h3>
          </div>
          <p className="text-gray-600">
            Interactive visualization panel with real-time data processing
          </p>
        </div>
        
        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="group flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition-all duration-300 shadow-lg transform hover:-translate-y-0.5 border-2 border-black"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Exit Dashboard</span>
        </button>
      </div>
    </div>

    {/* Main Content Area */}
    <div className="relative rounded-2xl overflow-hidden border-2 border-black bg-white shadow-inner">
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-transparent to-red-50"></div>
      
      {/* Content Header */}
      <div className="relative p-6 border-b-2 border-black bg-red-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 rounded-lg bg-red-100 border border-red-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Data Visualization</h2>
              <p className="text-gray-600">Powered by real-time COVID-19 data APIs</p>
            </div>
          </div>
          <div className="text-sm text-gray-700 bg-red-100 px-4 py-2 rounded-lg border-2 border-black">
            Auto-refresh: <span className="text-red-600 font-bold">30s</span>
          </div>
        </div>
      </div>
      
      {/* Dynamic Content */}
      <div className="relative p-6">
        {activeTab === "country" && <CountrySection token={token} />}
        {activeTab === "worldometer" && <WorldometerSection token={token} />}
        {activeTab === "daywise" && <DayWiseSection token={token} />}
        {activeTab === "coviddata" && <CovidDataSection />}
      </div>
    </div>
  </div>
</div>
  );
}
