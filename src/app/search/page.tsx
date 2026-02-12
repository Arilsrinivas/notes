'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FileText, Eye, Download, Search as SearchIcon, Loader2 } from 'lucide-react';
import SearchBar from '@/components/SearchBar';

export default function SearchResultsPage({ searchParams }: { searchParams: Promise<{ q: string }> }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        searchParams.then(params => {
            const q = params.q || '';
            setQuery(q);
            if (q) {
                setLoading(true);
                fetch(`/api/search?q=${q}`)
                    .then(res => res.json())
                    .then(data => {
                        setResults(data);
                        setLoading(false);
                    });
            } else {
                setLoading(false);
            }
        });
    }, [searchParams]);

    return (
        <div className="space-y-8">
            <div className="max-w-2xl mx-auto">
                <SearchBar />
            </div>

            <div className="flex items-center gap-2">
                <SearchIcon className="h-5 w-5 text-primary" />
                <h1 className="text-2xl font-bold">
                    Search Results for "{query}"
                </h1>
                <span className="text-muted-foreground text-sm ml-2">
                    ({results.length} results found)
                </span>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p className="text-muted-foreground">Searching for notes...</p>
                </div>
            ) : results.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                    {results.map((note) => (
                        <div
                            key={note.id}
                            className="flex items-center justify-between p-6 bg-card border border-border rounded-2xl hover:shadow-lg transition-all"
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-secondary-foreground">
                                    <FileText className="h-7 w-7" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">{note.title}</h3>
                                    <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                                        <span>{note.subject_name}</span>
                                        <span>•</span>
                                        <span>{note.chapter_name}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Link
                                    href={`/note/${note.id}`}
                                    className="flex items-center gap-2 px-4 py-2 hover:bg-accent rounded-xl text-sm font-semibold transition-all"
                                >
                                    <Eye className="h-4 w-4" />
                                    Preview
                                </Link>
                                <a
                                    href={`/uploads/${note.file_path}`}
                                    download
                                    className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                                >
                                    <Download className="h-4 w-4" />
                                    Download
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 space-y-4">
                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                        <SearchIcon className="h-10 w-10" />
                    </div>
                    <h2 className="text-xl font-bold">No results found</h2>
                    <p className="text-muted-foreground">Try adjusting your search terms or browse by class.</p>
                </div>
            )}
        </div>
    );
}
