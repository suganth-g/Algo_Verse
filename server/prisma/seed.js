import { PrismaClient } from '@prisma/client';
import { DSA_CURRICULUM_MODULES } from './curriculumData.js';

const prisma = new PrismaClient();

export async function seed() {
  // 1. Roles
  const studentRole = await prisma.role.upsert({
    where: { name: 'STUDENT' },
    update: {},
    create: { name: 'STUDENT', description: 'Standard learner account' },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN', description: 'Platform administrator' },
  });

  // 2. Development-only sample users (no real PII, placeholder hash)
  const sampleStudent = await prisma.user.upsert({
    where: { email: 'student.dev@algoverse.local' },
    update: {},
    create: {
      email: 'student.dev@algoverse.local',
      username: 'dev_student',
      passwordHash: '$2b$10$devonlyplaceholderhashnotforproduction000000000000',
      profile: {
        create: { fullName: 'Aarav Mehta (Dev Seed)', bio: 'DSA Learner' },
      },
      roles: { create: { roleId: studentRole.id } },
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin.dev@algoverse.local' },
    update: {},
    create: {
      email: 'admin.dev@algoverse.local',
      username: 'dev_admin',
      passwordHash: '$2b$10$devonlyplaceholderhashnotforproduction000000000000',
      profile: {
        create: { fullName: 'AlgoVerse Admin (Dev Seed)' },
      },
      roles: { create: { roleId: adminRole.id } },
    },
  });

  // 3. Complete 16-Module DSA Curriculum
  const path = await prisma.learningPath.upsert({
    where: { slug: 'dsa-mastery' },
    update: {},
    create: {
      slug: 'dsa-mastery',
      title: 'Complete DSA Mastery Path (16 Modules)',
      description: 'Beginner to Expert Data Structures & Algorithms Roadmap',
      order: 1,
    },
  });

  const course = await prisma.course.upsert({
    where: { slug: 'complete-dsa-curriculum' },
    update: {},
    create: {
      learningPathId: path.id,
      slug: 'complete-dsa-curriculum',
      title: 'Complete Data Structures & Algorithms',
      description: 'Comprehensive 16-module curriculum from Fundamentals to Advanced Graph & String Algorithms.',
      level: 'BEGINNER',
      isPublished: true,
    },
  });

  for (const mod of DSA_CURRICULUM_MODULES) {
    const courseModule = await prisma.courseModule.upsert({
      where: { id: `${course.id}-${mod.slug}` },
      update: { title: mod.title, order: mod.order },
      create: {
        id: `${course.id}-${mod.slug}`,
        courseId: course.id,
        title: mod.title,
        order: mod.order,
      },
    });

    const topic = await prisma.topic.upsert({
      where: { slug: mod.slug },
      update: {
        title: mod.title,
        description: mod.description,
        level: mod.level,
        estimatedMinutes: mod.estimatedMinutes,
        objectives: mod.objectives,
        prerequisiteSlugs: mod.prerequisiteSlugs,
        relatedSlugs: mod.relatedSlugs,
        status: 'PUBLISHED',
        order: mod.order,
      },
      create: {
        moduleId: courseModule.id,
        slug: mod.slug,
        title: mod.title,
        description: mod.description,
        level: mod.level,
        estimatedMinutes: mod.estimatedMinutes,
        objectives: mod.objectives,
        prerequisiteSlugs: mod.prerequisiteSlugs,
        relatedSlugs: mod.relatedSlugs,
        status: 'PUBLISHED',
        order: mod.order,
      },
    });

    const subTopic = await prisma.subTopic.upsert({
      where: { id: `${topic.id}-core` },
      update: { title: `${mod.title} Core` },
      create: {
        id: `${topic.id}-core`,
        topicId: topic.id,
        title: `${mod.title} Core`,
        order: 1,
      },
    });

    for (let li = 0; li < mod.lessons.length; li++) {
      const l = mod.lessons[li];
      const lesson = await prisma.lesson.upsert({
        where: { slug: l.slug },
        update: {
          title: l.title,
          contentMd: l.contentMd,
          durationM: l.durationM,
          status: l.status,
          objectives: l.objectives || [],
          codeExamples: l.codeExamples || null,
          exercises: l.exercises || null,
          mistakes: l.mistakes || [],
          interviewTips: l.interviewTips || [],
        },
        create: {
          subTopicId: subTopic.id,
          slug: l.slug,
          title: l.title,
          contentMd: l.contentMd,
          durationM: l.durationM,
          order: li + 1,
          status: l.status,
          objectives: l.objectives || [],
          codeExamples: l.codeExamples || null,
          exercises: l.exercises || null,
          mistakes: l.mistakes || [],
          interviewTips: l.interviewTips || [],
        },
      });

      if (l.quiz) {
        const quiz = await prisma.quiz.upsert({
          where: { id: `quiz-${lesson.slug}` },
          update: { title: l.quiz.title },
          create: {
            id: `quiz-${lesson.slug}`,
            lessonId: lesson.id,
            title: l.quiz.title,
          },
        });

        for (let qi = 0; qi < l.quiz.questions.length; qi++) {
          const q = l.quiz.questions[qi];
          const question = await prisma.quizQuestion.upsert({
            where: { id: `qq-${quiz.id}-${qi}` },
            update: { prompt: q.prompt, type: q.type, difficulty: q.difficulty, explanation: q.explanation || null, codeSnippet: q.codeSnippet || null },
            create: {
              id: `qq-${quiz.id}-${qi}`,
              quizId: quiz.id,
              prompt: q.prompt,
              type: q.type,
              difficulty: q.difficulty,
              explanation: q.explanation || null,
              codeSnippet: q.codeSnippet || null,
              order: qi + 1,
            },
          });

          for (let oi = 0; oi < q.options.length; oi++) {
            const opt = q.options[oi];
            await prisma.quizOption.upsert({
              where: { id: `qo-${question.id}-${oi}` },
              update: { label: opt.label, isCorrect: opt.isCorrect },
              create: {
                id: `qo-${question.id}-${oi}`,
                questionId: question.id,
                label: opt.label,
                isCorrect: opt.isCorrect,
              },
            });
          }
        }
      }
    }
  }

  // 4. Problem Category, Tag, Problem
  const arraysCat = await prisma.problemCategory.upsert({
    where: { slug: 'arrays-hashing' },
    update: {},
    create: { slug: 'arrays-hashing', name: 'Arrays & Hashing' },
  });

  const hashTag = await prisma.problemTag.upsert({
    where: { slug: 'hash-map' },
    update: {},
    create: { slug: 'hash-map', name: 'Hash Map' },
  });

  await prisma.problem.upsert({
    where: { slug: 'two-sum' },
    update: {},
    create: {
      categoryId: arraysCat.id,
      slug: 'two-sum',
      title: 'Two Sum',
      description: 'Return indices of two numbers that add up to target.',
      difficulty: 'EASY',
      isPublished: true,
      tags: { connect: { id: hashTag.id } },
    },
  });

  // 5. Achievement & Contest
  await prisma.achievement.upsert({
    where: { code: 'FIRST_SOLVE' },
    update: {},
    create: {
      code: 'FIRST_SOLVE',
      title: 'First Blood',
      description: 'Solved your first coding problem on AlgoVerse.',
      xpReward: 100,
    },
  });

  await prisma.contest.upsert({
    where: { slug: 'weekly-contest-1' },
    update: {},
    create: {
      slug: 'weekly-contest-1',
      title: 'AlgoVerse Weekly Contest #1',
      status: 'UPCOMING',
      startsAt: new Date(Date.now() + 86400000 * 3),
      endsAt: new Date(Date.now() + 86400000 * 3 + 5400000),
    },
  });

  return { sampleStudentId: sampleStudent.id, courseId: course.id };
}

if (process.argv[1]?.endsWith('seed.js')) {
  seed()
    .then(() => {
      console.log('Seed completed successfully.');
      return prisma.$disconnect();
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      return prisma.$disconnect().then(() => process.exit(1));
    });
}
