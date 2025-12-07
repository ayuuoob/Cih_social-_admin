'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/components';
import { Users, FileText, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { MOCK_REQUESTS, MOCK_USERS } from '@/lib/mock-data';

export function DashboardKPIs() {
    const totalRequests = MOCK_REQUESTS.length;
    const pendingRequests = MOCK_REQUESTS.filter(r => r.status === 'En attente').length;
    const acceptedRequests = MOCK_REQUESTS.filter(r => r.status === 'Acceptée').length;
    const riskyUsers = MOCK_USERS.filter(u => u.scoreLevel === 'Faible').length;

    const kpiData = [
        {
            title: "Total Demandes",
            value: totalRequests,
            icon: FileText,
            description: "+2 depuis hier",
            color: "text-blue-500"
        },
        {
            title: "En Attente",
            value: pendingRequests,
            icon: Clock,
            description: "Nécessite action",
            color: "text-orange-500"
        },
        {
            title: "Acceptées",
            value: acceptedRequests,
            icon: CheckCircle,
            description: "Ce mois-ci",
            color: "text-green-500"
        },
        {
            title: "Utilisateurs à Risque",
            value: riskyUsers,
            icon: AlertTriangle,
            description: "Score faible",
            color: "text-red-500",
            alert: true
        }
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi, index) => (
                <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {kpi.title}
                        </CardTitle>
                        <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{kpi.value}</div>
                        <p className={`text-xs text-muted-foreground ${kpi.alert ? 'text-red-500 font-medium' : ''}`}>
                            {kpi.description}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
