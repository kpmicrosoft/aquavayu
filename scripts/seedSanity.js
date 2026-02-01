#!/usr/bin/env node
/*
  Seed script for Sanity content.
  Usage: SANITY_PROJECT_ID=... SANITY_DATASET=... SANITY_WRITE_TOKEN=... node scripts/seedSanity.js
  Note: This will run only if valid SANITY env vars are provided.
*/
const clientBuilder = require('@sanity/client')

const projectId = (process.env.SANITY_PROJECT_ID || '').trim()
const dataset = process.env.SANITY_DATASET || 'production'
const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_READ_TOKEN || ''

function isValidProjectId(id) {
  return /^[a-z0-9-]+$/.test(id)
}

async function seed() {
  if (!isValidProjectId(projectId) || !token) {
    console.log('SANITY_PROJECT_ID or SANITY_WRITE_TOKEN missing/invalid. Skipping seed.')
    process.exit(0)
  }

  const client = clientBuilder({ projectId, dataset, token, useCdn: false })

  try {
    console.log('Creating siteSettings...')
    await client.createOrReplace({
      _id: 'siteSettings',
      _type: 'siteSettings',
      siteTitle: 'Aquavayu',
      description: 'Sustainable water safety solutions',
    })

    console.log('Creating author...')
    const author = await client.create({ _type: 'author', name: 'A. Researcher' })

    console.log('Creating sample post...')
    await client.create({
      _type: 'post',
      title: 'Welcome to Aquavayu',
      slug: { _type: 'slug', current: 'welcome' },
      excerpt: 'First post seeded into Sanity.',
      author: { _ref: author._id },
      publishedAt: new Date().toISOString(),
      body: [{ _type: 'block', children: [{ _type: 'span', text: 'This is a seeded post.' }] }],
    })

    console.log('Seeding complete.')
  } catch (err) {
    console.error('Seed failed:', err)
    process.exit(1)
  }
}

seed()
