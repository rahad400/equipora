type UnavailablePageProps = {
  title: string
  description: string
}

export default function UnavailablePage({
  title,
  description,
}: UnavailablePageProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
