import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { prompt, apiKey } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 400 })
    }

    const response = await fetch("https://api.cohere.ai/v1/generate", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "command",
        prompt: prompt,
        max_tokens: 10,
        temperature: 0.7,
        stop_sequences: [".", "!", "?", "\n"],
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json({ error: errorData.message || "Cohere API error" }, { status: response.status })
    }

    const data = await response.json()
    const prediction = data.generations[0]?.text?.trim() || "No prediction"

    return NextResponse.json({ prediction })
  } catch (error) {
    console.error("Cohere API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
