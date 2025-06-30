import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Plus } from "lucide-react"

interface PositionalEncodingProps {
  tokens: string[]
  embeddings: number[][]
  positionalEncodings: number[][]
  combinedEmbeddings: number[][]
}

export function PositionalEncoding({
  tokens,
  embeddings,
  positionalEncodings,
  combinedEmbeddings,
}: PositionalEncodingProps) {
  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete token embedding first</CardContent>
      </Card>
    )
  }

  const MatrixDisplay = ({
    title,
    matrix,
    color,
    description,
  }: {
    title: string
    matrix: number[][]
    color: string
    description: string
  }) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 dark:border-gray-700">
            <thead>
              <tr className={color}>
                <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left">Token</th>
                <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 0</th>
                <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 1</th>
                <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 2</th>
                <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center">Dim 3</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 font-medium">
                    "{token}" (pos {i})
                  </td>
                  {matrix[i]?.map((val, j) => (
                    <td
                      key={j}
                      className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-center font-mono text-sm"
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
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Positional Encoding
          </CardTitle>
          <CardDescription>Add position information to embeddings so the model knows word order</CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="original" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="original">Original Embeddings</TabsTrigger>
          <TabsTrigger value="positional">Positional Encodings</TabsTrigger>
          <TabsTrigger value="combined">Combined Result</TabsTrigger>
          <TabsTrigger value="formula">Formula</TabsTrigger>
        </TabsList>

        <TabsContent value="original" className="mt-4">
          <MatrixDisplay
            title="Original Token Embeddings"
            matrix={embeddings}
            color="bg-blue-50 dark:bg-blue-900/20"
            description="The original semantic embeddings for each token"
          />
        </TabsContent>

        <TabsContent value="positional" className="mt-4">
          <MatrixDisplay
            title="Positional Encodings"
            matrix={positionalEncodings}
            color="bg-green-50 dark:bg-green-900/20"
            description="Position-based encodings using sine and cosine functions"
          />
        </TabsContent>

        <TabsContent value="combined" className="mt-4">
          <MatrixDisplay
            title="Combined Embeddings (Token + Position)"
            matrix={combinedEmbeddings}
            color="bg-purple-50 dark:bg-purple-900/20"
            description="Final embeddings that include both semantic and positional information"
          />
        </TabsContent>

        <TabsContent value="formula" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Positional Encoding Formula</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold mb-2">Mathematical Formula</h4>
                  <div className="font-mono text-sm space-y-2">
                    <p>PE(pos, 2i) = sin(pos / 10000^(2i/d_model))</p>
                    <p>PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))</p>
                  </div>
                  <div className="text-sm mt-2 space-y-1">
                    <p>
                      <strong>pos:</strong> position of the token in the sequence
                    </p>
                    <p>
                      <strong>i:</strong> dimension index
                    </p>
                    <p>
                      <strong>d_model:</strong> embedding dimension (4 in our case)
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold mb-2">Step-by-Step Calculation</h4>
                  <div className="space-y-3">
                    {tokens.map((token, pos) => (
                      <div key={pos} className="p-3 bg-white dark:bg-gray-800 rounded">
                        <div className="font-medium mb-2">
                          Token "{token}" at position {pos}:
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                          <div>
                            <div>
                              Dim 0 (even): sin({pos} / 10000^(0/4)) = {positionalEncodings[pos]?.[0]?.toFixed(3)}
                            </div>
                            <div>
                              Dim 2 (even): sin({pos} / 10000^(2/4)) = {positionalEncodings[pos]?.[2]?.toFixed(3)}
                            </div>
                          </div>
                          <div>
                            <div>
                              Dim 1 (odd): cos({pos} / 10000^(0/4)) = {positionalEncodings[pos]?.[1]?.toFixed(3)}
                            </div>
                            <div>
                              Dim 3 (odd): cos({pos} / 10000^(2/4)) = {positionalEncodings[pos]?.[3]?.toFixed(3)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Final Combination
                  </h4>
                  <p className="text-sm mb-2">Combined = Token Embedding + Positional Encoding</p>
                  <div className="space-y-2">
                    {tokens.map((token, i) => (
                      <div key={i} className="p-2 bg-white dark:bg-gray-800 rounded font-mono text-xs">
                        "{token}": [{embeddings[i]?.map((v) => v.toFixed(2)).join(", ")}] + [
                        {positionalEncodings[i]?.map((v) => v.toFixed(2)).join(", ")}] = [
                        {combinedEmbeddings[i]?.map((v) => v.toFixed(2)).join(", ")}]
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">💡 What's Happening?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Position Awareness:</strong> Without positional encoding, transformers can't distinguish between
              "cat sat on mat" and "mat on sat cat".
            </p>
            <p>
              <strong>Sine/Cosine Pattern:</strong> Uses alternating sine and cosine functions to create unique position
              signatures.
            </p>
            <p>
              <strong>Different Frequencies:</strong> Each dimension uses different frequencies, allowing the model to
              attend to both nearby and distant positions.
            </p>
            <p>
              <strong>Additive Combination:</strong> Position encodings are added directly to token embeddings,
              preserving both semantic and positional information.
            </p>
            <p>
              <strong>Learnable Alternative:</strong> Some models use learnable positional embeddings instead of fixed
              sine/cosine patterns.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
