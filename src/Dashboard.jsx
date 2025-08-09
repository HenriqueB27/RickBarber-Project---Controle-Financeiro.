// ID: 1 - Componente principal da tela inicial (Dashboard)

import { WeeklyIncomeChart } from "./components/WeeklyIncomeChart"; // ID: 2
import { WeeklyClientsChart } from "./components/WeeklyClientsChart"; // ID: 3
import { QuickIndicators } from "./components/QuickIndicators"; // ID: 4
import { QuickActions } from "./components/QuickActions"; // ID: 5

export default function Dashboard() {
  return (
    <main className="p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">RICK BARBER</h1>
          <span className="text-gray-400 font-semibold">BRAZTECH</span>
        </div>
        <h2 className="text-xl mt-4 font-semibold">Dashboard</h2>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <WeeklyIncomeChart />
        <WeeklyClientsChart />
      </section>

      <QuickIndicators />
      <QuickActions />
    </main>
  );
}
