    import { TrashIcon, PencilIcon } from "@heroicons/react/16/solid";
export default function TodoItem({tarea, toggleComplete, eliminarTarea, iniciarEdicion}) {

    return (
        <div className="flex items-center justify-between gap-3 mb-2  p-2 shadow-md rounded">
            <span className={`${tarea.completada ? "line-through" : "text-gray-400"}`}>{tarea.texto}</span>
            <div className="flex items-center gap-2">
                <input type="checkbox"  className="cursor-pointer w-5 h-5" onChange={() => toggleComplete(tarea.id)} />
                <button onClick={() => iniciarEdicion(tarea.id, tarea.texto)}>
                    <PencilIcon className="w-5 h-5 text-blue-400 hover:text-blue-600" />
                </button>
                <button  onClick={() => eliminarTarea(tarea.id)}>
                    <TrashIcon className="w-5 h-5 text-gray-400 hover:text-red-500"  />
                </button>
            </div>
        </div>
    );
}