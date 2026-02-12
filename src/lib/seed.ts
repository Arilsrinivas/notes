import db from './db';

const seed = () => {
    // Clear existing data to avoid duplicates
    db.exec('DELETE FROM chapters');
    db.exec('DELETE FROM subjects');
    db.exec('DELETE FROM streams');
    db.exec('DELETE FROM classes');

    const insertClass = db.prepare('INSERT OR IGNORE INTO classes (name) VALUES (?)');
    const insertStream = db.prepare('INSERT OR IGNORE INTO streams (name, class_id) VALUES (?, ?)');
    const insertSubject = db.prepare('INSERT OR IGNORE INTO subjects (name, stream_id, class_id) VALUES (?, ?, ?)');
    const insertChapter = db.prepare('INSERT OR IGNORE INTO chapters (name, subject_id) VALUES (?, ?)');

    // 1. Core Classes
    const coreClasses = ['8th', '9th', '10th', '11th', '12th', 'Diploma'];
    coreClasses.forEach(c => insertClass.run(c));

    const classRows = db.prepare('SELECT * FROM classes').all() as { id: number, name: string }[];
    const classMap = Object.fromEntries(classRows.map(c => [c.name, c.id]));

    // 2. Streams for Higher Secondary (11th & 12th)
    const hsStreams = ['Science (PCMB)', 'Science (PCMC)', 'Commerce', 'Arts'];
    ['11th', '12th'].forEach(cName => {
        hsStreams.forEach(sName => insertStream.run(sName, classMap[cName]));
    });

    // 3. Subjects for 11th Science
    const sc11pcmb = db.prepare('SELECT id FROM streams WHERE name = ? AND class_id = ?').get('Science (PCMB)', classMap['11th']) as { id: number };
    const sc11pcmc = db.prepare('SELECT id FROM streams WHERE name = ? AND class_id = ?').get('Science (PCMC)', classMap['11th']) as { id: number };

    if (sc11pcmb) {
        ['Physics', 'Chemistry', 'Math', 'Biology'].forEach(s => insertSubject.run(s, sc11pcmb.id, classMap['11th']));
    }
    if (sc11pcmc) {
        ['Physics', 'Chemistry', 'Math', 'Computer Science'].forEach(s => insertSubject.run(s, sc11pcmc.id, classMap['11th']));
    }

    // 4. Subjects for General Classes (8th, 9th, 10th)
    const generalSubjects = ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Kannada'];
    ['8th', '9th', '10th'].forEach(cName => {
        generalSubjects.forEach(s => {
            insertSubject.run(s, null, classMap[cName]);
            const sub = db.prepare('SELECT id FROM subjects WHERE name = ? AND class_id = ?').get(s, classMap[cName]) as { id: number };
            if (sub) insertChapter.run('Full Subject Notes', sub.id);
        });
    });

    // 5. Streams & Subjects for Diploma
    const diplomaStreams = ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Electrical & Electronics'];
    diplomaStreams.forEach(sName => insertStream.run(sName, classMap['Diploma']));

    const dipCS = db.prepare('SELECT id FROM streams WHERE name = ? AND class_id = ?').get('Computer Science', classMap['Diploma']) as { id: number };
    if (dipCS) {
        ['C Programming', 'Data Structures', 'Operating Systems', 'Computer Networks'].forEach(s => insertSubject.run(s, dipCS.id, classMap['Diploma']));
    }

    // 6. Sample Chapters
    const phys11 = db.prepare('SELECT id FROM subjects WHERE name = ? AND stream_id = ?').get('Physics', sc11pcmb?.id) as { id: number };
    if (phys11) {
        ['Kinematics', 'Laws of Motion', 'Work, Energy and Power'].forEach(ch => insertChapter.run(ch, phys11.id));
    }
};

seed();
console.log('Database seeded successfully');
