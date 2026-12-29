import HealthBar from "./HealthBar";

export default function HeroCard({
  name,
  role,
  health,
  maxHealth,
  stamina,
  maxStamina,
  isActive,
  isWinner,
  isLeading,
  isGuarding,
  damage,
  emoji,
}) {
  const border = isWinner
    ? "border-yellow-400 ring-2 ring-yellow-400 shadow-lg shadow-yellow-400/40"
    : isActive
      ? "border-sky-400 ring-2 ring-sky-400 shadow-lg shadow-sky-400/40"
      : "border-purple-500";

  return (
    <article
      className={`rounded-xl border bg-slate-900 p-6 text-white ${border}`}
    >
      {isWinner && <p className="font-bold text-yellow-400">🏆 Winner</p>}
      {isActive && <p className="font-bold text-sky-400">Your turn</p>}
      {isLeading && <p className="font-bold text-green-400">Leading</p>}
      {isGuarding && <p className="font-bold text-cyan-300">🛡️ Guard active</p>}
      <p className="text-5xl mb-3" aria-hidden="true">
        {emoji}
      </p>
      <h2 className="text-2xl font-bold">{name}</h2>
      <p className="text-purple-300">{role}</p>
      <p className="mt-2 font-semibold text-orange-300">
        Attack Power: {damage}
      </p>
      <p className="mt-4">
        Health: {health} / {maxHealth} HP
      </p>
      <HealthBar health={health} maxHealth={maxHealth} />
      <p className="mt-4">
        Stamina: {stamina} / {maxStamina}
      </p>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-700">
        <div
          className="h-full rounded-full bg-purple-400"
          style={{ width: `${(stamina / maxStamina) * 100}%` }}
        />
      </div>
    </article>
  );
}
