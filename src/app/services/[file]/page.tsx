import { Suspense } from "react"
import { ServiceEditor } from "@/components/service-editor/service-editor"
import { Skeleton } from "@/components/ui/skeleton"

async function Editor({ params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  return <ServiceEditor file={decodeURIComponent(file)} />
}

export default function ServiceEditorPage({ params }: PageProps<"/services/[file]">) {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-96" />}>
      <Editor params={params} />
    </Suspense>
  )
}
