'use client';

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ScoreEvent } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/components';
import { format } from 'date-fns';

export function ScoreHistoryChart({ history }: { history: ScoreEvent[] }) {
    // Sort logic just in case
    const sortedHistory = [...history].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const data = sortedHistory.map(h => ({
        date: format(new Date(h.date), 'dd/MM'),
        score: h.score,
        reason: h.reason
    }));

    return (
        <Card className="h-[300px]">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Évolution du Score</CardTitle>
            </CardHeader>
            <CardContent className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis domain={[0, 100]} stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px' }}
                            labelStyle={{ fontWeight: 'bold' }}
                        />
                        <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

export function ScoreEventList({ history }: { history: ScoreEvent[] }) {
    const sortedHistory = [...history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <div className="space-y-4">
            <h4 className="text-sm font-semibold mb-2">Historique des événements</h4>
            <div className="space-y-3 relative border-l-2 border-muted ml-2 pl-4">
                {sortedHistory.map((event, i) => (
                    <div key={i} className="relative">
                        <div className={`absolute -left-[21px] top-1 h-3 w-3 rounded-full ${event.delta >= 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium">{event.reason}</p>
                                <p className="text-xs text-muted-foreground">{format(new Date(event.date), 'dd MMM yyyy')}</p>
                            </div>
                            <span className={`text-sm font-bold ${event.delta > 0 ? 'text-green-600' : event.delta < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
                                {event.delta > 0 ? '+' : ''}{event.delta === 0 ? '-' : event.delta}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
