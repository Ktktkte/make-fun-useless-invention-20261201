# BRIEF — The Useless Invention Pitch Tank

## The entry

One line, 200 characters or fewer, selling a completely useless everyday
invention to a sharp-tongued AI investor judge who compares pitches pairwise
and backs the funniest, cleverest one.

## The pitch

A named made-up object with a plain everyday job it manages to do worse than
nothing, delivered with a straight face and a confident, slightly desperate
investor-pitch voice:

> Investors, meet the NapAlarm: an alarm clock that waits until you're finally asleep, then wakes you up to congratulate you on sleeping so well.

Why it works: the setup is fast (an alarm clock), the absurdity is specific
and followed through (it does the exact opposite of its job, on purpose), and
it closes on its strongest beat — the deadpan payoff of being woken up to be
congratulated on sleeping. No pun stretched to fill the line, no stock trope,
no real person or brand.

## The program

`main.ts` reads `pitch.txt` (the single pitch line, stored next to the script),
resolves it relative to the script file itself — never the working directory —
validates it is 1–200 characters of non-blank UTF-8 text, and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. It writes only to the output directory and
never touches its own directory.
