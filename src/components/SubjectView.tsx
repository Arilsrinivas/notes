import { getChapters, getNotes, getSubjects, getClasses } from "@/lib/actions";
import Link from "next/link";
import { ChevronRight, FileText, Download, Eye } from "lucide-react";
import db from "@/lib/db";

interface SubjectViewProps {
    classId: number;
    subjectId: number;
    streamId?: number | null;
}

export default async function SubjectView({ classId, subjectId, streamId }: SubjectViewProps) {
    const [chapters, classes] = await Promise.all([
        getChapters(subjectId),
        getClasses()
    ]);

    const currentClass = classes.find(c => c.id === classId);
    const currentSubject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(subjectId) as any;
    const currentStream = streamId ? db.prepare('SELECT * FROM streams WHERE id = ?').get(streamId) as any : null;

    if (!currentClass || !currentSubject) return <div>Data not found</div>;

    const chaptersWithNotes = await Promise.all(chapters.map(async (ch) => ({
        ...ch,
        notes: await getNotes(ch.id)
    })));

    return (
        <div className="space-y-8">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground overflow-x-auto whitespace-nowrap">
                <Link href="/" className="hover:text-primary">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <Link href={`/class/${classId}`} className="hover:text-primary">{currentClass.name}</Link>
                {currentStream && (
                    <>
                        <ChevronRight className="h-3 w-3" />
                        <Link href={`/class/${classId}/stream/${currentStream.id}`} className="hover:text-primary">{currentStream.name}</Link>
                    </>
                )}
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground font-medium">{currentSubject.name}</span>
            </nav>

            <div>
                <h1 className="text-3xl font-bold">{currentSubject.name} Notes</h1>
                <p className="text-muted-foreground mt-2">Chapter-wise notes and resources.</p>
            </div>

            <div className="space-y-10">
                {chaptersWithNotes.map((chapter) => (
                    <div key={chapter.id} className="space-y-4">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">
                                {chapter.id}
                            </span>
                            {chapter.name}
                        </h2>

                        <div className="grid grid-cols-1 gap-4">
                            {chapter.notes.length > 0 ? (
                                chapter.notes.map((note) => (
                                    <div
                                        key={note.id}
                                        className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:shadow-md transition-all"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center text-muted-foreground">
                                                <FileText className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold">{note.title}</h4>
                                                <p className="text-xs text-muted-foreground">Uploaded on {new Date(note.upload_date).toLocaleDateString()}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Link
                                                href={`/note/${note.id}`}
                                                className="p-2 hover:bg-accent rounded-lg text-muted-foreground hover:text-primary transition-colors"
                                                title="Preview"
                                            >
                                                <Eye className="h-5 w-5" />
                                            </Link>
                                            <a
                                                href={`/uploads/${note.file_path}`}
                                                download
                                                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all font-bold"
                                            >
                                                <Download className="h-4 w-4" />
                                                Download
                                            </a>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center border border-dashed border-border rounded-xl bg-accent/30">
                                    <p className="text-muted-foreground text-sm">No notes available for this chapter yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
