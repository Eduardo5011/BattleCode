export default function HeroCard({ name, role, health }) {
  return (
    <article className="rounded-xl border border-purple-500 bg-slate-900 p-6 text-white">
      <h2 className="text-2xl font-bold">{name}</h2>
      <p className="text-purple-300">{role}</p>
      <p className="mt-4">Health: {health} HP</p>
    </article>
  );
}