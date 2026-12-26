# Story correction list (craft gate)

- Date: 2026-12-26
- Command: `node scripts/check-story-craft.mjs` (all stories)
- Result: **0 clean, 48 blocked, 2 review-only** (out of 50 stories checked)
- Already repaired/committed (`a2ccef4`): stories 55-84 (30 stories), all 0 BLOCK.
- This file lists the remaining stories that still need correction before they pass the strict finish gate in `docs/daily-story-workflow.md` / `rules.md`.

## Summary

| Status | Count | Stories |
|---|---:|---|
| BLOCK | 48 | 1 abraham-lincoln, 2 apj-abdul-kalam, 3 steve-jobs, 4 oprah-winfrey, 5 kailash-satyarthi, 6 nadia-murad, 7 malala-yousafzai, 8 muhammad-yunus, 9 helen-keller, 10 nelson-mandela, 11 temple-grandin, 12 muhammad-ali, 13 vandana-shiva, 15 tenzing-norgay, 16 savitribai-phule, 17 louis-braille, 18 michael-faraday, 19 dwarkanath-kotnis, 20 meghnad-saha, 21 madam-c-j-walker, 22 jadav-payeng, 26 jk-rowling, 27 elijah-mccoy, 28 charles-dickens, 29 bessie-coleman, 30 susan-la-flesche-picotte, 31 hideyo-noguchi, 32 douglas-nicholls, 34 kipchoge-keino, 35 tom-longboat-ran-his-own-race, 36 ayyankali-the-bells-on-the-forbidden-road, 37 apolinario-mabini-the-mind-the-revolution-carried, 38 hawa-abdi-to-hawa, 39 taha-hussein, 40 ali-farka-toure, 41 chung-ju-yung, 42 dashrath-manjhi, 43 sakichi-toyoda, 44 sohn-kee-chung, 45 ladi-kwali, 46 nek-chand, 47 salif-keita, 48 william-kamkwamba, 49 qi-baishi, 51 soichiro-honda, 52 ingvar-kamprad, 53 shahid-khan, 54 harland-sanders |
| REVIEW only (no BLOCK, manual check needed) | 2 | 14 sor-juana-ines, 23 pele |
| Clean in 1-54 | 0 |  |

## BLOCK (must fix)

### 1 - abraham-lincoln (3129 words)

- **BLOCK**: ch2 "Self-made in Illinois" p1: date-chain paragraph (3/5 sentences with a year)
- **BLOCK**: ch2 "Self-made in Illinois" p3: date-chain paragraph (4/7 sentences with a year)
- **BLOCK**: ch3 "A House Divided" p1: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch5 "Emancipation and the pivot" p3: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch6 "Malice toward none" p2: date-chain paragraph (3/6 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 2 - apj-abdul-kalam (2499 words)

- **BLOCK**: word count 2499 (required 2500–3500)
- **BLOCK**: ch4 "An eighteen-year wait" p1: date-chain paragraph (2/3 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 3 - steve-jobs (2684 words)

- **BLOCK**: ch3 "The bedroom, the garage, the van" p2: date-chain paragraph (4/11 sentences with a year)
- **BLOCK**: ch8 "Stay hungry" p3: essay/moralizing patch
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 4 - oprah-winfrey (2095 words)

- **BLOCK**: word count 2095 (required 2500–3500)
- **BLOCK**: ch6 "An empire called Harpo" p1: date-chain paragraph (5/8 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 5 - kailash-satyarthi (2317 words)

- **BLOCK**: word count 2317 (required 2500–3500)
- **BLOCK**: intro 148 words (~100 required, max 125)
- **BLOCK**: ch8 "The reckoning" p2: date-chain paragraph (2/4 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 6 - nadia-murad (1888 words)

- **BLOCK**: word count 1888 (required 2500–3500)
- **BLOCK**: intro 130 words (~100 required, max 125)
- **BLOCK**: intro opens on a birth record, not a human moment
- **REVIEW**: ch1 "A village under the mountain": no clear human-turn signal (check manually)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 7 - malala-yousafzai (2629 words)

- **BLOCK**: intro 133 words (~100 required, max 125)
- **BLOCK**: ch8 "The pen outlives the bullet" p1: date-chain paragraph (2/4 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 8 - muhammad-yunus (2444 words)

- **BLOCK**: word count 2444 (required 2500–3500)
- **BLOCK**: intro 126 words (~100 required, max 125)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 9 - helen-keller (2540 words)

- **BLOCK**: ch5 "A degree spelled into her hand" p2: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch6 "A mind of her own" p1: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch6 "A mind of her own" p4: date-chain paragraph (6/9 sentences with a year)
- **BLOCK**: ch7 "Two dogs from Japan" p1: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch8 "What the hands left behind" p1: date-chain paragraph (10/15 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 10 - nelson-mandela (3031 words)

- **BLOCK**: ch5 "Robben Island, the island prison" p3: date-chain paragraph (4/10 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 11 - temple-grandin (1963 words)

- **BLOCK**: word count 1963 (required 2500–3500)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 12 - muhammad-ali (2182 words)

- **BLOCK**: word count 2182 (required 2500–3500)
- **BLOCK**: intro 150 words (~100 required, max 125)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 13 - vandana-shiva (1217 words)

- **BLOCK**: word count 1217 (required 2500–3500)
- **BLOCK**: intro 69 words (~100 required, max 125)
- **BLOCK**: ch3 "The biopiracy wars" p2: date-chain paragraph (4/11 sentences with a year)
- **REVIEW**: ch3 "The biopiracy wars": no clear human-turn signal (check manually)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 15 - tenzing-norgay (2787 words)

- **BLOCK**: repeat 8 words: "it sagarmatha tibetans and sherpas call it chomolungma"
- **BLOCK**: repeat 8 words: "sagarmatha tibetans and sherpas call it chomolungma holy"
- **BLOCK**: repeat 8 words: "tibetans and sherpas call it chomolungma holy mother"
- **BLOCK**: ch2 "The porter's road to Everest" p2: date-chain paragraph (5/10 sentences with a year)
- **BLOCK**: ch3 "Close to the top" p1: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch6 "The work after the summit" p1: date-chain paragraph (4/16 sentences with a year)
- **BLOCK**: ch6 "The work after the summit" p2: date-chain paragraph (5/12 sentences with a year)
- **BLOCK**: ch7 "What is left of a summit" p2: date-chain paragraph (6/11 sentences with a year)
- **REVIEW**: ch3 "Close to the top": no clear human-turn signal (check manually)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 16 - savitribai-phule (2919 words)

- **BLOCK**: repeat 8 words: "one of india s first schools for girls"
- **BLOCK**: ch7 "The long after" p1: date-chain paragraph (3/4 sentences with a year)
- **REVIEW**: ch2 "A girl of nine who could not read": no clear human-turn signal (check manually)

### 17 - louis-braille (3255 words)

- **BLOCK**: repeat 8 words: "meant cannot read or write he was twenty"
- **BLOCK**: ch2 "Sixty-eight rue Saint-Victor" p3: date-chain paragraph (4/10 sentences with a year)
- **BLOCK**: ch4 "Neither read nor write" p2: date-chain paragraph (4/10 sentences with a year)
- **BLOCK**: ch4 "Neither read nor write" p4: date-chain paragraph (4/11 sentences with a year)
- **BLOCK**: ch6 "A hundred years, too late" p2: date-chain paragraph (6/12 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 18 - michael-faraday (3529 words)

- **BLOCK**: word count 3529 (required 2500–3500)
- **BLOCK**: ch1 "Newington Butts" p3: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch3 "The eye and the laboratory" p3: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch4 "The ring and the disc" p2: date-chain paragraph (3/5 sentences with a year)
- **BLOCK**: ch5 "A representative idea" p1: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch6 "What he refused" p1: date-chain paragraph (6/11 sentences with a year)
- **BLOCK**: ch7 "The candle and the darkening" p1: date-chain paragraph (5/7 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 19 - dwarkanath-kotnis (2485 words)

- **BLOCK**: word count 2485 (required 2500–3500)
- **BLOCK**: repeat 8 words: "written by k a abbas and v p"
- **BLOCK**: repeat 8 words: "by k a abbas and v p sathe"
- **BLOCK**: repeat 8 words: "k a abbas and v p sathe from"
- **BLOCK**: repeat 8 words: "a abbas and v p sathe from abbas"
- **BLOCK**: repeat 8 words: "abbas and v p sathe from abbas s"
- **BLOCK**: repeat 8 words: "and v p sathe from abbas s and"
- **BLOCK**: repeat 8 words: "v p sathe from abbas s and one"
- **BLOCK**: repeat 8 words: "p sathe from abbas s and one did"
- **BLOCK**: repeat 8 words: "sathe from abbas s and one did not"
- **BLOCK**: repeat 8 words: "from abbas s and one did not come"
- **BLOCK**: repeat 8 words: "abbas s and one did not come back"
- **BLOCK**: repeat 12 words: "written by k a abbas and v p sathe from abbas s"
- **BLOCK**: repeat 12 words: "by k a abbas and v p sathe from abbas s and"
- **BLOCK**: repeat 12 words: "k a abbas and v p sathe from abbas s and one"
- **BLOCK**: repeat 12 words: "a abbas and v p sathe from abbas s and one did"
- **BLOCK**: repeat 12 words: "abbas and v p sathe from abbas s and one did not"
- **BLOCK**: repeat 12 words: "and v p sathe from abbas s and one did not come"
- **BLOCK**: repeat 12 words: "v p sathe from abbas s and one did not come back"
- **BLOCK**: ch7 "A hero in two countries" p1: date-chain paragraph (5/12 sentences with a year)
- **REVIEW**: ch5 "Yinhua": no clear human-turn signal (check manually)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 20 - meghnad-saha (2894 words)

- **BLOCK**: repeat 8 words: "he was elected a fellow of the royal"
- **BLOCK**: repeat 8 words: "was elected a fellow of the royal society"
- **BLOCK**: ch6 "A journal of their own" p1: date-chain paragraph (4/6 sentences with a year)
- **BLOCK**: ch6 "A journal of their own" p3: date-chain paragraph (5/8 sentences with a year)
- **BLOCK**: ch8 "Seven miles to the Moon" p2: date-chain paragraph (2/4 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 21 - madam-c-j-walker (2501 words)

- **BLOCK**: ch5 "A dime at the Isis Theater" p2: date-chain paragraph (3/5 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 22 - jadav-payeng (2500 words)

- **BLOCK**: repeat 8 words: "asked for a boat and a forest outpost"
- **BLOCK**: ch7 "What he calls wealth" p1: date-chain paragraph (3/5 sentences with a year)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 26 - jk-rowling (2213 words)

- **BLOCK**: word count 2213 (required 2500–3500)
- **BLOCK**: ch7 "A story that grew bigger than anyone expected" p1: date-chain paragraph (3/5 sentences with a year)

### 27 - elijah-mccoy (2520 words)

- **BLOCK**: ch5 "The name buyers asked for" p5: date-chain paragraph (4/5 sentences with a year)
- **BLOCK**: ch8 "The marker and the name" p1: date-chain paragraph (3/5 sentences with a year)

### 28 - charles-dickens (2773 words)

- **BLOCK**: ch7 "The carriage hanging over the river" p2: date-chain paragraph (2/4 sentences with a year)

### 29 - bessie-coleman (2523 words)

- **BLOCK**: ch8 "The wrench and the flyover" p5: date-chain paragraph (5/6 sentences with a year)

### 30 - susan-la-flesche-picotte (2588 words)

- **BLOCK**: ch3 "A woman's medical college" p1: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch8 "The hospital with twelve beds" p6: date-chain paragraph (4/7 sentences with a year)

### 31 - hideyo-noguchi (3307 words)

- **BLOCK**: repeat 8 words: "please come home soon please come home soon"
- **BLOCK**: repeat 8 words: "come home soon please come home soon please"
- **BLOCK**: repeat 8 words: "home soon please come home soon please come"
- **BLOCK**: repeat 8 words: "soon please come home soon please come home"
- **BLOCK**: repeat 12 words: "please come home soon please come home soon please come home soon"

### 32 - douglas-nicholls (2923 words)

- **BLOCK**: repeat 8 words: "he slept at the victoria market under hessian"
- **BLOCK**: repeat 8 words: "slept at the victoria market under hessian sacks"
- **BLOCK**: ch3 "The corner of the dressing room" p3: date-chain paragraph (5/9 sentences with a year)
- **BLOCK**: ch4 "The League" p5: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch6 "The referendum and the knight" p2: date-chain paragraph (3/5 sentences with a year)

### 34 - kipchoge-keino (2513 words)

- **BLOCK**: repeat 8 words: "because there was no other way to get"
- **BLOCK**: ch5 "A house full of children" p4: date-chain paragraph (3/4 sentences with a year)
- **BLOCK**: ch6 "The Laurel" p6: date-chain paragraph (2/3 sentences with a year)

### 35 - tom-longboat-ran-his-own-race (2486 words)

- **BLOCK**: word count 2486 (required 2500–3500)
- **BLOCK**: ch5 "Messages through war" p6: essay/moralizing patch

### 36 - ayyankali-the-bells-on-the-forbidden-road (2560 words)

- **BLOCK**: intro 126 words (~100 required, max 125)
- **BLOCK**: ch2 "The cart with brass bells" p5: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch3 "A school made of palm leaves" p3: essay/moralizing patch
- **BLOCK**: ch3 "A school made of palm leaves" p6: essay/moralizing patch

### 37 - apolinario-mabini-the-mind-the-revolution-carried (2794 words)

- **BLOCK**: ch6 "A short life that left a long shadow" p1: date-chain paragraph (2/4 sentences with a year)

### 38 - hawa-abdi-to-hawa (2552 words)

- **BLOCK**: ch6 "Ninety thousand people, one stubborn doctor" p3: date-chain paragraph (3/6 sentences with a year)

### 39 - taha-hussein (2544 words)

- **BLOCK**: ch3 "A new voice in France" p3: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch7 "The light he left behind" p5: essay/moralizing patch

### 40 - ali-farka-toure (2455 words)

- **BLOCK**: word count 2455 (required 2500–3500)
- **BLOCK**: ch1 "The child the river kept" p3: essay/moralizing patch

### 41 - chung-ju-yung (2062 words)

- **BLOCK**: word count 2062 (required 2500–3500)
- **BLOCK**: intro 126 words (~100 required, max 125)
- **BLOCK**: media 1: missing credit
- **BLOCK**: media 2: missing credit

### 42 - dashrath-manjhi (1582 words)

- **BLOCK**: word count 1582 (required 2500–3500)
- **BLOCK**: ch4 "Twenty-two years of stone dust" p3: essay/moralizing patch
- **BLOCK**: media 1: missing credit
- **BLOCK**: media 2: missing credit
- **REVIEW**: ch4 "Twenty-two years of stone dust": no clear human-turn signal (check manually)
- **REVIEW**: ch5 "When the road opened": no clear human-turn signal (check manually)

### 43 - sakichi-toyoda (2584 words)

- **BLOCK**: ch5 "A Window on Shanghai" p1: date-chain paragraph (3/4 sentences with a year)
- **BLOCK**: ch8 "What He Left Running" p1: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch8 "What He Left Running" p3: date-chain paragraph (2/4 sentences with a year)

### 44 - sohn-kee-chung (2744 words)

- **BLOCK**: ch1 "The Road to School" p1: date-chain paragraph (2/3 sentences with a year)
- **BLOCK**: ch6 "The Years of Silence" p2: date-chain paragraph (3/4 sentences with a year)
- **BLOCK**: ch6 "The Years of Silence" p4: date-chain paragraph (3/6 sentences with a year)
- **BLOCK**: ch7 "The Coach" p3: date-chain paragraph (2/3 sentences with a year)

### 45 - ladi-kwali (2528 words)

- **BLOCK**: ch3 "The First Woman in the Centre" p1: date-chain paragraph (2/3 sentences with a year)
- **BLOCK**: ch4 "A Pot That Could Hold Two Worlds" p3: essay/moralizing patch
- **BLOCK**: ch5 "London, Rome and Washington" p2: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: ch6 "Honours at Home" p2: essay/moralizing patch
- **BLOCK**: only 1 images (3–5 required)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 46 - nek-chand (2633 words)

- **BLOCK**: ch8 "The Garden Goes Out into the World" p3: date-chain paragraph (2/4 sentences with a year)
- **BLOCK**: only 1 images (3–5 required)
- **REVIEW**: legacy schema: verify hero credit in sources[]

### 47 - salif-keita (2553 words)

- **BLOCK**: ch7 "Another white, another song" p4: essay/moralizing patch

### 48 - william-kamkwamba (2714 words)

- **BLOCK**: ch6 "The boy the world read about" p2: essay/moralizing patch
- **REVIEW**: ch2 "The book he could not fully read": no clear human-turn signal (check manually)

### 49 - qi-baishi (2583 words)

- **BLOCK**: ch6 "Ninety and still painting" p2: date-chain paragraph (3/6 sentences with a year)
- **REVIEW**: ch2 "The worn book of pictures": no clear human-turn signal (check manually)
- **REVIEW**: ch6 "Ninety and still painting": no clear human-turn signal (check manually)

### 51 - soichiro-honda (2669 words)

- **BLOCK**: ch9 "What the oil left behind" p3: essay/moralizing patch
- **REVIEW**: ch7 "The dream on two wheels": no clear human-turn signal (check manually)

### 52 - ingvar-kamprad (2773 words)

- **BLOCK**: ch7 "What the matchbox taught" p3: essay/moralizing patch
- **BLOCK**: ch7 "What the matchbox taught" p6: essay/moralizing patch
- **REVIEW**: ch2 "A box under the bed": no clear human-turn signal (check manually)
- **REVIEW**: ch4 "A catalogue and a showroom": no clear human-turn signal (check manually)

### 53 - shahid-khan (2535 words)

- **BLOCK**: repeat 8 words: "washing dishes for about 1 20 an hour"
- **BLOCK**: repeat 8 words: "the first nfl owners from an ethnic minority"
- **BLOCK**: repeat 8 words: "first nfl owners from an ethnic minority background"
- **BLOCK**: ch6 "A place in the NFL" p2: date-chain paragraph (3/5 sentences with a year)
- **BLOCK**: ch8 "The long meaning of a chance" p2: essay/moralizing patch
- **BLOCK**: ch8 "The long meaning of a chance" p4: essay/moralizing patch
- **REVIEW**: ch1 "A room in Lahore": no clear human-turn signal (check manually)
- **REVIEW**: ch6 "A place in the NFL": no clear human-turn signal (check manually)

### 54 - harland-sanders (2815 words)

- **BLOCK**: ch8 "What a late start can still build" p1: essay/moralizing patch
- **BLOCK**: ch8 "What a late start can still build" p5: essay/moralizing patch

## REVIEW only (manual verification)

### 14 - sor-juana-ines (2741 words)

- **REVIEW**: legacy schema: verify hero credit in sources[]

### 23 - pele (2527 words)

- **REVIEW**: legacy schema: verify hero credit in sources[]

## Clean in 1-54 (no BLOCK/REVIEW from craft check)

(none)

## Notes

- `REVIEW legacy schema: verify hero credit in sources[]` means the hero image credit is not in `heroImageCaption` (legacy schema) - confirm the exact credit exists in `sources[]` / caption metadata before handover.
- A mechanical 0 BLOCK is not enough by itself; each fixed story still needs the full start-to-end human read and chapter-by-chapter verdict (human turn + emotion + pass/fail) per the finish gate.
- 55-84 were repaired in commit `a2ccef4` and pass the craft gate (0 BLOCK).