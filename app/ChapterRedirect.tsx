'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Old Folio bookmarks use /#chapter. Fragments never reach the server.
export default function ChapterRedirect({ slugs }: { slugs: string[] }) {
  const router = useRouter()
  useEffect(() => {
    function followBookmark() {
      const slug = location.hash.slice(1)
      if (slugs.includes(slug)) router.replace('/dapper#' + slug)
    }
    followBookmark()
    window.addEventListener('hashchange', followBookmark)
    return () => window.removeEventListener('hashchange', followBookmark)
  }, [router, slugs])
  return null
}
