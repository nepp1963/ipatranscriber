# Interface language support

## What will change
- Add a persistent selector for English, Spanish, Portuguese, Italian, German, French, Chinese, Cantonese, Japanese, Korean, Hindi, Arabic, Malay, Indonesian, Vietnamese, and Thai.
- Mount shared language state at the app root and translate the home tools plus About, User manual, Privacy, and Contact pages.
- Keep all text being transcribed, pronunciation lookup, and IPA output in English; set the page language and direction for the selected interface language.

## Technical details
- Use a typed translation dictionary and a root-mounted React context with localStorage persistence that is safe during server rendering.
- Add the selector beside the existing theme controls on the home page and informational pages.
- Add focused tests for the supported languages, persistence, and unchanged English transcription behavior, then run relevant tests and inspect preview health.