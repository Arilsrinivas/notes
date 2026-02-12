import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import db from '@/lib/db';

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;
        const title = formData.get('title') as string;
        const classId = formData.get('classId') as string;
        const streamId = formData.get('streamId') as string;
        const subjectId = formData.get('subjectId') as string;
        const chapterId = formData.get('chapterId') as string;

        if (!file || !title) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const filename = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
        const uploadDir = path.join(process.cwd(), 'public', 'uploads');

        // Ensure upload directory exists
        await mkdir(uploadDir, { recursive: true });

        const filePath = path.join(uploadDir, filename);
        await writeFile(filePath, buffer);

        // Save to DB
        const insert = db.prepare(`
      INSERT INTO notes (title, file_path, class_id, stream_id, subject_id, chapter_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

        insert.run(
            title,
            filename,
            parseInt(classId),
            streamId === 'null' ? null : parseInt(streamId),
            parseInt(subjectId),
            parseInt(chapterId)
        );

        return NextResponse.json({ success: true, filename });
    } catch (error) {
        console.error('Upload Error:', error);
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
    }
}
