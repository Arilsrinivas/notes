import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const classes = db.prepare('SELECT * FROM classes').all() as any[];

        // For each class, fetch streams
        const data = classes.map(cls => {
            const streams = db.prepare('SELECT * FROM streams WHERE class_id = ?').all(cls.id);
            return { ...cls, streams };
        });

        return NextResponse.json(data);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch navigation' }, { status: 500 });
    }
}
