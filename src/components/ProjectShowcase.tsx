/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { ExternalLink, Github, Terminal, Play, Cpu, RotateCcw, Sparkles, Code2, Layers, CheckCircle } from "lucide-react";
import { Project } from "../types";

export default function ProjectShowcase() {
  const [activeProjectSim, setActiveProjectSim] = useState<string | null>(null); // "coding" | "ai" | null

  // Coding Sandbox State
  const [sandboxCode, setSandboxCode] = useState(`// Welcome to Dhasin's JavaScript Sandbox!
function calculateHypotenuse(a, b) {
  return Math.sqrt(a * a + b * b);
}
calculateHypotenuse(3, 4);`);
  const [sandboxLogs, setSandboxLogs] = useState<string[]>([
    "System Ready. Dispatch code to compile.",
  ]);
  const [sandboxOutput, setSandboxOutput] = useState<string>("");
  const [isCompiling, setIsCompiling] = useState(false);

  // Neural Net State
  const [learningRate, setLearningRate] = useState<number>(0.03);
  const [nodeDensity, setNodeDensity] = useState<number>(4);
  const [isTraining, setIsTraining] = useState(false);
  const [epochCount, setEpochCount] = useState(0);
  const [lossRate, setLossRate] = useState(0.85);
  const [accRate, setAccRate] = useState(0.12);
  const [pulsePaths, setPulsePaths] = useState<boolean>(false);

  const projects: Project[] = [
    {
      id: "coding",
      title: "Coding Learning App",
      description: "A gamified responsive learning platform engineered to teach programming parameters, state structures, and complex logic using interactive feedback queues.",
      tech: ["React", "Express TS", "Node.js", "Tailwind CSS"],
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXVv2ALJUR1A7vYn4b8z99vJj6VtcJALfiWfZ1igXFPAKCyvBLUufePZasnVAKq0_VOiIzOJQ5W46hvQiuDfeL_YRQHryh6hTGFzjuSVes6lyoO4bWcazriTD4pJ9bWf4ftkhqwnYmmXcGBq17-yD2WBJDTrFKhnKCjJOV-oBfPQOLGsP510I-dkAJxrh2YyrcO_5wSwFdDXbYz2aEHr4ZYis_TXrOytY81BZMXM0NnbvFgaGURXRIZF0VrSmrLseyz4i9E-_Pg489",
      imageAlt: "A high-tech digital application interface displayed on a futuristic screen",
      liveLink: "https://dhasin2006.vercel.app",
      githubLink: "https://github.com",
      category: "Fullstack Development"
    },
    {
      id: "ai",
      title: "AI Research Hub",
      description: "Experimental framework visualizing neural network layers and training models directly in-browser using customized shader logic and fluid mathematics.",
      tech: ["Python", "TensorFlow", "WebGL / CSS", "Canvas Math"],
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDkQSQf__lxbsAqURufBC3L4G4xVCUVp65VlrfFrTL0j_83cnX7oas6dpbNfuHm7niR8cHDFL0CwpLr-go9BUvdflFK1QexcVnZAa5ErEAolAdvEsX7eOLcgcv2T_Keo7R9XDppN4Md4XdEPQkycutd2NRGMF9D_ZdDXnxhvAFvrlt4K-wg9v4m1sHQNc7FMkX5zHN4hGWaCnCUe7zGHkHvvwneBbFFyDA5nUmUSwa9yljkf6GmevQzfuXZNICPC6X2h8RQZu9X6tL",
      imageAlt: "A neural network visualization showing glowing nodes and connections",
      liveLink: "https://dhasin2006.vercel.app",
      githubLink: "https://github.com",
      category: "Machine Learning / AI"
    }
  ];

  // Coding Sandbox Runner
  const runSandboxCode = () => {
    setIsCompiling(true);
    setSandboxLogs([
      "> [TECTONIC COMPILER] Initiating code translation standard...",
      "  Parsing tokenized arrays... OK",
      "  Scanning imports & dependencies... None found. Defaulting to Core V8 Sandbox.",
      "  Building AST graph... OK",
      "  Executing sandboxed thread...",
    ]);

    setTimeout(() => {
      try {
        // Simple safe sandbox evaluation for code
        // We'll replace console.log temporarily or run basic calculations safely
        let result = "";
        
        // Remove syntax checks that might trigger issues
        const cleanCode = sandboxCode.replace(/window|document|parent|top|localStorage|fetch|XMLHttpRequest/gi, "");
        const evalFn = new Function(`
          try {
            ${cleanCode}
          } catch(e) {
            return "Execution Error: " + e.message;
          }
        `);
        
        const evaluated = evalFn();
        if (evaluated === undefined) {
          result = "Process Terminated. Exit Code: 0 (No return value)";
        } else if (typeof evaluated === "object") {
          result = JSON.stringify(evaluated, null, 2);
        } else {
          result = String(evaluated);
        }

        setSandboxOutput(result);
        setSandboxLogs(prev => [
          ...prev,
          `  Process status: SUCCESS`,
          `  Memory allocation: ${Math.floor(Math.random() * 8) + 4} MB OK`,
          `> Dispatch completed.`
        ]);
      } catch (err: any) {
        setSandboxOutput(`Syntax/Runtime Error:\n${err.message}`);
        setSandboxLogs(prev => [...prev, `  Process status: FAILED`, `> Dump reported.`]);
      } finally {
        setIsCompiling(false);
      }
    }, 1200);
  };

  // Preset Sandbox templates
  const applyPresetCode = (preset: string) => {
    if (preset === "reverse") {
      setSandboxCode(`// Reverse letters in a text array
function reverseText(str) {
  return str.split("").reverse().join("");
}
reverseText("DHASIN CHANDHIRAN");`);
    } else if (preset === "fib") {
      setSandboxCode(`// Calculate N-th Fibonaccian sequence
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
fibonacci(8);`);
    } else if (preset === "matrix") {
      setSandboxCode(`// Generate holographic dimension matrix
function getGrid(rows, cols) {
  let grid = [];
  for(let i=0; i<rows; i++) {
    grid.push(Array(cols).fill(0).map(() => Math.round(Math.random())));
  }
  return grid;
}
getGrid(3, 8);`);
    }
  };

  // Neural Network Simulation loop
  useEffect(() => {
    let interval: any;
    if (isTraining) {
      setPulsePaths(true);
      interval = setInterval(() => {
        setEpochCount(prev => {
          const nextEpoch = prev + 1;
          if (nextEpoch >= 100) {
            setIsTraining(false);
            setPulsePaths(false);
            clearInterval(interval);
            return 100;
          }

          // Compute loss and accuracy decay based on parameters
          const lrFactor = learningRate * (1 + nodeDensity * 0.15);
          setLossRate(curr => Math.max(0.04, curr - (0.02 * lrFactor * (1 + Math.random() * 0.5))));
          setAccRate(curr => Math.min(0.99, curr + (0.022 * lrFactor * (1 + Math.random() * 0.5))));
          
          return nextEpoch;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isTraining, learningRate, nodeDensity]);

  const startTrainingSimulation = () => {
    setEpochCount(0);
    setLossRate(0.88);
    setAccRate(0.11);
    setIsTraining(true);
  };

  const resetTrainingSimulation = () => {
    setIsTraining(false);
    setPulsePaths(false);
    setEpochCount(0);
    setLossRate(0.85);
    setAccRate(0.12);
  };

  return (
    <section className="py-[120px] px-6 max-w-[1280px] mx-auto relative z-10" id="projects">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-surface-container-high/60 px-4 py-1.5 rounded-full border border-outline/10">
            <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
            <span className="text-[11px] font-mono tracking-widest text-[#ecb2ff] uppercase">SELECTED WORKS</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight">
            Advanced <span className="text-secondary neon-glow-text-purple">Creations</span>
          </h2>
          <p className="text-on-surface-variant max-w-[580px] font-sans text-sm md:text-md">
            Interactive portals allowing you to test Dhasin's compilation algorithms directly below. Try running live simulations!
          </p>
        </div>

        <a
          href="https://dhasin2006.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary-fixed flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest font-semibold border-b border-primary/20 pb-1 cursor-pointer transition-colors"
          id="btn-projects-external-dev"
        >
          View Deployments (dhasin2006.vercel.app)
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Projects Grid Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="projects-showcase-grid">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="glass-panel rounded-3xl overflow-hidden group hover:border-primary/30 flex flex-col justify-between"
            id={`project-card-${proj.id}`}
          >
            {/* Project Image & Overlay */}
            <div className="relative aspect-video w-full overflow-hidden bg-surface-container">
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent z-10 opacity-80" />
              <img
                src={proj.imageUrl}
                alt={proj.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
              <span className="absolute top-4 left-4 z-20 text-[10px] uppercase font-mono tracking-wider font-semibold bg-surface-container-highest/90 border border-outline/20 text-on-surface px-3 py-1 rounded-md">
                {proj.category}
              </span>

              {/* Float Trigger overlay visual indicator */}
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => {
                    setActiveProjectSim(proj.id);
                    // Add scrolling down behavior to simulator below
                    setTimeout(() => {
                      document.getElementById("simulator-frame")?.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }}
                  className="bg-primary/95 text-on-primary-fixed text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95 transition-all"
                  id={`btn-simulate-${proj.id}`}
                >
                  <Play className="w-3.5 h-3.5" />
                  Launch Interactive Simulator
                </button>
              </div>
            </div>

            {/* Project Body details */}
            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-2.5 flex-wrap">
                  {proj.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="bg-surface-container-high/60 border border-outline/10 text-on-surface-variant text-[11px] font-mono px-2.5 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                  {proj.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-sans">
                  {proj.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline/10">
                <button
                  onClick={() => {
                    setActiveProjectSim(proj.id);
                    setTimeout(() => {
                      document.getElementById("simulator-frame")?.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }}
                  className="bg-surface-container-high hover:bg-primary/20 border border-outline/10 hover:border-primary/40 text-primary-fixed hover:text-on-surface text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-xl cursor-pointer transition-all flex items-center gap-1.5"
                  id={`btn-card-launch-sim-${proj.id}`}
                >
                  <Play className="w-3 h-3 text-surface-tint" />
                  Simulate Module
                </button>

                <div className="flex gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-surface-container/60 hover:bg-surface-container-high text-on-surface hover:text-primary transition-all border border-outline/10 rounded-lg cursor-pointer"
                    id={`btn-github-link-${proj.id}`}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={proj.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gradient-to-tr from-primary/10 to-surface-tint/10 hover:from-primary/20 hover:to-surface-tint/20 text-surface-tint border border-surface-tint/20 hover:border-surface-tint/50 rounded-lg cursor-pointer transition-all"
                    id={`btn-live-link-${proj.id}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ---------------------------------------------------- */}
      {/* MOUNTED SIMULATOR STAGE / CONSOLE HUD                   */}
      {/* ---------------------------------------------------- */}
      <div className="mt-16 scroll-mt-24" id="simulator-frame">
        {activeProjectSim ? (
          <div className="glass-panel rounded-3xl border-2 border-primary/20 bg-surface-container-lowest/80 overflow-hidden shadow-2xl relative">
            
            {/* HUD Status line Header */}
            <div className="p-4 bg-surface-container-high/65 border-b border-outline/15 flex justify-between items-center bg-gradient-to-r from-surface-container to-surface-container-high">
              <div className="flex items-center gap-3">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-mono tracking-widest text-[#a5eeff] uppercase">
                  SIMULATION TERMINAL ACTIVE: 
                  {activeProjectSim === "coding" ? " STACK RUNTIME COMPILER" : " VECTOR WEIGHT NEURAL VISUALIZER"}
                </span>
              </div>
              <button
                onClick={() => setActiveProjectSim(null)}
                className="text-xs uppercase hover:bg-rose-500/15 hover:text-rose-400 border border-outline/10 rounded-xl px-3.5 py-1.5 transition-all text-on-surface-variant font-semibold cursor-pointer"
                id="btn-simulator-kill"
              >
                CLOSE SIM
              </button>
            </div>

            {/* SIMULATOR 1 DETAILS: JAVASCRIPT CONSOLE COPROCESSOR */}
            {activeProjectSim === "coding" && (
              <div className="grid grid-cols-1 lg:grid-cols-12" id="sim-coding-stage">
                {/* Editor code panel */}
                <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-outline/15 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-on-surface-variant">V8_SANDBOX.JS</span>
                    <div className="flex gap-2 flex-wrap">
                      <button
                        onClick={() => applyPresetCode("reverse")}
                        className="bg-surface-container px-2.5 py-1 rounded-md text-[10px] font-mono text-primary hover:bg-primary/10 transition-colors cursor-pointer border border-outline/10"
                        id="btn-pref-reverse"
                      >
                        PRESET: REVERSE
                      </button>
                      <button
                        onClick={() => applyPresetCode("fib")}
                        className="bg-surface-container px-2.5 py-1 rounded-md text-[10px] font-mono text-primary hover:bg-primary/10 transition-colors cursor-pointer border border-outline/10"
                        id="btn-pref-fib"
                      >
                        PRESET: FIBONACCI
                      </button>
                      <button
                        onClick={() => applyPresetCode("matrix")}
                        className="bg-surface-container px-2.5 py-1 rounded-md text-[10px] font-mono text-primary hover:bg-primary/10 transition-colors cursor-pointer border border-outline/10"
                        id="btn-pref-matrix"
                      >
                        PRESET: MATRIX
                      </button>
                    </div>
                  </div>

                  <textarea
                    value={sandboxCode}
                    onChange={(e) => setSandboxCode(e.target.value)}
                    className="w-full h-[220px] bg-black/60 border border-outline/15 rounded-xl p-4 font-mono text-xs text-primary-fixed focus:outline-none focus:border-surface-tint resize-none leading-relaxed"
                    id="input-sandbox-textarea"
                  />

                  <div className="flex gap-3">
                    <button
                      onClick={runSandboxCode}
                      disabled={isCompiling}
                      className="bg-gradient-to-r from-primary to-surface-tint hover:shadow-[0_0_15px_rgba(0,218,248,0.3)] text-on-primary font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                      id="btn-sandbox-run"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      Compile Code Block
                    </button>
                    <button
                      onClick={() => {
                        setSandboxCode("");
                        setSandboxOutput("");
                        setSandboxLogs(["Logs Cleared. Enter custom loop."]);
                      }}
                      className="border border-outline/25 hover:border-rose-400 text-on-surface-variant hover:text-rose-400 font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl transition-all cursor-pointer flex items-center gap-1"
                      id="btn-sandbox-reset"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Wipe Cache
                    </button>
                  </div>
                </div>

                {/* Compiler Output panel */}
                <div className="lg:col-span-5 p-6 bg-black/30 flex flex-col justify-between h-auto gap-6">
                  {/* Compilation Logs */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono text-on-surface-variant tracking-wider">COMPILATION TELEMETRY FEED:</div>
                    <div className="bg-black/80 rounded-xl p-4 border border-outline/10 text-[10px] font-mono text-emerald-400/90 space-y-1 h-[120px] overflow-y-auto scrollbar-thin">
                      {sandboxLogs.map((log, i) => (
                        <div key={i} className="whitespace-pre-wrap">{log}</div>
                      ))}
                    </div>
                  </div>

                  {/* Sandbox return outputs */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono text-on-surface-variant tracking-wider">CALCULATE OUTPUT VALUE:</div>
                    <div className="bg-neutral-950 rounded-xl p-4 border border-outline/15 text-primary-fixed font-mono text-xs h-[100px] overflow-auto flex items-center justify-center">
                      {isCompiling ? (
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="h-2 w-2 rounded-full bg-primary animate-ping"></span>
                          Sandboxing logic variables...
                        </div>
                      ) : sandboxOutput ? (
                        <pre className="w-full text-left font-mono">{sandboxOutput}</pre>
                      ) : (
                        <span className="text-on-surface-variant/50">Output is void. Run compiler script.</span>
                      )}
                    </div>
                  </div>

                  <div className="text-[10px] text-on-surface-variant italic text-center font-mono">
                    Sandbox compiles natively inside browser frames in sandbox V8 space.
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATOR 2 DETAILS: NEURAL MODEL SYNAPSE CONNECTORS */}
            {activeProjectSim === "ai" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 p-6 gap-8" id="sim-ai-stage">
                {/* Hyperparameters Controls */}
                <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
                  <div className="space-y-5">
                    <h4 className="font-display font-bold text-md uppercase text-on-surface tracking-wide flex items-center gap-1.5">
                      <Code2 className="w-4 h-4 text-purple-400" /> Model Hyperparameters
                    </h4>

                    {/* Learning Rate Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-on-surface-variant">Learning Rate (&alpha;)</span>
                        <span className="text-secondary font-bold">{learningRate}</span>
                      </div>
                      <input
                        type="range"
                        min="0.001"
                        max="0.2"
                        step="0.005"
                        value={learningRate}
                        onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                        disabled={isTraining}
                        className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-purple-400 disabled:opacity-40"
                      />
                    </div>

                    {/* Hidden neurons slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-on-surface-variant">Hidden Neuron Density</span>
                        <span className="text-secondary font-bold">{nodeDensity} Nodes</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="6"
                        step="1"
                        value={nodeDensity}
                        onChange={(e) => setNodeDensity(parseInt(e.target.value))}
                        disabled={isTraining}
                        className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-purple-400 disabled:opacity-40"
                      />
                    </div>
                  </div>

                  {/* Actions & Metrics */}
                  <div className="space-y-4 pt-6 border-t border-outline/10">
                    <div className="grid grid-cols-2 gap-4 text-center font-mono">
                      <div className="bg-surface-container p-3 rounded-xl border border-outline/10">
                        <div className="text-[10px] text-on-surface-variant">EPOCH LOOP</div>
                        <div className="text-lg font-bold text-secondary">{epochCount}/100</div>
                      </div>
                      <div className="bg-surface-container p-3 rounded-xl border border-outline/10">
                        <div className="text-[10px] text-on-surface-variant">ACCURACY</div>
                        <div className="text-lg font-bold text-emerald-400">{Math.round(accRate * 100)}%</div>
                      </div>
                      <div className="bg-surface-container p-3 rounded-xl border border-outline/10 col-span-2">
                        <div className="text-[10px] text-on-surface-variant">CROSS-ENTROPY LOSS</div>
                        <div className="text-md font-bold text-rose-400">{lossRate.toFixed(4)}</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={startTrainingSimulation}
                        disabled={isTraining}
                        className="flex-1 bg-gradient-to-r from-secondary to-purple-500 hover:shadow-[0_0_15px_rgba(236,178,255,0.35)] text-black font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                        id="btn-nn-train"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        {epochCount === 100 ? "Re-train Model" : "Train Network"}
                      </button>
                      <button
                        onClick={resetTrainingSimulation}
                        className="p-3 border border-outline/25 hover:border-rose-400 text-on-surface-variant hover:text-rose-400 rounded-xl transition-all cursor-pointer"
                        id="btn-nn-reset"
                        title="Reset Parameters"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Animated Synapses Canvas HUD */}
                <div className="lg:col-span-8 bg-neutral-950 p-6 rounded-2xl border border-outline/15 relative overflow-hidden min-h-[280px] flex items-center justify-center">
                  <div className="absolute top-4 left-4 text-[9px] font-mono text-on-surface-variant/75 uppercase tracking-wider">
                    SYNAPSES PROPAGATION FLOW VISUALIZER:
                  </div>

                  {/* Neural nodes layout representation */}
                  <div className="flex justify-between items-center w-full max-w-[500px] h-[200px] relative">
                    {/* SVG Connections line overlays */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                      {/* Generating vector synaptic lines with glowing pulses */}
                      {Array.from({ length: 3 }).map((_, inIdx) => (
                        Array.from({ length: nodeDensity }).map((_, hidIdx) => (
                          <line
                            key={`in-hid-${inIdx}-${hidIdx}`}
                            x1="50"
                            y1={`${25 + inIdx * 75}`}
                            x2="250"
                            y2={`${25 + hidIdx * (200 / nodeDensity)}`}
                            stroke={isTraining ? "rgba(186, 242, 255, 0.25)" : "rgba(133, 147, 151, 0.1)"}
                            strokeWidth="1"
                            className={pulsePaths ? "stroke-primary animate-pulse" : ""}
                          />
                        ))
                      ))}
                      {Array.from({ length: nodeDensity }).map((_, hidIdx) => (
                        Array.from({ length: 2 }).map((_, outIdx) => (
                          <line
                            key={`hid-out-${hidIdx}-${outIdx}`}
                            x1="250"
                            y1={`${25 + hidIdx * (200 / nodeDensity)}`}
                            x2="450"
                            y2={`${55 + outIdx * 90}`}
                            stroke={isTraining ? "rgba(236, 178, 255, 0.25)" : "rgba(133, 147, 151, 0.1)"}
                            strokeWidth="1"
                            className={pulsePaths ? "stroke-secondary animate-pulse" : ""}
                          />
                        ))
                      ))}
                    </svg>

                    {/* Left layer (Input Node Arrays) */}
                    <div className="flex flex-col justify-around h-full z-10">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={`in-${i}`}
                          className={`w-8 h-8 rounded-full border border-primary/45 bg-[#111318] flex items-center justify-center text-[10px] font-mono font-bold ${
                            isTraining ? "text-primary shadow-[0_0_10px_#baf2ff]" : "text-on-surface-variant"
                          } transition-all`}
                          title={`Feature Input x${i}`}
                        >
                          x{i}
                        </div>
                      ))}
                    </div>

                    {/* Middle Hidden layers */}
                    <div className="flex flex-col justify-around h-full z-10">
                      {Array.from({ length: nodeDensity }).map((_, i) => (
                        <div
                          key={`hid-${i}`}
                          className={`w-7 h-7 rounded-full border border-secondary/45 bg-[#111318] flex items-center justify-center text-[9px] font-mono ${
                            isTraining ? "text-secondary shadow-[0_0_10px_#ecb2ff]" : "text-on-surface-variant"
                          } transition-all`}
                          title={`Hidden Neuron H${i}`}
                        >
                          h{i}
                        </div>
                      ))}
                    </div>

                    {/* Right layer Output */}
                    <div className="flex flex-col justify-around h-full z-10">
                      {Array.from({ length: 2 }).map((_, i) => (
                        <div
                          key={`out-${i}`}
                          className={`w-9 h-9 rounded-full border border-emerald-500/40 bg-[#111318] flex items-center justify-center text-[10px] font-mono font-bold ${
                            isTraining && epochCount > 40 ? "text-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]" : "text-on-surface-variant"
                          } transition-all`}
                          title={`Prediction Endpoint y${i}`}
                        >
                          ŷ{i}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Laser flashing visual triggers */}
                  {isTraining && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/10 to-transparent pointer-events-none animate-pulse"></div>
                  )}

                  {epochCount === 100 && (
                    <div className="absolute bg-[#111318]/95 border border-emerald-500/45 p-4 rounded-xl shadow-xl flex items-center gap-2.5 max-w-[280px] z-20">
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">MODEL TRAINED</div>
                        <p className="text-[10px] text-on-surface-variant mt-0.5 font-sans">
                          Back-propagation converged safely. Loss reduced to {lossRate.toFixed(4)}.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 text-center rounded-2xl bg-surface-container-high/30 border border-dashed border-outline/15 text-on-surface-variant text-xs uppercase tracking-widest font-mono">
            💡 Pro-Tip: Launch interactive compiler or neural visualizer panels above to test live execution code!
          </div>
        )}
      </div>
    </section>
  );
}
