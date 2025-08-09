// ID: 2 - Grafico de entrada da semana
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Dados mockados (temporários) para exibição
const data = [
  { dia: "DOM", valor: 250 },
  { dia: "SEG", valor: 400 },
  { dia: "TER", valor: 480 },
  { dia: "QUA", valor: 680 },
  { dia: "QUI", valor: 430 },
  { dia: "SEX", valor: 0 }
];

export function WeeklyIncomeChart() {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Entrada de caixa da semana</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="dia" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="valor" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
