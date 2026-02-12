import Link from 'next/link';
import { GraduationCap, ArrowRight } from 'lucide-react';

interface ClassCardProps {
    id: number;
    name: string;
    streamsCount?: number;
    notesCount?: number;
}

export default function ClassCard({ id, name, streamsCount = 0, notesCount = 0 }: ClassCardProps) {
    return (
        <Link
            href={`/class/${id}`}
            className="group relative bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
            <div className="absolute top-0 right-0 -tr-1/4 -tr-y-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />

            <div className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <GraduationCap className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold mb-2">{name} Standard</h3>

                <div className="flex gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex flex-col">
                        <span className="font-semibold text-foreground">{streamsCount}</span>
                        <span>Streams</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-foreground">{notesCount}</span>
                        <span>Notes</span>
                    </div>
                </div>

                <div className="flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Browse Notes <ArrowRight className="h-4 w-4 ml-1 opacity-0 group-hover:opacity-100 transition-all" />
                </div>
            </div>
        </Link>
    );
}
