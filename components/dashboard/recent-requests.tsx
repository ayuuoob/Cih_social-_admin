'use client';

import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@/components/ui/components';
import { MOCK_REQUESTS, MOCK_USERS } from '@/lib/mock-data';
import Link from 'next/link';

export function RecentRequests() {
    const recent = MOCK_REQUESTS.slice(0, 5); // Just take first 5 for now, assume sorted in real app or sort here

    const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "warning" | "success" | "outline" => {
        switch (status) {
            case 'Acceptée': return 'success';
            case 'Refusée': return 'destructive';
            case 'En attente': return 'warning';
            case 'En cours CNSS': return 'secondary';
            default: return 'outline';
        }
    }

    return (
        <Card className="col-span-4">
            <CardHeader className="flex flex-row items-center">
                <CardTitle>Demandes Récentes</CardTitle>
                <Button asChild size="sm" variant="outline" className="ml-auto">
                    <Link href="/demandes">Voir tout</Link>
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {recent.map(request => {
                        const user = MOCK_USERS.find(u => u.id === request.userId);
                        return (
                            <div key={request.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0 hover:bg-muted/30 p-2 rounded-md transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold ${user?.scoreLevel === 'Faible' ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'}`}>
                                        {user?.firstName[0]}{user?.lastName[0]}
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">{user?.firstName} {user?.lastName}</p>
                                        <p className="text-xs text-muted-foreground">{request.type} • {user?.cnssNumber}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-sm font-medium">{request.amount} DH</p>
                                        <p className="text-xs text-muted-foreground">{new Date(request.date).toLocaleDateString()}</p>
                                    </div>
                                    <Badge variant={getStatusVariant(request.status)}>{request.status}</Badge>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
