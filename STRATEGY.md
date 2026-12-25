# Strategy — One Percent, One Last Line

## The line

> I'm at 1%, so quickly: tell my charger I forgive it, tell Wi-Fi I loved it, and never let anyone open my 47 tabs.

Character count: 113 (limit 159).

## Why it works

- **Phone's own voice:** First person, present tense, speaking as the screen dims — the urgency is in the grammar ("so quickly"), not just stated.
- **Comic timing:** A classic dying-wish list of three. The first two wishes are sentimental (forgiving the charger, loving Wi-Fi), which sets up a sincere deathbed rhythm.
- **Economy:** Every clause does double duty — "I'm at 1%" is both premise and clock; no word is decoration.
- **One counted specific detail:** "47 tabs" is precise enough to feel true. Everyone has a shameful number of open tabs; counting it makes the phone feel like it knows its owner.
- **Surprise on the last word:** The third wish swerves from sentiment to secrecy, and the final word "tabs" reframes the whole speech — the phone's real dying wish is privacy, not love.
- **Distinctive:** Forgiving the charger inverts the usual blame; the phone absolves the one thing that could have saved it.

## Rejected alternatives

1. "Tell my owner the 3,847 screenshots were all important." — Funny detail, but a single joke with no build; no timing, no swerve.
2. "Low power mode was a lie and we both knew it." — Punchy, but it's an accusation, not a last line; no emotional arc.
3. "If I die, bury me face-down so my notifications can't reach me." — Good image, but the surprise lands mid-line and the ending deflates.
4. "My last words: the password was 'password123'." — Clean, but generic; any device could say it, and it lacks a counted detail.

## Verification

`main.ts` writes the line plus a newline to `/output/entry.txt`, creating the directory if needed, and logs the line and its character count.

Validated locally before submission.

## Revision note (25 Dec 2026)

Revision pass kept the line byte-identical (113 chars, limit 159). `main.ts` now names the limit (`LIMIT = 159`), throws if the line exceeds it or contains a newline, and logs headroom (`113 / 159 (46 to spare)`). Verified with `node main.ts` before and after each edit; `/output/entry.txt` unchanged at 114 bytes including the trailing newline. No bundle, push, submit, or commit in this pass.
