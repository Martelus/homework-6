import { BadRequestException, Injectable } from '@nestjs/common';

export interface Book {
  id: number;
  title: string;
  author: string;
}

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books;
  }

  create(dto: { title?: unknown; author?: unknown } | undefined): Book {
    const title = dto?.title;
    if (typeof title !== 'string' || title.trim() === '') {
      throw new BadRequestException('title must be a non-empty string');
    }

    const author = dto?.author;
    if (author !== undefined && author !== null && typeof author !== 'string') {
      throw new BadRequestException('author must be a string');
    }

    const book: Book = {
      id: this.nextId++,
      title: title.trim(),
      author: typeof author === 'string' ? author.trim() : '',
    };
    this.books.push(book);
    return book;
  }
}
