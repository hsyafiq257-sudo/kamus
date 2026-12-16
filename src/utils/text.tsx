import React from 'react';

export function stripParticleMarkers(text: string): string {
  return text.replace(/\*\*/g, '');
}

/**
 * Renders text where **partikel** is styled boldly so learners immediately
 * spot Japanese particles in patterns and Hiragana/Katakana examples.
 */
export function renderBoldParticles(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2);
      return (
        <strong
          key={idx}
          className="font-bold text-blue-600 dark:text-blue-400 underline decoration-blue-300/60 dark:decoration-blue-500/50 decoration-2 underline-offset-4"
        >
          {inner}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
