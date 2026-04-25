type PageHeadingProps = {
  title: string
}

function PageHeading({ title }: PageHeadingProps) {
  return <h1>{title}</h1>
}

export default PageHeading
