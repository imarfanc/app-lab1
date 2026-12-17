---
title: GPT-6.3 Astra, explained
summary: OpenAI's flagship model since December 11, 2026. Better at code and design, it can now watch video and listen to audio, and it can work on one task for hours.
updated: 2026-12-17
next: astra-63-numbers
sources:
  - name: "OpenAI, GPT-6.3 Astra (what's new)"
    url: https://learn.chatgpt.com/docs/whats-new/gpt-63-astra
    date: Dec 11, 2026
  - name: "OpenAI Developer Community, Introducing GPT‑6.3 Astra"
    url: https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732
    date: Dec 11, 2026
  - name: "Yahoo Finance, OpenAI launches GPT-6.3 Astra following criticisms of prior AI model"
    url: https://finance.yahoo.com/technology/article/openai-launches-gpt-63-astra-following-criticisms-of-prior-ai-model-212237182.html
    date: Dec 11, 2026
  - name: "Artificial Analysis, GPT-6.3 Astra"
    url: https://artificialanalysis.ai/models/gpt-6-3-astra
---

"Astra 63" is GPT-6.3 Astra, the model OpenAI released on **December 11, 2026** in ChatGPT, Codex and its API. OpenAI calls it "our new flagship model for your hardest work" and "our most capable model yet for coding, visual design, and analysis."

It came out while some users were criticizing its predecessor, GPT-6.2 Astra, for its overall performance, Yahoo Finance reported, and a few months before OpenAI's expected public offering in early 2027.

## What's new

### Stronger at code and design

OpenAI says it's better at understanding an existing codebase, following a project's conventions, fixing issues on its own and building an app end to end. The list also covers frontend work and visual design, large code migrations, refactoring, debugging and tests, and further afield, mechanical and electrical engineering, 3D modeling, technical drawings and simulations. It tests its own changes and can refine a result by watching and listening to what it built.

In OpenAI's test of 855 website prompts, reviewers preferred the sites GPT-6.3 Astra made over GPT-6.2 Astra's in nearly four out of five comparisons.

### It can watch and listen

For the first time, OpenAI says, Astra perceives motion and sound directly. It can analyze speech, music and background sounds straight from a recording, and follow movement across video frames. OpenAI's examples:

- Find where a voice agent talks over a caller in a recorded call.
- Check a product demo's narration against each step on screen.
- Follow a storyboard, edit scenes, or make a narrated demo.
- Look at a few seconds of video at a higher frame rate.

In the API, audio and video understanding are in the Responses API and the Agents API.

### Persistent mode

A new mode for long tasks: Astra keeps working on one request, checks its own progress and tries other approaches. OpenAI says it can go "sometimes for more than a day" on a hard problem. In the Responses API it's in beta, with **up to 24 hours** per request. In the Codex desktop app you turn it on with the ∞ button next to the reasoning slider.

OpenAI's own warning: "Persistent mode can use substantially more tokens."

```mermaid
flowchart LR
  A[One request] --> B[Try an approach]
  B --> C[Check progress]
  C -- not there yet --> D[Revisit assumptions]
  D --> B
  C -- done --> E[Answer]
```

## How to use it

| Where | How |
| --- | --- |
| ChatGPT desktop app | Choose GPT-6.3 Astra below the message box. If there's a Power slider, open Advanced. |
| Codex | The app's model picker, or `/model` in the CLI |
| API | Model ID `gpt-6.3-astra` in the Responses API |

A minimal call with OpenAI's JavaScript SDK:

```typescript
import OpenAI from "openai";

const client = new OpenAI();
const response = await client.responses.create({
  model: "gpt-6.3-astra",
  input: "Review this migration plan and list what could break.",
});
console.log(response.output_text);
```

## Who gets it

- **ChatGPT and Codex:** rolling out to Plus, Pro, Business, Edu and Enterprise.
- **More room:** three times the usage of GPT-6.2 Astra on Plus, Pro and Business.
- **API:** available from launch, with the same prices as GPT-6.2 Astra and serving that OpenAI says is 25% faster in both standard and fast modes.

Prices, benchmarks and the speed measured by others are in [Astra 6.3 in numbers](/app-lab1/app/astra-63-numbers/).

## Not to mix up

Astra isn't the model behind [Skydive](/app-lab1/app/skydive/), OpenAI's Mac agent from three days later. OpenAI's Skydive materials point to the GPT-6.1 Terra system card instead. OpenAI's announcement also doesn't give Astra's context window, knowledge cutoff or size. Artificial Analysis lists the context window as 1M tokens.
