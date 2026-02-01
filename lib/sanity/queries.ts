export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteTitle,
  description,
  logo
}`

export const allPostsQuery = `*[_type == "post"]{title, slug, excerpt, publishedAt, coverImage}`

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0]{
  title,
  slug,
  excerpt,
  publishedAt,
  coverImage,
  author-> {name},
  body
}`
