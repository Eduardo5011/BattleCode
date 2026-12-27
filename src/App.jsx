import HeroCard from './components/HeroCard';

export default function App() {
  return (
    <main>
      <h1>BattleCode</h1>
      <HeroCard name="Bjorn" role="Berserker" health={40} />
      <HeroCard name="Lestat" role="Vampire" health={34} />
    </main>
  );
}