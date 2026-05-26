import { useState, useEffect } from "react";
import LineChart from "./LineChart";
import WorkoutForm from "./WorkoutForm";
import StatsCards from "./StatsCards";
import WorkoutHistory from "./WorkoutHistory";

const EXERCISES = [
  "Bench Press",
  "Squat",
  "Deadlift",
  "Pull Up",
  "Shoulder Press",
  "Bicep Curl",
  "Tricep Dip",
  "Plank",
];
const defaultForm = { exercise: EXERCISES[0], sets: "", reps: "", weight: "" };

export default function FitnessTracker() {
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem("fitness-logs");
    return saved ? JSON.parse(saved) : [];
  });
  const [form, setForm] = useState(defaultForm);
  const [selectedExercise, setSelectedExercise] = useState(EXERCISES[0]);

  useEffect(() => {
    localStorage.setItem("fitness-logs", JSON.stringify(logs));
  }, [logs]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.sets || !form.reps || !form.weight) return;

    setLogs((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...form,
        sets: Number(form.sets),
        reps: Number(form.reps),
        weight: Number(form.weight),
        date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      },
    ]);
    setForm(defaultForm);
  };

  const handleDelete = (id) => setLogs((prev) => prev.filter((log) => log.id !== id));
  const chartData = logs.filter((l) => l.exercise === selectedExercise);
  const stats = {
    total: logs.length,
    exercises: [...new Set(logs.map((l) => l.exercise))].length,
    maxWeight: logs.length ? Math.max(...logs.map((l) => l.weight)) : 0,
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-purple-400">Fitness Tracker</h1>
            <p className="text-gray-500 text-sm mt-1">Log your workouts and track progress</p>
          </div>
        </div>

        <StatsCards stats={stats} />

        <WorkoutForm form={form} exercises={EXERCISES} onChange={setForm} onSubmit={handleAdd} />

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-10">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h2 className="text-lg font-semibold">Progress Chart</h2>
            <select
              value={selectedExercise}
              onChange={(e) => setSelectedExercise(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
            >
              {EXERCISES.map((ex) => (
                <option key={ex}>{ex}</option>
              ))}
            </select>
          </div>

          {chartData.length < 2 ? (
            <p className="text-gray-600 text-sm text-center py-10">
              Log at least 2 {selectedExercise} sessions to see your progress chart.
            </p>
          ) : (
            <LineChart data={chartData} />
          )}
        </div>

        <WorkoutHistory logs={logs} onDelete={handleDelete} />
      </div>
    </div>
  );
}
