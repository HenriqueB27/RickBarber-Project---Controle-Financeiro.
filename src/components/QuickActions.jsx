export function QuickActions() {
  return (
    <section className="mt-6 flex flex-wrap gap-4">
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
        + Registrar Entrada
      </button>
      <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold">
        + Registrar Saída
      </button>
      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold">
        + Novo Cliente
      </button>
    </section>
  );
}
