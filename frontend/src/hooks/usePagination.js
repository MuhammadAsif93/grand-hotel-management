import { useMemo, useState } from 'react'

export function usePagination(rows = [], pageSize = 6) {
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize))
  const pageRows = useMemo(() => {
    const start = (page - 1) * pageSize
    return rows.slice(start, start + pageSize)
  }, [rows, page, pageSize])

  function goTo(p) {
    setPage(Math.min(Math.max(1, p), totalPages))
  }

  return { page, totalPages, pageRows, goTo, nextPage: () => goTo(page + 1), prevPage: () => goTo(page - 1) }
}
