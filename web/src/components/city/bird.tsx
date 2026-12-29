type BirdProps = { className?: string };

export function Bird({ className }: BirdProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 290 250" className={`overflow-visible ${className ?? ""}`}>
      <use href="#bird" width="290" height="250" />
    </svg>
  );
}
