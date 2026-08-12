import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    const tool = await prisma.aITool.findUnique({
      where: { id },
      include: {
        ratings: {
          include: {
            user: { select: { name: true, role: true } },
          },
          orderBy: { createdAt: 'desc' },
        },
        academicWorks: {
          include: {
            user: { select: { name: true, role: true } },
          },
          orderBy: { createdAt: 'desc' },
        },
        createdByUser: {
          select: { name: true, email: true },
        },
      },
    });

    if (!tool) {
      return NextResponse.json({ error: 'Ferramenta não encontrada.' }, { status: 404 });
    }

    // Calculate phase rating breakdown (average per phase)
    const phaseBreakdown: Record<string, { average: number; count: number; starsSum: number }> = {};

    tool.phases.forEach((phase) => {
      phaseBreakdown[phase] = { average: 0, count: 0, starsSum: 0 };
    });

    tool.ratings.forEach((r) => {
      if (!phaseBreakdown[r.phaseName]) {
        phaseBreakdown[r.phaseName] = { average: 0, count: 0, starsSum: 0 };
      }
      phaseBreakdown[r.phaseName].count += 1;
      phaseBreakdown[r.phaseName].starsSum += r.ratingStars;
    });

    Object.keys(phaseBreakdown).forEach((p) => {
      const data = phaseBreakdown[p];
      data.average = data.count > 0 ? Number((data.starsSum / data.count).toFixed(1)) : 0;
    });

    const totalStars = tool.ratings.reduce((acc, r) => acc + r.ratingStars, 0);
    const overallAvg = tool.ratings.length > 0 ? Number((totalStars / tool.ratings.length).toFixed(1)) : 0;

    return NextResponse.json({
      ...tool,
      overallAvg,
      totalRatingsCount: tool.ratings.length,
      phaseBreakdown,
    });
  } catch (error: any) {
    console.error('Erro ao obter detalhes da IA:', error);
    return NextResponse.json({ error: 'Erro ao buscar detalhes da ferramenta.' }, { status: 500 });
  }
}
