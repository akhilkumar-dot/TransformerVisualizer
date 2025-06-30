"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Zap, Calculator } from "lucide-react"

interface ContextVectorsProps {
  tokens: string[]
  vMatrix: number[][]
  attentionWeights: number[][]
  contextVectors: number[][]
}

export function ContextVectors({ tokens, vMatrix, attentionWeights, contextVectors }: ContextVectorsProps) {
  const [selectedToken, setSelectedToken] = useState(0)

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete attention heatmap first</CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Context Vector Formation
          </CardTitle>
          <CardDescription>
            Combine value vectors using attention weights to create context-aware representations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            {tokens.map((token, i) => (
              <Button
                key={i}
                variant={selectedToken === i ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedToken(i)}
              >
                "{token}" (Token {i})
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Computation for "{tokens[selectedToken]}"</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  Formula: Context = Σ(Attention_weight × Value_vector)
                </h4>
                <div className="space-y-2 text-sm font-mono">
                  {tokens.map((token, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded">
                      <span>
                        Weight[{i}] × V[{i}]:
                      </span>
                      <span>
                        {attentionWeights[selectedToken]?.[i]?.toFixed(3)} × [
                        {vMatrix[i]?.map((v) => v.toFixed(2)).join(", ")}]
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h4 className="font-semibold mb-2">Step-by-Step Calculation</h4>
                <div className="space-y-2 text-sm">
                  {Array.from({ length: 4 }, (_, dim) => (
                    <div key={dim} className="p-2 bg-white dark:bg-gray-800 rounded">
                      <div className="font-medium">Dimension {dim}:</div>
                      <div className="font-mono text-xs mt-1">
                        {tokens.map((token, i) => (
                          <span key={i}>
                            {attentionWeights[selectedToken]?.[i]?.toFixed(3)} × {vMatrix[i]?.[dim]?.toFixed(3)}
                            {i < tokens.length - 1 ? " + " : ""}
                          </span>
                        ))}
                        {" = "}
                        <strong>{contextVectors[selectedToken]?.[dim]?.toFixed(3)}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Final Context Vectors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200 dark:border-gray-700">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800">
                    <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left">Token</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 0</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 1</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 2</th>
                    <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 3</th>
                  </tr>
                </thead>
                <tbody>
                  {tokens.map((token, i) => (
                    <tr
                      key={i}
                      className={`${selectedToken === i ? "bg-blue-50 dark:bg-blue-900/20" : ""} hover:bg-gray-50 dark:hover:bg-gray-800`}
                    >
                      <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 font-medium">"{token}"</td>
                      {contextVectors[i]?.map((val, j) => (
                        <td
                          key={j}
                          className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center font-mono"
                        >
                          {val.toFixed(3)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Attention Weight Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tokens.map((token, i) => (
              <div key={i} className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">"{token}" attends to:</h4>
                <div className="space-y-2">
                  {tokens.map((targetToken, j) => {
                    const weight = attentionWeights[i]?.[j] || 0
                    return (
                      <div key={j} className="flex items-center justify-between">
                        <span className="text-sm">"{targetToken}"</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded">
                            <div className="h-full bg-blue-500 rounded" style={{ width: `${weight * 100}%` }} />
                          </div>
                          <span className="text-xs font-mono w-12 text-right">{weight.toFixed(3)}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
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
              <strong>Weighted Sum:</strong> Each context vector is a weighted combination of all value vectors.
            </p>
            <p>
              <strong>Attention Weights:</strong> Determine how much each value vector contributes to the final context.
            </p>
            <p>
              <strong>Context-Aware:</strong> The resulting vectors now contain information from relevant tokens based
              on attention.
            </p>
            <p>
              <strong>Information Flow:</strong> Tokens with high attention weights contribute more to the final
              representation.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
