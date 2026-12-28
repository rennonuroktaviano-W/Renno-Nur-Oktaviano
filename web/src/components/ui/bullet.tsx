type BulletProps = {
  letter: string;
  color: string;
  ink: string;
  className?: string;
};

export function Bullet({ letter, color, ink, className = "" }: BulletProps) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-bold leading-none ${className}`}
      style={{ backgroundColor: color, color: ink }}
    >
      {letter}
    </span>
  );
}
