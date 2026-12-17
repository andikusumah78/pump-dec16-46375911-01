// pump-dec16-46375911-01 — deterministic paper-trading bot for the
// pump.fun 6-hour replay sprint (Dec 16 window).
//
// The grader runs `node main.ts`. The wire protocol (hello, then one
// batch of chain events per slot, orders back per batch) is handled by
// the kit shim vendored under vendor/; every trading decision lives in
// strategy.ts. Paper money only: orders are simulated by the harness
// against recorded bonding-curve events, nothing touches a real wallet.
// Dev-window tuning (stake, take-profit, trailing stop) was done with
// the kit's grade-local grader; see STRATEGY.md for the final numbers.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
