# Transformer Attention Visualizer + LLM Integration

An interactive web app to **visualize how Transformer models work under the hood**, including:
- token embeddings,
- Q/K/V projections,
- scaled dot-product attention,
- attention weights & heatmaps,
- and **real next-token prediction** using **Cohere** or **Google PaLM** APIs.

This project is designed to be a learning tool for students, researchers, and ML enthusiasts to demystify how Transformers process language.

---

## ✨ Features

- 🔠 **Token Embeddings**: Displays randomly initialized embeddings for each input token  
- 🔁 **Q, K, V Projections**: Linear projection of embeddings into query, key, and value vectors  
- 🎯 **Scaled Dot-Product Attention**: Step-by-step explanation with intermediate calculations  
- 🧮 **Softmax Breakdown**: Detailed numeric breakdown of how softmax is applied per token  
- 🌈 **Attention Heatmap**: Visualize attention weights between all token pairs  
- 🧠 **Context Vector Computation**: Understand how each token attends to others  
- 🔮 **Next-Word Prediction**: Choose from real predictions using Cohere or Google PaLM  
- 💡 **Streamlit UI**: Clean, interactive web interface (run locally)

---

## 🧪 Demo

> Screenshot: QKV projections, attention matrix, heatmap, real prediction

![screenshot](C:\Users\Akhil M\OneDrive\Pictures\Screenshots\Screenshot 2025-06-30 160834.png)

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/transformer-visualizer.git
cd transformer-visualizer
