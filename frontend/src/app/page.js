import { NavBar } from "@/components/NavBar/nab-bar";
import { Footer } from "@/components/notebook/Footer";
import Link from "next/link";

export default async function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-[1.6rem]">
      {/* ================= NAVBAR ================= */}
      <NavBar />

      {/* ================= HERO SECTION ================= */}
      <section className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl text-center space-y-8">
          <h2 className="text-[2.5rem] md:text-[4.5rem] font-bold leading-tight">
            Organize Your Thoughts
            <br />
            <span className="text-blue-600">Smarter & Faster</span>
          </h2>

          <p className="text-gray-600 text-[1.5rem] md:text-[2rem]">
            NotebookPro helps you create, manage, and organize notes
            efficiently. Simple. Clean. Powerful.
          </p>

          <div className="flex justify-center gap-6 pt-6">
            <Link href="/notebook">
              <button className="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg cursor-pointer">
                Get Started
              </button>
            </Link>
            <button className="px-8 py-4 border rounded-xl hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4 shadow-lg md:shadow-none py-6 px-4">
            <div className="text-blue-600 text-4xl">📝</div>
            <h3 className="text-[2rem] font-semibold">Create Notes</h3>
            <p className="text-gray-600">
              Quickly write and save your ideas anytime, anywhere.
            </p>
          </div>

          <div className="space-y-4 shadow-lg md:shadow-none py-6 px-4">
            <div className="text-blue-600 text-4xl">⚡</div>
            <h3 className="text-[2rem] font-semibold">Fast Editing</h3>
            <p className="text-gray-600">
              Smooth editing experience with instant updates.
            </p>
          </div>

          <div className="space-y-4 shadow-lg md:shadow-none py-6 px-4">
            <div className="text-blue-600 text-4xl">🔒</div>
            <h3 className="text-[2rem] font-semibold">Secure Storage</h3>
            <p className="text-gray-600">
              Your notes are safely stored and protected.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-20 px-6 text-center bg-blue-600 text-white">
        <h2 className="text-[2.5rem] md:text-[4rem] font-bold">
          Ready to boost your productivity?
        </h2>

        <p className="mt-4 text-[1.5rem] md:text-[1.8rem] opacity-90">
          Join NotebookPro and start organizing today.
        </p>

        <Link href="/signup">
          <button className="mt-8 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition shadow-lg cursor-pointer">
            Create Free Account
          </button>
        </Link>
      </section>

      {/* ================= FOOTER ================= */}
      {/* <footer className="bg-gray-900 text-gray-300 py-10 px-6 text-center">
        <div className="space-y-4">
          <p className="text-[1.8rem] font-semibold">
            NotebookPro © {new Date().getFullYear()}
          </p>
          <p className="text-gray-400">
            Organize your ideas. Simplify your workflow.
          </p>
        </div>
      </footer> */}
      <Footer />
    </div>
  );
}
