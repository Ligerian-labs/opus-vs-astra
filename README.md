# Claude Opus 5.6 vs GPT-6.3 Astra

[**Compare the five pairs →**](https://ligerian-labs.github.io/opus-vs-astra/) · [Download everything as a ZIP](https://github.com/Ligerian-labs/opus-vs-astra/archive/refs/heads/main.zip) · [Results in CSV](results.csv)

Two clockwork birds try to fly. One film took nearly 15 hours to create and the other took just under two. Can you tell which is which? Watch them together, switch between the soundtracks and pick your favourites before revealing the names.

**En français** — [Ouvrir le comparateur](https://ligerian-labs.github.io/opus-vs-astra/). Faites glisser la ligne pour comparer les deux versions. Votez avant de révéler les noms. Les [consignes](briefs/) et les jeux sont en français.

[![One version of La Loire sans bruit at dawn](m/o6sail.jpg)](https://ligerian-labs.github.io/opus-vs-astra/#d5)

## Play, watch or read

| Shared brief | Claude Opus 5.6 | GPT-6.3 Astra |
| --- | --- | --- |
| [Octopolis](briefs/01-octopolis.txt) · a disk as a city | [Day](m/o1a.jpg) · [Night](m/o1b.jpg) | [Day](m/a1a.jpg) · [Night](m/a1b.jpg) |
| [La Loire sans bruit](briefs/02-loire.txt) · restore six missing sounds | [Play V1](https://ligerian-labs.github.io/opus-vs-astra/games/opus-v1/) | [Play V1](https://ligerian-labs.github.io/opus-vs-astra/games/astra-v1/) |
| [Octopolis launch film](briefs/03-launch-film.txt) | [Watch 30 s](https://ligerian-labs.github.io/opus-vs-astra/m/o3.mp4) | [Watch 30 s](https://ligerian-labs.github.io/opus-vs-astra/m/a3.mp4) |
| [Remontoir](briefs/04-remontoir.txt) · a clockwork bird takes flight | [Watch 66.75 s](https://ligerian-labs.github.io/opus-vs-astra/m/o4.mp4) · [Poster](m/o4p.jpg) | [Watch 60 s](https://ligerian-labs.github.io/opus-vs-astra/m/a4.mp4) · [Poster](m/a4p.jpg) |
| La Loire sans bruit · visual revision | [Play V2](https://ligerian-labs.github.io/opus-vs-astra/games/opus-v2/) | [Play V2](https://ligerian-labs.github.io/opus-vs-astra/games/astra-v2/) |

The games work best on a computer with a keyboard, audio and WebGL 2. To play offline, unzip the archive and open `index.html` in the root or inside any [game folder](games/). Each game is a standalone HTML file. The comparison stores your choices locally and each game has a separate save slot. No sign-in or installation is required.

Octopolis appears here through views from the launch films. Both cities use fictional files. The archive includes the films and stills only for these Mac apps. Game clips show automated playthroughs at the start, the castle and the ending. The four complete films include the audio made for each film.

## What the runs cost

Each cell gives **working time · output tokens · estimated output cost in USD**. Astra finished all five tasks faster and generated fewer output tokens in these runs.

| Project | Claude Opus 5.6 | GPT-6.3 Astra |
| --- | --- | --- |
| Octopolis | 2 h 05 min · 345,044 · $6.90 | 29 min · 51,500 · $2.06 |
| La Loire V1 | 4 h 56 min · 992,040 · $19.84 | 47 min · 70,000 · $2.80 |
| Launch film | 1 h 32 min · 232,417 · $4.65 | 25 min · 32,908 · $1.32 |
| Remontoir | 14 h 59 min · 920,598 · $18.41 | 1 h 57 min · 68,848 · $2.75 |
| La Loire V2 | 9 h 16 min · 1,943,192 · $38.86 | 52 min · 50,767 · $2.03 |

The estimates use the experiment’s rates of $20 per million output tokens for Opus and $40 for Astra. Input, caching, tools and rendering costs are excluded.

## How to read the comparison

- Each model received the same four creative briefs in French. Both got a follow-up request to improve the game’s visuals while keeping its puzzles and navigation. The V2 rows cover that additional work only.
- The runs shared one Mac. Scheduling instructions, restarts and feedback differed. Opus used several agents on its second game pass. The reported times exclude a 19-minute power outage and Astra’s 8 h 25 min wait for the GPU. These figures describe a single set of runs.
- The first gameplay comparison in the episode pairs Opus V1 with Astra V2. Here you can compare [the two originals](https://ligerian-labs.github.io/opus-vs-astra/#d2) and [the two revisions](https://ligerian-labs.github.io/opus-vs-astra/#d5) separately.
- The times include creation and rendering. The [CSV](results.csv) reports active minutes and lists GPU waiting time separately. The interactive chart draws the wait as a striped bar.
- The brief files contain the common creative instructions. Machine-specific setup and scheduling instructions have been omitted.

The original comparison interface was built with Opus 5.6. Ligerian Labs adapted it for this release. The blind vote is yours alone. It never submits your choices.

## Credits

Ligerian Labs · December 2026. The games bundle Three.js under the MIT license ([0.188.0](licenses/three-0.188.0.txt) for Opus, [0.180.0](licenses/three-0.180.0.txt) for Astra). The comparison uses [Archivo](licenses/Archivo-OFL.txt) and [Unbounded](licenses/Unbounded-OFL.txt) under the SIL Open Font License.
