import React from 'react';
import { cn } from '../lib/utils';

export default function TelemetryCard({ label, value, unit, icon: Icon, trend, color, className }) {
    return (
        <div className={cn("p-4 rounded-xl border border-border bg-card/60 backdrop-blur-sm flex flex-col justify-between group hover:border-border/80 transition-all", className)}>
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
                {Icon && <Icon className={cn("w-4 h-4 opacity-70", color)} />}
            </div>

            <div className="flex items-end gap-2">
                <span className="text-2xl font-bold tracking-tight">{value}</span>
                {unit && <span className="text-sm text-muted-foreground mb-1">{unit}</span>}
            </div>

            {trend && (
                <div className="mt-2 text-xs flex items-center gap-1">
                    <span className={cn(
                        "font-medium",
                        trend > 0 ? "text-emerald-400" : trend < 0 ? "text-rose-400" : "text-muted-foreground"
                    )}>
                        {trend > 0 ? "↑" : trend < 0 ? "↓" : "–"} {Math.abs(trend)}%
                    </span>
                    <span className="text-muted-foreground opacity-50">vs last hr</span>
                </div>
            )}
        </div>
    );
}
