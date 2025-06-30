"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { BarChart3, TrendingUp } from "lucide-react"

interface LayerNormalizationProps {
  tokens: string[]
  inputVectors: number[][]
  normalizedVectors: number[][]
  statistics: {
    means: number[]
    variances: number[]
    gammas: number[]
    betas: number[]
  }
}

export function LayerNormalization({ tokens, inputVectors, normalizedVectors, statistics }: LayerNormalizationProps) {
  const [selectedToken, setSelectedToken] = useState(0)

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete previous steps first</CardContent>
      </Card>
    )
  }

  const calculateStats = (vector: number[]) => {
    const mean = vector.reduce((sum, val) => sum + val, 0) / vector.length
    const variance = vector.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / vector.length
    const stdDev = Math.sqrt(variance + 1e-5) // Add epsilon for numerical stability
    return { mean, variance, stdDev }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6" />
            Layer Normalization
          </CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Normalize each token's representation to have zero mean and unit variance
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

      <Tabs defaultValue="formula" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
          <TabsTrigger value="formula" className="text-xs sm:text-sm p-2 sm:p-3">
            Formula
          </TabsTrigger>
          <TabsTrigger value="computation" className="text-xs sm:text-sm p-2 sm:p-3">
            Step-by-Step
          </TabsTrigger>
          <TabsTrigger value="comparison" className="text-xs sm:text-sm p-2 sm:p-3">
            Before vs After
          </TabsTrigger>
          <TabsTrigger value="visualization" className="text-xs sm:text-sm p-2 sm:p-3">
            Visualization
          </TabsTrigger>
        </TabsList>

        <TabsContent value="formula" className="mt-4 sm:mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Mathematical Formula</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Layer Normalization Formula</h4>
                    <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
                      <div className="whitespace-nowrap">LayerNorm(x) = γ ⊙ (x - μ) / σ + β</div>
                      <div className="whitespace-nowrap">where:</div>
                      <div className="whitespace-nowrap">μ = (1/d) Σᵢ xᵢ (mean)</div>
                      <div className="whitespace-nowrap">σ² = (1/d) Σᵢ (xᵢ - μ)² (variance)</div>
                      <div className="whitespace-nowrap">σ = √(σ² + ε) (standard deviation)</div>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Parameters</h4>
                    <div className="text-xs sm:text-sm space-y-1">
                      <p>
                        <strong>γ (gamma):</strong> Learnable scale parameter
                      </p>
                      <p>
                        <strong>β (beta):</strong> Learnable shift parameter
                      </p>
                      <p>
                        <strong>ε (epsilon):</strong> Small constant (1e-5) for numerical stability
                      </p>
                      <p>
                        <strong>d:</strong> Dimension size (4 in our case)
                      </p>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Why Layer Normalization?</h4>
                    <div className="text-xs sm:text-sm space-y-1">
                      <p>• Stabilizes training by normalizing activations</p>
                      <p>• Reduces internal covariate shift</p>
                      <p>• Allows higher learning rates</p>
                      <p>• Improves gradient flow</p>
                      <p>• Makes training less sensitive to initialization</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Current Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Gamma (γ) - Scale</h4>
                    <div className="grid grid-cols-4 gap-2">
                      {statistics.gammas.map((gamma, i) => (
                        <div key={i} className="text-center">
                          <div className="text-xs text-gray-600 dark:text-gray-400">Dim {i}</div>
                          <div className="font-mono text-xs sm:text-sm">{gamma.toFixed(3)}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Beta (β) - Shift</h4>
                    <div className="grid grid-cols-4 gap-2">
                      {statistics.betas.map((beta, i) => (
                        <div key={i} className="text-center">
                          <div className="text-xs text-gray-600 dark:text-gray-400">Dim {i}</div>
                          <div className="font-mono text-xs sm:text-sm">{beta.toFixed(3)}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">
                      Statistics for Token "{tokens[selectedToken]}"
                    </h4>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between">
                        <span>Mean (μ):</span>
                        <span className="font-mono">{statistics.means[selectedToken]?.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Variance (σ²):</span>
                        <span className="font-mono">{statistics.variances[selectedToken]?.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Std Dev (σ):</span>
                        <span className="font-mono">
                          {Math.sqrt(statistics.variances[selectedToken] + 1e-5).toFixed(4)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="computation" className="mt-4 sm:mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">
                Detailed Computation for Token "{tokens[selectedToken]}"
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 sm:space-y-6">
                {/* Step 1: Input Vector */}
                <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 1: Input Vector</h4>
                  <div className="font-mono text-xs sm:text-sm p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                    <div className="whitespace-nowrap">
                      x = [{inputVectors[selectedToken]?.map((v) => v.toFixed(3)).join(", ")}]
                    </div>
                  </div>
                </div>

                {/* Step 2: Calculate Mean */}
                <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 2: Calculate Mean (μ)</h4>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm">
                      <strong>Formula:</strong> μ = (1/d) Σᵢ xᵢ
                    </div>
                    <div className="font-mono text-xs p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="whitespace-nowrap">
                        μ = ({inputVectors[selectedToken]?.map((v) => v.toFixed(3)).join(" + ")}) / 4
                      </div>
                      <div className="whitespace-nowrap">
                        μ = {inputVectors[selectedToken]?.reduce((sum, v) => sum + v, 0).toFixed(3)} / 4
                      </div>
                      <div className="whitespace-nowrap text-blue-600">
                        μ = {statistics.means[selectedToken]?.toFixed(4)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3: Calculate Variance */}
                <div className="p-3 sm:p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 3: Calculate Variance (σ²)</h4>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm">
                      <strong>Formula:</strong> σ² = (1/d) Σᵢ (xᵢ - μ)²
                    </div>
                    <div className="font-mono text-xs p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="space-y-1">
                        {inputVectors[selectedToken]?.map((val, i) => {
                          const diff = val - statistics.means[selectedToken]
                          return (
                            <div key={i} className="whitespace-nowrap">
                              (x[{i}] - μ)² = ({val.toFixed(3)} - {statistics.means[selectedToken]?.toFixed(3)})² ={" "}
                              {Math.pow(diff, 2).toFixed(4)}
                            </div>
                          )
                        })}
                        <div className="whitespace-nowrap text-blue-600">
                          σ² = {statistics.variances[selectedToken]?.toFixed(4)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4: Normalize */}
                <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 4: Normalize</h4>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm">
                      <strong>Formula:</strong> (x - μ) / σ
                    </div>
                    <div className="font-mono text-xs p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="space-y-1">
                        {inputVectors[selectedToken]?.map((val, i) => {
                          const mean = statistics.means[selectedToken]
                          const stdDev = Math.sqrt(statistics.variances[selectedToken] + 1e-5)
                          const normalized = (val - mean) / stdDev
                          return (
                            <div key={i} className="whitespace-nowrap">
                              norm[{i}] = ({val.toFixed(3)} - {mean.toFixed(3)}) / {stdDev.toFixed(3)} ={" "}
                              {normalized.toFixed(4)}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 5: Scale and Shift */}
                <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 5: Scale and Shift (γ ⊙ norm + β)</h4>
                  <div className="space-y-2">
                    <div className="font-mono text-xs p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="space-y-1">
                        {normalizedVectors[selectedToken]?.map((val, i) => {
                          const mean = statistics.means[selectedToken]
                          const stdDev = Math.sqrt(statistics.variances[selectedToken] + 1e-5)
                          const normalized = (inputVectors[selectedToken][i] - mean) / stdDev
                          const gamma = statistics.gammas[i]
                          const beta = statistics.betas[i]
                          return (
                            <div key={i} className="whitespace-nowrap">
                              out[{i}] = {gamma.toFixed(3)} × {normalized.toFixed(3)} + {beta.toFixed(3)} ={" "}
                              {val.toFixed(4)}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final Result */}
                <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm sm:text-base">Final Result</h4>
                  <div className="font-mono text-xs sm:text-sm overflow-x-auto">
                    <div className="whitespace-nowrap">
                      LayerNorm(x) = [{normalizedVectors[selectedToken]?.map((v) => v.toFixed(4)).join(", ")}]
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="mt-4 sm:mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Before vs After Layer Normalization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-200 dark:border-gray-700 min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                      <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-left text-xs sm:text-sm">
                        Token
                      </th>
                      <th
                        className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm"
                        colSpan={4}
                      >
                        Before (Input)
                      </th>
                      <th
                        className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm"
                        colSpan={4}
                      >
                        After (Normalized)
                      </th>
                      <th
                        className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm"
                        colSpan={2}
                      >
                        Statistics
                      </th>
                    </tr>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                      <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2"></th>
                      {[0, 1, 2, 3].map((i) => (
                        <th key={`in-${i}`} className="border border-gray-200 dark:border-gray-700 px-1 py-1 text-xs">
                          D{i}
                        </th>
                      ))}
                      {[0, 1, 2, 3].map((i) => (
                        <th key={`out-${i}`} className="border border-gray-200 dark:border-gray-700 px-1 py-1 text-xs">
                          D{i}
                        </th>
                      ))}
                      <th className="border border-gray-200 dark:border-gray-700 px-1 py-1 text-xs">Mean</th>
                      <th className="border border-gray-200 dark:border-gray-700 px-1 py-1 text-xs">Var</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tokens.map((token, i) => (
                      <tr
                        key={i}
                        className={
                          selectedToken === i
                            ? "bg-blue-50 dark:bg-blue-900/20"
                            : "hover:bg-gray-50 dark:hover:bg-gray-800"
                        }
                      >
                        <td className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 font-medium text-xs sm:text-sm">
                          "{token}"
                        </td>
                        {inputVectors[i]?.map((val, j) => (
                          <td
                            key={`in-${j}`}
                            className="border border-gray-200 dark:border-gray-700 px-1 py-2 text-center font-mono text-xs"
                          >
                            {val.toFixed(3)}
                          </td>
                        ))}
                        {normalizedVectors[i]?.map((val, j) => (
                          <td
                            key={`out-${j}`}
                            className="border border-gray-200 dark:border-gray-700 px-1 py-2 text-center font-mono text-xs bg-green-50 dark:bg-green-900/20"
                          >
                            {val.toFixed(3)}
                          </td>
                        ))}
                        <td className="border border-gray-200 dark:border-gray-700 px-1 py-2 text-center font-mono text-xs">
                          {statistics.means[i]?.toFixed(3)}
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 px-1 py-2 text-center font-mono text-xs">
                          {statistics.variances[i]?.toFixed(3)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visualization" className="mt-4 sm:mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Distribution Visualization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Before Normalization */}
                <div className="p-3 sm:p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Before Normalization</h4>
                  <div className="space-y-3">
                    {tokens.map((token, tokenIdx) => (
                      <div key={tokenIdx} className="space-y-2">
                        <div className="text-xs font-medium">"{token}"</div>
                        <div className="grid grid-cols-4 gap-1">
                          {inputVectors[tokenIdx]?.map((val, dimIdx) => {
                            const maxVal = Math.max(...inputVectors.flat().map(Math.abs))
                            const height = (Math.abs(val) / maxVal) * 40
                            return (
                              <div key={dimIdx} className="flex flex-col items-center">
                                <div
                                  className={`w-4 ${val >= 0 ? "bg-blue-500" : "bg-red-500"} rounded-t`}
                                  style={{ height: `${height}px` }}
                                />
                                <div className="text-xs font-mono mt-1">{val.toFixed(2)}</div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* After Normalization */}
                <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">After Normalization</h4>
                  <div className="space-y-3">
                    {tokens.map((token, tokenIdx) => (
                      <div key={tokenIdx} className="space-y-2">
                        <div className="text-xs font-medium">"{token}"</div>
                        <div className="grid grid-cols-4 gap-1">
                          {normalizedVectors[tokenIdx]?.map((val, dimIdx) => {
                            const maxVal = Math.max(...normalizedVectors.flat().map(Math.abs))
                            const height = (Math.abs(val) / maxVal) * 40
                            return (
                              <div key={dimIdx} className="flex flex-col items-center">
                                <div
                                  className={`w-4 ${val >= 0 ? "bg-green-500" : "bg-orange-500"} rounded-t`}
                                  style={{ height: `${height}px` }}
                                />
                                <div className="text-xs font-mono mt-1">{val.toFixed(2)}</div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Statistics Summary */}
              <div className="mt-4 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-semibold mb-3 text-sm sm:text-base">Normalization Effect</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div>
                    <div className="font-medium mb-2">Before Normalization:</div>
                    <ul className="space-y-1">
                      <li>• Values have different scales</li>
                      <li>• Non-zero means</li>
                      <li>• Varying variances</li>
                      <li>• Potential gradient issues</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-medium mb-2">After Normalization:</div>
                    <ul className="space-y-1">
                      <li>• Mean ≈ 0 for each token</li>
                      <li>• Variance ≈ 1 for each token</li>
                      <li>• Stable gradients</li>
                      <li>• Better training dynamics</li>
                    </ul>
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
              <strong>Normalization:</strong> Each token's representation is normalized to have zero mean and unit
              variance.
            </p>
            <p>
              <strong>Learnable Parameters:</strong> γ and β allow the model to scale and shift the normalized values as
              needed.
            </p>
            <p>
              <strong>Training Stability:</strong> Prevents activations from becoming too large or small, stabilizing
              gradients.
            </p>
            <p>
              <strong>Per-Token:</strong> Unlike batch normalization, layer norm normalizes across features for each
              token independently.
            </p>
            <p>
              <strong>Residual Connections:</strong> Often used with residual connections: LayerNorm(x + Attention(x)).
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
