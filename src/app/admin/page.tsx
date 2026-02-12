'use client';

import React, { useState, useEffect } from 'react';
import { Upload, Trash2, Edit, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function AdminPage() {
    const [classes, setClasses] = useState<any[]>([]);
    const [streams, setStreams] = useState<any[]>([]);
    const [subjects, setSubjects] = useState<any[]>([]);
    const [chapters, setChapters] = useState<any[]>([]);

    const [formData, setFormData] = useState({
        title: '',
        classId: '',
        streamId: 'null',
        subjectId: '',
        chapterId: '',
        file: null as File | null
    });

    const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error', message?: string }>({ type: 'idle' });

    const selectedClass = classes.find(c => c.id.toString() === formData.classId);
    const isGeneralClass = selectedClass && ['8th', '9th', '10th', '11th'].includes(selectedClass.name);
    // Wait, 11th and 12th have streams, better stay with 8, 9, 10
    const isHiddenChapterClass = selectedClass && ['8th', '9th', '10th'].includes(selectedClass.name);

    useEffect(() => {
        fetch('/api/navigation').then(res => res.json()).then(setClasses);
    }, []);

    useEffect(() => {
        if (formData.classId) {
            fetch(`/api/metadata?type=streams&parentId=${formData.classId}`)
                .then(res => res.json())
                .then(data => {
                    setStreams(data);
                    if (data.length === 0) setFormData(prev => ({ ...prev, streamId: 'null' }));
                });
        }
    }, [formData.classId]);

    useEffect(() => {
        if (formData.classId) {
            fetch(`/api/metadata?type=subjects&parentId=${formData.classId}&streamId=${formData.streamId}`)
                .then(res => res.json())
                .then(setSubjects);
        }
    }, [formData.classId, formData.streamId]);

    useEffect(() => {
        if (formData.subjectId) {
            fetch(`/api/metadata?type=chapters&parentId=${formData.subjectId}`)
                .then(res => res.json())
                .then(data => {
                    setChapters(data);
                    if (data.length > 0 && isHiddenChapterClass) {
                        setFormData(prev => ({ ...prev, chapterId: data[0].id.toString() }));
                    }
                });
        }
    }, [formData.subjectId, isHiddenChapterClass]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.file) return;

        setStatus({ type: 'loading' });
        const data = new FormData();
        data.append('file', formData.file);
        data.append('title', formData.title);
        data.append('classId', formData.classId);
        data.append('streamId', formData.streamId);
        data.append('subjectId', formData.subjectId);
        data.append('chapterId', formData.chapterId);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: data
            });
            const result = await res.json();
            if (result.success) {
                setStatus({ type: 'success', message: 'Note uploaded successfully!' });
                setFormData({ title: '', classId: '', streamId: 'null', subjectId: '', chapterId: '', file: null });
            } else {
                setStatus({ type: 'error', message: result.error });
            }
        } catch (err) {
            setStatus({ type: 'error', message: 'Something went wrong' });
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Admin Panel</h1>
                    <p className="text-muted-foreground mt-1">Manage notes, subjects and chapters.</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-accent transition-all">View All Notes</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Upload Form */}
                <div className="md:col-span-2 space-y-6">
                    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-6 shadow-sm">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Upload className="h-5 w-5 text-primary" />
                            Upload New Note
                        </h2>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Note Title</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full p-3 bg-accent/20 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                                        placeholder="e.g. Kinematics Important Formulas"
                                        value={formData.title}
                                        onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Class</label>
                                    <select
                                        required
                                        className="w-full p-3 bg-accent/20 border border-border rounded-xl outline-none"
                                        value={formData.classId}
                                        onChange={e => setFormData(prev => ({ ...prev, classId: e.target.value }))}
                                    >
                                        <option value="">Select Class</option>
                                        {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Stream (Optional)</label>
                                    <select
                                        className="w-full p-3 bg-accent/20 border border-border rounded-xl outline-none"
                                        value={formData.streamId}
                                        onChange={e => setFormData(prev => ({ ...prev, streamId: e.target.value }))}
                                    >
                                        <option value="null">None / General</option>
                                        {streams.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Subject</label>
                                    <select
                                        required
                                        className="w-full p-3 bg-accent/20 border border-border rounded-xl outline-none"
                                        value={formData.subjectId}
                                        onChange={e => setFormData(prev => ({ ...prev, subjectId: e.target.value }))}
                                        disabled={!formData.classId}
                                    >
                                        <option value="">Select Subject</option>
                                        {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </select>
                                </div>
                                {!isHiddenChapterClass && (
                                    <div className="space-y-2 text-primary">
                                        <label className="text-sm font-semibold">Chapter</label>
                                        <select
                                            required
                                            className="w-full p-3 bg-accent/20 border border-border rounded-xl outline-none"
                                            value={formData.chapterId}
                                            onChange={e => setFormData(prev => ({ ...prev, chapterId: e.target.value }))}
                                            disabled={!formData.subjectId}
                                        >
                                            <option value="">Select Chapter</option>
                                            {chapters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                        </select>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Select File (PDF / Word)</label>
                                <div className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-all cursor-pointer bg-accent/10 relative">
                                    <input
                                        type="file"
                                        required
                                        accept=".pdf,.doc,.docx"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        onChange={e => setFormData(prev => ({ ...prev, file: e.target.files?.[0] || null }))}
                                    />
                                    <div className="space-y-2">
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                                            <Upload className="h-6 w-6" />
                                        </div>
                                        {formData.file ? (
                                            <p className="font-semibold text-primary">{formData.file.name}</p>
                                        ) : (
                                            <>
                                                <p className="font-semibold">Click to upload or drag and drop</p>
                                                <p className="text-xs text-muted-foreground">PDF or Word files up to 10MB</p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={status.type === 'loading'}
                            className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 disabled:opacity-50 transition-all"
                        >
                            {status.type === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <CheckCircle className="h-5 w-5" />}
                            {status.type === 'loading' ? 'Uploading...' : 'Upload Note'}
                        </button>

                        {status.type === 'success' && (
                            <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-500 rounded-xl flex items-center gap-2 text-sm font-medium">
                                <CheckCircle className="h-4 w-4" /> {status.message}
                            </div>
                        )}
                        {status.type === 'error' && (
                            <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl flex items-center gap-2 text-sm font-medium">
                                <AlertCircle className="h-4 w-4" /> {status.message}
                            </div>
                        )}
                    </form>
                </div>

                {/* Quick Stats / Info */}
                <div className="space-y-6">
                    <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                        <h3 className="font-bold">Instructions</h3>
                        <ul className="text-sm text-muted-foreground space-y-3 list-disc pl-4">
                            <li>Files are stored in <code className="bg-accent px-1 rounded">/src/uploads</code></li>
                            <li>Ensure subjects and chapters exist before uploading notes.</li>
                            <li>PDF files will have a built-in preview.</li>
                        </ul>
                    </div>

                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
                        <h3 className="font-bold text-primary mb-2">Need a new Subject?</h3>
                        <p className="text-sm text-muted-foreground mb-4">You can add new categories directly in the database or via future tools.</p>
                        <button className="text-xs font-bold text-primary uppercase tracking-wider hover:underline">Manage Categories &rarr;</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
