"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Eye, Play, Pause, RotateCcw } from "lucide-react"

interface AttentionHeatmapProps {
  tokens: string[]
  attentionWeights: number[][]
}

export function AttentionHeatmap({ tokens, attentionWeights }: AttentionHeatmapProps) {
  const [animationIndex, setAnimationIndex] = useState(-1)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isAnimating && animationIndex < tokens.length - 1) {
      interval = setInterval(() => {
        setAnimationIndex((prev) => prev + 1)
      }, 1500)
    } else if (animationIndex >= tokens.length - 1) {
      setIsAnimating(false)
    }
    return () => clearInterval(interval)
  }, [isAnimating, animationIndex, tokens.length])

  if (tokens.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-gray-500">Complete attention calculation first</CardContent>
      </Card>
    )
  }

  const getColor = (weight: number, isHighlighted = false) => {
    if (isHighlighted) {
      const intensity = Math.min(weight * 2, 1)
      return `rgba(59, 130, 246, ${0.3 + intensity * 0.7})` // Blue highlight
    }
    const intensity = Math.min(weight * 1.5, 1)
    return `rgba(34, 197, 94, ${0.1 + intensity * 0.9})` // Green scale
  }

  const startAnimation = () => {
    setAnimationIndex(0)
    setIsAnimating(true)
  }

  const stopAnimation = () => {
    setIsAnimating(false)
  }

  const resetAnimation = () => {
    setAnimationIndex(-1)
    setIsAnimating(false)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Attention Heatmap
          </CardTitle>
          <CardDescription>
            Visual representation of attention weights - darker colors indicate stronger attention
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Button onClick={startAnimation} disabled={isAnimating} size="sm" className="flex items-center gap-2">
              <Play className="h-4 w-4" />
              Animate
            </Button>
            <Button
              onClick={stopAnimation}
              disabled={!isAnimating}
              size="sm"
              variant="outline"
              className="flex items-center gap-2 bg-transparent"
            >
              <Pause className="h-4 w-4" />
              Pause
            </Button>
            <Button
              onClick={resetAnimation}
              size="sm"
              variant="outline"
              className="flex items-center gap-2 bg-transparent"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Attention Matrix
            {animationIndex >= 0 && (
              <span className="ml-2 text-sm font-normal text-blue-600">Highlighting: "{tokens[animationIndex]}"</span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              {/* Column headers */}
              <div className="flex mb-2">
                <div className="w-24 h-8 flex items-center justify-center font-semibold text-sm">Query ↓ Key →</div>
                {tokens.map((token, i) => (
                  <div
                    key={i}
                    className="w-20 h-8 flex items-center justify-center text-xs font-medium border-l border-gray-200 dark:border-gray-700"
                  >
                    "{token}"
                  </div>
                ))}
              </div>

              {/* Heatmap rows */}
              {tokens.map((queryToken, i) => (
                <div key={i} className="flex mb-1">
                  <div className="w-24 h-12 flex items-center justify-center text-xs font-medium bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    "{queryToken}"
                  </div>
                  {attentionWeights[i]?.map((weight, j) => (
                    <div
                      key={j}
                      className="w-20 h-12 flex flex-col items-center justify-center text-xs border border-gray-200 dark:border-gray-700 transition-all duration-300"
                      style={{
                        backgroundColor: getColor(weight, animationIndex === i),
                        transform: animationIndex === i ? "scale(1.05)" : "scale(1)",
                        zIndex: animationIndex === i ? 10 : 1,
                      }}
                    >
                      <span className="font-mono font-semibold">{weight.toFixed(3)}</span>
                      <div className="w-12 h-1 bg-gray-200 dark:bg-gray-600 rounded mt-1">
                        <div
                          className="h-full bg-green-600 rounded transition-all duration-300"
                          style={{ width: `${weight * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: getColor(0.1) }}></div>
                <span className="text-sm">Low attention (0.0 - 0.2)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: getColor(0.5) }}></div>
                <span className="text-sm">Medium attention (0.2 - 0.6)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: getColor(0.9) }}></div>
                <span className="text-sm">High attention (0.6 - 1.0)</span>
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
                <strong>Rows:</strong> Query tokens (what's asking for information)
              </p>
              <p>
                <strong>Columns:</strong> Key tokens (what information is available)
              </p>
              <p>
                <strong>Color Intensity:</strong> Darker = stronger attention
              </p>
              <p>
                <strong>Self-Attention:</strong> Diagonal often shows high values (tokens attending to themselves)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
