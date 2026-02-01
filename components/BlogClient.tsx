"use client"
import Link from 'next/link'
import React from 'react'
import { Container, Title, SimpleGrid } from '@mantine/core'
import Header from './Header'
import Footer from './Footer'
import SimpleCard from './SimpleCard'
import { urlFor } from '../lib/sanity/client'

export default function BlogClient({ posts }: { posts: any[] }) {
  return (
    <>
      <Container size="lg" style={{ padding: '2rem 0' }}>
        <Title order={2}>Blog</Title>
        <SimpleGrid cols={3} spacing="lg" breakpoints={[{ maxWidth: 'sm', cols: 1 }]}> 
          {posts?.map((p: any) => (
            <Link key={p.slug?.current} href={`/blog/${p.slug?.current}`} style={{ textDecoration: 'none' }}>
              <SimpleCard title={p.title} excerpt={p.excerpt} image={p.coverImage ? urlFor(p.coverImage).url() : undefined} />
            </Link>
          ))}
        </SimpleGrid>
      </Container>
      <Footer />
    </>
  )
}
