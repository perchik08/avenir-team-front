import type * as React from 'react'

type TableCell = {
  content: React.ReactNode
  isHeader?: boolean
}

type TableRow = {
  cells: TableCell[]
}

type TableProps = {
  rows: TableRow[]
}

export function Table({ rows }: TableProps) {
  if (rows.length === 0) {
    return null
  }

  return (
    <div className="rich-text__table-wrap">
      <table className="rich-text__table">
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.cells.map((cell, cellIndex) => {
                const CellTag = cell.isHeader ? 'th' : 'td'

                return <CellTag key={cellIndex}>{cell.content}</CellTag>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
