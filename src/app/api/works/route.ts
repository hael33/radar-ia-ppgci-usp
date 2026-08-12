import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Você precisa estar logado para vincular um trabalho.' }, { status: 401 });
    }

    const { toolId, title, publicationUrlOrDoi, description } = await req.json();

    if (!toolId || !title) {
      return NextResponse.json({ error: 'Título do trabalho é obrigatório.' }, { status: 400 });
    }

    const userId = (session.user as any).id;

    const newWork = await prisma.academicWork.create({
      data: {
        toolId,
        userId,
        title,
        publicationUrlOrDoi: publicationUrlOrDoi || null,
        description: description || null,
      },
    });

    return NextResponse.json(newWork, { status: 201 });
  } catch (error: any) {
    console.error('Erro ao adicionar trabalho acadêmico:', error);
    return NextResponse.json({ error: 'Erro ao registrar trabalho acadêmico.' }, { status: 500 });
  }
}
