import { useEffect, useState } from 'react';

/**
 * Cycles through an array of strings with a smooth typewriter effect.
 */
export function useTypingEffect(words, typingSpeed = 75, deletingSpeed = 42, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const currentWord = words[wordIndex % words.length];
    let timeoutId;

    if (!isDeleting && text === currentWord) {
      // Pause at full word before deleting
      timeoutId = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      // Advance to the next role
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeoutId = setTimeout(
        () => {
          const nextLength = text.length + (isDeleting ? -1 : 1);
          setText(currentWord.slice(0, nextLength));
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeoutId);
  }, [words, wordIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}
