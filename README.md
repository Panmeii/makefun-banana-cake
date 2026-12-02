# One Pound, One Perfect Banana Cake

[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/Panmeii/makefun-banana-cake/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/Panmeii/makefun-banana-cake/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

Entry for the [One Pound, One Perfect Banana Cake](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5) bounty on [make.fun](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5): one complete classic banana cake recipe built on one pound each of flour, butter, sugar, eggs and very ripe bananas, with every amount repeated in grams, mixing and baking steps with times and temperatures, two variation ideas and three fail-proof tips — all in under 1000 characters.

## The recipe

> One-Pound Banana Cake
>
> Heat oven to 180°C (350°F). Butter and flour a 23cm loaf tin.
>
> Beat 1 lb (454g) soft butter with 1 lb (454g) sugar 4 min until pale and fluffy. Beat in 1 lb (454g) eggs, about 4 large, one at a time. Mash 1 lb (454g) very ripe bananas, skins nearly black, with 1 tsp vanilla and fold in. Sift in 1 lb (454g) flour with 2 tsp baking powder and 1/2 tsp salt; fold gently until just combined.
>
> Pour into the tin and bake 55-65 min until deep golden and a skewer comes out clean. Cool in the tin 10 min, then on a rack.
>
> The crumb is soft, buttery and moist, warm banana in every bite.
>
> Variations: (1) Chocolate-chip: fold in 100g dark chocolate chips. (2) Walnut-spice: add 80g chopped walnuts and 1 tsp cinnamon.
>
> Tips: (1) Moist crumb: use bananas so ripe they are almost black; underripe fruit dries the cake. (2) Even rise: cream butter and sugar fully, and do not overmix once flour is in. (3) Banana flavour: mash, don't puree, and add a pinch of salt to lift the banana.

The recipe text is 998 characters, inside the bounty gate of 1–1000 characters.

## How it works

`main.ts` (Node 22, no dependencies) holds the recipe as a constant and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it verifies the recipe in memory; after writing, it reads the file back from disk and verifies the written bytes again: character count within the 1–1000 gate, non-whitespace, a `1 lb (454g)` amount for each of the five base ingredients, very ripe bananas, oven temperatures, creaming and baking times, pan, doneness sign and cooling time, two variation ideas, and three tips covering a moist crumb, an even rise and banana flavour. If any check fails, the program exits non-zero.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-banana node main.ts
cat /tmp/out-banana/entry.txt
```

Requires Node 22 or later (TypeScript runs natively).

## License

MIT — see [LICENSE](LICENSE).
