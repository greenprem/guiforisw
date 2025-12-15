import React, { useEffect, useRef } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Terminal({ logs, className, height = "h-64" }) {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className={cn("border border-border rounded-lg bg-black/90 text-green-400 font-mono text-xs flex flex-col overflow-hidden", className)}>
            <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border-b border-white/10 text-muted-foreground select-none">
                <TerminalIcon className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase tracking-wider">Serial Monitor</span>
                <div className="ml-auto w-2 h-2 rounded-full bg-emerald-500/50 animate-pulse" />
            </div>
            <div className={cn("p-4 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent", height)}>
                {logs.length === 0 && <div className="text-white/20 italic">No data received...</div>}
                {logs.map((log, i) => (
                    <div key={i} className="break-all whitespace-pre-wrap">
                        <span className="text-white/30 mr-2">[{log.timestamp}]</span>
                        {log.content}
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>
        </div>
    );
}
