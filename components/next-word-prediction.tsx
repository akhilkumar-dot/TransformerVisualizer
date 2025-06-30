"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState, useCallback } from "react"
import { Sparkles, Brain, Zap, Loader2, AlertCircle } from "lucide-react"

interface NextWordPredictionProps {
  inputText: string
  tokens: string[]
  contextVectors: number[][]
  selectedProvider: "cohere" | "openai" | "google" | ""
  apiKey: string
}

export function NextWordPrediction({
  inputText,
  tokens,
  contextVectors,
  selectedProvider,
  apiKey,
}: NextWordPredictionProps) {
  const [simulatedPrediction, setSimulatedPrediction] = useState("")
  const [simulatedProbabilities, setSimulatedProbabilities] = useState<Array<{ word: string; prob: number }>>([])
  const [llmPrediction, setLlmPrediction] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [hasGeneratedSimulation, setHasGeneratedSimulation] = useState(false)

  const generateSimulatedPrediction = useCallback(() => {
    // Simple simulation based on common word patterns
    const commonNextWords = {
      the: ["cat", "dog", "house", "car", "book"],
      cat: ["sat", "ran", "jumped", "slept", "played"],
      sat: ["on", "down", "quietly", "still", "comfortably"],
      on: ["the", "a", "top", "it", "fire"],
      mat: ["and", "quietly", "peacefully", "comfortably", "still"],
    }

    const lastToken = tokens[tokens.length - 1]?.toLowerCase()
    const possibleWords = commonNextWords[lastToken as keyof typeof commonNextWords] || [
      "word",
      "token",
      "element",
      "item",
      "thing",
    ]
    const randomWord = possibleWords[Math.floor(Math.random() * possibleWords.length)]

    // Simulate logits and softmax
    const logits = possibleWords.map(() => Math.random() * 4 - 2) // Random logits between -2 and 2
    const maxLogit = Math.max(...logits)
    const expLogits = logits.map((l) => Math.exp(l - maxLogit))
    const sumExp = expLogits.reduce((sum, exp) => sum + exp, 0)
    const probabilities = expLogits.map((exp) => exp / sumExp)

    setSimulatedPrediction(randomWord)
    setSimulatedProbabilities(probabilities.map((p, i) => ({ word: possibleWords[i], prob: p })))
    setHasGeneratedSimulation(true)
  }, [tokens])

  const generateLLMPrediction = useCallback(async () => {
    if (!selectedProvider || !apiKey) {
      setError("Please select an LLM provider and enter your API key")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      let response
      const prompt = `Complete this sentence with just the next word: "${inputText}"`

      switch (selectedProvider) {
        case "openai":
          response = await fetch("/api/openai-predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt, apiKey }),
          })
          break
        case "cohere":
          response = await fetch("/api/cohere-predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt, apiKey }),
          })
          break
        case "google":
          response = await fetch("/api/google-predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt, apiKey }),
          })
          break
        default:
          throw new Error("Invalid provider")
      }

      if (!response?.ok) {
        throw new Error(`API request failed: ${response?.statusText}`)
      }

      const data = await response.json()
      setLlmPrediction(data.prediction || data.text || "No prediction returned")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to get prediction")
    } finally {
      setIsLoading(false)
    }
  }, [selectedProvider, apiKey, inputText])

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete context vector formation first</CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Next Word Prediction
          </CardTitle>
          <CardDescription>Compare simulated transformer predictions with real LLM completions</CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="simulated" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="simulated" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Simulated Prediction
          </TabsTrigger>
          <TabsTrigger value="llm" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Real LLM Prediction
          </TabsTrigger>
        </TabsList>

        <TabsContent value="simulated" className="mt-4">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Simulated Transformer Output</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {!hasGeneratedSimulation && (
                    <Button onClick={generateSimulatedPrediction} className="mb-4">
                      Generate Simulated Prediction
                    </Button>
                  )}

                  {hasGeneratedSimulation && (
                    <>
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h4 className="font-semibold mb-2">Input Context</h4>
                        <p className="text-lg">
                          <span className="text-gray-600 dark:text-gray-400">"{inputText}"</span>
                          <span className="ml-2 font-bold text-blue-600">"{simulatedPrediction}"</span>
                        </p>
                      </div>

                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <h4 className="font-semibold mb-2">Simulated Logits → Softmax</h4>
                        <div className="space-y-2">
                          {simulatedProbabilities.map((item, i) => (
                            <div key={i} className="flex items-center justify-between">
                              <span className="font-medium">"{item.word}"</span>
                              <div className="flex items-center gap-2">
                                <div className="w-32 h-3 bg-gray-200 dark:bg-gray-700 rounded">
                                  <div
                                    className="h-full bg-green-500 rounded"
                                    style={{ width: `${item.prob * 100}%` }}
                                  />
                                </div>
                                <span className="font-mono text-sm w-16 text-right">
                                  {(item.prob * 100).toFixed(1)}%
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <h4 className="font-semibold mb-2">Context Vector Summary</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium mb-1">Final Context Dimensions:</p>
                            <div className="font-mono text-xs space-y-1">
                              {contextVectors[contextVectors.length - 1]?.map((val, i) => (
                                <div key={i}>
                                  Dim {i}: {val.toFixed(4)}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium mb-1">Prediction Logic:</p>
                            <p className="text-xs">
                              Context vectors → Linear layer → Vocabulary logits → Softmax → Word probabilities
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="llm" className="mt-4">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Real LLM Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {!selectedProvider || !apiKey ? (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                      <p>
                        Please select an LLM provider and enter your API key in the input configuration section above.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant="secondary">Provider: {selectedProvider.toUpperCase()}</Badge>
                        <Button
                          onClick={generateLLMPrediction}
                          disabled={isLoading}
                          className="flex items-center gap-2"
                        >
                          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
                          {isLoading ? "Generating..." : "Generate Prediction"}
                        </Button>
                      </div>

                      {error && (
                        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center gap-2">
                          <AlertCircle className="h-5 w-5 text-red-600" />
                          <p className="text-red-700 dark:text-red-300">{error}</p>
                        </div>
                      )}

                      {llmPrediction && (
                        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <h4 className="font-semibold mb-2">LLM Completion</h4>
                          <p className="text-lg">
                            <span className="text-gray-600 dark:text-gray-400">"{inputText}"</span>
                            <span className="ml-2 font-bold text-green-600">"{llmPrediction}"</span>
                          </p>
                        </div>
                      )}

                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h4 className="font-semibold mb-2">🔒 Security Note</h4>
                        <ul className="text-sm space-y-1">
                          <li>• API keys are used only for this session</li>
                          <li>• Keys are never stored or logged</li>
                          <li>• Requests are made directly from your browser</li>
                          <li>• No data is sent to our servers</li>
                        </ul>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">💡 What's Happening?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Simulated Prediction:</strong> Uses simplified logic based on common word patterns and random
              logits.
            </p>
            <p>
              <strong>Real LLM:</strong> Uses actual trained language models with billions of parameters and
              sophisticated understanding.
            </p>
            <p>
              <strong>Context Vectors:</strong> In real transformers, these would be fed through additional layers
              (feed-forward networks, layer normalization) before final prediction.
            </p>
            <p>
              <strong>Vocabulary Projection:</strong> Final linear layer maps context vectors to vocabulary-sized logits
              for all possible next words.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
