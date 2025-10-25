import { Module } from '@nestjs/common';
import { Book, BOOKS_REPO, type BooksRepo } from './tokens';
import { BooksController } from './books.controller';

class inMemoryBooksRepo implements BooksRepo {
  private store = new Map<string, { id: string; name: string }>();

  create(id: string, name: string) {
    this.store.set(id, { id, name });
    return { id, name };
  }

  findAll() {
    return [...this.store.values()];
  }

  findOne(id: string) {
    return this.store.get(id) ?? null;
  }
}

@Module({
  controllers: [BooksController],
  providers: [
    {
      provide: BOOKS_REPO,
      useFactory: () => new inMemoryBooksRepo(),
    },
  ],
  imports: [],
})
export class BooksModule {}
