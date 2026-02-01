import sanityClient from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

const projectId = (process.env.SANITY_PROJECT_ID || '').trim()
const dataset = process.env.SANITY_DATASET || 'production'

function isValidProjectId(id: string) {
  return /^[a-z0-9-]+$/.test(id)
}

let client: any
let builder: any

if (isValidProjectId(projectId)) {
  client = sanityClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    useCdn: true,
  })

  builder = imageUrlBuilder(client)
} else {
  // Fallback stub client so builds won't fail when SANITY env vars are not set.
  client = {
    fetch: async () => null,
  }

  builder = {
    image: () => ({ url: () => '' }),
  }
}

export { client }
export const urlFor = (source: any) => builder.image(source)

export default client
