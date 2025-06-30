import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Key, Search, Eye } from "lucide-react"

interface LinearProjectionsProps {
  tokens: string[]
  embeddings: number[][]
  qMatrix: number[][]
  kMatrix: number[][]
  vMatrix: number[][]
}

export function LinearProjections({ tokens, embeddings, qMatrix, kMatrix, vMatrix }: LinearProjectionsProps) {
  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete token embedding first</CardContent>
      </Card>
    )
  }

  // Simulate weight matrices for demonstration
  const createMatrix = (rows: number, cols: number) =>
    Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.random() * 0.5 - 0.25))

  const wq = createMatrix(4, 4)
  const wk = createMatrix(4, 4)
  const wv = createMatrix(4, 4)

  const MatrixDisplay = ({
    title,
    matrix,
    color,
    icon: Icon,
    weightMatrix,
    inputMatrix,
  }: {
    title: string
    matrix: number[][]
    color: string
    icon: any
    weightMatrix: number[][]
    inputMatrix: number[][]
  }) => (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            {title} Matrix Computation
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Formula Display */}
          <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-4">
            <h4 className="font-semibold mb-2 text-sm sm:text-base">Mathematical Formula</h4>
            <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
              <div className="whitespace-nowrap">
                {title} = W_{title.toLowerCase()} × Embedding
              </div>
              <div className="whitespace-nowrap">
                {title}[i] = Σ(W_{title.toLowerCase()}[i][j] × Embedding[j]) for j=0 to 3
              </div>
            </div>
          </div>

          {/* Detailed Matrix Multiplication */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm sm:text-base">Step-by-Step Matrix Multiplication</h4>
            {tokens.slice(0, 2).map((token, tokenIdx) => (
              <div key={tokenIdx} className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h5 className="font-medium mb-3 text-sm">
                  Token "{token}" (Index {tokenIdx})
                </h5>
                <div className="space-y-2">
                  {matrix[tokenIdx]?.map((result, i) => (
                    <div key={i} className="text-xs overflow-x-auto">
                      <div className="font-mono whitespace-nowrap">
                        {title}[{tokenIdx}][{i}] ={" "}
                        {weightMatrix[i]
                          ?.map((w, j) => `${w.toFixed(3)}×${inputMatrix[tokenIdx]?.[j]?.toFixed(3)}`)
                          .join(" + ")}
                      </div>
                      <div className="font-mono text-blue-600 mt-1 whitespace-nowrap">
                        ={" "}
                        {weightMatrix[i]
                          ?.reduce((sum, w, j) => sum + w * (inputMatrix[tokenIdx]?.[j] || 0), 0)
                          .toFixed(3)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {tokens.length > 2 && (
              <div className="text-xs text-gray-500 text-center">... (showing first 2 tokens for clarity)</div>
            )}
          </div>

          {/* Result Matrix */}
          <div className="mt-4">
            <h4 className="font-semibold mb-2 text-sm sm:text-base">Final {title} Matrix</h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200 dark:border-gray-700 min-w-[400px]">
                <thead>
                  <tr className={`${color}`}>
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
                      {matrix[i]?.map((val, j) => (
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
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Calculator className="h-5 w-5 sm:h-6 sm:w-6" />
            Linear Projections: Q, K, V
          </CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Transform embeddings into Query, Key, and Value vectors using learned projection matrices
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="q" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-auto">
          <TabsTrigger value="q" className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3 text-xs sm:text-sm">
            <Search className="h-3 w-3 sm:h-4 sm:w-4" />
            Query (Q)
          </TabsTrigger>
          <TabsTrigger value="k" className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3 text-xs sm:text-sm">
            <Key className="h-3 w-3 sm:h-4 sm:w-4" />
            Key (K)
          </TabsTrigger>
          <TabsTrigger value="v" className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3 text-xs sm:text-sm">
            <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
            Value (V)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="q" className="mt-4">
          <MatrixDisplay
            title="Query"
            matrix={qMatrix}
            color="bg-blue-50 dark:bg-blue-900/20"
            icon={Search}
            weightMatrix={wq}
            inputMatrix={embeddings}
          />
        </TabsContent>

        <TabsContent value="k" className="mt-4">
          <MatrixDisplay
            title="Key"
            matrix={kMatrix}
            color="bg-green-50 dark:bg-green-900/20"
            icon={Key}
            weightMatrix={wk}
            inputMatrix={embeddings}
          />
        </TabsContent>

        <TabsContent value="v" className="mt-4">
          <MatrixDisplay
            title="Value"
            matrix={vMatrix}
            color="bg-purple-50 dark:bg-purple-900/20"
            icon={Eye}
            weightMatrix={wv}
            inputMatrix={embeddings}
          />
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">💡 What's Happening?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="p-2 sm:p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p>
                <strong>🔍 Query (Q):</strong> Represents "what am I looking for?" - determines what information each
                token seeks from others.
              </p>
              <div className="font-mono text-xs mt-2 overflow-x-auto">
                <div className="whitespace-nowrap">Q = W_q × Embedding</div>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p>
                <strong>🔑 Key (K):</strong> Represents "what information do I have?" - allows other tokens to find
                relevant information.
              </p>
              <div className="font-mono text-xs mt-2 overflow-x-auto">
                <div className="whitespace-nowrap">K = W_k × Embedding</div>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <p>
                <strong>👁️ Value (V):</strong> Represents "what information do I provide?" - the actual content that gets
                passed along.
              </p>
              <div className="font-mono text-xs mt-2 overflow-x-auto">
                <div className="whitespace-nowrap">V = W_v × Embedding</div>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p>
                <strong>Linear Transformation:</strong> Each embedding is multiplied by learned weight matrices (W_q,
                W_k, W_v) to create specialized representations for different purposes in attention.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
