import { heroes } from '../data/heroes';

export default function HeroSelect({ label, value, onChange, disabled, otherIndex }) {
  return (
    <label className="block text-sm text-slate-300">
      {label}
      <select
        className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white disabled:opacity-50"
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        disabled={disabled}
      >
        {heroes.map((hero, index) => (
          <option key={hero.id} value={index} disabled={index === otherIndex}>
            {hero.name} — {hero.role}
          </option>
        ))}
      </select>
    </label>
  );
}