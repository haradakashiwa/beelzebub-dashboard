import { NextRequest, NextResponse } from "next/server"
import { st } from "@/lib/server/lang"
import { deleteService, readService, setServiceEnabled, writeService } from "@/lib/server/config"

type Ctx = { params: Promise<{ file: string }> }

function fail(e: unknown) {
  return NextResponse.json({ error: (e as Error).message }, { status: 400 })
}

export async function GET(_: NextRequest, { params }: Ctx) {
  try {
    const svc = await readService((await params).file)
    if (!svc) return NextResponse.json({ error: st("未找到服务") }, { status: 404 })
    return NextResponse.json(svc)
  } catch (e) {
    return fail(e)
  }
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  try {
    const { file } = await params
    const { config, raw } = await req.json()
    await writeService(file, { config, raw })
    return NextResponse.json(await readService(file))
  } catch (e) {
    return fail(e)
  }
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  try {
    const { enabled } = await req.json()
    await setServiceEnabled((await params).file, Boolean(enabled))
    return NextResponse.json({ ok: true })
  } catch (e) {
    return fail(e)
  }
}

export async function DELETE(_: NextRequest, { params }: Ctx) {
  try {
    await deleteService((await params).file)
    return NextResponse.json({ ok: true })
  } catch (e) {
    return fail(e)
  }
}
