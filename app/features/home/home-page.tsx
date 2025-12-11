import { Welcome } from '~/welcome/welcome'
import type { Route } from './+types/home-page'
import TestForm from '~/components/test-form'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'New React Router App' },
    { name: 'description', content: 'Welcome to React Router!' },
  ]
}

export default function Home() {
  return (
    <main className="container mx-auto mt-20">
      <p>Test Form</p>

      <TestForm />
    </main>
  )
}
