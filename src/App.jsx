import { create } from 'zustand'
import './App.css'
import { useEffect, useState } from "react";
import axios from "axios";

const url = import.meta.env.VITE_APP_SUPABASE_API_URL + '/exercise';
const fetchExercises = async () => (await axios.get(url, {
  headers: {
    apiKey: import.meta.env.VITE_APP_SUPABASE_API_KEY,
    'Accept-Profile': 'iron'
  }
})).data;

const useExercises = create((set) => ({
  exercises: [],
  loadExercises: () => fetchExercises().then(data => set({ exercises: data })),
  removeAllSquats: () => set((state) => ({exercises: state.exercises.filter(exercise => exercise.id !== 2)})),
}));

function App() {
  const exercises = useExercises((state) => state.exercises)
  const loadExercises = useExercises((state) => state.loadExercises)
  const removeAllSquats = useExercises((state) => state.removeAllSquats)
  useEffect(() => {
    loadExercises();
  }, []);
  const clearSquats = () => removeAllSquats();
  return (
    <>
      <div className="basis-full grow-0 shrink-0 my-1">
        <h1 className="text-center text-cyan-600 text-bold">Zustand</h1>
      </div>
      <div className="basis-full grow-0 shrink-0 grid grid-cols-3 gap-2 p-1">
        {exercises.length > 0 && exercises.map((exercise, i) => (
          <div key={i}>
            <div className="bg-cyan-600 text-white text-center">{exercise.name}</div>
            <div className="bg-cyan-600 text-white text-center">target sets: {exercise.sets}</div>
            <div className="bg-cyan-600 text-white text-center">target reps: {exercise.reps}</div>
          </div>
        ))}
      </div>
      <div className="basis-full grow-0 shrink-0 my-1 flex justify-center">
        <button className="bg-green-300 cursor-pointer" onClick={clearSquats}>Remove squats</button>
      </div>
      <div className="basis-full grow-0 shrink-0 my-1 flex justify-center">
        <button className="bg-green-300 cursor-pointer" onClick={loadExercises}>Load again</button>
      </div>
    </>
  )
}

export default App
