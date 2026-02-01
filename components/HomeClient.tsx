"use client"
import Link from 'next/link'
import React from 'react'
import { Container, Title, Text, Button, SimpleGrid } from '@mantine/core'
import Footer from './Footer'
import Hero from './Hero'
import CTA from './CTA'
import SimpleCard from './SimpleCard'
import { urlFor } from '../lib/sanity/client'

export default function HomeClient({ settings, posts }: { settings: any; posts: any[] }) {
  return (
    <>
      <Hero title={settings?.siteTitle} subtitle={settings?.description} />

      <Container size="lg">
        <Title order={2} style={{ marginTop: '2rem' }}>Latest posts</Title>
        <SimpleGrid cols={3} spacing="lg" breakpoints={[{ maxWidth: 'sm', cols: 1 }]}> 
          {posts?.map((p: any) => (
            <Link key={p.slug?.current} href={`/blog/${p.slug?.current}`} style={{ textDecoration: 'none' }}>
              <SimpleCard title={p.title} excerpt={p.excerpt} image={p.coverImage ? urlFor(p.coverImage).url() : undefined} />
            </Link>
          ))}
        </SimpleGrid>
        <CTA>Want to hear more? We publish updates regularly.</CTA>
      </Container>

      <Footer />
    </>
  )
}
