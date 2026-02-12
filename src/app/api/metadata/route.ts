import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const parentId = searchParams.get('parentId');

    try {
        let data = [];
        if (type === 'streams') {
            data = db.prepare('SELECT * FROM streams WHERE class_id = ?').all(parentId);
        } else if (type === 'subjects') {
            const streamId = searchParams.get('streamId');
            if (streamId && streamId !== 'null') {
                data = db.prepare('SELECT * FROM subjects WHERE class_id = ? AND stream_id = ?').all(parentId, streamId);
            } else {
                data = db.prepare('SELECT * FROM subjects WHERE class_id = ? AND stream_id IS NULL').all(parentId);
            }
        } else if (type === 'chapters') {
            data = db.prepare('SELECT * FROM chapters WHERE subject_id = ?').all(parentId);
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}
