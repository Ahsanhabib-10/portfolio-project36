// src/app/page.tsx
"use client";

import React, { useState, useEffect } from "react";

// Strict TypeScript Interfaces
interface CitySector {
  id: string;
  name: string;
  gridLoad: string;
  trafficStatus: "nominal" | "congested" | "rerouted";
  avgSpeed: string;
  powerSource: "solar_reserve" | "fusion_grid" | "thermal_cell";
  activeAnomalies: number;
}

interface AnalyticsMetric {
  label: string;
  value: string;
  unit: string;
  trend: "decreasing" | "increasing" | "optimized";
  changeRate: string;
}

interface FutureMilestone {
  epoch: string;
  title: string;
  scope: string;
  status: "active_staging" | "simulated" | "pipeline";
}

export default function SmartCityGrid() {
  const [activeSector, setActiveSector] = useState<string>("SEC-01");
  const [isRequestModalOpen, setIsRequestModalOpen] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [trafficDensity, setTrafficDensity] = useState<number>(42);
  const [powerYield, setPowerYield] = useState<number>(842.15);
  
  // Hydration Fix: Handle time rendering cleanly on client mount
  const [mountedTime, setMountedTime] = useState<string>("");
  
  // Interactive Simulator Tab
  const [activeSimulatorTab, setActiveSimulatorTab] = useState<"traffic" | "energy" | "safety">("traffic");

  // Input states
  const [adminName, setAdminName] = useState<string>("");
  const [municipalityName, setMunicipalityName] = useState<string>("");
  const [interestScope, setInterestScope] = useState<string>("Traffic Optimization");

  // Simulated continuous sensor drift and real-time clock synchronization
  useEffect(() => {
    // Set initial client time immediately on mount
    setMountedTime(new Date().toLocaleTimeString());

    const driftInterval = setInterval(() => {
      setMountedTime(new Date().toLocaleTimeString());

      setTrafficDensity((prev) => {
        const drift = Math.floor((Math.random() - 0.5) * 4);
        return Math.max(10, Math.min(95, prev + drift));
      });

      setPowerYield((prev) => {
        const drift = (Math.random() - 0.5) * 2.5;
        return parseFloat(Math.max(500, Math.min(1200, prev + drift)).toFixed(2));
      });
    }, 1000);

    return () => clearInterval(driftInterval);
  }, []);

  const sectors: CitySector[] = [
    { id: "SEC-01", name: "Marina Core Link", gridLoad: "62%", trafficStatus: "nominal", avgSpeed: "52 km/h", powerSource: "fusion_grid", activeAnomalies: 0 },
    { id: "SEC-02", name: "Al-Hambra High-Density", gridLoad: "88%", trafficStatus: "congested", avgSpeed: "21 km/h", powerSource: "solar_reserve", activeAnomalies: 3 },
    { id: "SEC-03", name: "Sidi Boulevard Plaza", gridLoad: "41%", trafficStatus: "nominal", avgSpeed: "64 km/h", powerSource: "thermal_cell", activeAnomalies: 1 },
    { id: "SEC-04", name: "Eastern Industrial Sector", gridLoad: "91%", trafficStatus: "rerouted", avgSpeed: "38 km/h", powerSource: "fusion_grid", activeAnomalies: 4 }
  ];

  const futureMilestones: FutureMilestone[] = [
    { epoch: "PHASE I // 2027", title: "Kinetic Roadway Induction", scope: "Dynamic surface power coils charge electric public fleets during transit.", status: "active_staging" },
    { epoch: "PHASE II // 2028", title: "Predictive Atmospheric Cooling", scope: "Localized misting grids sync with thermal satellites to combat heat domes.", status: "simulated" },
    { epoch: "PHASE III // 2030", title: "Zero-Latency Drone Transit Corridors", scope: "Dedicated low-altitude logistics grids operating outside civilian flight lines.", status: "pipeline" }
  ];

  const metrics: AnalyticsMetric[] = [
    { label: "CO2 Emissions Baseline", value: "-34.8", unit: "% Daily Mean", trend: "decreasing", changeRate: "4.2% drop/mo" },
    { label: "Emergency Response Delta", value: "92", unit: "Seconds Avg", trend: "optimized", changeRate: "14s improvement" },
    { label: "Microgrid Efficiency Factor", value: "98.92", unit: "% Coherent Distribution", trend: "increasing", changeRate: "+0.18% peak" }
  ];

  const handleOpenRequest = () => {
    setFormSubmitted(false);
    setIsRequestModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setIsRequestModalOpen(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-[#E2E8F0] font-sans relative overflow-x-hidden selection:bg-[#00F0FF] selection:text-black">
      
      {/* ---------------- DEEP MIDNIGHT GRAPHIC OVERLAYS ---------------- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Geometric network lattice */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0D1B2E_1px,transparent_1px),linear-gradient(to_bottom,#0D1B2E_1px,transparent_1px)] bg-[size:50px_50px] opacity-60"></div>
        
        {/* Soft glowing ambient orbs */}
        <div className="absolute top-[15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#00F0FF]/5 blur-[130px]"></div>
        <div className="absolute top-[45%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#FFB300]/5 blur-[120px]"></div>
        
        {/* Simulated vector arterial light path */}
        <div className="absolute left-0 right-0 top-[40%] h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent"></div>
        <div className="absolute left-0 right-0 top-[70%] h-[1px] bg-gradient-to-r from-transparent via-[#FFB300]/20 to-transparent"></div>
      </div>

      {/* ---------------- MINIMALIST FIXED NAVIGATION ---------------- */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#050B14]/90 border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <span className="font-mono text-xs font-black tracking-[0.4em] text-white flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#00F0FF] inline-block rounded-full shadow-[0_0_8px_#00F0FF]"></span>
              SMART_CITY_GRID
            </span>
            <nav className="hidden lg:flex items-center gap-8 font-mono text-[10px] tracking-[0.2em] text-slate-500">
              <a href="#control" className="hover:text-white transition-colors">01 // AUTOMATED SYSTEMS</a>
              <a href="#simulator" className="hover:text-[#00F0FF] transition-colors">02 // GRID WORKBENCH</a>
              <a href="#vision" className="hover:text-[#FFB300] transition-colors">03 // ROADMAP</a>
            </nav>
          </div>
          <div>
            <button 
              onClick={handleOpenRequest}
              className="border border-[#00F0FF]/30 bg-transparent text-[#00F0FF] hover:bg-[#00F0FF] hover:text-black hover:border-[#00F0FF] px-5 py-2.5 font-mono text-[10px] tracking-widest uppercase transition-all duration-300"
            >
              INITIALIZE CONNECTION
            </button>
          </div>
        </div>
      </header>

      {/* ---------------- COMPREHENSIVE SPLIT-SCREEN HERO AREA ---------------- */}
      <section className="relative pt-32 pb-20 z-10 min-h-[90vh] flex flex-col justify-between max-w-7xl mx-auto px-6">
        <div className="w-full flex justify-between border-b border-white/5 pb-4 font-mono text-[9px] tracking-[0.25em] text-slate-500 uppercase">
          <span>COORDINATION CONSOLE active // NETWORK STATE: SECURE</span>
          <span>SYSTEM TIME: {mountedTime || "SYNCHRONIZING..."}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center my-auto py-10">
          
          {/* Left Column: Vision Statement */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-block border-l border-[#FFB300] pl-4 font-mono text-[10px] tracking-[0.3em] text-[#FFB300] uppercase">
              // URBAN INTELLIGENCE MATRIX
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.0] tracking-tight font-extrabold uppercase font-sans text-white">
              Cities That <br />
              Think Before <br />
              They <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-white">Act.</span>
            </h1>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400 max-w-xl leading-relaxed">
              // Deploying localized neuromorphic nodes to balance energy grids, coordinate autonomous fleets, and secure community resources instantly.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#control" 
                className="bg-[#00F0FF] text-black px-8 py-4 font-mono text-[11px] tracking-widest uppercase font-bold hover:bg-white transition-all"
              >
                DEPLOY MONITORING
              </a>
              <button 
                onClick={handleOpenRequest}
                className="border border-white/10 hover:border-[#FFB300] hover:text-[#FFB300] text-white px-8 py-4 font-mono text-[11px] tracking-widest uppercase transition-all"
              >
                REQUEST AUDIT
              </button>
            </div>
          </div>

          {/* Right Column: Live Data Counter Panel */}
          <div className="lg:col-span-5 relative">
            <div className="border border-white/5 bg-[#0A1220]/95 p-6 relative shadow-2xl">
              <div className="absolute top-0 right-0 w-[1px] h-20 bg-gradient-to-b from-[#00F0FF] to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-20 h-[1px] bg-gradient-to-r from-[#FFB300] to-transparent"></div>
              
              <div className="border-b border-white/5 pb-4 mb-6 flex justify-between items-center font-mono text-[9px]">
                <span className="text-slate-400 font-bold uppercase">// live_regional_telemetry.dll</span>
                <span className="text-emerald-400 animate-pulse">SYNC_OK</span>
              </div>

              {/* Grid Sector Selection System */}
              <div className="space-y-3">
                {sectors.map((sec) => (
                  <div 
                    key={sec.id}
                    onClick={() => setActiveSector(sec.id)}
                    className={`p-4 border transition-all duration-200 cursor-pointer ${
                      activeSector === sec.id 
                        ? "bg-[#111C30] border-[#00F0FF]" 
                        : "bg-transparent border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1 font-mono text-[10px] text-slate-500">
                      <span>{sec.id}</span>
                      <span className={`px-2 py-0.5 border text-[9px] uppercase ${
                        sec.trafficStatus === 'nominal' ? 'border-emerald-500/25 text-emerald-400' : 'border-rose-500/25 text-rose-400'
                      }`}>
                        {sec.trafficStatus}
                      </span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="font-mono text-[11px] text-white font-bold uppercase">{sec.name}</span>
                      <span className="font-mono text-xs text-[#FFB300] font-black">{sec.gridLoad} load</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        <div className="w-full flex justify-between items-end border-t border-white/5 pt-6 font-mono text-[10px] text-slate-500 uppercase">
          <span>ARCHITECTURE SCALE: METROPOLITAN INTERNET CORE</span>
          <span>STATION AZIMUTH LINK: ACTIVE</span>
        </div>
      </section>

      {/* ---------------- SECTION 01: AUTOMATED SYSTEMS ---------------- */}
      <section id="control" className="py-32 bg-[#080E1A] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-40">
          
          {/* Layer 1: AI Traffic Control */}
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-[10px] text-[#00F0FF] tracking-[0.4em] block uppercase font-bold">// SYSTEMS CORE //</span>
              <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
                AI TRAFFIC &amp; KINETIC MOBILITY
              </h2>
              <p className="font-mono text-xs text-slate-400 leading-relaxed uppercase">
                Synchronizing high-speed highway arterial routes automatically using millisecond sensors. Automated routing updates dynamically bypass construction matrices, cutting inner-loop transport delay times globally.
              </p>
              <div className="border-t border-white/5 pt-6 grid grid-cols-2 gap-4 font-mono text-[11px]">
                <div>
                  <span className="text-slate-500 block uppercase text-[9px]">Transit Latency</span>
                  <span className="text-white font-bold">&lt; 140s avg deviation</span>
                </div>
                <div>
                  <span className="text-slate-500 block uppercase text-[9px]">Route Adaptation</span>
                  <span className="text-[#FFB300] font-bold">100% automated core</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-white/10 p-2 bg-[#0D1524]">
                <img 
                  src="https://elements-resized.envatousercontent.com/elements-video-cover-images/4276f88a-a366-4ff4-9e54-2b5eca44fe27/video_preview/video_preview_0000.jpg?w=1200&h=630&cf_fit=crop&q=85&format=jpeg&s=238bdbbdc25824db1b34c1a04efdbda52d73c0b0062fdb41676ca3069c92cbc0" 
                  alt="City high-density night grid layout with glowing blue vehicle streams" 
                  className="w-full h-[400px] object-cover filter contrast-125 hover:saturate-150 transition-all duration-700"
                />
              </div>
            </div>
          </div>

          {/* Layer 2: Public Safety & Environmental Monitoring */}
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 lg:order-1 order-2">
              <div className="border border-white/10 p-6 bg-[#040811] relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#13243D_1px,transparent_1px),linear-gradient(to_bottom,#13243D_1px,transparent_1px)] bg-[size:25px_25px] opacity-40"></div>
                <div className="relative z-10 space-y-4 font-mono text-xs text-slate-400">
                  <div className="border-b border-white/5 pb-2 text-[10px] text-[#00F0FF] font-bold uppercase">
                    // PLATFORM DATA CONTROL SCHEMA_V4.exe
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/5 p-4 bg-[#070D18]">
                      <span className="text-[#FFB300] block text-[9px] mb-1">CONNECTED BUILDINGS</span>
                      <span>Smart heating and solar ventilation core structures communicating automatically with main power banks.</span>
                    </div>
                    <div className="border border-white/5 p-4 bg-[#070D18]">
                      <span className="text-[#00F0FF] block text-[9px] mb-1">ENVIRONMENTAL AUDITING</span>
                      <span>Particulate density and thermal indices checked dynamically down to individual streets.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:order-2 order-1 space-y-6">
              <span className="font-mono text-[10px] text-[#FFB300] tracking-[0.4em] block uppercase font-bold">// SAFETY GATEWAYS //</span>
              <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
                INTELLIGENT URBAN MONITORS
              </h2>
              <p className="font-mono text-xs text-slate-400 leading-relaxed uppercase">
                Using microgrid sensors and low-level emission tracking to maintain total atmospheric safety thresholds dynamically. Air quality triggers instant adaptive cooling grids across highly congested zones.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ---------------- SECTION 02: DYNAMIC GRID INTERACTIVE WORKBENCH ---------------- */}
      <section id="simulator" className="py-32 bg-[#050B14] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-[10px] text-[#FFB300] tracking-[0.4em] block uppercase font-bold mb-3">// 02 / GRID WORKBENCH</span>
            <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
              LIVE SYSTEM SIMULATION
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Nav Tabs */}
            <div className="lg:col-span-4 space-y-4">
              <button
                onClick={() => setActiveSimulatorTab("traffic")}
                className={`w-full p-6 text-left border transition-all duration-300 font-mono text-xs ${
                  activeSimulatorTab === "traffic"
                    ? "border-[#00F0FF] bg-[#0A1324]"
                    : "border-white/5 bg-transparent hover:border-white/10"
                }`}
              >
                <span className="text-slate-500 block text-[9px] mb-1">01 / MOBILITY STREAM</span>
                <span className="text-white font-bold block uppercase text-sm">TRAFFIC OPTIMIZATION AI</span>
              </button>

              <button
                onClick={() => setActiveSimulatorTab("energy")}
                className={`w-full p-6 text-left border transition-all duration-300 font-mono text-xs ${
                  activeSimulatorTab === "energy"
                    ? "border-[#00F0FF] bg-[#0A1324]"
                    : "border-white/5 bg-transparent hover:border-white/10"
                }`}
              >
                <span className="text-slate-500 block text-[9px] mb-1">02 / STORAGE CORE</span>
                <span className="text-white font-bold block uppercase text-sm">SMART ENERGY GRID</span>
              </button>

              <button
                onClick={() => setActiveSimulatorTab("safety")}
                className={`w-full p-6 text-left border transition-all duration-300 font-mono text-xs ${
                  activeSimulatorTab === "safety"
                    ? "border-[#00F0FF] bg-[#0A1324]"
                    : "border-white/5 bg-transparent hover:border-white/10"
                }`}
              >
                <span className="text-slate-500 block text-[9px] mb-1">03 / CRITICAL INCIDENTS</span>
                <span className="text-white font-bold block uppercase text-sm">PUBLIC SAFETY SYSTEMS</span>
              </button>
            </div>

            {/* Simulated Workbench Output */}
            <div className="lg:col-span-8 border border-white/10 p-8 bg-[#080E19] relative min-h-[320px] flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-[2px] h-20 bg-gradient-to-b from-[#00F0FF] to-transparent"></div>
              
              <div className="space-y-6">
                <span className="font-mono text-[#00F0FF] text-[10px] tracking-widest block uppercase">// LIVE SYSTEM TEST RIG</span>
                
                {activeSimulatorTab === "traffic" && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold uppercase text-white font-sans">Active Flow Stream Controls</h3>
                    <p className="font-mono text-xs text-slate-400 lowercase leading-relaxed max-w-xl">
                      Adjust active mock intersection signal triggers. This updates municipal transit latency parameters automatically based on local density.
                    </p>
                    <div className="pt-4 space-y-2">
                      <div className="flex justify-between font-mono text-xs text-slate-500 uppercase">
                        <span>Traffic Grid Load Density</span>
                        <span className="text-[#00F0FF]">{trafficDensity}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="10" 
                        max="95" 
                        value={trafficDensity}
                        onChange={(e) => setTrafficDensity(parseInt(e.target.value))}
                        className="w-full accent-[#00F0FF] bg-white/10 h-1"
                      />
                    </div>
                  </div>
                )}

                {activeSimulatorTab === "energy" && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold uppercase text-white font-sans">Dynamic Microgrid Yields</h3>
                    <p className="font-mono text-xs text-slate-400 lowercase leading-relaxed max-w-xl">
                      Tracking solar battery systems, fusion grids, and district storage capacity parameters dynamically.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-2 font-mono text-xs text-slate-400">
                      <div className="border border-white/5 p-4 bg-[#0A1324]">
                        <span className="text-slate-500 block text-[9px]">SOLAR GRID LEVEL</span>
                        <span className="text-white font-bold">{powerYield} MW/h</span>
                      </div>
                      <div className="border border-white/5 p-4 bg-[#0A1324]">
                        <span className="text-[#FFB300] block text-[9px]">FUSION SYNC STATE</span>
                        <span className="text-white font-bold">1.04 TWh operational</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeSimulatorTab === "safety" && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold uppercase text-white font-sans">Emergency Response Vectoring</h3>
                    <p className="font-mono text-xs text-slate-400 lowercase leading-relaxed max-w-xl">
                      Autonomous corridor prioritization routes response crews automatically to flagged event matrices.
                    </p>
                    <div className="pt-2 font-mono text-xs text-emerald-400">
                      <span>// Zero active high-level threat events cataloged across all active sectors.</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-white/5 pt-6 mt-8 flex justify-between font-mono text-[9px] text-slate-500 uppercase">
                <span>WND SYSTEM ID: GRID_CORE_v1.09</span>
                <span>STATUS INDICATOR: ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- DIGITAL TWIN GRAPHICAL DISPLAY ---------------- */}
      <section className="py-20 bg-[#080E1A] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <span className="font-mono text-[10px] tracking-[0.4em] text-slate-500 block mb-6 uppercase font-bold text-center">
            DISTRIBUTED GRAPHICAL INTERFACE OVERVIEW // URBAN ANALYTICS
          </span>
          <div className="border border-white/5 p-2 bg-[#050B14]">
            <img 
              src="https://cdn.dribbble.com/userupload/43376733/file/still-9d267de20d6c1baf8e708c327c227e5e.png" 
              alt="Interactive smart city digital twin dashboard layout tracking dynamic urban performance matrices" 
              className="w-full h-[450px] object-cover filter saturate-50 contrast-125"
            />
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 03: LIVE DATA METRICS ---------------- */}
      <section className="py-32 bg-[#080E1A] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-[10px] text-[#00F0FF] tracking-[0.4em] block uppercase font-bold mb-3">// 03 / METRIC SUITE</span>
            <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
              MUNICIPAL TELEMETRY
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {metrics.map((metric, idx) => (
              <div key={idx} className="bg-[#050B14] border border-white/5 p-8 flex flex-col justify-between min-h-[220px]">
                <div className="space-y-4">
                  <div className="flex justify-between items-center font-mono text-[10px] text-slate-500">
                    <span>SECTOR MODULE {idx + 1}</span>
                    <span className="uppercase text-[9px] px-2 py-0.5 border border-white/10 text-gray-400">Active telemetry</span>
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-mono">{metric.label}</h3>
                </div>

                <div className="pt-8 border-t border-white/5 flex justify-between items-baseline">
                  <span className="text-3xl font-extrabold text-white font-sans">{metric.value} <span className="text-xs text-slate-500">{metric.unit}</span></span>
                  <span className="font-mono text-xs text-[#00F0FF]">
                    {metric.changeRate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 04: FUTURE VISION ROADMAP ---------------- */}
      <section id="vision" className="py-32 bg-[#050B14] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="max-w-3xl mb-24">
            <span className="font-mono text-[10px] text-[#FFB300] tracking-[0.4em] block uppercase font-bold mb-3">
              // 04 / PHASE PLANS
            </span>
            <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight font-sans">
              PLANETARY ROADMAP
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {futureMilestones.map((item, idx) => (
              <div key={idx} className="bg-[#080E1A] border border-white/5 p-8 flex flex-col justify-between min-h-[300px]">
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-white/5 pb-4 font-mono text-[11px]">
                    <span className="text-[#00F0FF] font-bold">{item.epoch}</span>
                    <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 border border-white/10 text-slate-400">
                      {item.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white font-mono">{item.title}</h3>
                    <p className="font-mono text-[11px] text-slate-400 lowercase leading-relaxed">
                      {item.scope}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ---------------- SECTION 05: PARTNERS / ALLIANCES ---------------- */}
      <section className="py-24 bg-[#080E1A] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <span className="font-mono text-[10px] tracking-[0.4em] text-slate-500 block mb-12 text-center uppercase font-bold">
            VALIDATED SMART CITY COGNITIVE ALLIANCE PARTNERS
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
            {[
              "NEOM DIGITAL ENERGY",
              "GOOGLE SIDEWALK CORPS",
              "APPLE INFRASTRUCTURE",
              "TESLA DISTRICT POWER"
            ].map((partner, i) => (
              <div key={i} className="bg-[#050B14] py-10 px-6 flex items-center justify-center hover:bg-[#080E1A] transition-colors">
                <span className="font-mono font-bold text-[10px] tracking-[0.3em] text-slate-500 uppercase text-center">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 06: CONTACT INTERFACE ---------------- */}
      <section className="py-32 bg-[#050B14] border-t border-white/5 relative z-10">
        <div className="max-w-xl mx-auto px-6 text-center space-y-10">
          <div className="space-y-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.3em] text-[#FFB300] block uppercase">
              // SECURE ACCESS TERMINAL
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-white uppercase font-sans">CONNECT WITH MUNICIPAL GRID.</h2>
            <p className="font-mono text-[11px] text-slate-500 uppercase leading-relaxed max-w-sm mx-auto">
              // Coordinate secure urban deployments or adjust local grid configurations. Credentials requested dynamically.
            </p>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={handleOpenRequest}
              className="px-10 py-5 bg-[#00F0FF] text-black font-mono text-xs tracking-widest uppercase font-bold hover:bg-white transition-all duration-300 rounded-none shadow-lg"
            >
              INITIALIZE CONNECTION SPECIFICATIONS
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- SECURE REGISTRATION MODAL ---------------- */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="bg-[#080E1A] border border-[#00F0FF] p-8 max-w-lg w-full relative">
            <button 
              onClick={() => setIsRequestModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white font-mono text-xs"
            >
              [X] CLOSE
            </button>
            
            <div className="mb-6 border-b border-white/5 pb-4">
              <span className="font-mono text-[#00F0FF] text-[10px] tracking-widest uppercase block mb-1">INTERACTIVE INTAKE SEQUENCE</span>
              <h3 className="text-2xl font-black text-white uppercase font-sans">GRID INTERACTION KEY</h3>
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center space-y-4 font-mono text-xs">
                <span className="text-[#FFB300] block animate-pulse">TRANSMITTING SECURE PROTOCOLS...</span>
                <span className="text-slate-400 block uppercase">NODE REGISTRATION SUCCESSFUL. ROUTE SEGMENT SECURED.</span>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 font-mono text-xs">
                <div>
                  <label className="block text-slate-400 uppercase text-[9px] mb-2 tracking-wider">MUNICIPAL DEPLOYMENT IDENTIFIER</label>
                  <input 
                    type="text" 
                    value={municipalityName}
                    onChange={(e) => setMunicipalityName(e.target.value)}
                    required
                    placeholder="E.G. GIGA-METRO-PLAZA-11" 
                    className="w-full bg-[#050B14] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#00F0FF] text-white tracking-widest uppercase text-[11px]" 
                  />
                </div>

                <div>
                  <label className="block text-slate-400 uppercase text-[9px] mb-2 tracking-wider">ADMINISTRATIVE SIGN-KEY</label>
                  <input 
                    type="text" 
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    required
                    placeholder="E.G. CHIEF ENGINE CORE" 
                    className="w-full bg-[#050B14] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#FFB300] text-white tracking-widest uppercase text-[11px]" 
                  />
                </div>

                <div>
                  <label className="block text-slate-400 uppercase text-[9px] mb-2 tracking-wider">INTERACTION INTEREST MATRIX</label>
                  <select 
                    value={interestScope}
                    onChange={(e) => setInterestScope(e.target.value)}
                    className="w-full bg-[#050B14] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#00F0FF] text-white tracking-widest uppercase text-[11px]"
                  >
                    <option value="Traffic Optimization">Traffic Optimization</option>
                    <option value="Smart Energy Grid Sync">Smart Energy Grid Sync</option>
                    <option value="Public Safety Auditing">Public Safety Auditing</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full py-4 bg-[#00F0FF] text-black text-[10px] font-bold tracking-widest uppercase hover:bg-white transition-colors duration-300"
                  >
                    SUBMIT TO MUNICIPALITY ENGINE &rarr;
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ---------------- URBAN INTEL FOOTER ---------------- */}
      <footer className="bg-[#050B14] text-slate-500 py-24 border-t border-white/5 relative z-10 font-mono text-[11px]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <span className="text-sm font-black tracking-[0.4em] uppercase text-white">
              SMART_CITY_GRID
            </span>
            <p className="font-sans text-xs text-slate-500 font-light lowercase leading-relaxed">
              constructing dynamic grid optimization algorithms, secure response pipelines, and next-generation planetary urban blueprints.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// MOBILITY CHANNELS</h5>
            <ul className="space-y-2 text-slate-500 lowercase">
              <li><a href="#" className="hover:text-white transition-colors">// traffic signal sequencing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// dynamic street parking reserves</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// low altitude drone path corridors</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// CRITICAL SERVICES</h5>
            <ul className="space-y-2 text-slate-500 lowercase">
              <li><a href="#" className="hover:text-white transition-colors">// microgrid load distribution</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// ambient air quality arrays</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// safety hazard routing kernels</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// DEPLOYMENT HUBS</h5>
            <ul className="space-y-2 text-slate-500 lowercase">
              <li><a href="#" className="hover:text-white transition-colors">// neom line core link</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// sidney central test site</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// tokyo transit controller</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest text-slate-500 uppercase font-bold">
          <span>&copy; {new Date().getFullYear()} Smart City Grid Consortium. All grid sectors synchronized.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#FFB300] transition-colors">Safety Code Specification</a>
            <a href="#" className="hover:text-[#00F0FF] transition-colors">District Microgrid Protocols</a>
          </div>
        </div>
      </footer>
    </div>
  );
}