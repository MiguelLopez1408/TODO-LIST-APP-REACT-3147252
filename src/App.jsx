import { useState } from 'react';
import TodoItem from './TodoItem';


export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const agregarTarea = () => {
    if (input.trim() === "") return;
    setTareas([
      ...tareas,
      {
        id: Date.now(),
        texto: input,
        completada: false
      }
    ]);
    setInput("");
  };
  const iniciarEdicion = (id, texto) => {
    setEditId(id);
    setEditText(texto);
  };

  const guardarEdicion = () => {
    setTareas(tareas.map(tarea =>
      tarea.id === editId ? { ...tarea, texto: editText } : tarea
    ));
    setEditId(null);
    setEditText("");
  };


  const toggleComplete = (id) => {
    setTareas(tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  const eliminarTarea = (id) => {   
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  console.log(tareas.map(tarea => tarea.texto));




  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className='text-3xl font-bold mb-5 text-center'>MI LISTA DE TAREAS REACT</h1>
      <div className='flex gap-3 mb-4'>
        <input
          className='flex-1 p-3 shadow-md rounded'
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <button
          className='bg-blue-500 text-white px-4 py-2 rounded'
          onClick={agregarTarea}
        >Agregar Tarea</button>
      </div>

      {/* Input de edición arriba */}
      {editId && (
        <div className="flex gap-3 mb-4">
          <input
            className="flex-1 p-3 border shadow-md rounded"
            type="text"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            placeholder="Editar tarea..."
          />
          <button
            className="bg-green-500 text-white px-4 py-2 rounded"
            onClick={guardarEdicion}
          >Guardar</button>
          <button
            className="bg-gray-400 text-white px-4 py-2 rounded"
            onClick={() => { setEditId(null); setEditText(""); }}
          >Cancelar</button>
        </div>
      )}

      <div className=''>
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleComplete={toggleComplete}
            eliminarTarea={eliminarTarea}
            iniciarEdicion={iniciarEdicion}
          />
        ))}
      </div>
    </div>
  );
}