import { Container, Button, Group, Text, Paper } from '@mantine/core'

export default function CTA({ children }: { children?: React.ReactNode }) {
  return (
    <Paper withBorder radius="md" style={{ padding: '2rem', marginTop: '2rem' }}>
      <Container size="lg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text size="lg">{children || 'Ready to get started?'} </Text>
        <Group>
          <Button component="a" href="/contact">Get in touch</Button>
        </Group>
      </Container>
    </Paper>
  )
}
