// POST /api/publish endpoint

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const body = await req.json();
    const { imageUrl, prompt } = body;
    if (!imageUrl || typeof imageUrl !== 'string' || !imageUrl.trim()) {
      return new Response(JSON.stringify({ error: 'imageUrl is required' }), { status: 400 });
    }
    // prompt can be empty string, but must be present
    if (typeof prompt !== 'string') {
      return new Response(JSON.stringify({ error: 'prompt is required' }), { status: 400 });
    }
    // Create new post (published image)
    const post = await prisma.post.create({
      data: {
        imageUrl,
        caption: prompt,
      },
      select: {
        id: true,
        imageUrl: true,
        caption: true,
        createdAt: true,
        likes: true,
      },
    });
    // Return in feed format
    return new Response(
      JSON.stringify({
        id: post.id,
        imageUrl: post.imageUrl,
        prompt: post.caption || '',
        hearts: post.likes.length,
        createdAt: post.createdAt,
      }),
      { status: 201 }
    );
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
