// ID: 4 - Indicadores rápidos da dashboard
export function QuickIndicators() {
  const indicators = [
    { label: "Entradas no mês", value: "R$ 5.320" },
    { label: "Saídas no mês", value: "R$ 1.870" },
    { label: "Saldo atual", value: "R$ 3.450" },
    { label: "Clientes novos na semana", value: 8 },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {indicators.map((item, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-lg shadow-md text-center"
        >
          <p className="text-sm text-gray-500">{item.label}</p>
          <p className="text-xl font-bold mt-2">{item.value}</p>
        </div>
      ))}
    </section>
  );
}
