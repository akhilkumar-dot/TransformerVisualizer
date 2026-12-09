# Transformer Visualizer

An interactive Next.js web application for **visualizing Transformer computations step by step**—from tokenization and positional encoding to multi-head attention, layer normalization, feedforward networks, and optional real LLM next-word prediction.

Designed as an educational tool for students, engineers, and ML enthusiasts, the app uses compact 4-dimensional vectors so every matrix multiplication, dot product, scaling step, and softmax calculation can be inspected directly in the browser.

---

## ✨ Features

- **10-Step Interactive Pipeline**: Step through the Transformer architecture in order or jump directly to any stage via top step tabs and Previous/Next controls.
- **Token Embedding**: Splits input text (up to 6 space-separated tokens) and generates 4D vector representations.
- **Positional Encoding**: Computes sinusoidal positional encodings ($\sin$ / $\cos$) and adds them to token embeddings, with full per-dimension formula breakdowns.
- **Q, K, V Projections**: Multiplies combined embeddings by $W_q$, $W_k$, and $W_v$ projection matrices to produce Query, Key, and Value vectors with step-by-step arithmetic.
- **Attention Scores & Softmax**: Computes scaled dot-product attention ($Q \cdot K^T / \sqrt{d_k}$) and numerically stable Softmax weights per query token.
- **Attention Heatmap**: Interactive Query-vs-Key attention matrix with color intensity scaling and Play/Pause/Reset row-by-row animation.
- **Context Vectors**: Shows how Value vectors are combined using attention weights to form context-aware representations.
- **Multi-Head Attention**: Simulates 2 parallel attention heads (`headDim = 2`), compares attention patterns across heads, and demonstrates concatenation + linear output projection ($W^O$).
- **Layer Normalization**: Visualizes per-token mean ($\mu$), variance ($\sigma^2$), normalization, and scale/shift ($\gamma$, $\beta$) with Before vs. After comparisons and distribution bars.
- **Feedforward Network**: Demonstrates two-layer position-wise transformation with ReLU activation, including an interactive animated SVG network flow diagram.
- **Next-Word Prediction**:
  - **Simulated Mode**: Generates candidate next-word probabilities using logits and Softmax.
  - **Real LLM Mode**: Optionally connects to **OpenAI**, **Cohere**, or **Google** APIs via Next.js API routes using a session-only API key entered in the UI.
- **Dark & Light Theme Support**: Built with `next-themes` and responsive Tailwind CSS layouts.

---

## 📸 Preview

![Transformer Visualizer Screenshot](Screenshot.png)

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Styling & Components**: [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives), [Lucide Icons](https://lucide.dev/)
- **Theming**: `next-themes`
- **Package Manager**: `pnpm`

---

## 📁 Project Structure

```text
TransformerVisualizer/
├── app/
│   ├── api/
│   │   ├── cohere-predict/route.ts   # Cohere Generate API proxy (model: command)
│   │   ├── google-predict/route.ts   # Google Generative Language API proxy (model: gemini-pro)
│   │   └── openai-predict/route.ts   # OpenAI Chat Completions API proxy (model: gpt-3.5-turbo)
│   ├── globals.css                   # Tailwind base styles & CSS theme variables
│   ├── layout.tsx                    # Root layout & ThemeProvider wrapper
│   └── page.tsx                      # Main Transformer state, pipeline math & 10-step UI
├── components/
│   ├── ui/                           # Reusable shadcn/ui & Radix UI components
│   ├── attention-calculation.tsx     # Step 4: Raw scores, Softmax & step-by-step math
│   ├── attention-heatmap.tsx         # Step 5: Animated attention weight matrix
│   ├── context-vectors.tsx           # Step 6: Weighted sum of Value vectors
│   ├── feedforward-network.tsx       # Step 9: Two-layer ReLU FFN & animated SVG flow
│   ├── layer-normalization.tsx       # Step 8: Mean/variance normalization & charts
│   ├── linear-projections.tsx        # Step 3: Q, K, V matrix projections
│   ├── multi-head-attention.tsx      # Step 7: 2-head attention breakdown & concatenation
│   ├── next-word-prediction.tsx      # Step 10: Simulated & real LLM next-word prediction
│   ├── positional-encoding.tsx       # Step 2: Sinusoidal PE & combined embeddings
│   ├── theme-provider.tsx            # next-themes provider component
│   └── token-embedding.tsx           # Step 1: Tokenization & 4D embeddings
├── hooks/                            # Custom React hooks (use-mobile, use-toast)
├── lib/
│   └── utils.ts                      # Tailwind class merging helper (cn)
├── next.config.mjs
├── package.json
├── pnpm-lock.yaml
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+ recommended; `@types/node` v22 configured)
- **pnpm** (recommended, lockfile included) or `npm`

### 1. Clone the Repository

```bash
git clone https://github.com/akhilkumar-dot/TransformerVisualizer.git
cd TransformerVisualizer
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to use the app.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Next.js development server |
| `pnpm build` | Creates an optimized production build |
| `pnpm start` | Runs the built production server |
| `pnpm lint` | Runs Next.js ESLint checks |

---

## 🔌 LLM Integration (Optional)

You can use all 10 visualization steps—including simulated next-word prediction—without any API key. To test **Real LLM Prediction** in Step 10:

1. Select a provider in **Input Configuration**:
   - **OpenAI GPT** (`/api/openai-predict` → `gpt-3.5-turbo`)
   - **Cohere** (`/api/cohere-predict` → `command`)
   - **Google PaLM** (`/api/google-predict` → `gemini-pro` via Generative Language API)
2. Enter your API key in the **API Key** field (kept only in client memory for the current session and forwarded to the Next.js API route on request; no `.env` file or database storage is used).
3. Navigate to **Next Word Prediction → Real LLM Prediction** and click **Generate Prediction**.

---

## 📝 Educational Notes

- **Toy Dimensions & Random Weights**: Embeddings and projection matrices use 4 dimensions and randomly initialized weights on each input update so intermediate calculations remain easy to read and verify by hand.
- **Token Limit**: Input text is split by spaces and capped at the first **6 tokens** for clean matrix and heatmap rendering.
