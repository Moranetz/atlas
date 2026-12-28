# Atlas

The sales techniques with the best names aren't always the ones with the best evidence.

The Ben Franklin close has a founding father in it. The seller helps you list pros and cons, having already thought of the pros. It appears in sales training, and I found no test of whether it works. Foot-in-the-door sounds worse and has been studied for decades.

This site gives 39 techniques a page each: who named it, how it's meant to work, what research I found, how it goes wrong and when to leave it alone. Nine are well studied, 18 partly, and for 12 I found no direct test of whether they help sell. Four of those have something nearby: one was tested for trust, and for three a related idea was tested. A separate rating says how far a technique's reputation runs ahead of its evidence.

Those 12 need care. When I checked my search against studies I knew existed, it had missed many of them. So a thin page may say more about how I looked than about the technique. The advice on which buyer each one suits is my judgment, and nobody has tested it.

| Evidence label | Techniques |
| --- | ---: |
| Well studied | 9 |
| Partially studied | 18 |
| No direct sales test found | 12 |

[closing-evidence-atlas](https://github.com/Moranetz/closing-evidence-atlas) explains what my search missed and why.

Every technique is also matched to 14 kinds of buyer, from a skeptical CFO to someone on a car lot.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The techniques are in [src/lib/techniques.ts](src/lib/techniques.ts) and the buyers are in [src/lib/personas.ts](src/lib/personas.ts).

If an entry is wrong, open an issue with the paper.

MIT license.
