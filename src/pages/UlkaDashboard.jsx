import React, { useState, useEffect } from 'react';
import { useSerial } from '../context/SerialContext';
import { ArrowLeft, Cpu, Disc, Satellite, Send, Terminal as TerminalIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Terminal from '../components/Terminal';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';

export default function UlkaDashboard() {
    const navigate = useNavigate();
    const { receivedData, isConnected } = useSerial();
    const [logs, setLogs] = useState([]);
    const [sysData, setSysData] = useState([]);
    const [rfData, setRfData] = useState([]);
    const [command, setCommand] = useState("");

    // Simulated High-Freq Data
    useEffect(() => {
        if (!isConnected) return;

        const interval = setInterval(() => {
            const now = new Date().getTime();

            setSysData(prev => {
                const next = [...prev, { time: now, cpu: 40 + Math.random() * 30, mem: 60 + Math.random() * 10 }];
                return next.slice(-30);
            });

            setRfData(prev => {
                const next = [...prev, { time: now, tx: Math.random() * 100, rx: Math.random() * 80 }];
                return next.slice(-30);
            });

        }, 500);

        return () => clearInterval(interval);
    }, [isConnected]);

    return (
        <div className="h-full flex flex-col bg-black text-rose-50 overflow-hidden">
            {/* Dense Header */}
            <header className="h-14 border-b border-rose-900/40 bg-rose-950/10 flex items-center justify-between px-4 shrink-0">
                <div className="flex items-center gap-4">
                    <Satellite className="w-6 h-6 text-rose-500 animate-pulse" />
                    <div>
                        <h1 className="font-mono font-bold text-lg leading-none tracking-widest text-rose-100">ULKA PRIME</h1>
                        <p className="font-mono text-[10px] text-rose-500/70">DEEP SPACE TELEMETRY • V8.2.1</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="bg-rose-950/30 px-3 py-1 rounded border border-rose-500/20">
                        <span className="text-rose-500 mr-2">LATENCY</span>
                        <span>124ms</span>
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="hover:bg-rose-500/20 px-3 py-1 rounded border border-transparent hover:border-rose-500/30 transition-colors"
                    >
                        EXIT
                    </button>
                </div>
            </header>

            {/* Main Complex Grid */}
            <div className="flex-1 overflow-hidden p-2 grid grid-cols-12 grid-rows-6 gap-2">

                {/* Top Left: 3D Vis Placeholder */}
                <div className="col-span-12 md:col-span-4 row-span-3 bg-card border border-rose-900/30 rounded-lg relative overflow-hidden group">
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/20 to-black">
                        <div className="w-32 h-32 border border-rose-500/20 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                            <div className="w-24 h-24 border border-rose-500/40 rounded-full border-dashed" />
                        </div>
                        <p className="absolute bottom-4 left-4 text-[10px] font-mono text-rose-500">ATTITUDE CONTROL</p>
                    </div>
                </div>

                {/* Top Middle: CPU Chart */}
                <div className="col-span-12 md:col-span-4 row-span-2 bg-card border border-rose-900/30 rounded-lg p-2 flex flex-col">
                    <div className="flex justify-between items-center mb-1 px-1">
                        <span className="text-[10px] uppercase font-mono text-rose-400">Core Performance</span>
                        <Cpu className="w-3 h-3 text-rose-600" />
                    </div>
                    <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sysData}>
                                <CartesianGrid stroke="#331111" />
                                <YAxis hide domain={[0, 100]} />
                                <Area type="monotone" dataKey="cpu" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.2} strokeWidth={1} />
                                <Area type="monotone" dataKey="mem" stroke="#be123c" fill="#be123c" fillOpacity={0.1} strokeWidth={1} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Right: RF Spectrum */}
                <div className="col-span-12 md:col-span-4 row-span-2 bg-card border border-rose-900/30 rounded-lg p-2 flex flex-col">
                    <div className="flex justify-between items-center mb-1 px-1">
                        <span className="text-[10px] uppercase font-mono text-rose-400">RF Spectrum Analysis</span>
                        <Disc className="w-3 h-3 text-rose-600" />
                    </div>
                    <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={rfData}>
                                <Bar dataKey="tx" fill="#f43f5e" radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Middle Strip: Key Stats */}
                <div className="col-span-12 md:col-span-8 row-span-1 flex gap-2">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="flex-1 bg-rose-950/10 border border-rose-900/30 rounded-lg flex flex-col justify-center px-4">
                            <span className="text-[10px] text-rose-500/60 uppercase">SubSystem {i}</span>
                            <span className="text-xl font-mono text-rose-200">OK</span>
                        </div>
                    ))}
                </div>

                {/* Bottom Left: Command Terminal */}
                <div className="col-span-12 md:col-span-8 row-span-3 bg-black border border-rose-900/30 rounded-lg flex flex-col p-2">
                    <div className="flex items-center gap-2 text-rose-600 mb-2 px-1">
                        <TerminalIcon className="w-4 h-4" />
                        <span className="text-xs font-mono">UPLINK/DOWNLINK CONSOLE</span>
                    </div>
                    <Terminal logs={logs} className="flex-1 rounded-sm border-rose-900/30" />
                    <div className="mt-2 flex gap-2">
                        <input
                            type="text"
                            value={command}
                            onChange={(e) => setCommand(e.target.value)}
                            placeholder="Enter hex command sequence..."
                            className="flex-1 bg-rose-950/20 border border-rose-900/40 rounded px-3 py-1 text-xs font-mono text-rose-100 placeholder:text-rose-900 focus:outline-none focus:border-rose-500"
                        />
                        <button className="px-4 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded text-xs font-bold flex items-center gap-1 transition-colors">
                            SEND <Send className="w-3 h-3" />
                        </button>
                    </div>
                </div>

                {/* Bottom Right: Status List */}
                <div className="col-span-12 md:col-span-4 row-span-4 bg-rose-950/5 border border-rose-900/30 rounded-lg p-4 font-mono text-xs overflow-y-auto">
                    <h3 className="text-rose-400 border-b border-rose-900/50 pb-2 mb-2">SYSTEM CHECK</h3>
                    <ul className="space-y-2">
                        <li className="flex justify-between text-rose-200/80">
                            <span>[INIT] Core Loading</span>
                            <span className="text-emerald-500">PASS</span>
                        </li>
                        <li className="flex justify-between text-rose-200/80">
                            <span>[CHK] Thermal Reg</span>
                            <span className="text-emerald-500">PASS</span>
                        </li>
                        <li className="flex justify-between text-rose-200/80">
                            <span>[CHK] Solar Array</span>
                            <span className="text-emerald-500">NOMINAL</span>
                        </li>
                        <li className="flex justify-between text-rose-200/80">
                            <span>[CHK] Gyro 1</span>
                            <span className="text-emerald-500">STABLE</span>
                        </li>
                        <li className="flex justify-between text-rose-200/80">
                            <span>[CHK] Gyro 2</span>
                            <span className="text-yellow-500">WARN</span>
                        </li>
                        <li className="flex justify-between text-rose-200/80 opacity-50">
                            <span>[CHK] Encrypt Module</span>
                            <span>...</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
