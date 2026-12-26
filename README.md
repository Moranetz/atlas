# Atlas

A small website that lists 39 persuasion and closing techniques, with who named each one, how it's supposed to work, and what research I found on it.

Most sales advice comes with no source. Here, each technique has a page that says how well it has been studied, how far its reputation runs ahead of that, how it usually goes wrong, and when to leave it alone. It covers foot-in-the-door, reciprocity, anchoring, labeling, the Ben Franklin close and 34 more.

| Evidence label | Techniques |
| --- | ---: |
| Well studied | 9 |
| Partially studied | 18 |
| No test found yet | 12 |

"No test found yet" is weaker than it sounds. My search missed studies it should have found, and [closing-evidence-atlas](https://github.com/Moranetz/closing-evidence-atlas) explains how.

Every technique is also matched to 14 kinds of buyer, from a skeptical CFO to someone on a car lot. Those matches are my judgment. Nobody has tested them.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The techniques are in [src/lib/techniques.ts](src/lib/techniques.ts) and the buyers are in [src/lib/personas.ts](src/lib/personas.ts).

If an entry is wrong, open an issue with the paper.

MIT license.
