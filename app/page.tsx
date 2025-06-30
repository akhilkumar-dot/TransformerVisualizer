"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { TokenEmbedding } from "@/components/token-embedding"
import { LinearProjections } from "@/components/linear-projections"
import { AttentionCalculation } from "@/components/attention-calculation"
import { AttentionHeatmap } from "@/components/attention-heatmap"
import { ContextVectors } from "@/components/context-vectors"
import { NextWordPrediction } from "@/components/next-word-prediction"
import { Brain, Zap, Eye, Calculator, Target, Sparkles, MapPin, Network, Users, BarChart3 } from "lucide-react"
import { PositionalEncoding } from "@/components/positional-encoding"
import { FeedforwardNetwork } from "@/components/feedforward-network"
import { MultiHeadAttention } from "@/components/multi-head-attention"
import { LayerNormalization } from "@/components/layer-normalization"

export interface TransformerState {
  inputText: string
  tokens: string[]
  embeddings: number[][]
  positionalEncodings: number[][]
  combinedEmbeddings: number[][]
  qMatrix: number[][]
  kMatrix: number[][]
  vMatrix: number[][]
  attentionScores: number[][]
  attentionWeights: number[][]
  contextVectors: number[][]
  multiHeadOutputs: {
    head: number
    qMatrix: number[][]
    kMatrix: number[][]
    vMatrix: number[][]
    attentionWeights: number[][]
    contextVectors: number[][]
  }[]
  multiHeadFinalOutput: number[][]
  layerNormInput: number[][]
  layerNormOutput: number[][]
  layerNormStats: {
    means: number[]
    variances: number[]
    gammas: number[]
    betas: number[]
  }
  feedforwardOutput: number[][]
  selectedProvider: "cohere" | "openai" | "google" | ""
  apiKey: string
}

export default function TransformerVisualizer() {
  const [state, setState] = useState<TransformerState>({
    inputText: "The cat sat on",
    tokens: [],
    embeddings: [],
    positionalEncodings: [],
    combinedEmbeddings: [],
    qMatrix: [],
    kMatrix: [],
    vMatrix: [],
    attentionScores: [],
    attentionWeights: [],
    contextVectors: [],
    multiHeadOutputs: [],
    multiHeadFinalOutput: [],
    layerNormInput: [],
    layerNormOutput: [],
    layerNormStats: {
      means: [],
      variances: [],
      gammas: [1.0, 1.0, 1.0, 1.0],
      betas: [0.0, 0.0, 0.0, 0.0],
    },
    feedforwardOutput: [],
    selectedProvider: "",
    apiKey: "",
  })

  const [currentStep, setCurrentStep] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  const steps = [
    { id: "embedding", title: "Token Embedding", icon: Brain },
    { id: "positional", title: "Positional Encoding", icon: MapPin },
    { id: "projections", title: "Q, K, V Projections", icon: Calculator },
    { id: "attention", title: "Attention Scores", icon: Target },
    { id: "heatmap", title: "Attention Heatmap", icon: Eye },
    { id: "context", title: "Context Vectors", icon: Zap },
    { id: "multihead", title: "Multi-Head Attention", icon: Users },
    { id: "layernorm", title: "Layer Normalization", icon: BarChart3 },
    { id: "feedforward", title: "Feedforward Network", icon: Network },
    { id: "prediction", title: "Next Word Prediction", icon: Sparkles },
  ]

  const processTransformer = useCallback(async (inputText: string) => {
    if (!inputText.trim()) return

    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 100))

    const tokens = inputText.trim().split(" ").slice(0, 6)
    const embeddings = tokens.map(() => Array.from({ length: 4 }, () => Math.random() * 2 - 1))

    // Generate positional encodings
    const positionalEncodings = tokens.map((_, pos) =>
      Array.from({ length: 4 }, (_, dim) => {
        if (dim % 2 === 0) {
          return Math.sin(pos / Math.pow(10000, dim / 4))
        } else {
          return Math.cos(pos / Math.pow(10000, (dim - 1) / 4))
        }
      }),
    )

    // Combine embeddings with positional encodings
    const combinedEmbeddings = embeddings.map((emb, i) => emb.map((val, j) => val + positionalEncodings[i][j]))

    const createMatrix = (rows: number, cols: number) =>
      Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.random() * 0.5 - 0.25))

    const wq = createMatrix(4, 4)
    const wk = createMatrix(4, 4)
    const wv = createMatrix(4, 4)

    // Use combined embeddings for Q, K, V
    const qMatrix = combinedEmbeddings.map((emb) => wq.map((row) => row.reduce((sum, val, i) => sum + val * emb[i], 0)))
    const kMatrix = combinedEmbeddings.map((emb) => wk.map((row) => row.reduce((sum, val, i) => sum + val * emb[i], 0)))
    const vMatrix = combinedEmbeddings.map((emb) => wv.map((row) => row.reduce((sum, val, i) => sum + val * emb[i], 0)))

    const attentionScores = qMatrix.map((q) =>
      kMatrix.map((k) => q.reduce((sum, val, i) => sum + val * k[i], 0) / Math.sqrt(4)),
    )

    const attentionWeights = attentionScores.map((scores) => {
      const maxScore = Math.max(...scores)
      const expScores = scores.map((s) => Math.exp(s - maxScore))
      const sumExp = expScores.reduce((sum, val) => sum + val, 0)
      return expScores.map((exp) => exp / sumExp)
    })

    const contextVectors = attentionWeights.map((weights) =>
      Array.from({ length: 4 }, (_, dim) => weights.reduce((sum, weight, i) => sum + weight * vMatrix[i][dim], 0)),
    )

    // Multi-head attention (simulate 2 heads)
    const numHeads = 2
    const headDim = 2
    const multiHeadOutputs = Array.from({ length: numHeads }, (_, headIdx) => {
      // Create separate weight matrices for each head
      const wqHead = createMatrix(headDim, 4)
      const wkHead = createMatrix(headDim, 4)
      const wvHead = createMatrix(headDim, 4)

      const qHead = combinedEmbeddings.map((emb) =>
        wqHead.map((row) => row.reduce((sum, val, i) => sum + val * emb[i], 0)),
      )
      const kHead = combinedEmbeddings.map((emb) =>
        wkHead.map((row) => row.reduce((sum, val, i) => sum + val * emb[i], 0)),
      )
      const vHead = combinedEmbeddings.map((emb) =>
        wvHead.map((row) => row.reduce((sum, val, i) => sum + val * emb[i], 0)),
      )

      const attentionScoresHead = qHead.map((q) =>
        kHead.map((k) => q.reduce((sum, val, i) => sum + val * k[i], 0) / Math.sqrt(headDim)),
      )

      const attentionWeightsHead = attentionScoresHead.map((scores) => {
        const maxScore = Math.max(...scores)
        const expScores = scores.map((s) => Math.exp(s - maxScore))
        const sumExp = expScores.reduce((sum, val) => sum + val, 0)
        return expScores.map((exp) => exp / sumExp)
      })

      const contextVectorsHead = attentionWeightsHead.map((weights) =>
        Array.from({ length: headDim }, (_, dim) =>
          weights.reduce((sum, weight, i) => sum + weight * vHead[i][dim], 0),
        ),
      )

      return {
        head: headIdx,
        qMatrix: qHead,
        kMatrix: kHead,
        vMatrix: vHead,
        attentionWeights: attentionWeightsHead,
        contextVectors: contextVectorsHead,
      }
    })

    // Concatenate and project multi-head outputs
    const multiHeadFinalOutput = tokens.map((_, tokenIdx) => {
      const concatenated = multiHeadOutputs.flatMap((head) => head.contextVectors[tokenIdx] || [])
      // Simulate final projection
      const wOutput = createMatrix(4, concatenated.length)
      return wOutput.map((row) => row.reduce((sum, val, i) => sum + val * (concatenated[i] || 0), 0))
    })

    // Layer normalization
    const layerNormInput = multiHeadFinalOutput
    const layerNormStats = {
      means: layerNormInput.map((vector) => vector.reduce((sum, val) => sum + val, 0) / vector.length),
      variances: layerNormInput.map((vector, i) => {
        const mean = layerNormInput[i].reduce((sum, val) => sum + val, 0) / vector.length
        return vector.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / vector.length
      }),
      gammas: [1.0, 1.0, 1.0, 1.0],
      betas: [0.0, 0.0, 0.0, 0.0],
    }

    const layerNormOutput = layerNormInput.map((vector, tokenIdx) => {
      const mean = layerNormStats.means[tokenIdx]
      const variance = layerNormStats.variances[tokenIdx]
      const stdDev = Math.sqrt(variance + 1e-5)

      return vector.map((val, dimIdx) => {
        const normalized = (val - mean) / stdDev
        return layerNormStats.gammas[dimIdx] * normalized + layerNormStats.betas[dimIdx]
      })
    })

    // Feedforward network
    const w1 = createMatrix(8, 4) // Expand to 8 dimensions
    const w2 = createMatrix(4, 8) // Project back to 4 dimensions

    const feedforwardOutput = contextVectors.map((context) => {
      // First linear layer + ReLU
      const hidden = w1.map((row) =>
        Math.max(
          0,
          row.reduce((sum, val, i) => sum + val * context[i], 0),
        ),
      )
      // Second linear layer
      return w2.map((row) => row.reduce((sum, val, i) => sum + val * hidden[i], 0))
    })

    setState((prev) => ({
      ...prev,
      tokens,
      embeddings,
      positionalEncodings,
      combinedEmbeddings,
      qMatrix,
      kMatrix,
      vMatrix,
      attentionScores,
      attentionWeights,
      contextVectors,
      multiHeadOutputs,
      multiHeadFinalOutput,
      layerNormInput,
      layerNormOutput,
      layerNormStats,
      feedforwardOutput,
    }))

    setIsProcessing(false)
  }, [])

  // Process transformer when input text changes
  useEffect(() => {
    processTransformer(state.inputText)
  }, [state.inputText, processTransformer])

  const updateState = useCallback((updates: Partial<TransformerState>) => {
    setState((prev) => ({ ...prev, ...updates }))
  }, [])

  const handleInputChange = useCallback((value: string) => {
    setState((prev) => ({ ...prev, inputText: value }))
  }, [])

  const handleProviderChange = useCallback((value: string) => {
    setState((prev) => ({ ...prev, selectedProvider: value as any }))
  }, [])

  const handleApiKeyChange = useCallback((value: string) => {
    setState((prev) => ({ ...prev, apiKey: value }))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">🤖 Transformer Visualizer</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Interactive step-by-step visualization of transformer computations with real LLM integration
          </p>
        </div>

        {/* Input Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Input Configuration
            </CardTitle>
            <CardDescription>Enter a 3-6 word sentence to visualize transformer computations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="input-text">Input Text</Label>
                <Input
                  id="input-text"
                  value={state.inputText}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="The cat sat on"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="llm-provider">LLM Provider (Optional)</Label>
                <Select value={state.selectedProvider} onValueChange={handleProviderChange}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select LLM provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="openai">OpenAI GPT</SelectItem>
                    <SelectItem value="cohere">Cohere</SelectItem>
                    <SelectItem value="google">Google PaLM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {state.selectedProvider && (
              <div>
                <Label htmlFor="api-key">API Key</Label>
                <Input
                  id="api-key"
                  type="password"
                  value={state.apiKey}
                  onChange={(e) => handleApiKeyChange(e.target.value)}
                  placeholder="Enter your API key"
                  className="mt-1"
                />
                <p className="text-sm text-gray-500 mt-1">
                  🔒 API keys are never stored and used only for this session
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index === currentStep
              const isCompleted = index < currentStep || state.tokens.length > 0

              return (
                <Button
                  key={step.id}
                  variant={isActive ? "default" : isCompleted ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setCurrentStep(index)}
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {step.title}
                  {isCompleted && (
                    <Badge variant="secondary" className="ml-1">
                      ✓
                    </Badge>
                  )}
                </Button>
              )
            })}
          </div>
        </div>

        {/* Main Content */}
        <Tabs
          value={steps[currentStep].id}
          onValueChange={(value) => {
            const stepIndex = steps.findIndex((s) => s.id === value)
            setCurrentStep(stepIndex)
          }}
        >
          <TabsContent value="embedding" className="mt-6">
            <TokenEmbedding tokens={state.tokens} embeddings={state.embeddings} isProcessing={isProcessing} />
          </TabsContent>

          <TabsContent value="positional" className="mt-6">
            <PositionalEncoding
              tokens={state.tokens}
              embeddings={state.embeddings}
              positionalEncodings={state.positionalEncodings}
              combinedEmbeddings={state.combinedEmbeddings}
            />
          </TabsContent>

          <TabsContent value="projections" className="mt-6">
            <LinearProjections
              tokens={state.tokens}
              embeddings={state.embeddings}
              qMatrix={state.qMatrix}
              kMatrix={state.kMatrix}
              vMatrix={state.vMatrix}
            />
          </TabsContent>

          <TabsContent value="attention" className="mt-6">
            <AttentionCalculation
              tokens={state.tokens}
              qMatrix={state.qMatrix}
              kMatrix={state.kMatrix}
              attentionScores={state.attentionScores}
              attentionWeights={state.attentionWeights}
            />
          </TabsContent>

          <TabsContent value="heatmap" className="mt-6">
            <AttentionHeatmap tokens={state.tokens} attentionWeights={state.attentionWeights} />
          </TabsContent>

          <TabsContent value="context" className="mt-6">
            <ContextVectors
              tokens={state.tokens}
              vMatrix={state.vMatrix}
              attentionWeights={state.attentionWeights}
              contextVectors={state.contextVectors}
            />
          </TabsContent>

          <TabsContent value="multihead" className="mt-6">
            <MultiHeadAttention
              tokens={state.tokens}
              embeddings={state.combinedEmbeddings}
              multiHeadOutputs={state.multiHeadOutputs}
              finalOutput={state.multiHeadFinalOutput}
            />
          </TabsContent>

          <TabsContent value="layernorm" className="mt-6">
            <LayerNormalization
              tokens={state.tokens}
              inputVectors={state.layerNormInput}
              normalizedVectors={state.layerNormOutput}
              statistics={state.layerNormStats}
            />
          </TabsContent>

          <TabsContent value="feedforward" className="mt-6">
            <FeedforwardNetwork
              tokens={state.tokens}
              contextVectors={state.contextVectors}
              feedforwardOutput={state.feedforwardOutput}
            />
          </TabsContent>

          <TabsContent value="prediction" className="mt-6">
            <NextWordPrediction
              inputText={state.inputText}
              tokens={state.tokens}
              contextVectors={state.contextVectors}
              selectedProvider={state.selectedProvider}
              apiKey={state.apiKey}
            />
          </TabsContent>
        </Tabs>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
          >
            Previous Step
          </Button>
          <Button
            onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
            disabled={currentStep === steps.length - 1}
          >
            Next Step
          </Button>
        </div>
      </div>
    </div>
  )
}
