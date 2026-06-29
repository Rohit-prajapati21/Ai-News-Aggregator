import Parser from 'rss-parser'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const getNews = async (url: string, source: string) => {
  try {
    const parser = new Parser({
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
      },
    })
    const feed = await parser.parseURL(url)
    return feed.items.map((item) => ({
      title: item.title ?? '',
      link: item.link ?? '',
      pubDate: item.pubDate ?? '',
      description: item.contentSnippet ?? '',
      source,
      date: new Date().toUTCString().split(' ').slice(0, 4).join(' '),
    }))
  } catch (error) {
    throw error
  }
}

const genAIKey = process.env.GEMINI_AI_KEY as string

export async function summarizeArticle(content: string) {
  try {
    const genAI = new GoogleGenerativeAI(genAIKey)

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
    })

    const result = await model.generateContent(`
You are a news summarizer.

Summarize the following news article into exactly 8 key points.

Rules:
- Return ONLY valid JSON.
- Do not include markdown.
- Do not include \`\`\`json.
- Do not include any explanation.
- Return an array of exactly 8 strings.
- Each point should be concise and informative.

Example:
[
  "Point 1",
  "Point 2",
  "Point 3",
  "Point 4",
  "Point 5",
  "Point 6",
  "Point 7",
  "Point 8"
]

Article:
${content}
`)
    const responseText = result.response.text()

    const summary: string[] = JSON.parse(responseText)
    console.log(summary, 'helper')
    return summary
  } catch (error) {
    throw error
  }
}
