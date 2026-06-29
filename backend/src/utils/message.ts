export const SYSTEM = {
  INTERNAL_ERROR: {
    code: 'SYS_9000',
    message: 'Internal server error',
    statusCode: 500,
  },
} as const
export const USER = {
  ERROR: {
    NOT_FOUND: {
      code: 'USER_2001',
      message: 'User not found',
      statusCode: 404,
    },
    ALREADY_EXISTS: {
      code: 'USER_2002',
      message: 'User already exists',
      statusCode: 409,
    },
    CREATE_FAILED: {
      code: 'USER_2003',
      message: 'User creation failed',
      statusCode: 500,
    },
    UPDATE_FAILED: {
      code: 'USER_2004',
      message: 'User update failed',
      statusCode: 500,
    },
    DELETE_FAILED: {
      code: 'USER_2005',
      message: 'User deletion failed',
      statusCode: 500,
    },
    VALIDATION_FAILED: {
      code: 'USER_2006',
      message: 'Invalid user details',
      statusCode: 400,
    },
    INVALID_CREDENTIALS: {
      code: 'USER_2007',
      message: 'Invalid email or password',
      statusCode: 401,
    },
    UNAUTHORIZED: {
      code: 'USER_2008',
      message: 'Unauthorized access',
      statusCode: 403,
    },
    TOKEN_EXPIRED: {
      code: 'USER_2009',
      message: 'Token expired or invalid',
      statusCode: 401,
    },
    LOGIN_FAILED: {
      code: 'USER_2010',
      message: 'Login Failed',
      statusCode: 401,
    },
  },

  SUCCESS: {
    CREATED: {
      code: 'USER_1001',
      message: 'User created successfully',
      statusCode: 201,
    },
    FETCHED: {
      code: 'USER_1002',
      message: 'User fetched successfully',
      statusCode: 200,
    },
    UPDATED: {
      code: 'USER_1003',
      message: 'User updated successfully',
      statusCode: 200,
    },
    DELETED: {
      code: 'USER_1004',
      message: 'User deleted successfully',
      statusCode: 200,
    },
    LOGIN: {
      code: 'USER_1005',
      message: 'Login successful',
      statusCode: 200,
    },
    LOGOUT: {
      code: 'USER_1006',
      message: 'Logout successful',
      statusCode: 200,
    },
  },
} as const

export const NOTES = {
  ERROR: {
    NOT_FOUND: {
      code: 'NOTE_2001',
      message: 'Note not found',
      statusCode: 404,
    },
    ALREADY_EXISTS: {
      code: 'NOTE_2002',
      message: 'Note already exists',
      statusCode: 409,
    },
    CREATE_FAILED: {
      code: 'NOTE_2003',
      message: 'Note creation failed',
      statusCode: 500,
    },
    UPDATE_FAILED: {
      code: 'NOTE_2004',
      message: 'Note update failed',
      statusCode: 500,
    },
    DELETE_FAILED: {
      code: 'NOTE_2005',
      message: 'Note deletion failed',
      statusCode: 500,
    },
    VALIDATION_FAILED: {
      code: 'NOTE_2006',
      message: 'Invalid note details',
      statusCode: 400,
    },
  },

  SUCCESS: {
    CREATED: {
      code: 'NOTE_1001',
      message: 'Note created successfully',
      statusCode: 201,
    },
    FETCHED: {
      code: 'NOTE_1002',
      message: 'Notes fetched successfully',
      statusCode: 200,
    },
    UPDATED: {
      code: 'NOTE_1003',
      message: 'Note updated successfully',
      statusCode: 200,
    },
    DELETED: {
      code: 'NOTE_1004',
      message: 'Note deleted successfully',
      statusCode: 200,
    },
  },
} as const

export const NEWS = {
  ERROR: {
    ARTICLE_NOT_FOUND: {
      code: 'NEWS_2001',
      message: 'Article not found',
      statusCode: 404,
    },
    SUMMARY_NOT_FOUND: {
      code: 'NEWS_2002',
      message: 'Summary not found',
      statusCode: 404,
    },
    CATEGORY_NOT_FOUND: {
      code: 'NEWS_2003',
      message: 'Category not found',
      statusCode: 404,
    },
    NEWS_NOT_FOUND: {
      code: 'NEWS_2004',
      message: 'News source not found',
      statusCode: 404,
    },
    FETCH_FAILED: {
      code: 'NEWS_2005',
      message: 'Failed to fetch news',
      statusCode: 500,
    },
    INVALID_CATEGORY: {
      code: 'NEWS_2006',
      message: 'Invalid category id',
      statusCode: 400,
    },
    INVALID_SOURCE: {
      code: 'NEWS_2007',
      message: 'Invalid news source',
      statusCode: 400,
    },
    LIKE_FAILED: {
      code: 'NEWS_2008',
      message: 'Failed to like newsSS',
      statusCode: 400,
    },
  },

  SUCCESS: {
    ARTICLE_FETCHED: {
      code: 'NEWS_1001',
      message: 'Article fetched successfully',
      statusCode: 200,
    },
    SUMMARY_FETCHED: {
      code: 'NEWS_1002',
      message: 'Summary fetched successfully',
      statusCode: 200,
    },
    CATEGORY_FETCHED: {
      code: 'NEWS_1003',
      message: 'Category news fetched successfully',
      statusCode: 200,
    },
    NEWS: {
      code: 'NEWS_1004',
      message: 'News fetched successfully',
      statusCode: 200,
    },
    LIKE: {
      code: 'NEWS',
      message: 'Liked News Successfully',
      statusCode: 200,
    },
    TRENDING_NEWS: {
      code: 'NEWS_1006',
      message: 'Trending news fetched successfully',
      statusCode: 200,
    },
  },
} as const
