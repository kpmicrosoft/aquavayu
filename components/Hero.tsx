import { Container, Title, Text, Button } from '@mantine/core'
import Link from 'next/link'

export default function Hero({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <section className="hero">
      <Container size="lg">
        <Title order={1}>{title || 'aquavayunet'}</Title>
        <Text mt="md" size="lg">{subtitle || 'Sustainable water solutions and consulting.'}</Text>
        <Button mt="xl" component={Link} href="/contact">Contact us</Button>
      </Container>
    </section>
  )
}
