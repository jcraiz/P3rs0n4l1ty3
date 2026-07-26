# The Personality Field Guide — Volume III: Advanced

The most complete entry in the series: all 52 personality-trait words from
the uploaded worksheet ("You're Not My Type," bogglesworldesl.com), with
interview-register speaking practice and a new sorting drill.

Shy · Outgoing · Easygoing · Obnoxious · Trustworthy · Punctual · Funny ·
Messy · Picky · Whiney · Irritable · Neat · Talkative · Well-read ·
Well-traveled · Stubborn · Irrational · Rational · Emotional · Obsessive ·
Aggressive · Bossy · Thoughtful · Affectionate · Shallow · Romantic ·
Honest · Hard-working · Perverted · Addictive · Cold-hearted · Loose-lipped ·
Capable · Caring · Fascinating · Well-spoken · High-strung · Moody ·
Depressed · Mischievous · Phony · Conceited · Humble · Sadistic ·
Down-to-earth · Cruel · Generous · Clever · Kind · Malicious · Strict ·
Conservative

## What's new in Volume III

1. **The complete word list (52).** Volumes I and II each covered a subset;
   Volume III catalogues everything from the source worksheet in one place.

2. **Interview-register speaking practice.** Every sentence in the Sentence
   Booth is the kind of thing a learner would actually say describing
   themselves or a family member in a job interview — *"I consider myself
   very trustworthy,"* *"My father can be very stubborn"* — and every
   sentence is **8 words or fewer**, so the speech recognizer can score
   pronunciation accurately without the sentence running on too long.

3. **Combo sentences.** The Sentence Booth has two modes:
   - **Single-trait sentences (52)** — one target word per sentence.
   - **Combo sentences — harder (18)** — each sentence uses **two or three**
     vocabulary words together, e.g. *"My brother is caring but quite
     stubborn"* or *"He's punctual, rational, and well-spoken."* This is
     closer to how people actually talk about personality — nobody
     describes a family member with a single adjective.

   Both modes use the same word-by-word scoring engine from Volume II
   (percentage match + colour-coded highlighting), so combo sentences are
   simply a harder input to the same recognizer.

4. **Filter and search in the Guide.** With 52 words, browsing needed a
   better tool: filter by Positive / Negative / "Depends on context," or
   search by word or definition.

5. **"Positive or Negative?" — a new bonus activity.** The original
   worksheet asked "which of these are good characteristics and which are
   bad?" This activity turns that question into a drill: for each of the 52
   words, decide whether it's generally a positive trait, a negative trait,
   or one that genuinely depends on context (e.g. *strict*, *emotional*,
   *mischievous*) — an explicit teaching point for B1–B2 learners about
   connotation and nuance, which matters a lot when describing people
   diplomatically in an interview.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure — Guide, Match, Sentence Booth, Quiz, Fill the Blanks, Positive or Negative? |
| `styles.css` | Visual design, shared with Volumes I–II plus filter/search, mode-toggle, and sorting-game styles |
| `data.js` | `SPECIMENS` (52 words: word, IPA, definition, polarity, interview phrase, fill-in-the-blank sentence, pronunciation tip) and `COMBOS` (18 multi-word sentences) |
| `app.js` | All interactive logic |

No build step, no dependencies, no server required beyond static file hosting.

## Activities

1. **Guide** — reference cards for all 52 words, filterable by tone and searchable.
2. **Match — Definition Detective** — pick the word that matches a definition. 12 rounds.
3. **Sentence Booth** — Listen/Record on short interview-style sentences, in Solo or Combo mode, with word-by-word scored feedback.
4. **Quiz** — multiple-choice: word → correct definition. 12 rounds.
5. **Fill the Blanks** — type the missing word to complete a short sentence. 12 rounds.
6. **Positive or Negative?** — sort all 52 words by connotation, one full pass per round.

## Browser support for speech features

Same as Volumes I–II: **Chrome, Edge, and Chrome on Android** currently
offer the best `SpeechRecognition` support. Safari and Firefox have limited
or no support — the app detects this, disables Record, and shows a notice,
while Listen and the other activities keep working. Recording needs
microphone permission and (outside `localhost`) HTTPS, which GitHub Pages
provides automatically.

## Deploying to GitHub Pages

1. Push these four files (`index.html`, `styles.css`, `data.js`, `app.js`) to a repository — as its own repo, or alongside Volumes I–II in a subfolder (e.g. `/volume-3`).
2. In **Settings → Pages**, choose the branch (and folder, if used), and save.
3. The site publishes at `https://<username>.github.io/<repo-name>/` (or `.../volume-3/` if nested).

## Customising the word list

Edit `data.js`. Each entry in `SPECIMENS` needs:

```js
{
  id: "unique-id",
  word: "Word",
  ipa: "/pronunciation/",
  definition: "Plain-English definition.",
  polarity: "positive" | "negative" | "neutral",
  phrase: "An interview-style sentence, 8 words or fewer.",
  example: "The same sentence with {blank} where the word goes.",
  tip: "A short pronunciation tip."
}
```

Each entry in `COMBOS` needs:

```js
{
  id: "combo-unique-id",
  phrase: "A sentence using two or more vocabulary words, 8 words or fewer.",
  words: ["word-id-1", "word-id-2"]   // must match ids in SPECIMENS
}
```
