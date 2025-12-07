'use client';

import { Search, Moon, Sun, Bell } from 'lucide-react';
import { Button } from '@/components/ui/components';
import { useTheme } from "next-themes";

export function Header() {
    const { setTheme, theme } = useTheme();

    return (
        <header className="flex h-16 items-center gap-4 border-b bg-background px-6 shadow-sm">
            <h1 className="text-lg font-semibold md:text-xl">CIH Social+ Admin</h1>
            <div className="ml-auto flex items-center gap-4">
                <form className="relative hidden md:block">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        type="search"
                        placeholder="Rechercher (Nom, CIN, CNSS...)"
                        className="w-64 rounded-lg bg-background pl-8 pr-4 py-2 text-sm border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </form>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                    <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                        AD
                    </div>
                    <div className="hidden text-sm md:block">
                        <div className="font-medium">Admin CIH Social+</div>
                        <div className="text-xs text-muted-foreground">Super Admin</div>
                    </div>
                </div>
            </div>
        </header>
    );
}
