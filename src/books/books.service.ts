import { Injectable } from '@nestjs/common';

@Injectable()
export class BooksService {
  private books = new Map<string, { id: string; name: string }>();

  create(id: string, name: string) {
    const book = { id, name };
    this.books.set(id, book);
    return book;
  }

  findAll() {
    return [...this.books.values()];
  }

  findOne(id: string) {
    return this.books.get(id) ?? null;
  }
}
