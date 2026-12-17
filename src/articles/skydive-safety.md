---
title: Skydive safety and limits
summary: How you stay in control of Skydive, what OpenAI says it keeps, and what's still unproven.
updated: 2026-12-17
next: astra-63
sources:
  - name: "OpenAI, Meet Skydive"
    url: https://openai.com/index/meet-skydive/
    date: Dec 14, 2026
  - name: "DataCamp, What Is OpenAI Skydive? How ChatGPT's Mac Agent Works"
    url: https://www.datacamp.com/blog/openai-skydive
  - name: "Axios, OpenAI's Skydive could transform how we use computers"
    url: https://www.axios.com/2026/12/14/openai-skydive-speech-computing
    date: Dec 14, 2026
---

Skydive acts on your own Mac, live, with your accounts signed in. So the questions that matter are how you stop it, when it waits for you, and what it keeps. This piece sticks to what OpenAI has said, plus what DataCamp found in OpenAI's help article and system card.

## You can take over at any time

- **Your input wins.** OpenAI says Skydive is designed so what you do takes priority over what it does. Moving the mouse takes control back.
- **Three ways to stop:** the on-screen Stop button, pressing Escape twice (DataCamp says within one second), or the shortcut that started it.
- **Redirect mid-task** by saying or typing a new instruction.
- **Set the pace.** Mouse speed is adjustable: slower so you can follow along, faster to get it done.

DataCamp notes one inconsistency: OpenAI's pages differ on whether moving the mouse stops Skydive outright or only pauses it.

## When it waits for you

Before steps like **sending a message** or **permanently deleting files**, Skydive pauses for a few seconds and asks you to review. Separately, OpenAI says safeguards check what it writes and does in real time and can block a response or stop an action before it happens.

DataCamp describes those safeguards as two tiers: fast first checks that hand anything doubtful to a slower reasoning monitor, which can block the action.

```mermaid
flowchart TD
  A[Skydive plans an action] --> B[Fast first check]
  B -- looks fine --> C[Action runs]
  B -- doubtful --> D[Reasoning monitor]
  D -- allowed --> C
  D -- blocked --> E[Action stopped]
  C --> F{Sends a message or deletes for good?}
  F -- yes --> G[Pauses for your review]
```

## What it keeps

OpenAI says that while you use Skydive, it doesn't save screen images, screen video or microphone audio, and DataCamp reports that OpenAI says it doesn't train on Skydive data. There's one exception: if a safety check flags a concern, OpenAI may keep a **transcript**, a **text summary of your screen**, and a **log of the actions** taken.

> Skydive can see everything on your screen while it's active. Close what it doesn't need to see before you start.

That last line is general advice, not OpenAI's. Outsiders can't check the storage policy, and DataCamp treats it as vendor policy for that reason.

## What testing found

From the system card, as DataCamp reports it:

- In automated tests, Skydive completed **0%** of prohibited actions.
- Human red teaming found gaps. Of 24 findings, **6** still caused harm after fixes and **2** partly did.
- OpenAI says these results don't show it's robust against every attack.

## Usage warnings

DataCamp says Skydive shows a notice at 10%, 20%, 30% and 40% of your allowance. Past 50% of the 5-hour or weekly limit, it pauses and asks whether to keep going. Pro users can buy more credits once the allowance runs out, and Business users can use workspace credits if their admin allows it.

## The limits, in short

- Macs only for now, and only on Pro and Business Premium.
- The speed figures come from OpenAI's own tests.
- Apps and websites still set the pace.
- It sees your whole screen while active.
- Red teaming left some gaps open.
