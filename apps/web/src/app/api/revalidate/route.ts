import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

import {
  buildRevalidationPlan,
  resolveRevalidationTarget,
} from './revalidation'

export async function POST(request: Request) {
  const expectedSecret = process.env.REVALIDATION_SECRET
  const providedSecret = request.headers.get('x-revalidation-secret')

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ ok: false, error: 'invalid-secret' }, { status: 401 })
  }

  let payload: unknown = {}

  try {
    payload = await request.json()
  } catch {
    payload = {}
  }

  const target = await resolveRevalidationTarget(payload)
  const plan = buildRevalidationPlan(target)

  for (const tag of plan.tags) {
    revalidateTag(tag, 'max')
  }

  return NextResponse.json(plan)
}
