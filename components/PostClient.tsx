"use client"
import React from 'react'
import { Container, Title, Text } from '@mantine/core'
import Footer from './Footer'
import { urlFor } from '../lib/sanity/client'

function renderBlocks(blocks: any[]) {
  if (!blocks) return null
  return blocks.map((b, i) => {
    if (b._type === 'block') {
      const text = (b.children || []).map((c: any) => c.text).join('')
      return <p key={i}>{text}</p>
    }
    return null
  })
}

export default function PostClient({ post }: { post: any }) {
  const imageUrl = post?.coverImage ? urlFor(post.coverImage).url() : null

  return (
    <>

      <Container size="lg" style={{ padding: '2rem 0' }}>
        <Title order={1}>{post?.title}</Title>
        <Text size="sm" color="dimmed">{post?.author?.name} — {post?.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ''}</Text>
        {imageUrl && <img src={imageUrl} alt={post.title} style={{ maxWidth: '100%', marginTop: '1rem' }} />}
        <div style={{ marginTop: '1.5rem' }}>{renderBlocks(post?.body)}</div>
      </Container>
      <Footer />
    </>
  )
}
