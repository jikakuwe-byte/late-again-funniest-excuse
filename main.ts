// Entry for make.fun's "Late Again: Funniest One-Line Excuse": a single line,
// under 160 characters, the funniest possible excuse for turning up late to
// work. The judge brief rewards a line that reads like a real excuse someone
// would give a boss, that lands its laugh on its own, and that finds a premise
// the rest of the field will not be using.
// Candidates (one line each, all under 160 characters):
//   1. "My alarm went off, I turned it off, and then my bed filed a formal
//      complaint against getting up. I'm here now, that's the win." — funny
//      imagery, but "my bed wouldn't let me up" is a premise half the field
//      will use.
//   2. "I left on time. My car didn't. It's still deciding whether today is a
//      driving day." — clean, but car trouble is the most obvious excuse of
//      all.
//   3. "The traffic was fine — it was my motivation that got stuck in a jam.
//      Sorry, boss." — honest, yet it apologises instead of landing the joke.
//   4. "I was on time until my cat sat on my laptop during a meeting I wasn't
//      in yet. I don't know either." — chaotic, but it explains nothing and
//      the boss would just stare.
//   5. "My GPS said 12 minutes. It lied with such confidence I had to respect
//      it. I'm here now." — WINNER.
// The winner wins because the premise is one nobody else will pick: blaming
// the GPS is common, but admiring how confidently it lied is not — and it
// reads exactly like something a real employee would say to a boss while
// already sitting down. 88 characters, one line. Revised: kept "I had to
// respect it" — the grudging admiration is the whole joke; without it the line
// is just another GPS complaint.
// Running the program prints that one line, and nothing else — written out
// directly so no extra blank line or formatting ever sneaks in.

const line =
  "My GPS said 12 minutes. It lied with such confidence I had to respect it. I'm here now.";

process.stdout.write(line + "\n");
