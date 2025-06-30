"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Users } from "lucide-react"

interface MultiHeadAttentionProps {
  tokens: string[]
  embeddings: number[][]
  multiHeadOutputs: {
    head: number
    qMatrix: number[][]
    kMatrix: number[][]
    vMatrix: number[][]
    attentionWeights: number[][]
    contextVectors: number[][]
  }[]
  finalOutput: number[][]
}

export function MultiHeadAttention({ tokens, embeddings, multiHeadOutputs, finalOutput }: MultiHeadAttentionProps) {
  const [selectedHead, setSelectedHead] = useState(0)
  const [selectedToken, setSelectedToken] = useState(0)

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete positional encoding first</CardContent>
      </Card>
    )
  }

  const numHeads = multiHeadOutputs.length
  const headDim = 4 / numHeads // Assuming we split the 4D embedding across heads

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Users className="h-5 w-5 sm:h-6 sm:w-6" />
            Multi-Head Attention
          </CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Run multiple attention heads in parallel to capture different types of relationships
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
            {Array.from({ length: numHeads }, (_, i) => (
              <Button
                key={i}
                variant={selectedHead === i ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedHead(i)}
                className="text-xs sm:text-sm"
              >
                Head {i + 1}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {tokens.map((token, i) => (
              <Button
                key={i}
                variant={selectedToken === i ? "secondary" : "outline"}
                size="sm"
                onClick={() => setSelectedToken(i)}
                className="text-xs sm:text-sm"
              >
                "{token}"
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
          <TabsTrigger value="overview" className="text-xs sm:text-sm p-2 sm:p-3">
            Overview
          </TabsTrigger>
          <TabsTrigger value="head-detail" className="text-xs sm:text-sm p-2 sm:p-3">
            Head Detail
          </TabsTrigger>
          <TabsTrigger value="comparison" className="text-xs sm:text-sm p-2 sm:p-3">
            Head Comparison
          </TabsTrigger>
          <TabsTrigger value="concatenation" className="text-xs sm:text-sm p-2 sm:p-3">
            Final Output
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 sm:mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Multi-Head Architecture</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Parallel Processing</h4>
                    <div className="text-xs sm:text-sm space-y-1">
                      <p>
                        <strong>Number of Heads:</strong> {numHeads}
                      </p>
                      <p>
                        <strong>Head Dimension:</strong> {headDim}D each
                      </p>
                      <p>
                        <strong>Total Dimension:</strong> {numHeads * headDim}D
                      </p>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Mathematical Formula</h4>
                    <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
                      <div className="whitespace-nowrap">MultiHead(Q,K,V) = Concat(head₁,...,head_h)W^O</div>
                      <div className="whitespace-nowrap">where head_i = Attention(QW_i^Q, KW_i^K, VW_i^V)</div>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Why Multiple Heads?</h4>
                    <div className="text-xs sm:text-sm space-y-1">
                      <p>• Each head can focus on different types of relationships</p>
                      <p>• Some heads might focus on syntax, others on semantics</p>
                      <p>• Increases model capacity and representation power</p>
                      <p>• Allows parallel computation for efficiency</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Attention Patterns by Head</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {multiHeadOutputs.map((head, headIdx) => (
                    <div
                      key={headIdx}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        selectedHead === headIdx
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedHead(headIdx)}
                    >
                      <div className="text-sm font-semibold mb-2">Head {headIdx + 1}</div>
                      <div className="grid grid-cols-3 gap-1">
                        {head.attentionWeights.slice(0, 3).map((weights, i) =>
                          weights.slice(0, 3).map((weight, j) => (
                            <div
                              key={`${i}-${j}`}
                              className="w-4 h-4 rounded-sm"
                              style={{
                                backgroundColor: `rgba(59, 130, 246, ${weight})`,
                              }}
                            />
                          )),
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="head-detail" className="mt-4 sm:mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Head {selectedHead + 1} - Detailed Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 sm:space-y-6">
                {/* Q, K, V Matrices for Selected Head */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {["Query", "Key", "Value"].map((type, typeIdx) => {
                    const matrix = [
                      multiHeadOutputs[selectedHead]?.qMatrix,
                      multiHeadOutputs[selectedHead]?.kMatrix,
                      multiHeadOutputs[selectedHead]?.vMatrix,
                    ][typeIdx]
                    const colors = [
                      "bg-blue-50 dark:bg-blue-900/20",
                      "bg-green-50 dark:bg-green-900/20",
                      "bg-purple-50 dark:bg-purple-900/20",
                    ]

                    return (
                      <div key={type} className={`p-3 sm:p-4 ${colors[typeIdx]} rounded-lg`}>
                        <h4 className="font-semibold mb-2 text-sm sm:text-base">{type} Matrix</h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-xs">
                            <thead>
                              <tr>
                                <th className="text-left p-1">Token</th>
                                <th className="text-center p-1">D0</th>
                                <th className="text-center p-1">D1</th>
                              </tr>
                            </thead>
                            <tbody>
                              {tokens.slice(0, 3).map((token, i) => (
                                <tr key={i}>
                                  <td className="p-1 font-medium">"{token}"</td>
                                  {matrix?.[i]?.slice(0, 2).map((val, j) => (
                                    <td key={j} className="p-1 text-center font-mono">
                                      {val.toFixed(2)}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Attention Weights Heatmap */}
                <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">
                    Attention Weights for Head {selectedHead + 1}
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse min-w-[300px]">
                      <thead>
                        <tr>
                          <th className="border p-2 text-xs sm:text-sm">Query</th>
                          {tokens.map((token, i) => (
                            <th key={i} className="border p-2 text-xs">
                              "{token}"
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tokens.map((token, i) => (
                          <tr key={i}>
                            <td className="border p-2 font-medium text-xs sm:text-sm">"{token}"</td>
                            {multiHeadOutputs[selectedHead]?.attentionWeights[i]?.map((weight, j) => (
                              <td
                                key={j}
                                className="border p-2 text-center text-xs"
                                style={{
                                  backgroundColor: `rgba(59, 130, 246, ${weight * 0.8 + 0.1})`,
                                }}
                              >
                                {weight.toFixed(3)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Context Vectors */}
                <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">
                    Context Vectors from Head {selectedHead + 1}
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <th className="border p-2 text-left text-xs sm:text-sm">Token</th>
                          <th className="border p-2 text-center text-xs sm:text-sm">Dim 0</th>
                          <th className="border p-2 text-center text-xs sm:text-sm">Dim 1</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tokens.map((token, i) => (
                          <tr key={i}>
                            <td className="border p-2 font-medium text-xs sm:text-sm">"{token}"</td>
                            {multiHeadOutputs[selectedHead]?.contextVectors[i]?.slice(0, 2).map((val, j) => (
                              <td key={j} className="border p-2 text-center font-mono text-xs">
                                {val.toFixed(3)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="mt-4 sm:mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">
                Attention Pattern Comparison for Token "{tokens[selectedToken]}"
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {multiHeadOutputs.map((head, headIdx) => (
                  <div key={headIdx} className="p-3 sm:p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-sm sm:text-base">Head {headIdx + 1}</h4>
                      <Badge variant="outline" className="text-xs">
                        Focus: {headIdx === 0 ? "Local" : headIdx === 1 ? "Global" : "Syntactic"}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                        How "{tokens[selectedToken]}" attends to other tokens:
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {tokens.map((targetToken, j) => {
                          const weight = head.attentionWeights[selectedToken]?.[j] || 0
                          return (
                            <div key={j} className="flex items-center gap-2">
                              <span className="text-xs">"{targetToken}"</span>
                              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded">
                                <div className="h-full bg-blue-500 rounded" style={{ width: `${weight * 100}%` }} />
                              </div>
                              <span className="text-xs font-mono w-12 text-right">{weight.toFixed(3)}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="concatenation" className="mt-4 sm:mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Concatenation and Final Output</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 sm:space-y-6">
                {/* Step-by-step concatenation */}
                <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 1: Concatenate Head Outputs</h4>
                  <div className="space-y-2">
                    {tokens.slice(0, 2).map((token, tokenIdx) => (
                      <div key={tokenIdx} className="text-xs overflow-x-auto">
                        <div className="font-medium mb-1">Token "{token}":</div>
                        <div className="font-mono whitespace-nowrap">
                          Concat = [
                          {multiHeadOutputs
                            .map((head, headIdx) =>
                              head.contextVectors[tokenIdx]
                                ?.slice(0, 2)
                                .map((v) => v.toFixed(2))
                                .join(","),
                            )
                            .join(" | ")}
                          ]
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Linear projection */}
                <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 2: Linear Projection (W^O)</h4>
                  <div className="text-xs sm:text-sm space-y-2">
                    <div className="font-mono overflow-x-auto">
                      <div className="whitespace-nowrap">Output = Concat × W^O</div>
                      <div className="whitespace-nowrap">where W^O is a learned {numHeads * headDim}×4 matrix</div>
                    </div>
                  </div>
                </div>

                {/* Final output table */}
                <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Final Multi-Head Attention Output</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-200 dark:border-gray-700">
                      <thead>
                        <tr className="bg-gray-50 dark:bg-gray-800">
                          <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-left text-xs sm:text-sm">
                            Token
                          </th>
                          <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm">
                            Dim 0
                          </th>
                          <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm">
                            Dim 1
                          </th>
                          <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm">
                            Dim 2
                          </th>
                          <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm">
                            Dim 3
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {tokens.map((token, i) => (
                          <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 font-medium text-xs sm:text-sm">
                              "{token}"
                            </td>
                            {finalOutput[i]?.map((val, j) => (
                              <td
                                key={j}
                                className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center font-mono text-xs"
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
              <strong>Parallel Processing:</strong> Multiple attention heads run simultaneously, each learning different
              patterns.
            </p>
            <p>
              <strong>Specialized Attention:</strong> Each head can focus on different aspects (syntax, semantics,
              long-range dependencies).
            </p>
            <p>
              <strong>Concatenation:</strong> Head outputs are concatenated to preserve all learned information.
            </p>
            <p>
              <strong>Linear Projection:</strong> Final linear layer (W^O) combines and transforms the concatenated
              outputs.
            </p>
            <p>
              <strong>Increased Capacity:</strong> Multiple heads allow the model to attend to different positions and
              representation subspaces simultaneously.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
