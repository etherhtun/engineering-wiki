# Threat model — <project>

One page. Updated when a shared feature, public path or outside connection is added. Last reviewed: <date>.

## What it is
<Two lines: what the app does, who uses it.>

## What we protect
| Asset | Why it matters | Class (STANDARD 7) |
|---|---|---|
| <e.g. account balances> | <money> | Sensitive |

## Ways in
| Entry point | Who can reach it | How it is protected |
|---|---|---|
| All app routes | Signed-in people | Identity provider's signed token verified; user_id scoping |
| <public path> | Anyone | <why it is public; what it can do> |
| <shared kind> | Members | Gate `<name>`; roles <…> |
| <outside service called> | — | Fixed host; timeout; what we send |

## Threats and answers
| Threat | Likely? | Harm | Answer | Test |
|---|---|---|---|---|
| Someone reads another person's <thing> by changing an id | | | Gate → 404 | `<test file>` |
| A member does more than their role | | | Role checked on write | |
| A stolen app token | | | Still needs sign-in; rate limit | |
| Stored script in a shared field | | | Escaped on output | |
| <…> | | | | |

## Known gaps
<What is not covered yet, and the plan.>
