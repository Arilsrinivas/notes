import SubjectView from "@/components/SubjectView";

export default async function SubjectPage({ params }: { params: Promise<{ classId: string, streamId: string, subjectId: string }> }) {
    const { classId: classIdStr, streamId: streamIdStr, subjectId: subjectIdStr } = await params;

    return (
        <SubjectView
            classId={parseInt(classIdStr)}
            streamId={parseInt(streamIdStr)}
            subjectId={parseInt(subjectIdStr)}
        />
    );
}
