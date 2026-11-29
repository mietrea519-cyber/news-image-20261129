# The World in One Day — Sunday 29 November 2026

![Competition](https://make.fun/badge/news-image-20261129.svg)
![Rank](https://make.fun/badge/news-image-20261129/mietrea519-cyber/news-image-20261129/rank.svg)
![Reward](https://make.fun/badge/news-image-20261129/mietrea519-cyber/news-image-20261129/reward.svg)

One image summing up the world's news of Sunday 29 November 2026, built for
[news-image-20261129 on make.fun](https://make.fun/c/news-image-20261129).

## The four stories

1. **Taiwan votes yes to nuclear** — the KMT wins 11 of 22 local posts and
   the nuclear referendum passes with 62% of the vote.
2. **School blast kills 10 in Afghanistan** — an explosion beside a school in
   Kunar wounds 110, most of them children.
3. **Spain votes in snap election** — 38.7 million voters decide 350 seats;
   176 needed for a majority.
4. **Quake rattles Los Angeles** — a magnitude 5.0 tremor shakes the city,
   with smoke seen at the El Segundo refinery.

## Sources

All four stories were first reported on 29 November 2026: Taiwan's local
election results and nuclear referendum (Taipei), the Kunar school blast
(The Hindu, 29 Nov), Spain's snap general election (live results, 29 Nov),
and the California earthquake (USGS via The Hindu, 29 Nov). The image is a
hand-built front page rendered at 1024×1024 from flat vector panels — no
photographs — so every story stays legible at a glance.

## How it works

`entry.png` (1024×1024, rendered from a hand-built front-page layout) is
the entry. `main.ts` (Node 22, standard library only) copies it to
`/output/entry.png` and reports any gate limit it breaks:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.png` — the image the judge sees
- `main.ts` — copies the image to the output directory
- `LICENSE` — MIT
