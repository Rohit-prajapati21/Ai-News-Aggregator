import type { TokenUser } from '../../helper/token.helper'

declare module 'express-serve-static-core' {
  interface Request {
    user?: TokenUser
  }
}

export {}
