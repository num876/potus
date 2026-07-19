import { GoogleGenerativeAI } from '@google/generative-ai'
import { SYSTEM_PROMPT } from '@/lib/claude'
import { GameState } from '@/types/game'

// Note: Ensure GOOGLE_API_KEY is set in .env.local
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '')

export async function POST(req: Request) {
  const { state, playerChoice, messageHistory } = await req.json() as {
    state: GameState
    playerChoice: string
    messageHistory: { role: 'user' | 'assistant'; content: string }[]
  }

  const userMessage = `
CURRENT STATE:
${JSON.stringify(state, null, 2)}

PRESIDENT'S DECISION:
${playerChoice}

Continue. Return the JSON response object.
  `.trim()

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: SYSTEM_PROMPT,
    })

    const history = messageHistory.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }))

    const chat = model.startChat({
      history: history,
    })

    const result = await chat.sendMessageStream(userMessage)

    return new Response(
      new ReadableStream({
        async start(controller) {
          for await (const chunk of result.stream) {
            const chunkText = chunk.text()
            if (chunkText) {
              controller.enqueue(new TextEncoder().encode(chunkText))
            }
          }
          controller.close()
        }
      }),
      { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    )
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return new Response(JSON.stringify({ error: "Failed to generate response" }), { status: 500 });
  }
}
