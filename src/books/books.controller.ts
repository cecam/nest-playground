import { Controller, Get, Param, Post, Inject } from '@nestjs/common';
import { BOOKS_REPO, type BooksRepo } from './tokens';
@Controller('books')
export class BooksController {
  constructor(@Inject(BOOKS_REPO) private readonly repo: BooksRepo) {}

  @Post(':id/:title')
  create(@Param('id') id: string, @Param('title') title: string) {
    return this.repo.create(id, title);
  }

  @Get()
  all() {
    return this.repo.findAll();
  }

  @Get(':id')
  one(@Param('id') id: string) {
    return this.repo.findOne(id);
  }
}
