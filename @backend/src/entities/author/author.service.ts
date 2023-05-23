import { db } from "../../common/db/db.server";

export type Author = {
    id: number;
    firstName: string;
    lastName: string;
  };
export async function getAuthorsList(): Promise<Author[]> {
    return db.author.findMany({
        select: {
            id: true,
            firstName: true,
            lastName: true,
            createdAt: true
        }
    })
}

export async function getAuthorById(id: number): Promise<Author | null> {
    return db.author.findUnique({
        where: {
            id,
        },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            createdAt: true
        }
    })
} 

export async function createAuthor(author: Omit<Author, "id">): Promise<Author> {
    const { firstName, lastName } = author
    return db.author.create(
        {
            data: {
                firstName,
                lastName
            },
            select: {
                id: true,
                firstName: true,
                lastName: true
            }
        }
    )
}

export async function updateAuthor(author:Omit<Author, 'id'>, id:number): Promise<Author> {
    const { firstName, lastName,  } = author
    return db.author.update({
        where: {
            id
        },
        data: {
            firstName,
            lastName
        },
        select: {
            id: true,
            firstName: true,
            lastName: true
        }
    })
}

export async function deleteAuthorById(id: number) :Promise<void> {
    await db.author.delete({
        where: {
            id
        }
    })
}