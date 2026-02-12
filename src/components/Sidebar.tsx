'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    ChevronRight,
    ChevronDown,
    BookOpen,
    GraduationCap,
    Layers,
    Search,
    LayoutDashboard
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClassItem {
    id: number;
    name: string;
    streams?: StreamItem[];
}

interface StreamItem {
    id: number;
    name: string;
    class_id: number;
}

export default function Sidebar() {
    const pathname = usePathname();
    const [classes, setClasses] = useState<ClassItem[]>([]);
    const [expandedClasses, setExpandedClasses] = useState<Record<number, boolean>>({});

    useEffect(() => {
        // In a real app, we'd fetch this from an API or pass it as props
        // For now, I'll fetch it via an API route I'll create shortly
        fetch('/api/navigation')
            .then(res => res.json())
            .then(data => setClasses(data));
    }, []);

    const toggleClass = (id: number) => {
        setExpandedClasses(prev => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card transition-transform lg:translate-x-0">
            <div className="flex h-full flex-col overflow-y-auto px-3 py-4">
                <Link href="/" className="mb-10 flex items-center gap-2 px-2">
                    <BookOpen className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold tracking-tight">WebNotes</span>
                </Link>

                <nav className="space-y-1">
                    <Link
                        href="/"
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                            pathname === "/" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                        )}
                    >
                        <LayoutDashboard className="h-4 w-4" />
                        Home
                    </Link>

                    <div className="py-4">
                        <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Categories
                        </h2>
                        <div className="space-y-1">
                            {classes.map((cls) => (
                                <div key={cls.id}>
                                    {cls.streams && cls.streams.length > 0 ? (
                                        <button
                                            onClick={() => toggleClass(cls.id)}
                                            className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                        >
                                            <div className="flex items-center gap-3">
                                                <GraduationCap className="h-4 w-4" />
                                                {cls.name}
                                            </div>
                                            {expandedClasses[cls.id] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                        </button>
                                    ) : (
                                        <Link
                                            href={`/class/${cls.id}`}
                                            className={cn(
                                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                                pathname === `/class/${cls.id}` ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                                            )}
                                        >
                                            <GraduationCap className="h-4 w-4" />
                                            {cls.name}
                                        </Link>
                                    )}

                                    {expandedClasses[cls.id] && cls.streams && (
                                        <div className="ml-4 mt-1 space-y-1 border-l border-border pl-4">
                                            {cls.streams.map((stream) => (
                                                <Link
                                                    key={stream.id}
                                                    href={`/class/${cls.id}/stream/${stream.id}`}
                                                    className={cn(
                                                        "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                                        pathname.includes(`/stream/${stream.id}`) ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                                                    )}
                                                >
                                                    <Layers className="h-3 w-3" />
                                                    {stream.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </nav>

                <div className="mt-auto pt-4 border-t border-border">
                    <Link
                        href="/admin"
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                        <Search className="h-4 w-4" />
                        Admin Panel
                    </Link>
                </div>
            </div>
        </aside>
    );
}
