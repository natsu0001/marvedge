import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <section className="grid md:grid-cols-2 gap-8 items-center p-8">
      <div>
        <h1 className="text-4xl font-extrabold mb-4">Create interactive product tours fast</h1>
        <p className="text-lg text-gray-600 mb-6">
          Build guided product walkthroughs, capture real workflows with a screen recorder,
          and animate steps — no-code friendly but developer extensible.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/register")}
            className="px-6 py-3 rounded bg-indigo-600 text-white shadow"
          >
            Get started — it's free
          </button>
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-3 rounded border"
          >
            Login
          </button>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-6 shadow">
        <img
          src="https://via.placeholder.com/400x300"
          alt="product preview"
          className="w-full rounded-lg"
        />
      </div>
    </section>
  );
}
