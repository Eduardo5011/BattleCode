export default function HealthBar({ health, maxHealth }) {
  const percentage = (health / maxHealth) * 100;

  return (
    <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-700">
      <div
        className="h-full rounded-full bg-green-400"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}