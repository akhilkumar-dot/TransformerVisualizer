import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Hash } from "lucide-react"

interface TokenEmbeddingProps {
  tokens: string[]
  embeddings: number[][]
  isProcessing: boolean
}

export function TokenEmbedding({ tokens, embeddings, isProcessing }: TokenEmbeddingProps) {
  if (isProcessing) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin mr-2" />
          <span>Processing tokens...</span>
        </CardContent>
      </Card>
    )
  }

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Enter some text to see token embeddings</CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="h-5 w-5" />
            Token Embedding
          </CardTitle>
          <CardDescription>Each word is converted into a 4-dimensional vector representation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {tokens.map((token, i) => (
                <Badge key={i} variant="secondary" className="text-sm">
                  Token {i}: "{token}"
                </Badge>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200 dark:border-gray-700">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800">
                    <th className="border border-gray-200 dark:border-gray-700 px-4 py-2 text-left">Token</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-4 py-2 text-center">Dim 0</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-4 py-2 text-center">Dim 1</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-4 py-2 text-center">Dim 2</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-4 py-2 text-center">Dim 3</th>
                  </tr>
                </thead>
                <tbody>
                  {tokens.map((token, i) => (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="border border-gray-200 dark:border-gray-700 px-4 py-2 font-medium">"{token}"</td>
                      {embeddings[i]?.map((val, j) => (
                        <td
                          key={j}
                          className="border border-gray-200 dark:border-gray-700 px-4 py-2 text-center font-mono"
                        >
                          {val.toFixed(3)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">💡 What's Happening?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Tokenization:</strong> The input text is split into individual tokens (words).
            </p>
            <p>
              <strong>Embedding:</strong> Each token is converted into a dense vector representation that captures
              semantic meaning.
            </p>
            <p>
              <strong>Dimensions:</strong> We use 4D embeddings for simplicity. Real transformers use 512-4096
              dimensions.
            </p>
            <p>
              <strong>Values:</strong> Random values between -1 and 1 simulate learned embeddings from training.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
