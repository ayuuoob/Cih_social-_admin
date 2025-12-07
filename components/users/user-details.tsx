'use client';

import { SlideOver } from '@/components/ui/modal';
import { User } from '@/lib/mock-data';
import { ScoreHistoryChart, ScoreEventList } from './score-history';
import { Badge, Button } from '@/components/ui/components';
import { Mail, Phone, FileText } from 'lucide-react';
import Link from 'next/link';

interface UserDetailsProps {
    user: User | null;
    open: boolean;
    onClose: () => void;
}

export function UserDetails({ user, open, onClose }: UserDetailsProps) {
    if (!user) return null;

    const getScoreColor = (level: string) => {
        switch (level) {
            case 'Elevé': return 'bg-green-500';
            case 'Moyen': return 'bg-orange-500';
            case 'Faible': return 'bg-red-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <SlideOver title="Détails Utilisateur" isOpen={open} onClose={onClose}>
            <div className="space-y-8 pb-10">
                {/* Header Profile */}
                <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-xl font-bold text-primary">
                        {user.firstName[0]}{user.lastName[0]}
                    </div>
                    <div>
                        <h3 className="text-xl font-bold">{user.firstName} {user.lastName}</h3>
                        <p className="text-sm text-muted-foreground">CIN: {user.cin}</p>
                        <p className="text-sm text-muted-foreground">CNSS: {user.cnssNumber}</p>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        {user.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        {user.phone}
                    </div>
                </div>

                {/* Score Section - CENTRAL PIECE */}
                <div className="bg-muted/30 p-4 rounded-xl border space-y-4">
                    <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-lg">Score de Risque</h4>
                        <Badge className={`${getScoreColor(user.scoreLevel)} text-white border-0`}>{user.scoreLevel}</Badge>
                    </div>

                    <div className="flex items-end gap-2">
                        <span className={`text-5xl font-bold ${user.scoreLevel === 'Faible' ? 'text-red-500' : user.scoreLevel === 'Moyen' ? 'text-orange-500' : 'text-green-500'}`}>
                            {user.score}
                        </span>
                        <span className="text-muted-foreground text-sm mb-2">/ 100</span>
                    </div>

                    <ScoreHistoryChart history={user.scoreHistory} />
                    <ScoreEventList history={user.scoreHistory} />
                </div>

                {/* Actions */}
                <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-4">Actions Rapides</h4>
                    <div className="flex gap-2">
                        <Button className="w-full" asChild>
                            <Link href={`/demandes?user=${user.id}`}>Voir Demandes</Link>
                        </Button>
                        <Button variant="outline" className="w-full">
                            Contacter
                        </Button>
                    </div>
                </div>
            </div>
        </SlideOver>
    );
}
