import type { ReactNode } from 'react'

interface BifoldCardProps {
  left: ReactNode
  right: ReactNode
  className?: string
  mini?: boolean
}

export function BifoldCard({
  left,
  right,
  className = '',
  mini = false,
}: BifoldCardProps) {
  return (
    <div
      className={`bifold ${mini ? 'bifold--mini' : 'bifold--full'} ${className}`}
    >
      <div className="bifold-page bifold-page--left">{left}</div>
      <div className="bifold-page bifold-page--right">{right}</div>
    </div>
  )
}
