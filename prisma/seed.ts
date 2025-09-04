import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create users
  const user1 = await prisma.user.upsert({
    where: { email: 'john.doe@example.com' },
    update: {},
    create: {
      email: 'john.doe@example.com',
      name: 'John Doe',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'jane.smith@example.com' },
    update: {},
    create: {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
    },
  });

  console.log('✅ Users created:', { user1: user1.name, user2: user2.name });

  // Create posts
  const posts = [
    {
      title: 'Getting Started with TypeScript',
      content: 'TypeScript is a powerful programming language that builds on JavaScript by adding static type definitions. This article covers the basics of getting started with TypeScript in your projects.',
      published: true,
      authorId: user1.id,
    },
    {
      title: 'Building REST APIs with Express.js',
      content: 'Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. Learn how to build RESTful APIs with Express.',
      published: true,
      authorId: user1.id,
    },
    {
      title: 'Database Management with Prisma',
      content: 'Prisma is a next-generation ORM that makes database access easy with type safety and auto-completion. This guide covers the fundamentals of using Prisma in your applications.',
      published: false,
      authorId: user2.id,
    },
    {
      title: 'Deploying to Vercel',
      content: 'Vercel is a platform for frontend frameworks and static sites, built to integrate with your headless content, commerce, or database. Learn how to deploy your applications to Vercel.',
      published: true,
      authorId: user2.id,
    },
    {
      title: 'Best Practices for API Development',
      content: 'Building robust and scalable APIs requires following certain best practices. This article covers authentication, error handling, validation, and documentation strategies.',
      published: true,
      authorId: user1.id,
    },
  ];

  for (const postData of posts) {
    await prisma.post.upsert({
      where: { 
        title_authorId: {
          title: postData.title,
          authorId: postData.authorId,
        }
      },
      update: {},
      create: postData,
    });
  }

  console.log('✅ Posts created:', posts.length);

  // Get final counts
  const userCount = await prisma.user.count();
  const postCount = await prisma.post.count();
  const publishedPostCount = await prisma.post.count({ where: { published: true } });

  console.log('📊 Database summary:');
  console.log(`   Users: ${userCount}`);
  console.log(`   Posts: ${postCount}`);
  console.log(`   Published posts: ${publishedPostCount}`);
  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
