import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params

    const link = await db.link.findUnique({ where: { id } })
    if (!link) return NextResponse.json({ error: 'Link not found' }, { status: 404 })
    if (link.userId !== session.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    await db.link.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete link error:', error)
    return NextResponse.json({ error: 'Failed to delete link' }, { status: 500 })
  }
}