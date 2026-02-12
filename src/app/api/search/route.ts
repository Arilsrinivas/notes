import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q')?.toLowerCase() || '';

    try {
        const notes = db.prepare(`
      SELECT n.*, s.name as subject_name, c.name as chapter_name
      FROM notes n
      JOIN subjects s ON n.subject_id = s.id
      JOIN chapters c ON n.chapter_id = c.id
      WHERE n.title LIKE ? OR s.name LIKE ? OR c.name LIKE ?
    `).all(`%${q}%`, `%${q}%`, `%${q}%`) as any[];

        return NextResponse.json(notes);
    } catch (error) {
        return NextResponse.json({ error: 'Search failed' }, { status: 500 });
    }
}
