export default function WorkoutHistory({ logs, onDelete }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-5">Workout History</h2>
      {logs.length === 0 ? (
        <p className="text-gray-600 text-sm text-center py-6">No workouts logged yet.</p>
      ) : (
        <div className="space-y-3">
          {[...logs].reverse().map((log) => (
            <div key={log.id} className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-3">
              <div className="flex items-center gap-4">
                <span className="text-purple-400 font-medium text-sm">{log.exercise}</span>
                <span className="text-gray-400 text-sm">{log.sets} sets × {log.reps} reps @ {log.weight}kg</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-600 text-xs">{log.date}</span>
                <button
                  onClick={() => onDelete(log.id)}
                  className="text-gray-600 hover:text-red-400 transition text-xs"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
