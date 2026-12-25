# How the site works

Notes for working on this repository. The [main README](../README.md) is for players. Paths here start at the repository root.

Each game lives in its own folder and describes itself, so the library needs no edit when a game is added or changed.

## Add a game

1. Create a folder with the game's `index.html`.
2. Add a `game.json`.
3. Add a `media` folder with a cover and screenshots.

Push to `main`, and the game appears in the library. Then add it to the list in the main README, which is written by hand.

```
my-game/
  index.html
  game.json
  media/
    cover.svg          the picture for the library, twice as wide as it is tall
    01-start.webp      screenshots, 1920x1080
    trailer.mp4        optional video
    trailer.webp       the picture shown before the video plays
```

### Videos and screenshots in two languages

Add `.pt` or `.en` before the extension, and players see the file in the language of the page:

```
media/
  trailer.pt.mp4
  trailer.en.mp4
  trailer.webp         no language, so it is used for both
  01-start.pt.webp
  01-start.en.webp
```

A language without its own file uses the one with no language in its name, and then the other language's. So `trailer.mp4` and `trailer.pt.mp4` are also a pair. This works for videos, their pictures and screenshots, but not for the cover. `.pt-BR` means the same as `.pt`.

## game.json

Only `title` and `tagline` are required. The page leaves out any fact that is missing.

```json
{
  "title": { "pt-BR": "Meu jogo", "en": "My Game" },
  "tagline": { "pt-BR": "Uma frase que explica o jogo.", "en": "One sentence that explains the game." },
  "description": { "pt-BR": ["Primeiro parágrafo.", "Segundo."], "en": ["First paragraph.", "Second."] },
  "genre": { "pt-BR": "Estratégia", "en": "Strategy" },
  "minutes": [10, 15],
  "players": { "min": 1, "max": 2, "online": true },
  "controls": ["mouse", "keyboard", "touch", "gamepad"],
  "languages": ["pt-BR", "en"],
  "notes": { "pt-BR": "Avisos ou requisitos.", "en": "Warnings or requirements." },
  "colors": { "ground": "#24324f", "accent": "#ffc247" },
  "gallery": [
    { "src": { "pt-BR": "media/trailer.pt.mp4", "en": "media/trailer.en.mp4" }, "poster": "media/trailer.webp" },
    "media/01-start.webp"
  ],
  "order": 50
}
```

| Field | Details |
|---|---|
| Text fields | One text for both languages, or an object with `pt-BR` and `en`. |
| `minutes` | How long a game takes: one number, or `[shortest, longest]`. |
| `colors` | `ground` is a dark color from the cover. It fills the page behind white text. `accent` is a bright one, for the Play button. The build warns when they are hard to read. |
| `gallery` | Images (`webp`, `avif`, `png`, `jpg`, `gif`, `svg`) and videos (`mp4`, `webm`), in order. `src` and `poster` take one file, or an object with `pt-BR` and `en`. Without a `gallery`, the page shows everything in `media` except the cover, sorted by name. |
| `cover` | Only needed when the cover isn't `media/cover.svg`, `.webp`, `.avif`, `.png` or `.jpg`. |
| `order` | Smaller numbers come first. Games without it come last, by title. |
| `daily` | `true` shows today's date (UTC) as the daily challenge. |
| `progressKey` | The `localStorage` key where the game saves its run. The page then offers Resume. It reads `label` from `<key>-save` or `<key>-daily`, and `history[0].title` from `<key>`. |

## Publish from a game's own repository

A game can keep its page here up to date from its own repository, in a `library` folder:

```
library/
  game.json              optional, replaces the one here
  media/
    cover.svg            optional, like every file in this folder
    00-trailer.mp4       a video, first in the gallery because of its name
    00-trailer.pt.mp4    optional, the same video in Portuguese
    00-trailer.jpg       optional, the picture shown before the video plays
    01-start.webp
```

In its publishing workflow, next to the line that copies `index.html`:

```sh
if [ -f library/game.json ]; then cp library/game.json "prototypes/$FOLDER/game.json"; fi
if [ -d library/media ]; then mkdir -p "prototypes/$FOLDER/media" && cp -R library/media/. "prototypes/$FOLDER/media/"; fi
```

`prototypes` is the checkout of this repository and `$FOLDER` is the game's folder. The commit must include the new files, for example with `git add -- "$FOLDER"`. Push with a deploy key or a personal token, because GitHub doesn't start workflows for pushes made with the default `GITHUB_TOKEN`.

Files with the same name are replaced, and the others stay. To take a file off the page, delete it here too. If `game.json` has a `gallery` list, only the files in that list are shown.

## Player feedback

**Give feedback** opens a [Tally](https://tally.so) form, and the page asks once per game after someone plays. Answers appear only in the Tally account that owns the form. The page fills in two hidden fields: `game`, with the folder name, and `lang`. To use another form, add the same two fields to it and change `form` in `site/home.js`.

## Analytics

The home page reports to Google Analytics 4. The games don't, and their files contain no tag. The ID is `measurement` in `site/home.js`. Leave it empty to turn analytics off, and then remove the sentence about it from the About text in the same file. Nothing is sent from `http`, so local work isn't counted.

| Event | When | Parameters |
|---|---|---|
| `page_view` | The home page opens | Google's own |
| `game_launch` | Play or Resume, by click, middle click or Enter | `content_id`: the game's folder, `content_type`: `game` |
| `video_start` | A trailer starts playing | `video_title`: the game's folder, `video_url` |
| `video_progress` | 25, 50 and 75% of a trailer was watched, not counting skipped parts | the same, and `video_percent` |
| `video_complete` | A trailer reaches its end | the same as `video_start` |

Two settings in Google Analytics matter:

- In the data stream, under Enhanced measurement > Page views > advanced settings, turn off page views based on browser history. Choosing a game changes the address, so each choice would count as a visit to the page.
- To see `video_percent` in reports, add it as an event-scoped custom dimension.

## Work on the home page

```sh
node tools/build.mjs --serve
```

This opens the site on http://localhost:8000 and rebuilds it on every change. It needs Node 22 or later and no packages. The page is in `site`, and the result goes to `_site`, which isn't committed.

If a `game.json` has a mistake, that game is left out, the other games are still published, and the workflow fails with the reason.

The page uses the [Archivo](https://github.com/Omnibus-Type/Archivo) typeface, under the license in `site/fonts/LICENSE.txt`.
