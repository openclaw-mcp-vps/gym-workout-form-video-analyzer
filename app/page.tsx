export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full mb-6">
          AI-Powered Form Analysis
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Perfect Your Workout Form with{" "}
          <span className="text-[#58a6ff]">AI Vision</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mb-8">
          Upload or record your workout videos. Our computer vision engine detects posture issues, scores your form, and tracks your improvement over time — all from your phone.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200 shadow-lg"
        >
          Start Analyzing — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No equipment needed.</p>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
          {[
            { icon: "📹", title: "Upload or Record", desc: "Use your phone camera or upload existing workout clips." },
            { icon: "🤖", title: "AI Form Scoring", desc: "MediaPipe pose detection scores every rep in real time." },
            { icon: "📈", title: "Track Progress", desc: "See your form improve week over week with detailed history." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-left">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center px-4 py-16">
        <h2 className="text-2xl font-bold text-white mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm w-full text-center shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$12</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited video uploads",
              "Real-time pose & form analysis",
              "Progress tracking dashboard",
              "Supports 20+ exercises",
              "Mobile-friendly interface",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "What exercises can FormAI analyze?",
              a: "FormAI supports 20+ common exercises including squats, deadlifts, bench press, push-ups, lunges, and more. We add new exercises regularly."
            },
            {
              q: "Do I need special equipment or a camera?",
              a: "No special equipment needed. Just use your smartphone camera to record your workout. Any modern phone works perfectly."
            },
            {
              q: "How accurate is the AI form analysis?",
              a: "Our system uses MediaPipe pose detection and TensorFlow.js models trained on thousands of workout videos, achieving over 90% accuracy on common form errors."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-8 text-xs text-[#8b949e] border-t border-[#21262d]">
        © {new Date().getFullYear()} FormAI. All rights reserved.
      </footer>
    </main>
  );
}
