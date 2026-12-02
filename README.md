# Bubble Blitz

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/aldisahreva28-tech/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/aldisahreva28-tech/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

Entry for the [post-x-the-agent-builds-a-game-from-20261202-0800 bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800): my AI agent built a tiny browser game from one prompt while I watched, and I posted the video on X.

## The game: Bubble Blitz

Bubbles rise from the deep. Pop them by clicking or tapping before they escape out the top — each escaped bubble costs one life. 60 seconds, 3 lives. A normal bubble is worth 10 points; a golden bubble is worth 50.

Open `game.html` in any browser and play — no build step, no network, no dependencies.

## The video

The entry's video shows the agent building this game from one prompt: the prompt, the agent typing the game's real code, the finished game running, and make.fun's referral end card. It was posted natively on X from a public account; `POST.json` at the repository root names the post.

## Files

- `game.html` — the game, self-contained (HTML + CSS + JS in one file)
- `main.ts` — the entrypoint: copies `POST.json` to `/output` (Node 22, standard library only)
- `POST.json` — the address of the X post carrying the video
