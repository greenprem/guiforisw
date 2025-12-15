import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSerial } from '../context/SerialContext';
import { Radio, Rocket, Activity, Zap, ShieldAlert, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';

const satellites = [
    {
        id: 'alka',
        name: 'Alka',
        type: 'Basic Series',
        icon: Activity,
        color: 'text-sky-400',
        bg: 'hover:bg-sky-950/20 hover:border-sky-500/50',
        desc: 'Basic telemetry and status monitoring for low-orbit tasks.',
    },
    {
        id: 'jwala',
        name: 'Jwala',
        type: 'Mid Series',
        icon: Zap,
        color: 'text-amber-400',
        bg: 'hover:bg-amber-950/20 hover:border-amber-500/50',
        desc: 'Enhanced comms and moderate processing capabilities.',
    },
    {
        id: 'ulka',
        name: 'Ulka',
        type: 'Advanced Series',
        icon: Cpu,
        color: 'text-rose-400',
        bg: 'hover:bg-rose-950/20 hover:border-rose-500/50',
        desc: 'Full-spectrum control, deep space monitoring and analysis.',
    },
];

export default function Landing() {
    const navigate = useNavigate();
    const { isConnected, connect, disconnect } = useSerial();

    return (
        <div className="container mx-auto px-4 py-12 flex flex-col h-full gap-8">
            {/* Intro Section */}
            <div className="text-center space-y-4 mb-8">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-200 to-white">
                    SATELLITE SELECTION
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                    Select a satellite system to establish a secure link. Ensure the receiver module is connected via USB before proceeding.
                </p>
            </div>

            {/* Connection Widget */}
            <div className="w-full max-w-md mx-auto mb-12">
                <div className={cn(
                    "rounded-xl border p-4 flex items-center justify-between transition-all duration-300",
                    isConnected
                        ? "bg-emerald-950/30 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                        : "bg-card border-border shadow-sm"
                )}>
                    <div className="flex items-center gap-4">
                        <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                            isConnected ? "bg-emerald-500/20 text-emerald-400" : "bg-muted text-muted-foreground"
                        )}>
                            <Radio className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-semibold text-sm">Receiver Status</p>
                            <p className={cn("text-xs font-mono mt-0.5", isConnected ? "text-emerald-400" : "text-muted-foreground")}>
                                {isConnected ? "ONLINE / SECURE" : "OFFLINE"}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={isConnected ? disconnect : connect}
                        className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all active:scale-95",
                            isConnected
                                ? "bg-destructive/10 text-destructive hover:bg-destructive/20 border border-destructive/20"
                                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow hover:shadow-primary/20"
                        )}
                    >
                        {isConnected ? "Disconnect" : "Connect"}
                    </button>
                </div>
            </div>

            {/* Satellite Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full flex-1">
                {satellites.map((sat) => (
                    <button
                        key={sat.id}
                        onClick={() => navigate(`/dashboard/${sat.id}`)}
                        className={cn(
                            "relative group flex flex-col text-left p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
                            sat.bg
                        )}
                        disabled={!isConnected} // Optional: block access if not connected?
                    >
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Rocket className={cn("w-6 h-6", sat.color)} />
                        </div>

                        <div className={cn("inline-flex p-3 rounded-xl bg-background/50 border border-border/50 w-fit mb-6", sat.color)}>
                            <sat.icon className="w-8 h-8" />
                        </div>

                        <h3 className="text-2xl font-bold mb-2 group-hover:text-foreground transition-colors">
                            {sat.name}
                        </h3>
                        <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4 border-b border-border/50 pb-2 w-fit">
                            {sat.type}
                        </p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                            {sat.desc}
                        </p>

                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/20">
                            <span className="text-xs font-mono text-muted-foreground">ID: {sat.id.toUpperCase()}-001</span>
                            <span className={cn("text-sm font-medium opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all", sat.color)}>
                                Access Terminal &rarr;
                            </span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
