type SceneProps = { slug: string; className?: string };

/** Adegan bergerak milik satu proyek. Gambarnya ada di `sprite.tsx`. */
export function Scene({ slug, className }: SceneProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={className}>
      <use href={`#scene-${slug}`} width="400" height="300" />
    </svg>
  );
}
