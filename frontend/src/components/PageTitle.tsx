import './PageTitle.css'

interface PageTitleProps {
  children: string
  compact?: boolean
}

export default function PageTitle({ children, compact = false }: PageTitleProps) {
  const className = compact ? 'page-title page-title--compact' : 'page-title'

  return <h1 className={className}>{children}</h1>
}