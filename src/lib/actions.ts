import db from './db';

export async function getClasses() {
    return db.prepare('SELECT * FROM classes').all() as { id: number; name: string }[];
}

export async function getStreams(classId: number) {
    return db.prepare('SELECT * FROM streams WHERE class_id = ?').all(classId) as { id: number; name: string; class_id: number }[];
}

export async function getSubjects(streamId: number | null, classId: number) {
    if (streamId) {
        return db.prepare('SELECT * FROM subjects WHERE stream_id = ? AND class_id = ?').all(streamId, classId) as { id: number; name: string; stream_id: number; class_id: number }[];
    }
    return db.prepare('SELECT * FROM subjects WHERE class_id = ? AND stream_id IS NULL').all(classId) as { id: number; name: string; stream_id: number | null; class_id: number }[];
}

export async function getChapters(subjectId: number) {
    return db.prepare('SELECT * FROM chapters WHERE subject_id = ?').all(subjectId) as { id: number; name: string; subject_id: number }[];
}

export async function getNotes(chapterId: number) {
    return db.prepare('SELECT * FROM notes WHERE chapter_id = ?').all(chapterId) as any[];
}
