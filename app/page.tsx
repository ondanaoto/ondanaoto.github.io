import { Metadata } from 'next'
import Introduction from './components/Introduction'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export const metadata: Metadata = {
  title: 'My Portfolio',
  description: 'Welcome to my personal portfolio showcasing my projects and skills.',
}

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <Introduction />
        <Projects />
        <Skills />
      </main>
    </div>
  )
}

