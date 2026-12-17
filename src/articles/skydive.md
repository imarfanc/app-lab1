---
title: Skydive, explained
summary: OpenAI's new way to run your Mac by talking or typing. It watches your screen and clicks, types and moves between apps while you watch.
updated: 2026-12-17
next: skydive-safety
sources:
  - name: "OpenAI, Meet Skydive"
    url: https://openai.com/index/meet-skydive/
    date: Dec 14, 2026
  - name: "DataCamp, What Is OpenAI Skydive? How ChatGPT's Mac Agent Works"
    url: https://www.datacamp.com/blog/openai-skydive
  - name: "Axios, OpenAI's Skydive could transform how we use computers"
    url: https://www.axios.com/2026/12/14/openai-skydive-speech-computing
    date: Dec 14, 2026
  - name: "CNBC, OpenAI rolls out Skydive"
    url: https://www.cnbc.com/2026/12/14/openai-rolls-out-skydive-lets-users-control-computer-by-talking-to-it.html
    date: Dec 14, 2026
---

Skydive is a part of the ChatGPT desktop app for macOS that OpenAI announced and began rolling out on **December 14, 2026**. OpenAI calls it "a new interface for your computer that turns words into actions." You say or type what you want done, and Skydive sees your screen, then clicks, types and moves between apps while you watch. You can step in, change course or stop it at any point.

Axios gives a feel for the range: writing an email, shopping online or building a website, and switching between giving exact steps, handing over a whole task, or doing it yourself.

## How you use it

- **Start it** from the new icon at the bottom left of the ChatGPT app, from its Dock icon, or with a keyboard shortcut. DataCamp says the default shortcut is Control + Space and that it opens a small panel at the top of the screen.
- **Talk or type**, and switch between the two in the same session. OpenAI says Skydive may start on the first steps while you're still describing the task.
- **Watch or learn.** It can do the work with its own cursor, or draw on your screen instead: text, pointers and notes over the app you're using, such as circling where to click in a photo editor. You can change the overlay's text and background colors.
- **Stop it** with the on-screen stop button, by pressing Escape twice, or with the same shortcut that started it.

## Why it's fast

Earlier computer use worked from a stream of screenshots: look, think, act, take another picture. Skydive instead gets a **continuous live video feed** of the desktop, plus streamed audio, so it reacts as the screen changes. OpenAI credits this for most of the speed.

```mermaid
flowchart LR
  A[You speak or type] --> B[Skydive reads the task]
  B --> C[Live video of your screen]
  C --> D[Clicks, types, switches apps]
  D --> C
  D --> E{Send or delete?}
  E -- yes --> F[Pauses for your review]
  E -- no --> C
  A -. take the mouse or press Esc twice .-> G[You're in control]
```

OpenAI's own figures, against ChatGPT's existing computer use running GPT-6.1 Terra on its Fast tier:

- About **17 times faster** to react to new screen information and to click, on the Default tier, and about **26 times faster** on the Fastest tier.
- On the OSWorld 2.1 benchmark, accuracy was "similar", but a task took about 2 minutes instead of 11:

$$
\frac{11\ \text{min}}{2\ \text{min}} = 5.5\times\ \text{faster}
$$

These are vendor results. DataCamp points out that OpenAI hasn't published an accuracy figure for it and that no independent benchmark exists yet. OpenAI also notes that Skydive can only go as fast as the apps and websites it's using.

## Who can use it

| What | Details |
| --- | --- |
| Computer | Macs only, in the ChatGPT desktop app. Windows is coming "soon". |
| Plans | ChatGPT Pro outside the EEA, the UK and Switzerland, and Business Premium everywhere |
| Not included | Free, Go and Plus, per DataCamp |
| Price | No separate fee. It draws on your plan's existing ChatGPT and Codex allowance. |

If you spent your whole allowance on Skydive, OpenAI says you'd get about this much a week:

| Plan | Weekly Skydive time |
| --- | --- |
| Pro 100 | 5 hours |
| Pro 200 | 10 hours |
| Pro 500, Default speed | 25 hours |
| Pro 500, Fastest speed | 2.7 hours |
| Business Premium | 5 hours |

The Fastest tier is for Pro 500 only. DataCamp adds a second setting, for how fast the cursor moves: Deliberate, Balanced (the default) or Fast.

## What powers it

OpenAI's page credits "recent advancements in computer use speed, accuracy, and alignment from the GPT‑6 model family" and puts its safety details in the Skydive appendix of the GPT-6.1 Terra system card. It doesn't name the exact model in the announcement. DataCamp reads the system card as saying Skydive runs on GPT-6.1 Terra. That makes it a different model from [GPT-6.3 Astra](/app-lab1/app/astra-63/), which came out three days earlier.

## Why it matters

Axios frames Skydive as a step toward talking to computers instead of learning their commands and shortcuts, and notes that tools built for people with disabilities often end up helping everyone. OpenAI's demo showed two people with disabilities editing a video together with it. The same article flags the obvious worry: an AI that can see your whole screen and act quickly raises privacy and security questions. The next article covers how OpenAI answers them.
