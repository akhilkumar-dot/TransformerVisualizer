"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { Network, Zap, ArrowRight, Activity } from "lucide-react"

interface FeedforwardNetworkProps {
  tokens: string[]
  contextVectors: number[][]
  feedforwardOutput: number[][]
}

export function FeedforwardNetwork({ tokens, contextVectors, feedforwardOutput }: FeedforwardNetworkProps) {
  const [selectedToken, setSelectedToken] = useState(0)
  const [animationStep, setAnimationStep] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showWeights, setShowWeights] = useState(false)

  const inputVector = contextVectors[selectedToken] || [0, 0, 0, 0]
  const outputVector = feedforwardOutput[selectedToken] || [0, 0, 0, 0]

  // Simulate weight matrices - reduced to 6 hidden neurons
  const w1 = Array.from({ length: 6 }, () => Array.from({ length: 4 }, () => Math.random() * 0.5 - 0.25))
  const w2 = Array.from({ length: 4 }, () => Array.from({ length: 6 }, () => Math.random() * 0.5 - 0.25))

  // Calculate hidden layer values based on current input
  const calculateHiddenLayer = (input: number[]) => {
    return w1.map((weights) => {
      const sum = weights.reduce((acc, weight, i) => acc + weight * input[i], 0)
      return sum // Before ReLU
    })
  }

  const calculateHiddenLayerReLU = (input: number[]) => {
    return calculateHiddenLayer(input).map((val) => Math.max(0, val)) // After ReLU
  }

  const hiddenLayerRaw = calculateHiddenLayer(inputVector)
  const hiddenLayerReLU = calculateHiddenLayerReLU(inputVector)

  const startAnimation = () => {
    setAnimationStep(0)
    setIsAnimating(true)

    const steps = [
      () => setAnimationStep(1), // Show input
      () => setAnimationStep(2), // Show weights W1
      () => setAnimationStep(3), // Show computation to hidden
      () => setAnimationStep(4), // Show ReLU activation
      () => setAnimationStep(5), // Show weights W2
      () => setAnimationStep(6), // Show final computation
      () => setIsAnimating(false),
    ]

    steps.forEach((step, index) => {
      setTimeout(step, index * 1500)
    })
  }

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete context vectors first</CardContent>
      </Card>
    )
  }

  // Simulate the intermediate hidden layer (expanded dimensions) - reduced to 6
  const simulateHiddenLayer = (contextVector: number[]) => {
    // Simulate W1 transformation (4D -> 6D) with ReLU
    return Array.from({ length: 6 }, (_, i) => {
      const sum = contextVector.reduce((acc, val, j) => acc + val * (Math.random() * 0.5 - 0.25), 0)
      return Math.max(0, sum) // ReLU activation
    })
  }

  const hiddenLayers = contextVectors.map(simulateHiddenLayer)

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Network className="h-5 w-5 sm:h-6 sm:w-6" />
            Feedforward Neural Network
          </CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Process attention output through a two-layer neural network with ReLU activation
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

      <Tabs defaultValue="architecture" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
          <TabsTrigger value="architecture" className="text-xs sm:text-sm p-2 sm:p-3">
            Architecture
          </TabsTrigger>
          <TabsTrigger value="computation" className="text-xs sm:text-sm p-2 sm:p-3">
            Step-by-Step
          </TabsTrigger>
          <TabsTrigger value="comparison" className="text-xs sm:text-sm p-2 sm:p-3">
            Before vs After
          </TabsTrigger>
          <TabsTrigger value="visualization" className="text-xs sm:text-sm p-2 sm:p-3">
            Network Flow
          </TabsTrigger>
        </TabsList>

        <TabsContent value="architecture" className="mt-4 sm:mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Network Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base">
                      <Zap className="h-4 w-4" />
                      Layer 1: Linear + ReLU
                    </h4>
                    <div className="text-xs sm:text-sm space-y-1">
                      <p>
                        <strong>Input:</strong> 4 dimensions (context vectors)
                      </p>
                      <p>
                        <strong>Output:</strong> 6 dimensions (expanded)
                      </p>
                      <p>
                        <strong>Activation:</strong> ReLU (max(0, x))
                      </p>
                      <p>
                        <strong>Purpose:</strong> Expand representation space
                      </p>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base">
                      <ArrowRight className="h-4 w-4" />
                      Layer 2: Linear
                    </h4>
                    <div className="text-xs sm:text-sm space-y-1">
                      <p>
                        <strong>Input:</strong> 6 dimensions (from layer 1)
                      </p>
                      <p>
                        <strong>Output:</strong> 4 dimensions (original size)
                      </p>
                      <p>
                        <strong>Activation:</strong> None (linear)
                      </p>
                      <p>
                        <strong>Purpose:</strong> Project back to original space
                      </p>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">Mathematical Formula</h4>
                    <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
                      <p className="whitespace-nowrap">FFN(x) = W₂ · ReLU(W₁ · x + b₁) + b₂</p>
                      <p>Where:</p>
                      <p>• W₁: 4×6 weight matrix</p>
                      <p>• W₂: 6×4 weight matrix</p>
                      <p>• ReLU(x) = max(0, x)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Why Feedforward Networks?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="p-2 sm:p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded">
                    <p>
                      <strong>🧠 Non-linearity:</strong> ReLU activation adds non-linear transformations that attention
                      alone cannot provide.
                    </p>
                  </div>
                  <div className="p-2 sm:p-3 bg-orange-50 dark:bg-orange-900/20 rounded">
                    <p>
                      <strong>🔄 Feature Processing:</strong> Allows the model to process and transform the attended
                      information.
                    </p>
                  </div>
                  <div className="p-2 sm:p-3 bg-pink-50 dark:bg-pink-900/20 rounded">
                    <p>
                      <strong>📈 Capacity:</strong> Increases model capacity by expanding to higher dimensions
                      temporarily.
                    </p>
                  </div>
                  <div className="p-2 sm:p-3 bg-cyan-50 dark:bg-cyan-900/20 rounded">
                    <p>
                      <strong>🎯 Position-wise:</strong> Applied independently to each position, maintaining
                      parallelism.
                    </p>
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
                {/* Step 1: Input */}
                <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 1: Input (Context Vector)</h4>
                  <div className="space-y-2">
                    <div className="font-mono text-xs sm:text-sm p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="whitespace-nowrap">
                        x = [{contextVectors[selectedToken]?.map((v) => v.toFixed(3)).join(", ")}]
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      This is the output from the attention mechanism (context vector)
                    </div>
                  </div>
                </div>

                {/* Step 2: First Linear Layer */}
                <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">
                    Step 2: First Linear Transformation (4D → 6D)
                  </h4>
                  <div className="space-y-3">
                    <div className="text-xs sm:text-sm">
                      <strong>Formula:</strong> h = W₁ · x + b₁
                    </div>

                    {/* Show detailed matrix multiplication */}
                    <div className="bg-white dark:bg-gray-800 p-3 rounded text-xs overflow-x-auto">
                      <div className="font-semibold mb-2">Matrix Multiplication Details:</div>
                      <div className="space-y-1 font-mono">
                        {hiddenLayerRaw.slice(0, 3).map((_, i) => (
                          <div key={i} className="whitespace-nowrap">
                            h[{i}] = W₁[{i}][0]×{contextVectors[selectedToken]?.[0]?.toFixed(3)} + W₁[{i}][1]×
                            {contextVectors[selectedToken]?.[1]?.toFixed(3)} + W₁[{i}][2]×
                            {contextVectors[selectedToken]?.[2]?.toFixed(3)} + W₁[{i}][3]×
                            {contextVectors[selectedToken]?.[3]?.toFixed(3)}
                          </div>
                        ))}
                        <div className="text-gray-500 mt-2">... (3 more dimensions)</div>
                      </div>
                    </div>

                    <div className="font-mono text-xs sm:text-sm p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="whitespace-nowrap">
                        h = [{hiddenLayerRaw.map((v) => v.toFixed(3)).join(", ")}]
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3: ReLU Activation */}
                <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">Step 3: ReLU Activation</h4>
                  <div className="space-y-3">
                    <div className="text-xs sm:text-sm">
                      <strong>Formula:</strong> ReLU(x) = max(0, x)
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {hiddenLayerRaw.map((val, i) => (
                        <div key={i} className="p-2 bg-white dark:bg-gray-800 rounded font-mono">
                          <div className="whitespace-nowrap">
                            ReLU(h[{i}]) = max(0, {val.toFixed(3)}) = {Math.max(0, val).toFixed(3)}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="font-mono text-xs sm:text-sm p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="whitespace-nowrap">
                        ReLU(h) = [{hiddenLayerReLU.map((v) => v.toFixed(3)).join(", ")}]
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4: Second Linear Layer */}
                <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-sm sm:text-base">
                    Step 4: Second Linear Transformation (6D → 4D)
                  </h4>
                  <div className="space-y-3">
                    <div className="text-xs sm:text-sm">
                      <strong>Formula:</strong> y = W₂ · ReLU(h) + b₂
                    </div>

                    {/* Show detailed matrix multiplication for output */}
                    <div className="bg-white dark:bg-gray-800 p-3 rounded text-xs overflow-x-auto">
                      <div className="font-semibold mb-2">Final Matrix Multiplication:</div>
                      <div className="space-y-1 font-mono">
                        {feedforwardOutput[selectedToken]?.map((_, i) => (
                          <div key={i} className="whitespace-nowrap">
                            y[{i}] = Σ(W₂[{i}][j] × ReLU(h[j])) for j=0 to 5
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="font-mono text-xs sm:text-sm p-2 bg-white dark:bg-gray-800 rounded overflow-x-auto">
                      <div className="whitespace-nowrap">
                        Output = [{feedforwardOutput[selectedToken]?.map((v) => v.toFixed(3)).join(", ")}]
                      </div>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm sm:text-base">Complete Transformation Summary</h4>
                  <div className="text-xs sm:text-sm space-y-1 font-mono overflow-x-auto">
                    <div className="whitespace-nowrap">
                      Input: [{contextVectors[selectedToken]?.map((v) => v.toFixed(2)).join(", ")}] (4D)
                    </div>
                    <div className="text-gray-500">↓ W₁ × input + b₁</div>
                    <div className="whitespace-nowrap">
                      Hidden: [{hiddenLayerRaw.map((v) => v.toFixed(2)).join(", ")}] (6D)
                    </div>
                    <div className="text-gray-500">↓ ReLU(hidden)</div>
                    <div className="whitespace-nowrap">
                      Activated: [{hiddenLayerReLU.map((v) => v.toFixed(2)).join(", ")}] (6D)
                    </div>
                    <div className="text-gray-500">↓ W₂ × activated + b₂</div>
                    <div className="whitespace-nowrap">
                      Output: [{feedforwardOutput[selectedToken]?.map((v) => v.toFixed(2)).join(", ")}] (4D)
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
              <CardTitle className="text-base sm:text-lg">Before vs After Feedforward</CardTitle>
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
                        Context Vectors (Input)
                      </th>
                      <th
                        className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2 text-center text-xs sm:text-sm"
                        colSpan={4}
                      >
                        Feedforward Output
                      </th>
                    </tr>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                      <th className="border border-gray-200 dark:border-gray-700 px-2 sm:px-3 py-2"></th>
                      {[0, 1, 2, 3].map((i) => (
                        <th
                          key={`ctx-${i}`}
                          className="border border-gray-200 dark:border-gray-700 px-1 sm:px-2 py-1 text-xs"
                        >
                          D{i}
                        </th>
                      ))}
                      {[0, 1, 2, 3].map((i) => (
                        <th
                          key={`ff-${i}`}
                          className="border border-gray-200 dark:border-gray-700 px-1 sm:px-2 py-1 text-xs"
                        >
                          D{i}
                        </th>
                      ))}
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
                        {contextVectors[i]?.map((val, j) => (
                          <td
                            key={`ctx-${j}`}
                            className="border border-gray-200 dark:border-gray-700 px-1 sm:px-2 py-2 text-center font-mono text-xs"
                          >
                            {val.toFixed(3)}
                          </td>
                        ))}
                        {feedforwardOutput[i]?.map((val, j) => (
                          <td
                            key={`ff-${j}`}
                            className="border border-gray-200 dark:border-gray-700 px-1 sm:px-2 py-2 text-center font-mono text-xs bg-green-50 dark:bg-green-900/20"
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
        </TabsContent>

        <TabsContent value="visualization" className="mt-4 sm:mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Neural Network Flow
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-center justify-center mb-6">
                <Button
                  onClick={startAnimation}
                  disabled={isAnimating}
                  className="flex items-center gap-2 w-full sm:w-auto"
                >
                  <Activity className="h-4 w-4" />
                  {isAnimating ? "Animating..." : "Start Animation"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowWeights(!showWeights)}
                  size="sm"
                  className="w-full sm:w-auto"
                >
                  {showWeights ? "Hide Weights" : "Show Weights"}
                </Button>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Processing: "{tokens[selectedToken]}"
                </div>
              </div>

              {/* Animation Status */}
              {isAnimating && (
                <div className="text-center p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-6">
                  <div className="text-xs sm:text-sm font-medium mb-2">
                    {animationStep === 0 && "Initializing..."}
                    {animationStep === 1 && "📥 Input layer activated"}
                    {animationStep === 2 && "⚖️ Applying weights W₁ (4×6)"}
                    {animationStep === 3 && "🧮 Computing hidden layer values"}
                    {animationStep === 4 && "⚡ Applying ReLU activation"}
                    {animationStep === 5 && "⚖️ Applying weights W₂ (6×4)"}
                    {animationStep === 6 && "📤 Final output computed"}
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(animationStep / 6) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Input Values Display */}
              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-semibold mb-3 text-sm sm:text-base">
                  Input Values for Token "{tokens[selectedToken]}"
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {inputVector.map((value, i) => (
                    <div key={i} className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Dimension {i}</div>
                      <div className="font-mono text-lg font-bold text-blue-600">{value.toFixed(3)}</div>
                      <div className="text-xs text-gray-500 mt-1">Context Vector</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-400">
                  These are the context vector values from the attention mechanism that serve as input to the
                  feedforward network.
                </div>
              </div>

              {/* Network Visualization - 6 Hidden Neurons */}
              <div className="relative bg-white dark:bg-gray-900 rounded-lg p-8 border overflow-hidden">
                <svg viewBox="0 0 700 400" className="w-full h-[400px]">
                  {/* Define gradients and patterns */}
                  <defs>
                    <radialGradient id="inputGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#67e8f9" />
                      <stop offset="100%" stopColor="#0891b2" />
                    </radialGradient>
                    <radialGradient id="hiddenGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1e40af" />
                    </radialGradient>
                    <radialGradient id="outputGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#67e8f9" />
                      <stop offset="100%" stopColor="#0891b2" />
                    </radialGradient>
                  </defs>

                  {/* Connection lines - Input to Hidden */}
                  {[0, 1, 2, 3].map((inputIdx) =>
                    [0, 1, 2, 3, 4, 5].map((hiddenIdx) => {
                      const weight = w1[hiddenIdx]?.[inputIdx] || 0
                      const isActive = animationStep >= 2
                      const opacity = isActive ? Math.min(Math.abs(weight) * 3 + 0.2, 0.6) : 0.1

                      return (
                        <line
                          key={`input-hidden-${inputIdx}-${hiddenIdx}`}
                          x1={120}
                          y1={80 + inputIdx * 60}
                          x2={350}
                          y2={60 + hiddenIdx * 45}
                          stroke="#9ca3af"
                          strokeWidth={Math.abs(weight) * 4 + 0.5}
                          opacity={opacity}
                          className="transition-all duration-700"
                        />
                      )
                    }),
                  )}

                  {/* Connection lines - Hidden to Output */}
                  {[0, 1, 2, 3, 4, 5].map((hiddenIdx) =>
                    [0, 1, 2, 3].map((outputIdx) => {
                      const weight = w2[outputIdx]?.[hiddenIdx] || 0
                      const isActive = animationStep >= 5
                      const opacity = isActive ? Math.min(Math.abs(weight) * 3 + 0.2, 0.6) : 0.1

                      return (
                        <line
                          key={`hidden-output-${hiddenIdx}-${outputIdx}`}
                          x1={390}
                          y1={60 + hiddenIdx * 45}
                          x2={580}
                          y2={80 + outputIdx * 60}
                          stroke="#9ca3af"
                          strokeWidth={Math.abs(weight) * 4 + 0.5}
                          opacity={opacity}
                          className="transition-all duration-700"
                        />
                      )
                    }),
                  )}

                  {/* Input Layer Nodes */}
                  {inputVector.map((value, i) => (
                    <g key={`input-${i}`}>
                      <circle
                        cx={120}
                        cy={80 + i * 60}
                        r={22}
                        fill="url(#inputGradient)"
                        stroke={animationStep >= 1 ? "#0891b2" : "#9ca3af"}
                        strokeWidth={animationStep >= 1 ? 3 : 1}
                        className={`transition-all duration-700 ${animationStep >= 1 ? "drop-shadow-lg" : ""}`}
                      />
                      {animationStep >= 1 && (
                        <text x={120} y={85 + i * 60} textAnchor="middle" className="text-xs font-bold fill-white">
                          {value.toFixed(2)}
                        </text>
                      )}
                    </g>
                  ))}

                  {/* Hidden Layer Nodes - 6 neurons */}
                  {hiddenLayerRaw.map((rawValue, i) => {
                    const reluValue = Math.max(0, rawValue)
                    const isActive = animationStep >= 3
                    const isReLUActive = animationStep >= 4

                    return (
                      <g key={`hidden-${i}`}>
                        <circle
                          cx={370}
                          cy={60 + i * 45}
                          r={18}
                          fill="url(#hiddenGradient)"
                          stroke={isActive ? "#1e40af" : "#9ca3af"}
                          strokeWidth={isActive ? 3 : 1}
                          className={`transition-all duration-700 ${isActive ? "drop-shadow-lg" : ""}`}
                        />
                        {isActive && (
                          <text x={370} y={64 + i * 45} textAnchor="middle" className="text-xs font-bold fill-white">
                            {isReLUActive ? reluValue.toFixed(1) : rawValue.toFixed(1)}
                          </text>
                        )}
                        {/* ReLU indicator for zero values */}
                        {isReLUActive && reluValue === 0 && rawValue < 0 && (
                          <circle cx={385} cy={55 + i * 45} r={6} fill="#ef4444" opacity="0.8">
                            <text x={385} y={58 + i * 45} textAnchor="middle" className="text-xs font-bold fill-white">
                              0
                            </text>
                          </circle>
                        )}
                      </g>
                    )
                  })}

                  {/* Output Layer Nodes */}
                  {outputVector.map((value, i) => (
                    <g key={`output-${i}`}>
                      <circle
                        cx={580}
                        cy={80 + i * 60}
                        r={22}
                        fill="url(#outputGradient)"
                        stroke={animationStep >= 6 ? "#0891b2" : "#9ca3af"}
                        strokeWidth={animationStep >= 6 ? 3 : 1}
                        className={`transition-all duration-700 ${animationStep >= 6 ? "drop-shadow-lg" : ""}`}
                      />
                      {animationStep >= 6 && (
                        <text x={580} y={85 + i * 60} textAnchor="middle" className="text-xs font-bold fill-white">
                          {value.toFixed(2)}
                        </text>
                      )}
                    </g>
                  ))}

                  {/* Layer Labels */}
                  <text
                    x={120}
                    y={30}
                    textAnchor="middle"
                    className="text-sm font-bold fill-gray-700 dark:fill-gray-300"
                  >
                    Input layer
                  </text>
                  <text
                    x={370}
                    y={30}
                    textAnchor="middle"
                    className="text-sm font-bold fill-gray-700 dark:fill-gray-300"
                  >
                    Hidden layer
                  </text>
                  <text
                    x={580}
                    y={30}
                    textAnchor="middle"
                    className="text-sm font-bold fill-gray-700 dark:fill-gray-300"
                  >
                    Output layer
                  </text>

                  {/* ReLU Function Display */}
                  {animationStep >= 4 && (
                    <g>
                      <rect x={300} y={360} width={140} height={25} fill="#fef3c7" stroke="#f59e0b" rx="5" />
                      <text x={370} y={375} textAnchor="middle" className="text-xs font-mono fill-gray-800">
                        ReLU(x) = max(0, x)
                      </text>
                    </g>
                  )}

                  {/* Animated flow particles */}
                  {animationStep >= 2 && (
                    <>
                      {/* Input to Hidden flow */}
                      {[0, 1, 2, 3].map((i) => (
                        <circle key={`flow1-${i}`} r="3" fill="#3b82f6" opacity="0.8">
                          <animateMotion dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`}>
                            <mpath>
                              <path d={`M 120 ${80 + i * 60} L 370 ${60 + i * 45}`} />
                            </mpath>
                          </animateMotion>
                          <animate
                            attributeName="opacity"
                            values="0;0.8;0"
                            dur="2s"
                            repeatCount="indefinite"
                            begin={`${i * 0.3}s`}
                          />
                        </circle>
                      ))}
                    </>
                  )}

                  {animationStep >= 5 && (
                    <>
                      {/* Hidden to Output flow */}
                      {[0, 1, 2, 3].map((i) => (
                        <circle key={`flow2-${i}`} r="3" fill="#0891b2" opacity="0.8">
                          <animateMotion dur="2s" repeatCount="indefinite" begin={`${i * 0.4}s`}>
                            <mpath>
                              <path d={`M 370 ${60 + i * 45} L 580 ${80 + i * 60}`} />
                            </mpath>
                          </animateMotion>
                          <animate
                            attributeName="opacity"
                            values="0;0.8;0"
                            dur="2s"
                            repeatCount="indefinite"
                            begin={`${i * 0.4}s`}
                          />
                        </circle>
                      ))}
                    </>
                  )}

                  {/* Weight values display */}
                  {showWeights && animationStep >= 2 && (
                    <g>
                      {/* Sample weight displays */}
                      <text x={245} y={100} textAnchor="middle" className="text-xs font-mono fill-gray-600">
                        W₁
                      </text>
                      <text x={475} y={100} textAnchor="middle" className="text-xs font-mono fill-gray-600">
                        W₂
                      </text>
                    </g>
                  )}
                </svg>

                {/* Mathematical Operations Display */}
                {animationStep >= 3 && (
                  <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 p-4 rounded-lg border shadow-lg max-w-xs z-20">
                    <h4 className="text-sm font-bold text-blue-600 mb-3">Live Computation</h4>
                    <div className="space-y-2 text-xs">
                      <div className="font-mono bg-blue-50 dark:bg-blue-900/20 p-2 rounded">
                        <div className="font-semibold mb-1">Step {animationStep}/6:</div>
                        {animationStep === 3 && "Computing W₁ × input"}
                        {animationStep === 4 && "Applying ReLU activation"}
                        {animationStep === 5 && "Computing W₂ × hidden"}
                        {animationStep === 6 && "Final output ready"}
                      </div>
                      <div className="space-y-1">
                        <div className="text-gray-700 dark:text-gray-300">
                          Input: [{inputVector.map((v) => v.toFixed(1)).join(", ")}]
                        </div>
                        {animationStep >= 3 && (
                          <div className="text-gray-700 dark:text-gray-300">
                            Hidden: [
                            {hiddenLayerRaw
                              .slice(0, 3)
                              .map((v) => v.toFixed(1))
                              .join(", ")}
                            , ...]
                          </div>
                        )}
                        {animationStep >= 4 && (
                          <div className="text-gray-700 dark:text-gray-300">
                            ReLU: [
                            {hiddenLayerReLU
                              .slice(0, 3)
                              .map((v) => v.toFixed(1))
                              .join(", ")}
                            , ...]
                          </div>
                        )}
                        {animationStep >= 6 && (
                          <div className="text-gray-700 dark:text-gray-300">
                            Output: [{outputVector.map((v) => v.toFixed(1)).join(", ")}]
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Network Architecture Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm text-cyan-600">Input Layer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-xs">
                      <p>
                        <strong>Nodes:</strong> 4
                      </p>
                      <p>
                        <strong>Function:</strong> Context vectors from attention
                      </p>
                      <p>
                        <strong>Values:</strong> Real numbers (positive/negative)
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm text-blue-600">Hidden Layer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-xs">
                      <p>
                        <strong>Nodes:</strong> 6
                      </p>
                      <p>
                        <strong>Function:</strong> Feature transformation
                      </p>
                      <p>
                        <strong>Activation:</strong> ReLU (max(0, x))
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm text-cyan-600">Output Layer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-xs">
                      <p>
                        <strong>Nodes:</strong> 4
                      </p>
                      <p>
                        <strong>Function:</strong> Enhanced representations
                      </p>
                      <p>
                        <strong>Values:</strong> Processed features
                      </p>
                    </div>
                  </CardContent>
                </Card>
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
              <strong>Expand & Contract:</strong> The network first expands to higher dimensions (4→6) then contracts
              back (6→4).
            </p>
            <p>
              <strong>Non-linear Processing:</strong> ReLU activation allows the network to learn complex, non-linear
              transformations.
            </p>
            <p>
              <strong>Position-wise:</strong> Each token's representation is processed independently, maintaining
              parallelism.
            </p>
            <p>
              <strong>Feature Enhancement:</strong> The feedforward network refines and enhances the features learned by
              attention.
            </p>
            <p>
              <strong>Residual Connection:</strong> In real transformers, the output is added to the input (residual
              connection) for better gradient flow.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default FeedforwardNetwork
