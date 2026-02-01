import { Card, Text, Image, Stack, Title } from '@mantine/core'

export default function SimpleCard({ title, excerpt, image }: { title: string; excerpt?: string; image?: string }) {
  return (
    <Card shadow="sm" padding="lg">
      {image && <Image src={image} alt={title} />}
      <Stack spacing="xs">
        <Title order={4}>{title}</Title>
        {excerpt && <Text size="sm">{excerpt}</Text>}
      </Stack>
    </Card>
  )
}
