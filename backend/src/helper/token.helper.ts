import jwt from 'jsonwebtoken'
export interface TokenUser {
  userId: string
  role: string
}
const sKey = process.env.JWT_KEY as string
export const generateToken = (user: TokenUser) => {
  const token = jwt.sign(user, sKey)
  return token
}

export const validToken = (token: string) => {
  const decodedTokenData = jwt.verify(token, sKey)
  return decodedTokenData
}
