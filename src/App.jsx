import { useState } from "react";
import HeroCard from "./components/HeroCard";
import BattleLog from "./components/BattleLog";
import { heroes } from "./data/heroes";
import HeroSelect from "./components/HeroSelect";

const MAX_HP = 40;

export default function App() {
  const [player1Index, setPlayer1Index] = useState(0);
  const [player2Index, setPlayer2Index] = useState(1);
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(1);

  const player1Hero = heroes[player1Index];
  const player2Hero = heroes[player2Index];

  const [player1Health, setPlayer1Health] = useState(MAX_HP);
  const [player2Health, setPlayer2Health] = useState(MAX_HP);
  const [player1Stamina, setPlayer1Stamina] = useState(10);
  const [player2Stamina, setPlayer2Stamina] = useState(10);
  const [player1Guard, setPlayer1Guard] = useState(false);
  const [player2Guard, setPlayer2Guard] = useState(false);
  const [turn, setTurn] = useState(1);
  const [log, setLog] = useState(["Choose your heroes."]);

  const winner = player2Health === 0 ? 1 : player1Health === 0 ? 2 : null;

  const player1Percent = (player1Health / MAX_HP) * 100;
  const player2Percent = (player2Health / MAX_HP) * 100;
  const leader =
    player1Percent > player2Percent
      ? 1
      : player2Percent > player1Percent
        ? 2
        : null;

  const activeHero = turn === 1 ? player1Hero : player2Hero;
  const winningHero = winner === 1 ? player1Hero : player2Hero;
  const currentStamina = turn === 1 ? player1Stamina : player2Stamina;
  const currentGuard = turn === 1 ? player1Guard : player2Guard;

  function addLog(message) {
    setLog((prev) => [...prev, message]);
  }

  function attack() {
    if (!started || winner || currentStamina < 4) return;

    if (turn === 1) {
      const damage = player2Guard
        ? Math.floor(player1Hero.damage / 2)
        : player1Hero.damage;
      const dealt = Math.min(player2Health, damage);
      setPlayer2Health((prev) => Math.max(0, prev - damage));
      addLog(
        `${player1Hero.name} attacks ${player2Hero.name} for ${dealt} damage.`,
      );
      if (player2Guard)
        addLog(
          `${player2Hero.name} blocks ${player1Hero.damage - damage} damage.`,
        );
      if (dealt === player2Health) addLog(`${player1Hero.name} wins!`);
      setPlayer2Guard(false);
      setPlayer1Stamina((prev) => prev - 4);
      setTurn(2);
    } else {
      const damage = player1Guard
        ? Math.floor(player2Hero.damage / 2)
        : player2Hero.damage;
      const dealt = Math.min(player1Health, damage);
      setPlayer1Health((prev) => Math.max(0, prev - damage));
      addLog(
        `${player2Hero.name} attacks ${player1Hero.name} for ${dealt} damage.`,
      );
      if (player1Guard)
        addLog(
          `${player1Hero.name} blocks ${player2Hero.damage - damage} damage.`,
        );
      if (dealt === player1Health) addLog(`${player2Hero.name} wins!`);
      setPlayer1Guard(false);
      setPlayer2Stamina((prev) => prev - 4);
      setTurn(1);
      setRound((prev) => prev + 1);
    }
  }

  function defend() {
    if (!started || winner || currentStamina < 2 || currentGuard) return;

    if (turn === 1) {
      setPlayer1Guard(true);
      setPlayer1Stamina((prev) => prev - 2);
      setTurn(2);
    } else {
      setPlayer2Guard(true);
      setPlayer2Stamina((prev) => prev - 2);
      setTurn(1);
      setRound((prev) => prev + 1);
    }
    addLog(`${activeHero.name} defends and spends 2 stamina.`);
  }

  function rest() {
    if (!started || winner) return;

    if (turn === 1) {
      const hpGain = Math.min(3, MAX_HP - player1Health);
      const staminaGain = Math.min(6, 10 - player1Stamina);
      setPlayer1Stamina((prev) => Math.min(10, prev + 6));
      setPlayer1Health((prev) => Math.min(MAX_HP, prev + 3));
      addLog(
        `${player1Hero.name} rests: +${hpGain} HP, +${staminaGain} stamina.`,
      );
      setTurn(2);
    } else {
      const hpGain = Math.min(3, MAX_HP - player2Health);
      const staminaGain = Math.min(6, 10 - player2Stamina);
      setPlayer2Stamina((prev) => Math.min(10, prev + 6));
      setPlayer2Health((prev) => Math.min(MAX_HP, prev + 3));
      addLog(
        `${player2Hero.name} rests: +${hpGain} HP, +${staminaGain} stamina.`,
      );
      setTurn(1);
      setRound((prev) => prev + 1);
    }
  }

  function reset() {
    setPlayer1Health(MAX_HP);
    setPlayer2Health(MAX_HP);
    setPlayer1Stamina(10);
    setPlayer2Stamina(10);
    setPlayer1Guard(false);
    setPlayer2Guard(false);
    setTurn(1);
    setStarted(false);
    setLog(["Choose your heroes."]);
    setRound(1);
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold text-purple-400">BattleCode</h1>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <HeroSelect
            label="Player 1"
            value={player1Index}
            onChange={setPlayer1Index}
            disabled={started}
            otherIndex={player2Index}
          />
          <HeroSelect
            label="Player 2"
            value={player2Index}
            onChange={setPlayer2Index}
            disabled={started}
            otherIndex={player1Index}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <HeroCard
            name={player1Hero.name}
            role={player1Hero.role}
            health={player1Health}
            maxHealth={MAX_HP}
            stamina={player1Stamina}
            maxStamina={10}
            isGuarding={player1Guard}
            isActive={started && !winner && turn === 1}
            isWinner={winner === 1}
            isLeading={started && !winner && leader === 1}
            damage={player1Hero.damage}
            emoji={player1Hero.emoji}
          />
          <HeroCard
            name={player2Hero.name}
            role={player2Hero.role}
            health={player2Health}
            maxHealth={MAX_HP}
            stamina={player2Stamina}
            maxStamina={10}
            isGuarding={player2Guard}
            isActive={started && !winner && turn === 2}
            isWinner={winner === 2}
            isLeading={started && !winner && leader === 2}
            damage={player2Hero.damage}
            emoji={player2Hero.emoji}
          />
        </div>

        <p className="text-xl font-bold text-center">Round {round}</p>

        <p className="mt-6 text-xl font-bold text-yellow-400">
          {!started
            ? "Choose your heroes."
            : winner
              ? `🏆 ${winningHero.name} wins!`
              : `${activeHero.name}'s turn`}
        </p>

        {!started && (
          <button
            className="mt-4 rounded-lg bg-purple-600 px-5 py-3 font-bold"
            onClick={() => {
              setStarted(true);
              setLog(["Battle started!"]);
            }}
          >
            Start Battle
          </button>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            className="rounded-lg bg-purple-600 px-5 py-3 font-bold disabled:opacity-50"
            onClick={attack}
            disabled={!started || winner !== null || currentStamina < 4}
          >
            Attack (4 stamina)
          </button>
          <button
            className="rounded-lg bg-sky-700 px-5 py-3 font-bold disabled:opacity-50"
            onClick={defend}
            disabled={
              !started || winner !== null || currentStamina < 2 || currentGuard
            }
          >
            Defend (2 stamina)
          </button>
          <button
            className="rounded-lg bg-green-700 px-5 py-3 font-bold disabled:opacity-50"
            onClick={rest}
            disabled={!started || winner !== null}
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
