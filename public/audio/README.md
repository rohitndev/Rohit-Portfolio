# Audio

UI sounds are **generated at runtime** with the Web Audio API (oscillator tones)
in `src/services/sound.ts` — no audio files are bundled or downloaded, and sound
is muted by default.

To swap in custom royalty-free `.wav`/`.mp3` effects later, drop them here and
update `src/services/sound.ts` to load and play them instead of synthesising.
