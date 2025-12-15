import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Box } from 'lucide-react';

export default function DashboardSkeleton() {
    const { id } = useParams();
    const navigate = useNavigate();
    const name = id ? id.toUpperCase() : 'UNKNOWN';

    return (
        <div className="container mx-auto p-8 h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
            <div className="border border-dashed border-border rounded-xl p-12 flex flex-col items-center text-center bg-card/30 max-w-2xl w-full">
                <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mb-6">
                    <Box className="w-10 h-10 text-primary" />
                </div>

                <h2 className="text-3xl font-bold tracking-tight mb-2">
                    {name} Satellite Dashboard
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                    Telemetry and Control System module not yet found.
                </p>

                <button
                    onClick={() => navigate('/')}
                    className="group flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Return to Base
                </button>
            </div>
        </div>
    );
}
