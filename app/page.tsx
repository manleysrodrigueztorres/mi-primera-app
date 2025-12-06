'use client';
import { useState } from 'react'; // 1. Importamos la "memoria"

export default function Home() {
  
  // 2. Creamos la variable "contador" y su función para cambiarla "setContador".
  // El (0) significa que empieza en cero.
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1); // Tomamos el valor actual y sumamos 1
  };

  const reiniciar = () => {
    setContador(0); // Volvemos a cero
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      
      <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
        Contador Vibe
      </h1>
      
      <p className="text-xl mb-8 text-gray-400">
        Ejemplo de estado en Next.js
      </p>

      {/* Aquí mostramos la variable dinámica */}
      <div className="text-9xl font-bold mb-10 font-mono">
        {contador}
      </div>

      <div className="flex gap-4">
        {/* Botón para sumar */}
        <button 
          onClick={incrementar}
          className="px-8 py-4 bg-green-500 hover:bg-green-600 rounded-xl font-bold text-xl transition transform active:scale-95"
        >
          + Sumar
        </button>

        {/* Botón para reiniciar (aparece solo si el contador no es 0) */}
        <button 
          onClick={reiniciar}
          className="px-8 py-4 bg-red-500 hover:bg-red-600 rounded-xl font-bold text-xl transition transform active:scale-95"
        >
          Reiniciar
        </button>
      </div>

    </div>
  );
}