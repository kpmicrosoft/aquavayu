import BlogClient from '../../components/BlogClient'
import { client } from '../../lib/sanity/client'
import { allPostsQuery } from '../../lib/sanity/queries'

async function getPosts() {
  return await client.fetch(allPostsQuery)
}

export default async function BlogPage() {
  const posts = await getPosts()
  return <BlogClient posts={posts} />
}
