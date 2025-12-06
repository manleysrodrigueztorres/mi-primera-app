'use client';
import { useState } from 'react';
import Link from 'next/link'; // 1. Importamos Link

export default function Home() {
  
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  const reiniciar = () => {
    setContador(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      
      <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
        Contador Vibe
      </h1>
      
      <p className="text-xl mb-8 text-gray-400">
        Ejemplo de estado en Next.js
      </p>

      <div className="text-9xl font-bold mb-10 font-mono">
        {contador}
      </div>

      <div className="flex gap-4 mb-12">
        <button 
          onClick={incrementar}
          className="px-8 py-4 bg-green-500 hover:bg-green-600 rounded-xl font-bold text-xl transition transform active:scale-95"
        >
          + Sumar
        </button>

        <button 
          onClick={reiniciar}
          className="px-8 py-4 bg-red-500 hover:bg-red-600 rounded-xl font-bold text-xl transition transform active:scale-95"
        >
          Reiniciar
        </button>
      </div>

      {/* Nuevo enlace a la página Sobre Mí */}
      <Link 
        href="/sobre-mi"
        className="text-blue-400 hover:text-blue-300 underline underline-offset-4"
      >
        Ir a la página "Sobre Mí" ➡
      </Link>

    </div>
  );
}