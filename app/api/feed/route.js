// GET & PUT /api/feed endpoint

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    let page = parseInt(searchParams.get('page') || '1', 10);
    let limit = parseInt(searchParams.get('limit') || '10', 10);
    if (isNaN(page) || page < 1) return new Response(JSON.stringify({ error: 'Invalid page' }), { status: 400 });
    if (isNaN(limit) || limit < 1) return new Response(JSON.stringify({ error: 'Invalid limit' }), { status: 400 });
    if (limit > 50) limit = 50;
    const skip = (page - 1) * limit;
    const [images, total] = await Promise.all([
      prisma.post.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          imageUrl: true,
          caption: true,
          createdAt: true,
          likes: true,
        },
      }),
      prisma.post.count(),
    ]);
    const totalPages = Math.ceil(total / limit);
    // Map to expected feed format
    const mapped = images.map(img => ({
      id: img.id,
      imageUrl: img.imageUrl,
      prompt: img.caption || '',
      hearts: img.likes.length,
      createdAt: img.createdAt,
    }));
    return new Response(JSON.stringify({ images: mapped, total, page, totalPages }), { status: 200 });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}


export async function PUT(req) {
  try {
    const body = await req.json();
    const { id, hearts } = body;
    if (!id || typeof id !== 'string') return new Response(JSON.stringify({ error: 'Invalid id' }), { status: 400 });
    if (typeof hearts !== 'number' || hearts < 0) return new Response(JSON.stringify({ error: 'Invalid hearts' }), { status: 400 });
    // Find post
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
    // For demo: just return success (hearts are derived from likes count)
    return new Response(JSON.stringify({ ...post, hearts }), { status: 200 });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
