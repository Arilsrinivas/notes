import SubjectView from "@/components/SubjectView";

export default async function GeneralSubjectPage({ params }: { params: Promise<{ classId: string, subjectId: string }> }) {
    const { classId: classIdStr, subjectId: subjectIdStr } = await params;

    return (
        <SubjectView
            classId={parseInt(classIdStr)}
            subjectId={parseInt(subjectIdStr)}
        />
    );
}
