import { getStreams, getClasses, getSubjects } from "@/lib/actions";
import Link from "next/link";
import { Layers, ChevronRight, BookOpen } from "lucide-react";

export default async function ClassPage({ params }: { params: Promise<{ classId: string }> }) {
    const { classId: classIdStr } = await params;
    const classId = parseInt(classIdStr);
    const streams = await getStreams(classId);
    const classes = await getClasses();
    const currentClass = classes.find(c => c.id === classId);

    if (!currentClass) return <div>Class not found</div>;

    // If no streams, fetch subjects directly
    const subjects = streams.length === 0 ? await getSubjects(null, classId) : [];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">{currentClass.name} Standard</h1>
                <p className="text-muted-foreground mt-2">Select a stream or combination to continue.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {streams.length > 0 ? (
                    streams.map((stream) => (
                        <Link
                            key={stream.id}
                            href={`/class/${classId}/stream/${stream.id}`}
                            className="group flex items-center justify-between p-6 bg-card border border-border rounded-2xl hover:border-primary/50 hover:shadow-lg transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                    <Layers className="h-5 w-5" />
                                </div>
                                <span className="font-semibold text-lg">{stream.name}</span>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        </Link>
                    ))
                ) : (
                    subjects.map((subject: any) => (
                        <Link
                            key={subject.id}
                            href={`/class/${classId}/subject/${subject.id}`}
                            className="group flex items-center justify-between p-6 bg-card border border-border rounded-2xl hover:border-primary/50 hover:shadow-lg transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                    <BookOpen className="h-5 w-5" />
                                </div>
                                <span className="font-semibold text-lg">{subject.name}</span>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
