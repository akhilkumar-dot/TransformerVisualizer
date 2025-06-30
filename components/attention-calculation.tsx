"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { Target } from "lucide-react"

interface AttentionCalculationProps {
  tokens: string[]
  qMatrix: number[][]
  kMatrix: number[][]
  attentionScores: number[][]
  attentionWeights: number[][]
}

export function AttentionCalculation({
  tokens,
  qMatrix,
  kMatrix,
  attentionScores,
  attentionWeights,
}: AttentionCalculationProps) {
  const [selectedToken, setSelectedToken] = useState(0)

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete linear projections first</CardContent>
      </Card>
    )
  }

  const calculateDotProduct = (q: number[], k: number[]) => {
    return q.reduce((sum, val, i) => sum + val * k[i], 0)
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Target className="h-5 w-5 sm:h-6 sm:w-6" />
            Attention Score Calculation
          </CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Compute how much each token should attend to every other token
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
                className="text-xs sm:text-sm"
              >
                "{token}" (Token {i})
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="scores" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-auto">
          <TabsTrigger value="scores" className="text-xs sm:text-sm p-2 sm:p-3">
            Raw Scores
          </TabsTrigger>
          <TabsTrigger value="softmax" className="text-xs sm:text-sm p-2 sm:p-3">
            Softmax
          </TabsTrigger>
          <TabsTrigger value="steps" className="text-xs sm:text-sm p-2 sm:p-3">
            Step-by-Step
          </TabsTrigger>
        </TabsList>

        <TabsContent value="scores" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Attention Scores (Q @ K^T / √d_k)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Formula Explanation */}
                <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm sm:text-base">Mathematical Formula</h4>
                  <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
                    <div className="whitespace-nowrap">Attention_Score[i][j] = Q[i] · K[j] / √d_k</div>
                    <div className="whitespace-nowrap">
                      = (Q[i][0]×K[j][0] + Q[i][1]×K[j][1] + Q[i][2]×K[j][2] + Q[i][3]×K[j][3]) / √4
                    </div>
                    <div className="whitespace-nowrap">= dot_product(Q[i], K[j]) / 2</div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-200 dark:border-gray-700 min-w-[400px]">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-800">
                        <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-xs sm:text-sm">
                          Query Token
                        </th>
                        {tokens.map((token, i) => (
                          <th
                            key={i}
                            className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm"
                          >
                            "{token}"
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tokens.map((token, i) => (
                        <tr key={i} className={selectedToken === i ? "bg-blue-50 dark:bg-blue-900/20" : ""}>
                          <td className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 font-medium text-xs sm:text-sm">
                            "{token}"
                          </td>
                          {attentionScores[i]?.map((score, j) => (
                            <td
                              key={j}
                              className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center font-mono text-xs"
                            >
                              {score.toFixed(3)}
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
        </TabsContent>

        <TabsContent value="softmax" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Attention Weights (After Softmax)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Softmax Formula */}
                <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm sm:text-base">Softmax Formula</h4>
                  <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
                    <div className="whitespace-nowrap">Softmax(x_i) = exp(x_i) / Σ(exp(x_j)) for all j</div>
                    <div className="whitespace-nowrap">
                      Attention_Weight[i][j] = exp(Attention_Score[i][j]) / Σ(exp(Attention_Score[i][k])) for all k
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-200 dark:border-gray-700 min-w-[500px]">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-800">
                        <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-xs sm:text-sm">
                          Query Token
                        </th>
                        {tokens.map((token, i) => (
                          <th
                            key={i}
                            className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm"
                          >
                            "{token}"
                          </th>
                        ))}
                        <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm">
                          Sum
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {tokens.map((token, i) => (
                        <tr key={i} className={selectedToken === i ? "bg-green-50 dark:bg-green-900/20" : ""}>
                          <td className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 font-medium text-xs sm:text-sm">
                            "{token}"
                          </td>
                          {attentionWeights[i]?.map((weight, j) => (
                            <td
                              key={j}
                              className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center font-mono text-xs"
                            >
                              <div className="flex flex-col items-center">
                                <span>{weight.toFixed(3)}</span>
                                <div
                                  className="w-full h-1 sm:h-2 bg-gray-200 dark:bg-gray-700 rounded mt-1"
                                  style={{ maxWidth: "40px" }}
                                >
                                  <div className="h-full bg-green-500 rounded" style={{ width: `${weight * 100}%` }} />
                                </div>
                              </div>
                            </td>
                          ))}
                          <td className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center font-mono font-bold text-xs">
                            {attentionWeights[i]?.reduce((sum, w) => sum + w, 0).toFixed(3)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="steps" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">
                Detailed Step-by-Step for Token "{tokens[selectedToken]}"
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-semibold mb-2 text-sm sm:text-base">Step 1: Dot Product (Q @ K^T)</h4>
                <div className="space-y-2">
                  {tokens.map((token, i) => {
                    const dotProduct = calculateDotProduct(qMatrix[selectedToken], kMatrix[i])
                    return (
                      <div key={i} className="text-xs overflow-x-auto">
                        <div className="font-semibold">
                          Q[{selectedToken}] · K[{i}] ("{token}"):
                        </div>
                        <div className="font-mono whitespace-nowrap">
                          ={" "}
                          {qMatrix[selectedToken]
                            ?.map((v, j) => `${v.toFixed(3)}×${kMatrix[i]?.[j]?.toFixed(3)}`)
                            .join(" + ")}
                        </div>
                        <div className="font-mono text-blue-600 whitespace-nowrap">= {dotProduct.toFixed(3)}</div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="p-3 sm:p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <h4 className="font-semibold mb-2 text-sm sm:text-base">Step 2: Scale by √d_k = √4 = 2</h4>
                <div className="space-y-1">
                  {attentionScores[selectedToken]?.map((score, i) => {
                    const rawScore = score * 2 // Reverse the scaling to show original
                    return (
                      <div key={i} className="font-mono text-xs overflow-x-auto">
                        <div className="whitespace-nowrap">
                          Scaled[{i}] = {rawScore.toFixed(3)} / 2 = {score.toFixed(3)}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h4 className="font-semibold mb-2 text-sm sm:text-base">Step 3: Apply Softmax</h4>
                <div className="space-y-2 text-xs">
                  <div className="overflow-x-auto">
                    <div className="whitespace-nowrap">
                      <strong>Raw scores:</strong> [
                      {attentionScores[selectedToken]?.map((s) => s.toFixed(3)).join(", ")}]
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <div className="whitespace-nowrap">
                      <strong>Max score:</strong> {Math.max(...(attentionScores[selectedToken] || [])).toFixed(3)}
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <div className="whitespace-nowrap">
                      <strong>Exp values:</strong> [
                      {attentionScores[selectedToken]
                        ?.map((s) => Math.exp(s - Math.max(...attentionScores[selectedToken])))
                        .map((e) => e.toFixed(3))
                        .join(", ")}
                      ]
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <div className="whitespace-nowrap">
                      <strong>Sum of exp:</strong>{" "}
                      {attentionScores[selectedToken]
                        ?.map((s) => Math.exp(s - Math.max(...attentionScores[selectedToken])))
                        .reduce((sum, e) => sum + e, 0)
                        .toFixed(3)}
                    </div>
                  </div>
                  <div className="font-semibold overflow-x-auto">
                    <div className="whitespace-nowrap">
                      <strong>Final weights:</strong> [
                      {attentionWeights[selectedToken]?.map((w) => w.toFixed(3)).join(", ")}]
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">💡 What's Happening?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>Dot Product:</strong> Measures similarity between query and key vectors. Higher values = more
              relevant.
            </p>
            <p>
              <strong>Scaling:</strong> Divide by √d_k to prevent extremely large values that would make softmax too
              sharp.
            </p>
            <p>
              <strong>Softmax:</strong> Converts raw scores to probabilities that sum to 1. Creates a distribution over
              all tokens.
            </p>
            <p>
              <strong>Attention Weights:</strong> Final probabilities determine how much each token contributes to the
              output.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
