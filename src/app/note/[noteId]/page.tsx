import { getNotes, getChapters, getSubjects, getStreams, getClasses } from "@/lib/actions";
import Link from "next/link";
import { ChevronRight, Download, Calendar, BookOpen, Share2 } from "lucide-react";
import db from "@/lib/db";

export default async function NotePage({ params }: { params: Promise<{ noteId: string }> }) {
    const { noteId: noteIdStr } = await params;
    const noteId = parseInt(noteIdStr);
    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(noteId) as any;

    if (!note) return <div>Note not found</div>;

    const [chapter, subject, stream, cls] = await Promise.all([
        db.prepare('SELECT * FROM chapters WHERE id = ?').get(note.chapter_id) as any,
        db.prepare('SELECT * FROM subjects WHERE id = ?').get(note.subject_id) as any,
        note.stream_id ? db.prepare('SELECT * FROM streams WHERE id = ?').get(note.stream_id) as any : null,
        db.prepare('SELECT * FROM classes WHERE id = ?').get(note.class_id) as any
    ]);

    return (
        <div className="space-y-8">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground overflow-x-auto whitespace-nowrap">
                <Link href="/" className="hover:text-primary">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <Link href={`/class/${cls.id}`} className="hover:text-primary">{cls.name}</Link>
                {stream && (
                    <>
                        <ChevronRight className="h-3 w-3" />
                        <Link href={`/class/${cls.id}/stream/${stream.id}`} className="hover:text-primary">{stream.name}</Link>
                    </>
                )}
                <ChevronRight className="h-3 w-3" />
                <Link href={`/class/${cls.id}/stream/${stream?.id}/subject/${subject.id}`} className="hover:text-primary">{subject.name}</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground font-medium truncate">{note.title}</span>
            </nav>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Content */}
                <div className="flex-1 space-y-6">
                    <div className="space-y-4">
                        <h1 className="text-3xl font-bold font-black">{note.title}</h1>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {new Date(note.upload_date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2">
                                <BookOpen className="h-4 w-4" />
                                {chapter.name}
                            </div>
                        </div>
                    </div>

                    {/* PDF Preview */}
                    <div className="aspect-[3/4] md:aspect-video w-full bg-muted rounded-2xl overflow-hidden border border-border shadow-inner">
                        <iframe
                            src={`/uploads/${note.file_path}#toolbar=0`}
                            className="w-full h-full border-none"
                            title={note.title}
                        />
                    </div>
                </div>

                {/* Sidebar Actions */}
                <div className="lg:w-80 space-y-6">
                    <div className="p-6 bg-card border border-border rounded-2xl space-y-4 shadow-sm">
                        <h3 className="font-bold text-lg">Download Note</h3>
                        <p className="text-sm text-muted-foreground">Get a copy of this note for offline study.</p>
                        <a
                            href={`/uploads/${note.file_path}`}
                            download
                            className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                        >
                            <Download className="h-5 w-5" />
                            Download PDF
                        </a>
                        <button className="flex items-center justify-center gap-2 w-full py-3 border border-border rounded-xl text-sm font-semibold hover:bg-accent transition-all">
                            <Share2 className="h-4 w-4" />
                            Share with Friends
                        </button>
                    </div>

                    <div className="p-6 bg-accent/30 border border-border rounded-2xl space-y-4">
                        <h4 className="font-bold">Note Info</h4>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Class</span>
                                <span className="font-medium">{cls.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subject</span>
                                <span className="font-medium">{subject.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Chapter</span>
                                <span className="font-medium">{chapter.name}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
