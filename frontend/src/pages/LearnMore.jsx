import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  Mic,
  Cpu,
  Zap,
  Terminal,
  Activity,
  Layers,
  Network,
  Database,
  Code2,
  Workflow,
  Server,
  Fingerprint,
  Sparkles,
  ChevronRight,
  Play,
  AudioWaveform,
} from "lucide-react";

// --- Custom Animation Easing ---
const EASING = [0.16, 1, 0.3, 1];

// --- Subcomponents ---

const BackgroundGrid = () => (
  <div className="fixed inset-0 z-0 pointer-events-none bg-[#030303]">
    {/* Noise Texture */}
    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

    {/* Animated Ambient Glows */}
    <motion.div
      animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-0 left-1/4 w-[50vw] h-[50vw] bg-cyan-600/20 blur-[150px] rounded-full mix-blend-screen"
    />
    <motion.div
      animate={{ scale: [1, 1.5, 1], opacity: [0.05, 0.1, 0.05] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-violet-600/20 blur-[150px] rounded-full mix-blend-screen"
    />

    {/* Perspective Grid */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_20%,transparent_100%)] opacity-50" />
  </div>
);

// --- Main Page Component ---
export default function AISystemArchitecture() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  return (
    <div className="min-h-screen bg-[#030303] text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <BackgroundGrid />

      {/* Top Nav Overlay */}
      <div className="fixed top-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
          <span className="font-mono text-xs tracking-[0.2em] font-bold text-white uppercase">
            Neural_Core v2.0
          </span>
        </div>
        <div className="font-mono text-xs text-slate-500 flex gap-6">
          <span>SYS.STATUS: ONLINE</span>
          <span>LATENCY: 42ms</span>
        </div>
      </div>

      <main className="relative z-10">
        {/* 1. HERO HOOK */}
        <motion.section
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="h-[100vh] sticky top-0 flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: EASING }}
            className="text-center max-w-5xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05] mb-8 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                Deconstructing Intelligence
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-white mb-8">
              Inside The <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 drop-shadow-[0_0_40px_rgba(6,182,212,0.3)]">
                Machine.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
              Meet Tina AI, Not just an interface. Tina helps users interact
              with technology using natural voice commands. Built with MERN
              Stack and AI integration, it can answer questions, open websites,
              assist with daily tasks.
              <br />
              <br /> Scroll to explore the architecture of my real-time AI
              assistant.
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-12 flex flex-col items-center gap-2 opacity-50"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase">
              Initiate Sequence
            </span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
          </motion.div>
        </motion.section>

        {/* 2. LIVE AI PIPELINE (Horizontal Stepper) */}
        <PipelineSection />

        {/* 3. AI BRAIN ARCHITECTURE (Isometric 3D Layers) */}
        <ArchitectureSection />

        {/* 4. REAL-TIME COMMAND SIMULATION */}
        <CommandSimulationSection />

        {/* 5. TECH STACK ENGINE COMPONENTS */}
        <EngineComponentsSection />

        {/* 6. IMPACT / REAL WORLD METRICS */}
        <ImpactSection />
      </main>
    </div>
  );
}

// --- Section Components ---

function PipelineSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: Mic,
      label: "Voice Input",
      desc: "User speaks a command.",
      color: "text-blue-400",
    },
    {
      icon: AudioWaveform,
      label: "Speech Recognition",
      desc: "Converts voice into text.",
      color: "text-cyan-400",
    },
    {
      icon: Brain,
      label: "AI Processing",
      desc: "Understands user intent.",
      color: "text-violet-400",
    },
    {
      icon: Zap,
      label: "Action & Response",
      desc: "TPerforms task and speaks back.",
      color: "text-fuchsia-400",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen py-32 px-6 relative z-20 bg-black/40 backdrop-blur-3xl border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="text-xs font-mono text-cyan-500 mb-4 tracking-[0.2em] uppercase">
            01 // The Cognitive Loop
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Real-Time Data Pipeline
          </h3>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-12 left-0 w-full h-[2px] bg-white/[0.05] hidden md:block">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const isActive = i === activeStep;
              const isPast = i < activeStep;

              return (
                <div
                  key={i}
                  className="relative z-10 flex flex-col items-start md:items-center text-left md:text-center group"
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.1 : 1,
                      boxShadow: isActive
                        ? `0 0 30px rgba(6, 182, 212, 0.4)`
                        : "none",
                      borderColor: isActive
                        ? "rgba(6,182,212,0.5)"
                        : "rgba(255,255,255,0.1)",
                    }}
                    className={`w-24 h-24 rounded-2xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center mb-6 transition-colors duration-500 relative overflow-hidden`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-cyan-500/10 mix-blend-screen" />
                    )}
                    <step.icon
                      className={`w-8 h-8 ${isActive || isPast ? step.color : "text-slate-600"} transition-colors duration-500 relative z-10`}
                    />
                  </motion.div>

                  <div
                    className={`font-mono text-sm font-bold mb-3 ${isActive ? "text-white" : "text-slate-500"} transition-colors duration-500`}
                  >
                    STEP 0{i + 1}
                  </div>
                  <h4
                    className={`text-xl font-semibold mb-2 ${isActive ? "text-white" : "text-slate-400"} transition-colors duration-500`}
                  >
                    {step.label}
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-[200px]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Brain icon proxy since it's not exported from standard lucide sometimes depending on version, fallback to Cpu
const Brain = Cpu;

function ArchitectureSection() {
  const layers = [
    {
      title: "Frontend Layer",
      desc: "React.js User Interface",
      color: "border-blue-500/30 bg-blue-500/5",
      z: 40,
    },
    {
      title: "Backend Layer",
      desc: "Node.js & Express Server",
      color: "border-cyan-500/30 bg-cyan-500/5",
      z: 30,
    },
    {
      title: "Database Layer",
      desc: "MongoDB User Data Storage",
      color: "border-violet-500/30 bg-violet-500/5",
      z: 20,
    },
    {
      title: "AI Layer",
      desc: "Gemini/OpenAI Response Engine",
      color: "border-fuchsia-500/30 bg-fuchsia-500/5",
      z: 10,
    },
  ];

  return (
    <section className="min-h-screen py-32 px-6 relative z-20 flex items-center">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-xs font-mono text-cyan-500 mb-4 tracking-[0.2em] uppercase">
            02 // System Topology
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-8">
            Layered Cognitive Architecture
          </h3>
          <p className="text-lg text-slate-400 leading-relaxed mb-8">
            Tina AI follows a modular architecture where the frontend handles
            user interaction, the backend processes requests, MongoDB stores
            user information, and AI services generate intelligent responses.
          </p>

          <ul className="space-y-6">
            {layers.map((layer, i) => (
              <li key={i} className="flex items-center gap-4 group">
                <div
                  className={`w-3 h-3 rounded-full border ${layer.color} bg-white/10 group-hover:scale-150 transition-transform`}
                />
                <div>
                  <div className="text-white font-semibold">{layer.title}</div>
                  <div className="text-sm font-mono text-slate-500">
                    {layer.desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Isometric Stack */}
        <div className="relative h-[600px] flex items-center justify-center perspective-[2000px]">
          <motion.div
            initial={{ rotateX: 60, rotateZ: -45 }}
            whileHover={{ rotateX: 50, rotateZ: -30 }}
            transition={{ duration: 0.8, ease: EASING }}
            className="relative w-72 h-72 transform-style-3d cursor-pointer"
          >
            {layers.map((layer, i) => (
              <motion.div
                key={i}
                animate={{ z: i * 80 }}
                className={`absolute inset-0 rounded-2xl border ${layer.color} backdrop-blur-md flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-white/50`}
              >
                <div className="text-white/80 font-bold text-xl drop-shadow-lg">
                  {layer.title}
                </div>
                <div className="text-white/40 font-mono text-xs">
                  {layer.desc}
                </div>
              </motion.div>
            ))}

            {/* Animated Data Stream going through layers */}
            <motion.div
              animate={{ z: [0, 240, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-white shadow-[0_0_20px_#fff] z-50"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CommandSimulationSection() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhase((p) => (p + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const logs = [
    {
      text: "> User input : 'Open YouTube'",
      state: "AWAITING",
    },
    {
      text: "Intent Detected -> 'OPEN_WEBSITE'",
      state: "PROCESSING",
    },
    {
      text: "Action : Launching YouTube",
      state: "COMPUTING",
    },
    {
      text: "Response : 'Opening YouTube' ",
      state: "SUCCESS",
    },
  ];

  return (
    <section className="py-32 px-6 relative z-20 bg-black/40 border-y border-white/5 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-cyan-500 mb-4 tracking-[0.2em] uppercase">
            03 // Live Telemetry
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Real-Time Simulation
          </h3>
        </div>

        <div className="max-w-4xl mx-auto bg-[#050505] border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.1)]">
          {/* Fake Window Header */}
          <div className="px-4 py-3 bg-white/[0.02] border-b border-white/5 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="mx-auto font-mono text-xs text-slate-500">
              agent_terminal.sh
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-8 font-mono text-sm h-[350px] flex flex-col justify-end relative">
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-transparent z-10 pointer-events-none" />

            <div className="relative z-20 space-y-4">
              {logs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: i <= phase ? 1 : 0,
                    x: i <= phase ? 0 : -20,
                  }}
                  className="flex gap-4"
                >
                  <span
                    className={`w-24 shrink-0 ${
                      i === phase
                        ? "text-cyan-400 animate-pulse"
                        : "text-slate-600"
                    }`}
                  >
                    [{log.state}]
                  </span>
                  <span
                    className={i === 3 ? "text-green-400" : "text-slate-300"}
                  >
                    {log.text}
                  </span>
                </motion.div>
              ))}
              <div className="flex gap-4 opacity-50 mt-4">
                <span className="text-cyan-400 animate-pulse">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EngineComponentsSection() {
  const components = [
    {
      icon: Terminal,
      name: "Node Engine",
      role: "Event Router",
      detail: "Handles WebSockets & Async Tasks",
    },
    {
      icon: Database,
      name: "Mongo DB",
      role: "Long-term Memory",
      detail: "handle data of the softwere enities",
    },
    {
      icon: Network,
      name: "AI Response Engine",
      role: "External Comms",
      detail: "Generates intelligent replies.",
    },
    {
      icon: Fingerprint,
      name: "Auth Layer",
      role: "Security",
      detail: "Secure user login & signup",
    },
  ];

  return (
    <section className="min-h-screen py-32 px-6 relative z-20 flex items-center justify-center">
      <div className="max-w-7xl mx-auto w-full text-center">
        <h2 className="text-xs font-mono text-cyan-500 mb-4 tracking-[0.2em] uppercase">
          04 // Core Modules
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-20">
          The Engine Room
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {components.map((comp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: EASING }}
              className="group relative bg-white/[0.02] border border-white/5 p-8 rounded-3xl hover:bg-white/[0.05] hover:border-white/20 transition-all duration-500 overflow-hidden text-left"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-12 h-12 bg-black/50 border border-white/10 rounded-xl flex items-center justify-center mb-6 text-slate-400 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-500 shadow-xl">
                <comp.icon strokeWidth={1.5} />
              </div>

              <h4 className="text-xl font-bold text-white mb-1">{comp.name}</h4>
              <div className="text-xs font-mono text-cyan-500 uppercase tracking-wider mb-4">
                {comp.role}
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                {comp.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="py-32 px-6 relative z-20 border-t border-white/5 bg-gradient-to-b from-black/0 to-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <h2 className="text-xs font-mono text-cyan-500 mb-4 tracking-[0.2em] uppercase">
            05 // System Output
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
            Real-World Automation
          </h3>
          <p className="text-lg text-slate-400 leading-relaxed mb-8">
            This isn't a theoretical model. The system actively manages daily
            operations, handling triage, code generation, and deployment
            protocols, freeing up cognitive load for high-level architecture.
          </p>

          <button className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              View Source Code{" "}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        <div className="flex-1 w-full grid grid-cols-2 gap-4">
          {[
            {
              label: "Voice Commands Supported",
              val: "50+",
              color: "text-white",
            },
            {
              label: "AI Powered Responses",
              val: "Real-Time",
              color: "text-cyan-400",
            },
            {
              label: "Authentication",
              val: "JWT Secured",
              color: "text-violet-400",
            },
            { label: "Context Window", val: "128k", color: "text-fuchsia-400" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#050505] border border-white/5 rounded-2xl p-6 flex flex-col justify-center relative overflow-hidden"
            >
              <div className="absolute bottom-0 right-0 p-4 opacity-5 pointer-events-none">
                <Activity className="w-20 h-20" />
              </div>
              <div
                className={`text-4xl md:text-5xl font-black mb-2 ${stat.color} tracking-tighter`}
              >
                {stat.val}
              </div>
              <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
