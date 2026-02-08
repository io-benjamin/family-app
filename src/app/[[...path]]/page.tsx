'use client'

import { usePathname } from 'next/navigation'
import dynamic from 'next/dynamic'

// Dynamic imports for each page component
const HomePage = dynamic(() => import('@/components/pages/HomePage'))
const CreatePage = dynamic(() => import('@/components/pages/CreatePage'))
const JoinPage = dynamic(() => import('@/components/pages/JoinPage'))
const FamilyDashboard = dynamic(() => import('@/components/pages/FamilyDashboard'))
const MembersPage = dynamic(() => import('@/components/pages/MembersPage'))
const NotFoundPage = dynamic(() => import('@/components/pages/NotFoundPage'))

export default function CatchAllPage() {
  const pathname = usePathname()
  
  // Remove basePath if present
  const basePath = '/family-app'
  const path = pathname.startsWith(basePath) 
    ? pathname.slice(basePath.length) || '/'
    : pathname

  // Route matching
  const segments = path.split('/').filter(Boolean)

  // Home page
  if (segments.length === 0 || path === '/') {
    return <HomePage />
  }

  // Create page
  if (segments[0] === 'create') {
    return <CreatePage />
  }

  // Join page: /join/[code]
  if (segments[0] === 'join' && segments[1]) {
    return <JoinPage code={segments[1]} />
  }

  // Members page: /[code]/members
  if (segments.length === 2 && segments[1] === 'members') {
    return <MembersPage code={segments[0]} />
  }

  // Family dashboard: /[code]
  if (segments.length === 1) {
    return <FamilyDashboard code={segments[0]} />
  }

  return <NotFoundPage />
}
