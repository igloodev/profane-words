# profane-words

Profane and offensive words in **English, Hindi, Hinglish (Hindi written in Latin letters) and Malay**, as plain JSON, for moderating usernames, nicknames and short text.

Used by [MathAtlas](https://play.google.com/store/apps/details?id=in.igloodev.math_atlas) to keep nicknames clean.

## Files

| File | Language |
|---|---|
| [`words/en.json`](words/en.json) | English |
| [`words/hi.json`](words/hi.json) | Hindi (Devanagari) |
| [`words/hinglish.json`](words/hinglish.json) | Hinglish (romanized Hindi) |
| [`words/ms.json`](words/ms.json) | Malay |
| [`words.json`](words.json) | All of the above: lower case, unique, sorted (generated) |

Each file is a JSON array of strings.

## Use

**Any language:** download `words.json` (or one language file) and bundle it with your app.

**Node:**

```js
const words = require('@igloodev/profane-words'); // all languages
const { en, hinglish } = require('@igloodev/profane-words');
```

**Flutter / Dart:** copy `words.json` into your assets, then:

```dart
final words = (jsonDecode(await rootBundle.loadString('assets/words.json')) as List).cast<String>().toSet();
```

**Python:**

```python
import json
words = set(json.load(open("words.json")))
```

### Tips for matching

A plain "is this word in the list" check is easy to get around. What works well for usernames:
- compare in lower case;
- also read digits as letters (`0→o, 1→i, 3→e, 4→a, 5→s, 7→t`) and drop separators (`_ . -`);
- also check each part of a name split on `_` and digits;
- for long words, check whether they appear inside the name, not just equal it.

## Contributing

Add words to the right file in `words/`, then run:

```
npm run build   # regenerates words.json
npm test        # checks every file and that words.json is up to date
```

One word or phrase per entry. Prefer words that are offensive in almost any context; avoid everyday words that are only rude sometimes.

## Credits

The English list comes from [zautumnz/profane-words](https://github.com/zautumnz/profane-words) by Autumn Z.

## License

[WTFPL](LICENSE.md), same as the original list.
