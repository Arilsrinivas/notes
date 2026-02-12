'use client';

import React, { useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query.trim())}`);
        }
    };

    const handleTagClick = (tag: string) => {
        setQuery(tag);
        router.push(`/search?q=${encodeURIComponent(tag)}`);
    };

    return (
        <div className="relative w-full max-w-2xl mx-auto mb-12">
            <form onSubmit={handleSearch} className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <SearchIcon className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-11 pr-12 py-4 bg-card border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm hover:shadow-md"
                    placeholder="Search for notes, subjects or chapters..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => setQuery('')}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-5 w-5" />
                    </button>
                )}
            </form>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-2 text-xs no-scrollbar">
                <span className="text-muted-foreground py-1">Trending:</span>
                {['Physics', 'Calculus', 'Microeconomics', 'Organic Chemistry'].map((tag) => (
                    <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className="bg-accent hover:bg-accent/80 text-accent-foreground px-3 py-1 rounded-full whitespace-nowrap transition-colors"
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
    );
}
