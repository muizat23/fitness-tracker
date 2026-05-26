export default function WorkoutForm({ form, exercises, onChange, onSubmit }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-10">
      <h2 className="text-lg font-semibold mb-5">Log a Workout</h2>
      <form onSubmit={onSubmit} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="col-span-2 md:col-span-1">
          <label className="text-xs text-gray-500 mb-1 block">Exercise</label>
          <select
            value={form.exercise}
            onChange={(e) => onChange({ ...form, exercise: e.target.value })}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          >
            {exercises.map((ex) => (
              <option key={ex}>{ex}</option>
            ))}
          </select>
        </div>

        {[
          { key: "sets", label: "Sets", placeholder: "e.g. 3" },
          { key: "reps", label: "Reps", placeholder: "e.g. 10" },
          { key: "weight", label: "Weight (kg)", placeholder: "e.g. 60" },
        ].map(({ key, label, placeholder }) => (
          <div key={key}>
            <label className="text-xs text-gray-500 mb-1 block">{label}</label>
            <input
              type="number"
              min="0"
              placeholder={placeholder}
              value={form[key]}
              onChange={(e) => onChange({ ...form, [key]: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
            />
          </div>
        ))}

        <div className="col-span-2 md:col-span-4">
          <button
            type="submit"
            className="px-8 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-medium transition"
          >
            Add Log
          </button>
        </div>
      </form>
    </div>
  );
}
