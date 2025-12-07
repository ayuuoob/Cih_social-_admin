'use client';

import { useState } from 'react';
import { MOCK_USERS, User } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@/components/ui/components';
import { UserDetails } from '@/components/users/user-details';
import { Search } from 'lucide-react';

export default function UsersPage() {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [search, setSearch] = useState('');

    const filteredUsers = MOCK_USERS.filter(u =>
        u.lastName.toLowerCase().includes(search.toLowerCase()) ||
        u.firstName.toLowerCase().includes(search.toLowerCase()) ||
        u.cin.toLowerCase().includes(search.toLowerCase())
    );

    const getScoreVariant = (level: string): "default" | "secondary" | "destructive" | "success" | "warning" => {
        switch (level) {
            case 'Elevé': return 'success';
            case 'Moyen': return 'warning';
            case 'Faible': return 'destructive';
            default: return 'default';
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Utilisateurs</h2>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        placeholder="Rechercher..."
                        className="pl-9 pr-4 py-2 border rounded-md text-sm w-64 md:w-80"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Liste des Clients ({filteredUsers.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm text-left">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Nom Complet</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">CIN</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">CNSS</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Score</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Niveau</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="border-b transition-colors hover:bg-muted/20 hover:cursor-pointer" onClick={() => setSelectedUser(user)}>
                                        <td className="p-4 align-middle font-medium">{user.lastName} {user.firstName}</td>
                                        <td className="p-4 align-middle">{user.cin}</td>
                                        <td className="p-4 align-middle">{user.cnssNumber}</td>
                                        <td className="p-4 align-middle">
                                            <div className="font-bold">{user.score}</div>
                                        </td>
                                        <td className="p-4 align-middle">
                                            <Badge variant={getScoreVariant(user.scoreLevel)}>{user.scoreLevel}</Badge>
                                        </td>
                                        <td className="p-4 align-middle text-right">
                                            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedUser(user); }}>Voir</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <UserDetails
                user={selectedUser}
                open={!!selectedUser}
                onClose={() => setSelectedUser(null)}
            />
        </div>
    );
}
