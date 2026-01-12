// Vitest: Database schema tests for PublishedImage model
import { describe, it, expect } from 'vitest';
// ...test implementation placeholder

import { describe, it, expect } from 'vitest';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('User model', () => {
  it('should create and fetch a user', async () => {
    const user = await prisma.user.create({
      data: {
        username: 'testuser',
        email: 'testuser@example.com',
        passwordHash: 'hash',
      },
    });
    const found = await prisma.user.findUnique({ where: { id: user.id } });
    expect(found).not.toBeNull();
    expect(found.username).toBe('testuser');
    // Clean up
    await prisma.user.delete({ where: { id: user.id } });
  });
});

describe('Post model', () => {
  it('should create and fetch a post', async () => {
    const user = await prisma.user.create({
      data: {
        username: 'testuser2',
        email: 'testuser2@example.com',
        passwordHash: 'hash',
      },
    });
    const post = await prisma.post.create({
      data: {
        imageUrl: 'https://example.com/image.png',
        caption: 'Test caption',
        authorId: user.id,
      },
    });
    const found = await prisma.post.findUnique({ where: { id: post.id } });
    expect(found).not.toBeNull();
    expect(found.imageUrl).toBe('https://example.com/image.png');
    // Clean up
    await prisma.post.delete({ where: { id: post.id } });
    await prisma.user.delete({ where: { id: user.id } });
  });
});
