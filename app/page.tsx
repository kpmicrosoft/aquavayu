import HomeClient from '../components/HomeClient';
import { client } from '../lib/sanity/client';
import { siteSettingsQuery, allPostsQuery } from '../lib/sanity/queries';

async function getSiteSettings() {
  return await client.fetch(siteSettingsQuery)
}

async function getAllPosts() {
  return await client.fetch(allPostsQuery)
}

export default async function Home() {
  const settings = await getSiteSettings()
  const posts = await getAllPosts()

  return <HomeClient settings={settings} posts={posts} />
}
