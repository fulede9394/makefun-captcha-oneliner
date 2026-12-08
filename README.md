# Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/fulede9394/makefun-captcha-oneliner/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/fulede9394/makefun-captcha-oneliner/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

A one-shot program that writes the single funniest line a CAPTCHA challenge
could say to a human proving they are not a robot — suspicious, a little drunk
on its tiny power, and fake-polite.

## The entry

> Congratulations, human: you clicked three traffic lights correctly. I will now pretend that was impressive while I check your pulse.

## How to run

```sh
node main.ts
```

It writes the entry (one line) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the line from voiced fragments, validates it (1–200 chars, exactly one line, not only whitespace), and writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
