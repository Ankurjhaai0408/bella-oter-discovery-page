
export default function QuestionView({ onSelect }) {
  const options = ["grounding", "softness", "energy", "freedom", "confidence", "stillness"];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-6 bg-[#FAF8F6] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=60"
        alt="decorative top"
        className="absolute top-0 left-0 w-full h-40 object-cover opacity-20"
      />
      <img
        src="https://images.unsplash.com/photo-1503457574465-2dfb36b3b51c?auto=format&fit=crop&w=800&q=60"
        alt="decorative bottom"
        className="absolute bottom-0 right-0 w-full h-40 object-cover opacity-20"
      />
      <h1 className="text-3xl font-serif text-center mb-8 relative z-10 text-gray-800">What does your body crave today?</h1>
      <div className="flex flex-col gap-4 w-full max-w-xs z-10">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className="py-2 px-4 bg-white text-pink-700 rounded-lg shadow border hover:bg-pink-50 transition"
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
