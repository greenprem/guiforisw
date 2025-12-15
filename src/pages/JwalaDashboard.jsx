import React, { useState, useEffect } from 'react';
import { useSerial } from '../context/SerialContext';
import { ArrowLeft, Zap, Server, Activity, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Terminal from '../components/Terminal';
import TelemetryCard from '../components/TelemetryCard';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function JwalaDashboard() {
    const navigate = useNavigate();
    const { receivedData, isConnected } = useSerial();
    const [logs, setLogs] = useState([]);
    const [chartData, setChartData] = useState([]);

    // Simulated Simulation
    useEffect(() => {
        if (!isConnected) return;

        // Create initial data
        const initial = Array.from({ length: 20 }, (_, i) => ({
            time: i,
            power: 80 + Math.random() * 10,
            temp: 40 + Math.random() * 5
        }));
        setChartData(initial);

        const interval = setInterval(() => {
            setChartData(prev => {
                const nextTime = (prev[prev.length - 1]?.time || 0) + 1;
                const newData = {
                    time: nextTime,
                    power: 80 + Math.random() * 10,
                    temp: 40 + Math.random() * 5
                };
                return [...prev.slice(1), newData];
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isConnected]);

    return (
        <div className="container mx-auto p-6 h-full flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-amber-100">JWALA <span className="text-amber-500 text-sm font-mono tracking-widest ml-2">MID-SAT-X2</span></h2>
                    <p className="text-muted-foreground text-sm">Medium Range Communication Relay</p>
                </div>
                <button
                    onClick={() => navigate('/')}
                    className="px-4 py-2 text-sm font-medium bg-amber-950/20 hover:bg-amber-950/40 border border-amber-500/30 text-amber-200 rounded-lg transition-colors flex items-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" /> Switch Satellite
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">

                {/* Sidebar Controls */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="grid grid-cols-1 gap-4">
                        <TelemetryCard
                            label="Power Output"
                            value={isConnected ? "124" : "0"}
                            unit="W"
                            icon={Zap}
                            color="text-amber-400"
                            className="bg-amber-950/10 border-amber-500/20"
                        />
                        <TelemetryCard
                            label="Sys Uptime"
                            value="12.4"
                            unit="Days"
                            icon={Server}
                            color="text-amber-400"
                            className="bg-amber-950/10 border-amber-500/20"
                        />
                    </div>

                    <div className="p-4 border border-amber-500/20 rounded-xl bg-card/50">
                        <h3 className="text-sm font-medium text-amber-200 mb-4 uppercase tracking-wider">Commands</h3>
                        <div className="space-y-2">
                            <button disabled={!isConnected} className="w-full py-2 px-3 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded text-sm text-amber-200 transition-colors disabled:opacity-50 text-left flex justify-between group">
                                Ping Status <span className="opacity-0 group-hover:opacity-100">→</span>
                            </button>
                            <button disabled={!isConnected} className="w-full py-2 px-3 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded text-sm text-amber-200 transition-colors disabled:opacity-50 text-left flex justify-between group">
                                Sync Clock <span className="opacity-0 group-hover:opacity-100">→</span>
                            </button>
                            <button disabled={!isConnected} className="w-full py-2 px-3 bg-red-950/20 hover:bg-red-950/40 border border-red-500/30 rounded text-sm text-red-300 transition-colors disabled:opacity-50 text-left flex justify-between group">
                                Reset Subsystem <AlertTriangle className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Panel */}
                <div className="lg:col-span-3 flex flex-col gap-6">

                    {/* Charts */}
                    <div className="h-64 bg-card/40 border border-border rounded-xl p-4 flex flex-col">
                        <h3 className="text-xs font-mono text-muted-foreground mb-4 flex items-center gap-2">
                            <Activity className="w-4 h-4" /> POWER DISTRIBUTION
                        </h3>
                        <div className="flex-1 w-full min-h-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                    <XAxis dataKey="time" hide />
                                    <YAxis domain={[0, 100]} stroke="#ffffff50" fontSize={10} tickFormatter={(v) => `${v}W`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                                        itemStyle={{ fontSize: '12px' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="power"
                                        stroke="#f59e0b"
                                        strokeWidth={2}
                                        dot={false}
                                        activeDot={{ r: 4, fill: '#f59e0b' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="temp"
                                        stroke="#ef4444"
                                        strokeWidth={2}
                                        dot={false}
                                        strokeDasharray="5 5"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="flex-1 min-h-[250px] flex flex-col">
                        <h3 className="text-xs font-mono text-muted-foreground mb-2">SYSTEM LOGS</h3>
                        <Terminal logs={logs} height="h-full" className="flex-1" />
                    </div>

                </div>

            </div>
        </div>
    );
}
