const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

const SALT_ROUNDS = 10;

const DEMO_EXAM_CODE = 'DEMO-WEB-101';

async function seedUsers() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@lms.local';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'Admin123!';
  const adminName = process.env.SEED_ADMIN_NAME ?? 'Dashboard Admin';

  const studentEmail = process.env.SEED_STUDENT_EMAIL ?? 'student@lms.local';
  const studentPassword = process.env.SEED_STUDENT_PASSWORD ?? 'Student123!';
  const studentName = process.env.SEED_STUDENT_NAME ?? 'Demo Student';

  const adminHash = await bcrypt.hash(adminPassword, SALT_ROUNDS);
  const studentHash = await bcrypt.hash(studentPassword, SALT_ROUNDS);

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    create: {
      name: adminName,
      email: adminEmail,
      role: 'super_admin',
      passwordHash: adminHash,
    },
    update: {
      name: adminName,
      role: 'super_admin',
      passwordHash: adminHash,
    },
  });

  await prisma.admin.upsert({
    where: { accountId: adminUser.id },
    create: { accountId: adminUser.id },
    update: {},
  });

  const studentUser = await prisma.user.upsert({
    where: { email: studentEmail },
    create: {
      name: studentName,
      email: studentEmail,
      role: 'student',
      passwordHash: studentHash,
    },
    update: {
      name: studentName,
      role: 'student',
      passwordHash: studentHash,
    },
  });

  console.log('Users:');
  console.log(`  Admin:   ${adminEmail}`);
  console.log(`  Student: ${studentEmail}`);

  return { adminUser, studentUser };
}

async function getOrCreateLanguage() {
  let row = await prisma.language.findFirst({ where: { name: 'English' } });
  if (!row) {
    row = await prisma.language.create({
      data: {
        name: 'English',
        description: 'Default course language',
      },
    });
  }
  let ar = await prisma.language.findFirst({ where: { name: 'Arabic' } });
  if (!ar) {
    ar = await prisma.language.create({
      data: {
        name: 'Arabic',
        description: 'Arabic assessments',
      },
    });
  }
  return row;
}

async function getOrCreateCategory() {
  let row = await prisma.category.findFirst({ where: { title: 'Computer Science' } });
  if (!row) {
    row = await prisma.category.create({
      data: { title: 'Computer Science' },
    });
  }
  let row2 = await prisma.category.findFirst({ where: { title: 'Data & SQL' } });
  if (!row2) {
    row2 = await prisma.category.create({
      data: { title: 'Data & SQL' },
    });
  }
  return row;
}

async function getOrCreateExamTypes() {
  let quiz = await prisma.examType.findFirst({ where: { name: 'Quiz' } });
  if (!quiz) {
    quiz = await prisma.examType.create({
      data: {
        name: 'Quiz',
        description: 'Short formative checks',
      },
    });
  }
  let fin = await prisma.examType.findFirst({ where: { name: 'Final Exam' } });
  if (!fin) {
    fin = await prisma.examType.create({
      data: {
        name: 'Final Exam',
        description: 'End-of-course exam',
      },
    });
  }
  return quiz;
}

async function getOrCreateQuestionTypes() {
  let mcq = await prisma.questionType.findFirst({ where: { type: 'MCQ' } });
  if (!mcq) {
    mcq = await prisma.questionType.create({
      data: {
        type: 'MCQ',
        hint: 'Single correct answer from listed options',
        description: 'Multiple choice',
      },
    });
  }
  let trueFalse = await prisma.questionType.findFirst({ where: { type: 'True/False' } });
  if (!trueFalse) {
    trueFalse = await prisma.questionType.create({
      data: {
        type: 'True/False',
        hint: 'Learner selects true or false',
        description: 'Auto graded true or false question',
      },
    });
  }
  let upload = await prisma.questionType.findFirst({ where: { type: 'File upload' } });
  if (!upload) {
    upload = await prisma.questionType.create({
      data: {
        type: 'File upload',
        hint: 'Learner submits a file',
        description: 'Manually graded or attachment',
      },
    });
  }
  return { mcq, trueFalse, upload };
}

async function seedDemoExamGraph(adminDbId, languageId, categoryId, examTypeId, questionTypes) {
  let exam = await prisma.exam.findFirst({
    where: { code: DEMO_EXAM_CODE },
  });
  if (!exam) {
    exam = await prisma.exam.create({
      data: {
        code: DEMO_EXAM_CODE,
        ownerId: adminDbId,
        title: 'Web foundations demo',
        subTitle: 'HTML, HTTP, and TypeScript basics',
        image: 'https://picsum.photos/seed/lmsexam/640/320',
        gradePercentage: '60',
        languageId,
        status: 'published',
        numberOfQuestions: 3,
        categoryId,
        examTypeId,
        examTime: 60,
        showCorrection: true,
      },
    });
  }

  let instance = await prisma.examInstance.findFirst({
    where: { examId: exam.id, name: '2026 Sprint A' },
  });
  if (!instance) {
    instance = await prisma.examInstance.create({
      data: {
        examId: exam.id,
        name: '2026 Sprint A',
        description: 'First public instance with sample MCQs and upload',
      },
    });
  }

  let startForm = await prisma.startForm.findFirst({
    where: { title: 'Before you begin', subTitle: 'Read the instructions' },
  });
  if (!startForm) {
    startForm = await prisma.startForm.create({
      data: {
        title: 'Before you begin',
        subTitle: 'Read the instructions',
        description: 'You have 60 minutes. MCQs are auto-graded; uploads are reviewed later.',
        showConfiguration: true,
        showCondition: true,
      },
    });
  }

  let endForm = await prisma.endForm.findFirst({
    where: { title: 'Thank you', subTitle: 'Submission received' },
  });
  if (!endForm) {
    endForm = await prisma.endForm.create({
      data: {
        title: 'Thank you',
        subTitle: 'Submission received',
        description: 'You can review corrections when enabled for this exam.',
        showConfiguration: false,
        showCondition: false,
      },
    });
  }

  if (instance.startFormId !== startForm.id || instance.endFormId !== endForm.id) {
    instance = await prisma.examInstance.update({
      where: { id: instance.id },
      data: {
        startFormId: startForm.id,
        endFormId: endForm.id,
      },
    });
  }

  const q1 = await prisma.question.findFirst({
    where: { examInstanceId: instance.id, questionNumber: 1 },
  });
  let q1Row = q1;
  if (!q1Row) {
    q1Row = await prisma.question.create({
      data: {
        examInstanceId: instance.id,
        questionTypeId: questionTypes.mcq.id,
        questionText: 'What does HTTP stand for?',
        questionNumber: 1,
        correctAnswerGrade: '3',
        wrongAnswerGrade: '0',
        hint: 'Application layer protocol for the web.',
        showGrade: true,
      },
    });
    await prisma.questionField.createMany({
      data: [
        { questionId: q1Row.id, field: 'Hypertext Transfer Protocol', isCorrect: true },
        { questionId: q1Row.id, field: 'High Transfer Text Protocol', isCorrect: false },
        { questionId: q1Row.id, field: 'Host Telemetry Transport Packet', isCorrect: false },
      ],
    });
  }

  const q2 = await prisma.question.findFirst({
    where: { examInstanceId: instance.id, questionNumber: 2 },
  });
  let q2Row = q2;
  if (!q2Row) {
    q2Row = await prisma.question.create({
      data: {
        examInstanceId: instance.id,
        questionTypeId: questionTypes.mcq.id,
        questionText: 'TypeScript is a superset of which language?',
        questionNumber: 2,
        correctAnswerGrade: '4',
        wrongAnswerGrade: '0',
        showGrade: true,
      },
    });
    await prisma.questionField.createMany({
      data: [
        { questionId: q2Row.id, field: 'JavaScript', isCorrect: true },
        { questionId: q2Row.id, field: 'Java', isCorrect: false },
        { questionId: q2Row.id, field: 'Python', isCorrect: false },
      ],
    });
  }

  const q3 = await prisma.question.findFirst({
    where: { examInstanceId: instance.id, questionNumber: 3 },
  });
  let q3Row = q3;
  if (!q3Row) {
    q3Row = await prisma.question.create({
      data: {
        examInstanceId: instance.id,
        questionTypeId: questionTypes.upload.id,
        questionText: 'Upload a short note (txt/pdf) explaining same-origin policy in one paragraph.',
        questionNumber: 3,
        correctAnswerGrade: '10',
        wrongAnswerGrade: '0',
        showGrade: true,
      },
    });
    await prisma.questionFile.create({
      data: {
        questionId: q3Row.id,
        path: '/sample-assets/demo-question-blank.pdf',
      },
    });
  }

  const examFileExists = await prisma.examFile.findFirst({ where: { examId: exam.id } });
  if (!examFileExists) {
    await prisma.examFile.create({
      data: {
        examId: exam.id,
        path: '/sample-assets/demo-syllabus.pdf',
      },
    });
  }

  const startsAt = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
  const endsAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  let examEvent = await prisma.examEvent.findFirst({
    where: {
      examInstanceId: instance.id,
    },
  });
  if (!examEvent) {
    examEvent = await prisma.examEvent.create({
      data: {
        examId: exam.id,
        examInstanceId: instance.id,
        startDate: startsAt,
        endDate: endsAt,
      },
    });
  } else {
    examEvent = await prisma.examEvent.update({
      where: { id: examEvent.id },
      data: {
        examId: exam.id,
        startDate: startsAt,
        endDate: endsAt,
      },
    });
  }

  const sessionExists = await prisma.session.findFirst({
    where: { title: 'Live review — Web foundations' },
  });
  let session = sessionExists;
  if (!session) {
    session = await prisma.session.create({
      data: {
        courseId: 1001,
        title: 'Live review — Web foundations',
        date: new Date(),
        startTime: new Date('1970-01-01T10:00:00.000Z'),
        endTime: new Date('1970-01-01T11:30:00.000Z'),
        url: 'https://meet.example.com/lms-web-foundations',
        sessionNumber: 1,
      },
    });
  }

  const linkExists = await prisma.sessionExamEvent.findFirst({
    where: {
      sessionId: session.id,
      examEventId: examEvent.id,
    },
  });
  if (!linkExists) {
    await prisma.sessionExamEvent.create({
      data: {
        sessionId: session.id,
        examEventId: examEvent.id,
      },
    });
  }

  const fields1 = await prisma.questionField.findMany({
    where: { questionId: q1Row.id },
    orderBy: { id: 'asc' },
  });
  const fields2 = await prisma.questionField.findMany({
    where: { questionId: q2Row.id },
    orderBy: { id: 'asc' },
  });

  return {
    exam,
    instance,
    examEvent,
    questions: {
      q1: q1Row,
      q2: q2Row,
      q3: q3Row,
      fields1,
      fields2,
    },
  };
}

async function seedSampleAssignment(studentUserId, graph) {
  const { examEvent, questions } = graph;
  const correctF1 = questions.fields1.find((f) => f.isCorrect === true);
  const wrongF2 = questions.fields2.find((f) => f.isCorrect === false);
  const due1 = Number(questions.q1.correctAnswerGrade ?? 0);
  const due2wrong = Number(questions.q2.wrongAnswerGrade ?? 0);
  const gradeTotal = String(due1 + due2wrong);
  let assignment = await prisma.assignmentUser.findFirst({
    where: {
      examEventId: examEvent.id,
      traineeId: studentUserId,
      status: 'submitted',
    },
  });
  if (assignment) {
    console.log(`Sample assignment already exists (#${assignment.id}), skipping.`);
    return;
  }
  assignment = await prisma.assignmentUser.create({
    data: {
      examEventId: examEvent.id,
      traineeId: studentUserId,
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
      status: 'submitted',
      correctAnswersCount: 1,
      wrongAnswersCount: 1,
      grade: gradeTotal,
    },
  });

  await prisma.answer.createMany({
    data: [
      {
        assignmentUserId: assignment.id,
        questionId: questions.q1.id,
        questionFieldId: correctF1 ? correctF1.id : null,
        dueGrade: String(due1),
      },
      {
        assignmentUserId: assignment.id,
        questionId: questions.q2.id,
        questionFieldId: wrongF2 ? wrongF2.id : null,
        dueGrade: String(due2wrong),
      },
      {
        assignmentUserId: assignment.id,
        questionId: questions.q3.id,
        questionFieldId: null,
        filePath: '/uploads/demo/essay-placeholder.txt',
        dueGrade: '0',
      },
    ],
  });

  console.log(`Sample submitted assignment created (#${assignment.id}) for Results demo.`);
}

async function main() {
  console.log('Seeding LMS demo data...\n');

  const { adminUser, studentUser } = await seedUsers();

  const adminProfile = await prisma.admin.findUniqueOrThrow({
    where: { accountId: adminUser.id },
  });

  const language = await getOrCreateLanguage();
  await getOrCreateCategory();
  const examType = await getOrCreateExamTypes();
  const questionTypes = await getOrCreateQuestionTypes();

  const category = await prisma.category.findFirst({ where: { title: 'Computer Science' } });
  if (!category) {
    throw new Error('Category "Computer Science" missing after seed step');
  }

  const graph = await seedDemoExamGraph(
    adminProfile.id,
    language.id,
    category.id,
    examType.id,
    questionTypes,
  );

  await seedSampleAssignment(studentUser.id, graph);

  console.log('\nCatalog & exam demo:');
  console.log(`  Exam code: ${DEMO_EXAM_CODE} (#${graph.exam.id})`);
  console.log(`  Open exam event #: ${graph.examEvent.id} (students see this in My Exams)`);
  console.log('  Session + session↔exam link created when missing.');
  console.log('\nPasswords: SEED_* env overrides (see backend/.env.example).\nDone.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
