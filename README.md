# Word Counter

A small, dependency-free word counter that runs entirely in your browser. Type or paste text and the counts update as you write — nothing is uploaded anywhere.

## Features

- **Live counts** for words, characters, and characters without spaces
- **Sentence and paragraph counts** for longer drafts
- **Estimated reading time**, based on an average of 200 words per minute
- **Copy and Clear buttons** for quick editing
- **Automatic draft saving** in your browser's local storage, so a refresh does not lose your text
- **No dependencies** — plain HTML, CSS, and JavaScript
- Responsive layout that works on phones and desktops

## Usage

1. Clone or download this repository.
2. Open `index.html` in any modern browser.
3. Type or paste your text into the box and watch the statistics update.

No build step or server is required. If you prefer a local server, any static file server will work, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Example

For the text:

> The quick brown fox jumps over the lazy dog. It is a short sentence, but it uses every letter of the alphabet.

The counter reports:

| Statistic | Value |
| --- | --- |
| Words | 22 |
| Sentences | 2 |
| Paragraphs | 1 |
| Reading time | about 7 seconds |

## How the counts work

- **Words** are separated by whitespace, so hyphenated words count as one word.
- **Sentences** end with `.`, `!`, or `?`. Abbreviations such as "e.g." can add to the sentence count, so treat that number as an estimate for heavily abbreviated text.
- **Paragraphs** are separated by a blank line.
- **Reading time** assumes 200 words per minute, a common average for adult readers.

## Project structure

```text
index.html   Page markup and statistic cards
style.css    Layout and responsive styling
script.js    Counting logic, copy/clear actions, draft saving
```

## FAQ

**Is my text sent anywhere?**
No. Counting happens locally in JavaScript, and the draft is stored only in your own browser's local storage. Clearing the text also clears the saved draft.

**Why does my word count differ from another tool?**
Tools handle hyphenated words, numbers, and punctuation differently. This counter splits on whitespace, which matches how most word processors count.

**Can I change the reading speed?**
Yes — edit the `WORDS_PER_MINUTE` value at the top of `script.js`.

**Does it work offline?**
Yes. Once the three files are on your device, the counter needs no network connection.

## License

MIT — see the `LICENSE` file.
