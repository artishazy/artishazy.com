export function Switch({label, options, target, second, select}: {
  label: string;
  options: [string, string];
  target: string;
  second: boolean;
  select: (second: boolean) => void;
}) {
  return <div className="ranking-switch" role="group" aria-label={label}>
    {options.map((option, index) => <button type="button" key={option}
      aria-controls={target} aria-pressed={second === (index === 1)}
      onClick={() => select(index === 1)}>{option}</button>)}
  </div>;
}
