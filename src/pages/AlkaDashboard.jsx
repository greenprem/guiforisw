import React, { useState, useEffect } from 'react';
import { useSerial } from '../context/SerialContext';
import { ArrowLeft, Wifi, Battery, Thermometer, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Terminal from '../components/Terminal';
import TelemetryCard from '../components/TelemetryCard';

export default function AlkaDashboard() {
    const navigate = useNavigate();
    const { receivedData, isConnected } = useSerial();
    const [logs, setLogs] = useState([]);

    // Simulated data state (since we might not have real input)
    const [telemetry, setTelemetry] = useState({
        battery: 98,
        signal: -45,
        temp: 24.5,
        cpu: 12
    });

    useEffect(() => {
        // In a real app, we would parse `receivedData` here.
        // For now, if we get data, we just log it.
        if (receivedData) {
            setLogs(prev => [...prev.slice(-49), { // Keep last 50 logs
                timestamp: new Date().toLocaleTimeString(),
                content: receivedData
            }]);
        }
    }, [receivedData]);

    // Simulation effect for demo purposes
    useEffect(() => {
        if (!isConnected) return;

        const interval = setInterval(() => {
            setTelemetry(prev => ({
                battery: Math.max(0, Math.min(100, prev.battery + (Math.random() * 0.2 - 0.1))),
                signal: Math.max(-90, Math.min(-30, prev.signal + (Math.random() * 4 - 2))),
                temp: prev.temp + (Math.random() * 0.4 - 0.2),
                cpu: Math.max(0, Math.min(100, prev.cpu + (Math.random() * 2 - 1)))
            }));
        }, 2000);

        return () => clearInterval(interval);
    }, [isConnected]);

    return (
        <div className="container mx-auto p-6 h-full flex flex-col gap-6">
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-sky-100">ALKA <span className="text-sky-500 text-sm font-mono tracking-widest ml-2">BASIC-SAT-01</span></h2>
                    <p className="text-muted-foreground text-sm">Low-Earth Orbit Telemetry Monitor</p>
                </div>
                <button
                    onClick={() => navigate('/')}
                    className="px-4 py-2 text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors flex items-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" /> Switch Satellite
                </button>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <TelemetryCard
                    label="Battery Level"
                    value={telemetry.battery.toFixed(1)}
                    unit="%"
                    icon={Battery}
                    color="text-emerald-400"
                    className="border-t-4 border-t-emerald-500/50"
                />

                <TelemetryCard
                    label="Signal Strength"
                    value={telemetry.signal.toFixed(0)}
                    unit="dBm"
                    icon={Wifi}
                    color="text-sky-400"
                    className="border-t-4 border-t-sky-500/50"
                />

                <TelemetryCard
                    label="Core Temp"
                    value={telemetry.temp.toFixed(1)}
                    unit="°C"
                    icon={Thermometer}
                    color="text-amber-400"
                    className="border-t-4 border-t-amber-500/50"
                />

                <TelemetryCard
                    label="CPU Load"
                    value={telemetry.cpu.toFixed(0)}
                    unit="%"
                    icon={Cpu}
                    color="text-violet-400"
                    className="border-t-4 border-t-violet-500/50"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                <div className="lg:col-span-2 bg-card/50 border border-border rounded-xl p-6 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-50">
                        <Cpu className="w-32 h-32 text-sky-500/5" />
                    </div>

                    <h3 className="font-medium text-sky-200 mb-4 flex items-center gap-2">
                        <Wifi className="w-4 h-4" /> Live Connection Details
                    </h3>

                    <div className="space-y-4 font-mono text-sm">
                        <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-muted-foreground">Status</span>
                            <span className={isConnected ? "text-emerald-400" : "text-rose-400"}>{isConnected ? "ACTIVE LINK" : "OFFLINE"}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-muted-foreground">Uplink Frequency</span>
                            <span>437.500 MHz</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-muted-foreground">Downlink Frequency</span>
                            <span>145.800 MHz</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-muted-foreground">Modulation</span>
                            <span>GFSK 9600</span>
                        </div>
                    </div>

                    {!isConnected && (
                        <div className="mt-auto p-4 bg-rose-950/20 border border-rose-500/20 rounded text-rose-200 text-xs">
                            ⚠ Link lost. Connect receiver to resume telemetry stream.
                        </div>
                    )}
                </div>

                <div className="flex flex-col min-h-[300px]">
                    <Terminal logs={logs} height="h-full" />
                </div>
            </div>
        </div>
    );
}
