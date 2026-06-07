/**
 * Per-page SEO using React 19 native document metadata hoisting.
 * Rendering <title> / <meta> here lifts them into <head> automatically.
 */
interface SeoProps {
  title: string
  description: string
  path?: string
}

const SITE_URL = 'https://thekutiproject.cafe'

export default function Seo({ title, description, path = '/' }: SeoProps) {
  const fullTitle = `${title} | The Kuti Project`
  const url = `${SITE_URL}${path}`

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </>
  )
}
