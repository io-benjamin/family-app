// Default family prompts - these will be seeded into the database
export const DEFAULT_PROMPTS = [
  // Memories & Stories
  { text: "What's your earliest childhood memory?", category: "memories" },
  { text: "Tell us about a family vacation you'll never forget", category: "memories" },
  { text: "What was your favorite toy or game growing up?", category: "memories" },
  { text: "Describe a meal that reminds you of home", category: "memories" },
  { text: "What's a family tradition you cherish?", category: "memories" },
  { text: "Share a funny story from when you were younger", category: "memories" },
  { text: "What's the best advice you've ever received?", category: "memories" },
  { text: "Tell us about a time you laughed until you cried", category: "memories" },
  
  // Gratitude & Appreciation
  { text: "What are you grateful for today?", category: "gratitude" },
  { text: "Who in the family has inspired you lately?", category: "gratitude" },
  { text: "What's something small that made you smile this week?", category: "gratitude" },
  { text: "Share a moment from today that brought you joy", category: "gratitude" },
  { text: "What's something you appreciate about our family?", category: "gratitude" },
  
  // Dreams & Wishes
  { text: "If you could travel anywhere tomorrow, where would you go?", category: "dreams" },
  { text: "What's something on your bucket list?", category: "dreams" },
  { text: "If you could have any superpower, what would it be?", category: "dreams" },
  { text: "What would you do with a million dollars?", category: "dreams" },
  { text: "Describe your perfect day off", category: "dreams" },
  
  // Fun & Light
  { text: "What song is stuck in your head right now?", category: "fun" },
  { text: "If you were a pizza topping, what would you be?", category: "fun" },
  { text: "What's your current favorite snack?", category: "fun" },
  { text: "Share a photo of what's in front of you right now", category: "fun" },
  { text: "What movie could you watch over and over?", category: "fun" },
  { text: "What's making you laugh lately?", category: "fun" },
  { text: "If you could have dinner with anyone (alive or dead), who?", category: "fun" },
  
  // Deeper Connection
  { text: "What's something you wish others knew about you?", category: "deep" },
  { text: "What's a skill you'd love to learn?", category: "deep" },
  { text: "What are you looking forward to this month?", category: "deep" },
  { text: "What's the nicest thing someone has done for you recently?", category: "deep" },
  { text: "What's something that's been on your mind?", category: "deep" },
  { text: "Share a goal you're working toward", category: "deep" },
  
  // Favorites
  { text: "What's your comfort food?", category: "favorites" },
  { text: "What's a book or show you'd recommend?", category: "favorites" },
  { text: "What's your favorite season and why?", category: "favorites" },
  { text: "What's a song that always puts you in a good mood?", category: "favorites" },
  { text: "What's your favorite thing about weekends?", category: "favorites" },
  
  // Photo Prompts
  { text: "Show us your view right now 📸", category: "photo" },
  { text: "Share a photo of something that made you happy today", category: "photo" },
  { text: "Show us what you're eating or drinking ☕", category: "photo" },
  { text: "Share a selfie! 🤳", category: "photo" },
  { text: "Show us your workspace or where you are", category: "photo" },
]

export const EMOJI_OPTIONS = ['👨', '👩', '👴', '👵', '🧑', '👦', '👧', '👶', '🐶', '🐱', '🦊', '🐻', '🐼', '🐨', '🦁', '🐯', '🌻', '🌈', '⭐', '🌙', '🔥', '💜', '💙', '💚', '🧡', '❤️', '🤍', '🖤']

export const REACTION_EMOJIS = ['❤️', '😂', '😮', '😢', '👏', '🔥', '💯', '🙌', '✨', '🥰']

export function generateFamilyCode(): string {
  const adjectives = ['happy', 'sunny', 'cozy', 'bright', 'warm', 'loving', 'sweet', 'jolly', 'merry', 'kind']
  const nouns = ['home', 'nest', 'crew', 'squad', 'bunch', 'clan', 'tribe', 'fam', 'hub', 'circle']
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
  const noun = nouns[Math.floor(Math.random() * nouns.length)]
  const num = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `${adj}-${noun}-${num}`
}
