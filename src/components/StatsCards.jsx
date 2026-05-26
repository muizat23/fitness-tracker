export default function StatsCards({ stats }) {
  const items = [
    { label: "Total Logs", value: stats.total },
    { label: "Exercises", value: stats.exercises },
    { label: "Max Weight (kg)", value: stats.maxWeight },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mb-10">
      {items.map((item) => (
        <div key={item.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-purple-400">{item.value}</p>
          <p className="text-gray-500 text-xs mt-1">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
