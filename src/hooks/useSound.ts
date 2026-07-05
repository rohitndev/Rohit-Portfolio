import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from '@/services/sound';
import type { SoundName } from '@/services/sound';

/** React access to the global sound engine. */
export function useSound() {
  const [enabled, setEnabled] = useState(() => soundEngine.isEnabled());

  useEffect(() => soundEngine.subscribe(setEnabled), []);

  const play = useCallback((name: SoundName) => soundEngine.play(name), []);
  const toggle = useCallback(() => soundEngine.toggle(), []);
  const setSound = useCallback((v: boolean) => soundEngine.setEnabled(v), []);

  return { enabled, play, toggle, setSound };
}
