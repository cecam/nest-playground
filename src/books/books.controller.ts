import {
  Controller,
  Get,
  Param,
  Post,
  Inject,
  UseGuards,
  Request,
} from '@nestjs/common';
import { BOOKS_REPO, type BooksRepo } from './tokens';
import { JwtAuthGuard } from 'src/auth/auth.guard';
@Controller('books')
export class BooksController {
  constructor(@Inject(BOOKS_REPO) private readonly repo: BooksRepo) {}

  @Post(':id/:title')
  create(@Param('id') id: string, @Param('title') title: string) {
    return this.repo.create(id, title);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  all(@Request() req) {
    return {
      user: req.user, // comes from validate() on the strategy
      books: this.repo.findAll(),
    };
  }

  @Get(':id')
  one(@Param('id') id: string) {
    return this.repo.findOne(id);
  }
}
