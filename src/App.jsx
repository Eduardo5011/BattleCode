import { useState } from 'react';
import HeroCard from './components/HeroCard';
import BattleLog from './components/BattleLog';

export default function App() {
  const [bjornHealth, setBjornHealth] = useState(40);
  const [lestatHealth, setLestatHealth] = useState(40);
  const [bjornStamina, setBjornStamina] = useState(10);
  const [lestatStamina, setLestatStamina] = useState(10);
  const [bjornGuard, setBjornGuard] = useState(false);
  const [lestatGuard, setLestatGuard] = useState(false);
  const [turn, setTurn] = useState('Bjorn');
  const [log, setLog] = useState(['Battle started!']);

  const winner = lestatHealth === 0 ? 'Bjorn'
    : bjornHealth === 0 ? 'Lestat' : null;

  const bjornPercent = (bjornHealth / 40) * 100;
  const lestatPercent = (lestatHealth / 40) * 100;
  const leader = bjornPercent > lestatPercent ? 'Bjorn'
    : lestatPercent > bjornPercent ? 'Lestat' : null;

  const currentStamina = turn === 'Bjorn'
    ? bjornStamina : lestatStamina;
  const currentGuard = turn === 'Bjorn'
    ? bjornGuard : lestatGuard;

  function addLog(message) {
    setLog(prev => [...prev, message]);
  }

  function attack() {
    if (winner || currentStamina < 4) return;

    if (turn === 'Bjorn') {
      const damage = lestatGuard ? Math.floor(11 / 2) : 11;
      const dealt = Math.min(lestatHealth, damage);
      setLestatHealth(prev => Math.max(0, prev - damage));
      addLog(`Bjorn attacks Lestat for ${dealt} damage.`);
      if (lestatGuard) addLog(`Lestat blocks ${11 - damage} damage.`);
      if (dealt === lestatHealth) addLog('Bjorn wins!');
      setLestatGuard(false);
      setBjornStamina(prev => prev - 4);
      setTurn('Lestat');
    } else {
      const damage = bjornGuard ? Math.floor(13 / 2) : 13;
      const dealt = Math.min(bjornHealth, damage);
      setBjornHealth(prev => Math.max(0, prev - damage));
      addLog(`Lestat attacks Bjorn for ${dealt} damage.`);
      if (bjornGuard) addLog(`Bjorn blocks ${13 - damage} damage.`);
      if (dealt === bjornHealth) addLog('Lestat wins!');
      setBjornGuard(false);
      setLestatStamina(prev => prev - 4);
      setTurn('Bjorn');
    }
  }

  function defend() {
    if (winner || currentStamina < 2 || currentGuard) return;

    if (turn === 'Bjorn') {
      setBjornGuard(true);
      setBjornStamina(prev => prev - 2);
      setTurn('Lestat');
    } else {
      setLestatGuard(true);
      setLestatStamina(prev => prev - 2);
      setTurn('Bjorn');
    }
    addLog(`${turn} defends and spends 2 stamina.`);
  }

  function rest() {
    if (winner) return;

    if (turn === 'Bjorn') {
      const hpGain = Math.min(3, 40 - bjornHealth);
      const staminaGain = Math.min(6, 10 - bjornStamina);
      setBjornStamina(prev => Math.min(10, prev + 6));
      setBjornHealth(prev => Math.min(40, prev + 3));
      addLog(`Bjorn rests: +${hpGain} HP, +${staminaGain} stamina.`);
      setTurn('Lestat');
    } else {
      const hpGain = Math.min(3, 40 - lestatHealth);
      const staminaGain = Math.min(6, 10 - lestatStamina);
      setLestatStamina(prev => Math.min(10, prev + 6));
      setLestatHealth(prev => Math.min(40, prev + 3));
      addLog(`Lestat rests: +${hpGain} HP, +${staminaGain} stamina.`);
      setTurn('Bjorn');
    }
  }

  function reset() {
    setBjornHealth(40);
    setLestatHealth(40);
    setBjornStamina(10);
    setLestatStamina(10);
    setBjornGuard(false);
    setLestatGuard(false);
    setTurn('Bjorn');
    setLog(['Battle started!']);
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold text-purple-400">BattleCode</h1>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <HeroCard
            name="Bjorn" role="Berserker"
            health={bjornHealth} maxHealth={40}
            stamina={bjornStamina} maxStamina={10}
            isGuarding={bjornGuard}
            isActive={!winner && turn === 'Bjorn'}
            isWinner={winner === 'Bjorn'}
            isLeading={!winner && leader === 'Bjorn'}
          />
          <HeroCard
            name="Lestat" role="Vampire"
            health={lestatHealth} maxHealth={40}
            stamina={lestatStamina} maxStamina={10}
            isGuarding={lestatGuard}
            isActive={!winner && turn === 'Lestat'}
            isWinner={winner === 'Lestat'}
            isLeading={!winner && leader === 'Lestat'}
          />
        </div>

        <p className="mt-6 text-xl font-bold text-yellow-400">
          {winner ? `🏆 ${winner} wins!` : `${turn}'s turn`}
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            className="rounded-lg bg-purple-600 px-5 py-3 font-bold disabled:opacity-50"
            onClick={attack}
            disabled={winner !== null || currentStamina < 4}
          >
            Attack (4 stamina)
          </button>
          <button
            className="rounded-lg bg-sky-700 px-5 py-3 font-bold disabled:opacity-50"
            onClick={defend}
            disabled={winner !== null || currentStamina < 2 || currentGuard}
          >
            Defend (2 stamina)
          </button>
          <button
            className="rounded-lg bg-green-700 px-5 py-3 font-bold disabled:opacity-50"
            onClick={rest}
            disabled={winner !== null}
          >
            Rest (+6 stamina, +3 HP)
          </button>
          <button className="rounded-lg bg-slate-700 px-5 py-3" onClick={reset}>
            Reset
          </button>
        </div>

        <BattleLog entries={log} />
      </div>
    </main>
  );
}