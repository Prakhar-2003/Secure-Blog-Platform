import {
  Controller,
  Post,
  Patch,
  Delete,
  Get,
  Body,
  Param,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller()
export class BlogsController {
  constructor(private readonly blogsService: BlogsService) {}

  // ==========================
  // CREATE BLOG
  // ==========================
  @UseGuards(JwtAuthGuard)
  @Post('blogs')
  create(@Body() body, @Req() req) {
    return this.blogsService.create(body, req.user.userId);
  }

  // ==========================
  // 🔥 GET MY BLOGS (IMPORTANT FIX)
  // ==========================
  @UseGuards(JwtAuthGuard)
  @Get('blogs')
  getMyBlogs(@Req() req) {
    return this.blogsService.getMyBlogs(req.user.userId);
  }

  // ==========================
  // UPDATE
  // ==========================
  @UseGuards(JwtAuthGuard)
  @Patch('blogs/:id')
  update(@Param('id') id: string, @Body() body, @Req() req) {
    return this.blogsService.update(id, body, req.user.userId);
  }

  // ==========================
  // DELETE
  // ==========================
  @UseGuards(JwtAuthGuard)
  @Delete('blogs/:id')
  delete(@Param('id') id: string, @Req() req) {
    return this.blogsService.delete(id, req.user.userId);
  }

  // ==========================
  // LIKE
  // ==========================
  @UseGuards(JwtAuthGuard)
  @Post('blogs/:id/like')
  likeBlog(@Param('id') id: string, @Req() req) {
    return this.blogsService.likeBlog(id, req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('blogs/:id/like')
  unlikeBlog(@Param('id') id: string, @Req() req) {
    return this.blogsService.unlikeBlog(id, req.user.userId);
  }

  // ==========================
  // COMMENTS
  // ==========================
  @UseGuards(JwtAuthGuard)
  @Post('blogs/:id/comments')
  addComment(
    @Param('id') id: string,
    @Req() req,
    @Body('content') content: string,
  ) {
    return this.blogsService.addComment(id, req.user.userId, content);
  }

  @Get('blogs/:id/comments')
  getComments(@Param('id') id: string) {
    return this.blogsService.getComments(id);
  }

  // ==========================
  // PUBLIC FEED
  // ==========================
  @Get('public/feed')
  findPublicFeed(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    return this.blogsService.findPublicFeed(
      parseInt(page),
      parseInt(limit),
    );
  }

  @Get('public/blogs/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.blogsService.findBySlug(slug);
  }
}