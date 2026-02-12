import { getSubjects, getStreams, getClasses } from "@/lib/actions";
import Link from "next/link";
import { Book, ChevronRight, FileText } from "lucide-react";

export default async function StreamPage({ params }: { params: Promise<{ classId: string, streamId: string }> }) {
    const { classId: classIdStr, streamId: streamIdStr } = await params;
    const classId = parseInt(classIdStr);
    const streamId = parseInt(streamIdStr);

    const [subjects, streams, classes] = await Promise.all([
        getSubjects(streamId, classId),
        getStreams(classId),
        getClasses()
    ]);

    const currentClass = classes.find(c => c.id === classId);
    const currentStream = streams.find(s => s.id === streamId);

    if (!currentClass || !currentStream) return <div>Data not found</div>;

    return (
        <div className="space-y-8">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-primary">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <Link href={`/class/${classId}`} className="hover:text-primary">{currentClass.name}</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground font-medium">{currentStream.name}</span>
            </nav>

            <div>
                <h1 className="text-3xl font-bold">{currentStream.name} - Subjects</h1>
                <p className="text-muted-foreground mt-2">Explore notes for each subject in this stream.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subjects.map((subject) => (
                    <Link
                        key={subject.id}
                        href={`/class/${classId}/stream/${streamId}/subject/${subject.id}`}
                        className="group p-6 bg-card border border-border rounded-2xl hover:border-primary/50 hover:shadow-lg transition-all"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                <Book className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold">{subject.name}</h3>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <FileText className="h-4 w-4" />
                                <span>Browse Chapters</span>
                            </div>
                            <span className="text-primary font-semibold group-hover:translate-x-1 transition-transform">View &rarr;</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
