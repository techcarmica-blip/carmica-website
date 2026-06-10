import { Helmet } from 'react-helmet-async'
import { BRAND_NAME_SHORT, SITE_URL, STUDIO_NEIGHBORHOOD } from '../../constants/site'

const SEOHead = ({
  title,
  description,
  canonical,
  keywords,
  ogType = 'website',
  noindex = false,
  schema = null,
}) => {
  const siteUrl = SITE_URL
  const fullTitle = title
    ? `${title} | ${BRAND_NAME_SHORT}`
    : `${BRAND_NAME_SHORT} — Pune's Gloss-Guaranteed Car Care Studio | ${STUDIO_NEIGHBORHOOD}`
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullCanonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:site_name" content={BRAND_NAME_SHORT} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  )
}

export default SEOHead
