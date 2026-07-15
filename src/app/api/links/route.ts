import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { nanoid } from 'nanoid'

export async function GET() {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const links = await db.link.findMany({
      where: { userId: session.id },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { clickEvents: true } } },
    })

    return NextResponse.json({ links })
  } catch (error) {
    console.error('Get links error:', error)
    return NextResponse.json({ error: 'Failed to fetch links' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { url, title } = await req.json()

    if (!url) return NextResponse.json({ error: 'URL is required' }, { status: 400 })

    // Basic URL validation
    try { new URL(url) } catch {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 })
    }

    const slug = nanoid(6)

    const link = await db.link.create({
      data: { url, title: title || null, slug, userId: session.id },
    })

    return NextResponse.json({ link }, { status: 201 })
  } catch (error) {
    console.error('Create link error:', error)
    return NextResponse.json({ error: 'Failed to create link' }, { status: 500 })
  }
}
