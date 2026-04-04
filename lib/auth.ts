import jwt from 'jsonwebtoken'

const SECRET = process.env['JWT_SECRET'] || 'changeme-secret-key'

export function signToken(username: string) {
  return jwt.sign({ username }, SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): { username: string } | null {
  try {
    return jwt.verify(token, SECRET) as { username: string }
  } catch {
    return null
  }
}
