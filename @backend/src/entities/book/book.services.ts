import { db } from "../../common/db/db.server";
import type { Author } from "../author/author.service";
type BookRead = {
    id: number;
    title: string;
    datePublished: Date;
    isFiction: boolean;
    author: Author;
    //   authorId: number;
  };
  
  type BookWrite = {
    title: string;
    datePublished: Date;
    authorId: number;
    isFiction: boolean;
  };
  
  export async function getBookList(): Promise<BookRead[]> {
    return db.book.findMany({
      select: {
        id: true,
        title: true,
        datePublished: true,
        isFiction: true,
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        //   authorId: true,
      },
    });
  };
  
  export async function getBook(id: number): Promise<BookRead | null> {
    return db.book.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        title: true,
        isFiction: true,
        datePublished: true,
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  };
  
  export async function createBook (book: BookWrite): Promise<BookRead>  {
    const { title, authorId, datePublished, isFiction } = book;
    const parsedDate: Date = new Date(datePublished);
  
    return db.book.create({
      data: {
        title,
        authorId,
        isFiction,
        datePublished: parsedDate,
      },
      select: {
        id: true,
        title: true,
        isFiction: true,
        datePublished: true,
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  };
  
  export async function updateBookById( book: BookWrite,id: number ): Promise<BookRead> {
    const { title, isFiction, datePublished, authorId } = book;
    return db.book.update({
      where: {
        id,
      },
      data: {
        title,
        isFiction,
        datePublished,
        authorId,
      },
      select: {
        id: true,
        title: true,
        isFiction: true,
        datePublished: true,
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  };
  
  export async function deleteBookById(id: number): Promise<void>{
    await db.book.delete({
      where: {
        id,
      },
    });
  };