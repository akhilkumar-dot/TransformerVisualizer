import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { prompt, apiKey } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 400 })
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 10,
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json({ error: errorData.error?.message || "OpenAI API error" }, { status: response.status })
    }

    const data = await response.json()
    const prediction = data.choices[0]?.message?.content?.trim() || "No prediction"

    return NextResponse.json({ prediction })
  } catch (error) {
    console.error("OpenAI API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
