const DEMO_USERNAME = 'librarian'
const DEMO_PASSWORD = 'books123'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function login(username: string, password: string): Promise<string> {
  await delay(300)
  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    throw new Error('Incorrect username or password.')
  }
  return `fake-token-${Date.now()}`
}