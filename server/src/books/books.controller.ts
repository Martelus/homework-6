import { Body, Controller, Get, Post } from '@nestjs/common';
import { Book, BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body() body: { title?: unknown; author?: unknown }): Book {
    return this.booksService.create(body);
  }
}
