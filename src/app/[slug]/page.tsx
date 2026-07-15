import { redirect, notFound } from 'next/navigation'
import { db } from '@/lib/db'

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const link = await db.link.findUnique({ where: { slug } })

  if (!link) notFound()

  await db.clickEvent.create({ data: { linkId: link.id } })
  await db.link.update({ where: { id: link.id }, data: { clicks: { increment: 1 } } })

  redirect(link.url)
}