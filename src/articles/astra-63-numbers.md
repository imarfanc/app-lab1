---
title: Astra 6.3 in numbers
summary: What GPT-6.3 Astra costs, how OpenAI says it compares, and what an independent tester measured.
updated: 2026-12-17
next: skydive
sources:
  - name: "OpenAI Developer Community, Introducing GPT‑6.3 Astra"
    url: https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732
    date: Dec 11, 2026
  - name: "Artificial Analysis, GPT-6.3 Astra"
    url: https://artificialanalysis.ai/models/gpt-6-3-astra
  - name: "OpenAI, GPT-6.3 Astra (what's new)"
    url: https://learn.chatgpt.com/docs/whats-new/gpt-63-astra
    date: Dec 11, 2026
---

The figures here come from two places: OpenAI's announcement, and Artificial Analysis, which runs its own tests. OpenAI's are the company's own claims.

## Price

API prices for `gpt-6.3-astra`, unchanged from GPT-6.2 Astra:

| Tokens | Price per 1M |
| --- | --- |
| Input | $8.00 |
| Cached input | $0.40 |
| Output | $40.00 |

So a call's cost, with $i$ input tokens, $c$ cached input tokens and $o$ output tokens, is

$$
\text{cost} = \frac{8\,i + 0.40\,c + 40\,o}{1{,}000{,}000}\ \text{dollars}
$$

For example, a 100,000-token prompt with a 10,000-token answer costs $\$0.80 + \$0.40 = \$1.20$. Output tokens cost five times as much as input, which is why persistent mode, with its long runs, can add up.

Artificial Analysis gives a blended rate of **$5.88 per 1M tokens**, assuming 7 parts cached input to 2 parts input to 1 part output, and **$6.13** per task in its intelligence index at Max effort.

## How OpenAI says it compares

From OpenAI's table. Bold marks the top score in each row.

| Benchmark | GPT‑6.3 Astra | Claude Opus 5.5 | Claude Fable 5.2 | Gemini 4 Neon |
| --- | --- | --- | --- | --- |
| Terminal-Bench 4.1 | **67.3%** | 65.8% | 65.8% | 61.2% |
| Vals Code Migration | **89.6%** | 80.5% | 85.8% | 75.8% |
| Vals Index v2.3 | **71.7%** | 68.6% | 70.4% | 69.8% |
| Terminal-Bench-Science | **78.9%** | 63.3% | 74.6% | 70.5% |
| FrontierCode-AA 2.0 | 48.4% | 46.9% | **48.8%** | 44.4% |
| Julius DeepFinance | **64.7%** | 54.8% | 62.0% | not listed |
| Data Science (OpenAI internal) | **51.0%** | 38.9% | 43.5% | 45.7% |
| AA Intelligence Index | 64.0 | 59.1 | **64.8** | 61.5 |

```mermaid
xychart-beta
  title "Terminal-Bench 4.1 (%), from OpenAI's table"
  x-axis ["GPT-6.3 Astra", "Claude Opus 5.5", "Claude Fable 5.2", "Gemini 4 Neon"]
  y-axis 55 --> 70
  bar [67.3, 65.8, 65.8, 61.2]
```

OpenAI also says that on Terminal-Bench 4.1 it beats Gemini 4 Neon and Claude Fable 5.2 "at approximately one-tenth of Fable's cost per task". It doesn't win everywhere: Claude Fable 5.2 is ahead on FrontierCode-AA 2.0 and on the Artificial Analysis index.

## What Artificial Analysis measured

At Max effort, GPT-6.3 Astra scores **64** on the Artificial Analysis Intelligence Index, **2nd of 111** models. It writes about **60 tokens a second** (61st of 110), and its context window is **1M tokens**. It's proprietary, and OpenAI is its only API provider.

More effort buys a little more score for a lot more time:

| Effort | Index | Minutes per task | First answer token | Output tokens per task |
| --- | --- | --- | --- | --- |
| Low | 43 | 0.9 | 2.4 s | 3.1k |
| Medium | 57 | 2.3 | 3.2 s | 7.9k |
| High | 61 | 3.9 | 14.2 s | 14k |
| Xhigh | 62 | 5.6 | 42.7 s | 20.2k |
| Max | 64 | 12.4 | 142.4 s | 44.6k |
| Persistent | 63 | 24.1 | 238.4 s | 83.5k |

Going from High to Max raises the index by 3 points and takes about three times as long per task. Persistent mode scored a point below Max here while using nearly twice the output tokens, though it's built for long, open-ended work that a benchmark task doesn't really test.

## Usage in ChatGPT and Codex

- **3×** the GPT-6.2 Astra usage limits for Plus, Pro and Business.
- **25%** faster API serving, in both standard and fast modes, per OpenAI.
