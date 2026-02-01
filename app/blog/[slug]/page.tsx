import PostClient from '../../../components/PostClient'
import { client } from '../../../lib/sanity/client'
import { postBySlugQuery } from '../../../lib/sanity/queries'

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await client.fetch(postBySlugQuery, { slug: params.slug })

  if (!post) {
    return (
      <main style={{ padding: '2rem' }}>
        <h1>Post not found</h1>
      </main>
    )
  }

  return <PostClient post={post} />
}
