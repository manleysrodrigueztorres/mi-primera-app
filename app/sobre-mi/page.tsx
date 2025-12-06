import Link from 'next/link'; // Importamos el componente mágico para navegar

export default function SobreMi() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-8">
      
      <h1 className="text-4xl font-bold mb-6 text-blue-400">
        Sobre Mí 👤
      </h1>
      
      <div className="max-w-md text-center space-y-4 text-gray-300">
        <p>
          ¡Hola! Soy Manley.
        </p>
        <p>
          Esta es una página que creé usando Next.js y Tailwind CSS.
          Estoy aprendiendo a programar con la metodología "Vibe Coding".
        </p>
        <p>
          Vivo en Manzanillo, Cuba, y me encanta la tecnología.
        </p>
      </div>

      <br />

      {/* Botón para volver al inicio */}
      <Link 
        href="/" 
        className="mt-8 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition"
      >
        ⬅ Volver al inicio
      </Link>

    </div>
  );
}