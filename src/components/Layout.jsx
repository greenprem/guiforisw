import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSerial } from '../context/SerialContext';
import { Wifi, WifiOff, Activity, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Layout() {
    const { isConnected } = useSerial();
    const location = useLocation();
    const [currentTime, setCurrentTime] = React.useState(new Date());

    React.useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Determine title based on route (simple mapping for now)
    const getPageTitle = () => {
        const path = location.pathname;
        if (path.includes('alka')) return 'ALKA DASHBOARD';
        if (path.includes('jwala')) return 'JWALA DASHBOARD';
        if (path.includes('ulka')) return 'ULKA DASHBOARD';
        return 'GROUND CONTROL STATION';
    };

    return (
        <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-accent selection:text-accent-foreground">
            {/* Header */}
            <header className="h-16 border-b border-border bg-card/50 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-primary rounded-sm flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20">
                        I
                    </div>
                    <h1 className="font-bold tracking-widest text-lg uppercase text-muted-foreground">
                        ISW<span className="text-foreground"></span>
                    </h1>
                </div>

                <div className="flex items-center gap-2 px-4 py-1 bg-secondary/50 rounded-full border border-secondary">
                    <Activity className="w-4 h-4 text-primary animate-pulse" />
                    <span className="text-xs font-mono font-medium tracking-wider text-secondary-foreground">
                        {getPageTitle()}
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    {/* Placeholder for user profile */}
                    <div className="text-sm text-right hidden sm:block">
                        <p className="font-medium leading-none">Team UDUPI</p>
                        <p className="text-xs text-muted-foreground"></p>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-muted border border-border"></div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-auto relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/50 via-background to-background pointer-events-none" />
                <Outlet />
            </main>

            {/* Status Bar */}
            <footer className="h-8 border-t border-border bg-card text-xs font-mono flex items-center justify-between px-4 select-none shrink-0 z-50">
                <div className="flex items-center gap-6">
                    <div className={cn("flex items-center gap-2 transition-colors", isConnected ? "text-emerald-500" : "text-destructive")}>
                        {isConnected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                        <span className="uppercase font-bold tracking-wide">
                            {isConnected ? "Receiver Connected" : "Receiver Disconnected"}
                        </span>
                    </div>

                    <div className="h-3 w-px bg-border" />

                    <div className="flex items-center gap-2 text-muted-foreground">
                        <span className="opacity-50">BAUD</span>
                        <span>9600</span>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 opacity-50" />
                    <span>
                        {currentTime.toLocaleTimeString('en-GB', { hour12: false })} UTC
                    </span>
                </div>
            </footer>
        </div>
    );
}
