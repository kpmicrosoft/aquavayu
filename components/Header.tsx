"use client"
import Link from 'next/link';
import { Header as MantineHeader, Container, Group, Anchor, Title, ActionIcon, Menu, Button } from '@mantine/core';
import { useMantineColorScheme } from '@mantine/core';
import { usePathname } from 'next/navigation';

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme()
  return (
    <ActionIcon variant="default" onClick={() => toggleColorScheme()} title="Toggle color scheme">
      {colorScheme === 'dark' ? '🌙' : '☀️'}
    </ActionIcon>
  )
}

export default function Header() {
  const pathname = usePathname() || '/'

  const isActive = (base: string) => {
    if (base === '/') return pathname === '/' || pathname === ''
    return pathname === base || pathname.startsWith(base + '/') || pathname === base
  }

  return (
    <MantineHeader height={60} px="md">
      <Container size="lg" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Title order={4} style={{ margin: 0 }}>Aquavayu</Title>
        <Group spacing="md">
          <Anchor component={Link} href="/">Home</Anchor>

          <Menu withinPortal>
            <Menu.Target>
              <Button variant={isActive('/product-info') ? 'filled' : 'subtle'} color={isActive('/product-info') ? 'blue' : undefined}>Product Info</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item component={Link} href="/product-info#aquavayu">Aquavayu</Menu.Item>
              <Menu.Item component={Link} href="/product-info#safety">How will this keep me safe?</Menu.Item>
              <Menu.Item component={Link} href="/product-info#space">Space requirements</Menu.Item>
              <Menu.Item component={Link} href="/product-info#equipment">Equipment involved</Menu.Item>
              <Menu.Item component={Link} href="/product-info#power">Power requirements</Menu.Item>
              <Menu.Item component={Link} href="/product-info#faq">FAQ</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Menu withinPortal>
            <Menu.Target>
              <Button variant={isActive('/sales') ? 'filled' : 'subtle'} color={isActive('/sales') ? 'blue' : undefined}>Sales</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item component={Link} href="/sales#process">Product sale process</Menu.Item>
              <Menu.Item component={Link} href="/sales#how-it-helps">How will this keep me safe?</Menu.Item>
              <Menu.Item component={Link} href="/sales#faq">Sales FAQ</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Menu withinPortal>
            <Menu.Target>
              <Button variant={isActive('/mission') ? 'filled' : 'subtle'} color={isActive('/mission') ? 'blue' : undefined}>Core Mission</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item component={Link} href="/mission#purpose">Purpose</Menu.Item>
              <Menu.Item component={Link} href="/mission#resources">Resources</Menu.Item>
              <Menu.Item component={Link} href="/mission#prevention">Prevention approaches</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Menu withinPortal>
            <Menu.Target>
              <Button variant={isActive('/customer-service') ? 'filled' : 'subtle'} color={isActive('/customer-service') ? 'blue' : undefined}>Customer Service</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item component={Link} href="/customer-service#product-service">Product service</Menu.Item>
              <Menu.Item component={Link} href="/customer-service#schedule">Schedule</Menu.Item>
              <Menu.Item component={Link} href="/customer-service#helpline">Helpline</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Menu withinPortal>
            <Menu.Target>
              <Button variant={isActive('/about') ? 'filled' : 'subtle'} color={isActive('/about') ? 'blue' : undefined}>About Us</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item component={Link} href="/about#team">Team</Menu.Item>
              <Menu.Item component={Link} href="/about#purpose">Purpose</Menu.Item>
              <Menu.Item component={Link} href="/about#locations">Locations</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Menu withinPortal>
            <Menu.Target>
              <Button variant={isActive('/contact') ? 'filled' : 'subtle'} color={isActive('/contact') ? 'blue' : undefined}>Contact Us</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item component={Link} href="/contact#customer-service">Customer Service</Menu.Item>
              <Menu.Item component={Link} href="/contact#sales">Sales</Menu.Item>
              <Menu.Item component={Link} href="/contact#feedback">Feedback</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <ThemeToggle />
        </Group>
      </Container>
    </MantineHeader>
  );
}
