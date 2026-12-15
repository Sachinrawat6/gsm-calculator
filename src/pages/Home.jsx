import { useState } from 'react';
import Header from '../components/Header.jsx';
import Tabs from '../components/Tabs.jsx';
import GsmCalculator from '../components/GsmCalculator.jsx';
import WeightCalculator from '../components/WeightCalculator.jsx';

const TABS = [
  { id: 'gsm', label: 'Calculate GSM' },
  { id: 'weight', label: 'Calculate Weight' },
];

export default function Home() {
  const [active, setActive] = useState('gsm');

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-10 sm:py-16">
      <Header />
      <div className="rounded-2xl bg-white p-5 shadow-xs shadow-slate-300/40 ring-1 ring-slate-200 sm:p-7">
        <Tabs tabs={TABS} active={active} onChange={setActive} />
        <div className="mt-6">{active === 'gsm' ? <GsmCalculator /> : <WeightCalculator />}</div>
      </div>
    </main>
  );
}
