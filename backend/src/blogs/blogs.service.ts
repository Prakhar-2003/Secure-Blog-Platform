import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BlogsService {
  constructor(private prisma: PrismaService) {}

  // ==========================
  // CREATE BLOG
  // ==========================
  async create(data: any, userId: string) {
    const slug = data.title.toLowerCase().replace(/\s+/g, '-');

    return this.prisma.blog.create({
      data: {
        ...data,
        slug,
        userId,
      },
    });
  }

  // ==========================
  // 🔥 GET MY BLOGS (NEW)
  // ==========================
  async getMyBlogs(userId: string) {
    return this.prisma.blog.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // ==========================
  // UPDATE BLOG
  // ==========================
  async update(id: string, data: any, userId: string) {
    const blog = await this.prisma.blog.findUnique({ where: { id } });

    if (!blog) throw new NotFoundException('Blog not found');
    if (blog.userId !== userId)
      throw new ForbiddenException('Not allowed');

    return this.prisma.blog.update({
      where: { id },
      data,
    });
  }

  // ==========================
  // DELETE BLOG
  // ==========================
  async delete(id: string, userId: string) {
    const blog = await this.prisma.blog.findUnique({ where: { id } });

    if (!blog) throw new NotFoundException('Blog not found');
    if (blog.userId !== userId)
      throw new ForbiddenException('Not allowed');

    return this.prisma.blog.delete({ where: { id } });
  }

  // ==========================
  // PAGINATED PUBLIC FEED
  // ==========================
  async findPublicFeed(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [blogs, total] = await Promise.all([
      this.prisma.blog.findMany({
        where: { isPublished: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          user: {
            select: { id: true, email: true },
          },
          _count: {
            select: {
              likes: true,
              comments: true,
            },
          },
        },
      }),
      this.prisma.blog.count({
        where: { isPublished: true },
      }),
    ]);

    return {
      data: blogs,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  // ==========================
  // GET BLOG BY SLUG
  // ==========================
  async findBySlug(slug: string) {
    const blog = await this.prisma.blog.findFirst({
      where: { slug, isPublished: true },
      include: {
        user: {
          select: { id: true, email: true },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
    });

    if (!blog) throw new NotFoundException('Blog not found');

    return blog;
  }

  // ==========================
  // LIKE SYSTEM
  // ==========================
  async likeBlog(blogId: string, userId: string) {
    await this.prisma.like.create({
      data: { blogId, userId },
    });

    const count = await this.prisma.like.count({
      where: { blogId },
    });

    return { likeCount: count };
  }

  async unlikeBlog(blogId: string, userId: string) {
    await this.prisma.like.delete({
      where: {
        userId_blogId: { userId, blogId },
      },
    });

    const count = await this.prisma.like.count({
      where: { blogId },
    });

    return { likeCount: count };
  }

  // ==========================
  // COMMENT SYSTEM
  // ==========================
  async addComment(blogId: string, userId: string, content: string) {
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) throw new NotFoundException('Blog not found');

    return this.prisma.comment.create({
      data: {
        blogId,
        userId,
        content,
      },
      include: {
        user: {
          select: { id: true, email: true },
        },
      },
    });
  }

  async getComments(blogId: string) {
    return this.prisma.comment.findMany({
      where: { blogId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, email: true },
        },
      },
    });
  }
}