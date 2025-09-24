// src/app/page.tsx
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <h1 className="text-6xl font-bold mb-4">Discover Innovation</h1>
      <p className="text-lg mb-6 max-w-xl text-center">
        We create modern solutions for businesses and individuals worldwide.
      </p>
      <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-200">
        Learn More
      </button>
    </main>
  );
}
