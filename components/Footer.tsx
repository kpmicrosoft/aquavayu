import { Container, Text } from '@mantine/core';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #eee', marginTop: '3rem', padding: '2rem 0' }}>
      <Container size="lg">
        <Text size="sm">© {new Date().getFullYear()} Aquavayu. All rights reserved.</Text>
      </Container>
    </footer>
  );
}
