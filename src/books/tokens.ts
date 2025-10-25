export const BOOKS_REPO = Symbol('BOOKS_REPO');
export type Book = { id: string; name: string };

export interface BooksRepo {
  create: (id: string, title: string) => Book;
  findAll: () => Book[];
  findOne: (id: string) => Book | null;
}
