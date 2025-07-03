
export default function ResultView({ result, onReset }) {
  const { archetype, product, description, fabric, image } = result;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10 bg-[#FAF8F6] animate-fade-in">
      <div className="bg-white rounded-3xl shadow-lg p-6 max-w-md w-full text-center border border-pink-100">
        <h2 className="text-2xl font-serif font-semibold mb-2 text-pink-800">{archetype}</h2>
        <img src={image} alt={product} className="mx-auto my-4 rounded-xl h-48 w-full object-cover border" />
        <p className="text-lg font-semibold">{product}</p>
        <p className="text-sm text-gray-600 mt-1 mb-3">{description}</p>
        <span className="inline-block bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs mb-4">{fabric}</span>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-pink-800 transition transform hover:scale-105 mt-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582M20 20v-5h-.581M4 20l16-16" />
          </svg>
          Start Over
        </button>
      </div>
    </div>
  );
}
