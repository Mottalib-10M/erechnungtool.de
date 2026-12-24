/** Champ d'identifiant en chiffres : la valeur reste un texte, le zéro en tête est gardé. */
interface Props { id: string; label: string; value: string; onChange: (v: string) => void; maxLength: number; help?: string; className?: string }

export default function DigitsField({ id, label, value, onChange, maxLength, help, className = '' }: Props) {
  return (
    <div className={`grid grid-rows-subgrid row-span-3 content-start gap-y-0 ${className}`}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-navy-700">{label}</label>
      <input id={id} type="text" inputMode="numeric" autoComplete="off" value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, maxLength))} aria-describedby={help ? `${id}-help` : undefined}
        className="tabular-nums w-full rounded-lg border border-navy-300 bg-white h-12 px-4 text-right text-lg text-navy-900 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20" />
      {help && <p id={`${id}-help`} className="mt-1 text-xs text-navy-500">{help}</p>}
    </div>
  );
}
