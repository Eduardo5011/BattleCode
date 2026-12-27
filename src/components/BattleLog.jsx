export default function BattleLog({ entries }) {
  return (
    <section className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-4">
      <h2 className="mb-3 text-lg font-bold text-purple-400">Battle Log</h2>
      <ol className="max-h-48 space-y-2 overflow-y-auto text-sm text-slate-300">
        {entries.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ol>
    </section>
  );
}