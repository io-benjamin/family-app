import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Heart, Users, MessageCircle, Flame } from 'lucide-react'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white text-4xl mb-8 shadow-xl shadow-rose-500/30">
            ❤️
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Bring Your Family{' '}
            <span className="bg-gradient-to-r from-rose-500 to-orange-400 bg-clip-text text-transparent">
              Closer
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
            One prompt a day. Share stories, photos, and laughter. 
            Stay connected no matter the distance.
          </p>
          <Link href="/create">
            <Button size="lg" className="text-lg px-10 py-5">
              Start Your Family Circle
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="Easy Joining"
            description="Share a link. No sign-up needed. Grandma-friendly."
          />
          <FeatureCard
            icon={<MessageCircle className="w-8 h-8" />}
            title="Daily Prompts"
            description="Fun questions that spark conversations and memories."
          />
          <FeatureCard
            icon={<Heart className="w-8 h-8" />}
            title="React & Comment"
            description="Show love with emoji reactions and comments."
          />
          <FeatureCard
            icon={<Flame className="w-8 h-8" />}
            title="Family Streaks"
            description="Keep the connection alive day after day."
          />
        </div>

        {/* Example */}
        <div className="mt-20 max-w-2xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl">
            <div className="text-center mb-6">
              <span className="text-sm text-rose-500 font-medium">Today&apos;s Prompt</span>
              <p className="text-2xl font-medium text-slate-800 dark:text-white mt-2">
                What&apos;s your earliest childhood memory?
              </p>
            </div>
            <div className="space-y-4">
              <ExampleResponse
                emoji="👵"
                name="Grandma"
                text="I remember picking strawberries with my mother in the garden. The sun was so warm..."
              />
              <ExampleResponse
                emoji="👨"
                name="Dad"
                text="Playing in the backyard with my dog Rusty. Miss that old boy 🐕"
              />
              <ExampleResponse
                emoji="👧"
                name="Emma"
                text="Going to the beach with you all! I was probably 3 or 4 🏖️"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-500 dark:text-slate-400 mb-4">
            It takes 30 seconds to get started
          </p>
          <Link href="/create">
            <Button variant="outline" size="lg">
              Create Family Circle
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-2xl p-6 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 dark:from-rose-900/30 dark:to-orange-900/30 text-rose-500 mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-lg text-slate-800 dark:text-white mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm">{description}</p>
    </div>
  )
}

function ExampleResponse({ emoji, name, text }: { emoji: string; name: string; text: string }) {
  return (
    <div className="flex gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 dark:from-rose-900/30 dark:to-orange-900/30 flex items-center justify-center text-xl">
        {emoji}
      </div>
      <div>
        <span className="font-medium text-slate-700 dark:text-slate-300">{name}</span>
        <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">{text}</p>
      </div>
    </div>
  )
}
