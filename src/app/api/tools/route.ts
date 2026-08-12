import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const phase = searchParams.get('phase') || '';
    const pricing = searchParams.get('pricing') || '';

    // Fetch tools with relations
    const rawTools = await prisma.aITool.findMany({
      include: {
        ratings: true,
        academicWorks: true,
        createdByUser: {
          select: { name: true, email: true },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Map and calculate ratings
    let tools = rawTools.map((tool) => {
      // Overall average
      const totalStars = tool.ratings.reduce((acc, r) => acc + r.ratingStars, 0);
      const overallAvg = tool.ratings.length > 0 ? totalStars / tool.ratings.length : 0;

      // Phase specific average
      let phaseAvg = 0;
      let phaseRatingsCount = 0;
      if (phase) {
        const phaseRatings = tool.ratings.filter((r) => r.phaseName === phase);
        phaseRatingsCount = phaseRatings.length;
        if (phaseRatingsCount > 0) {
          const sumPhase = phaseRatings.reduce((acc, r) => acc + r.ratingStars, 0);
          phaseAvg = sumPhase / phaseRatingsCount;
        }
      }

      return {
        ...tool,
        overallAvg: Number(overallAvg.toFixed(1)),
        phaseAvg: Number(phaseAvg.toFixed(1)),
        totalRatingsCount: tool.ratings.length,
        phaseRatingsCount,
      };
    });

    // Apply text search filter
    if (search) {
      const q = search.toLowerCase();
      tools = tools.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.phases.some((p) => p.toLowerCase().includes(q))
      );
    }

    // Apply pricing filter
    if (pricing && pricing !== 'Todos') {
      tools = tools.filter((t) => t.pricingType === pricing);
    }

    // Apply phase filter and SORT BY HIGHEST AVERAGE STAR RATING
    if (phase) {
      tools = tools.filter((t) => t.phases.includes(phase));
      // Sort primarily by phaseAvg desc, then overallAvg desc
      tools.sort((a, b) => {
        if (b.phaseAvg !== a.phaseAvg) {
          return b.phaseAvg - a.phaseAvg;
        }
        return b.overallAvg - a.overallAvg;
      });
    } else {
      // Default sort by overallAvg desc
      tools.sort((a, b) => b.overallAvg - a.overallAvg);
    }

    return NextResponse.json(tools);
  } catch (error: any) {
    console.error('Erro ao buscar IAs:', error);
    return NextResponse.json({ error: 'Erro ao carregar ferramentas de IA.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Você precisa estar logado para cadastrar uma ferramenta.' }, { status: 401 });
    }

    const body = await req.json();
    const {
      name,
      url,
      summary,
      description,
      usabilityNotes,
      pricingType,
      priceDetails,
      phases,
      academicWork,
    } = body;

    if (!name || !url || !summary || !description || !phases || phases.length === 0) {
      return NextResponse.json({ error: 'Por favor, preencha todos os campos obrigatórios.' }, { status: 400 });
    }

    const userId = (session.user as any).id;

    const newTool = await prisma.aITool.create({
      data: {
        name,
        url,
        summary,
        description,
        usabilityNotes: usabilityNotes || null,
        pricingType: pricingType || 'Freemium',
        priceDetails: priceDetails || null,
        phases,
        createdByUserId: userId,
      },
    });

    // If an academic work was included
    if (academicWork && academicWork.title) {
      await prisma.academicWork.create({
        data: {
          toolId: newTool.id,
          userId,
          title: academicWork.title,
          publicationUrlOrDoi: academicWork.publicationUrlOrDoi || null,
          description: academicWork.description || null,
        },
      });
    }

    return NextResponse.json(newTool, { status: 201 });
  } catch (error: any) {
    console.error('Erro ao criar IA:', error);
    return NextResponse.json({ error: 'Erro ao salvar ferramenta de IA.' }, { status: 500 });
  }
}
