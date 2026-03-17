import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-warm-50">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-saffron-50 via-warm-50 to-teal-50 opacity-60" />
        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
          {/* Logo */}
          <div className="inline-flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-saffron-500 flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold font-display">S</span>
            </div>
            <div className="text-left">
              <div className="font-display text-2xl font-bold text-warm-900">SevakID</div>
              <div className="text-xs text-warm-500 tracking-widest uppercase">Dignity Made Digital</div>
            </div>
          </div>

          <h1 className="font-display text-5xl md:text-6xl font-bold text-warm-900 leading-tight mb-6">
            Every worker deserves<br />
            <span className="text-saffron-500">a verified identity.</span>
          </h1>
          <p className="text-warm-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            India&apos;s domestic workers — 50 million strong — finally have a platform that sees them,
            verifies them, and protects them.
          </p>

          {/* Portal Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <PortalCard
              href="/worker/login"
              icon="👩‍🍳"
              label="I'm a Worker"
              sublabel="Register & get your ID"
              color="saffron"
            />
            <PortalCard
              href="/employer/login"
              icon="🏠"
              label="I'm an Employer"
              sublabel="Find verified workers"
              color="teal"
            />
            <PortalCard
              href="/admin/login"
              icon="⚙️"
              label="Admin"
              sublabel="Manage platform"
              color="warm"
            />
            <PortalCard
              href="/government/login"
              icon="🏛️"
              label="Government"
              sublabel="Welfare analytics"
              color="blue"
            />
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-saffron-500 text-white py-6">
        <div className="max-w-4xl mx-auto px-6 flex flex-wrap justify-center gap-8">
          {[
            { n: "50M+", label: "Workers in India" },
            { n: "953", label: "Registered on SevakID" },
            { n: "721", label: "Verified Workers" },
            { n: "4", label: "Portals" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold font-display">{s.n}</div>
              <div className="text-saffron-100 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-warm-900 text-center mb-12">
          How SevakID works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "01", icon: "🗣️", title: "Register by voice", desc: "Workers speak in Hindi or Gujarati — the form fills itself." },
            { step: "02", icon: "✅", title: "Get verified", desc: "Admin reviews Aadhaar documents and approves in minutes." },
            { step: "03", icon: "🪪", title: "Carry your ID", desc: "A digital ID card with QR code — proof of identity, forever." },
          ].map((item) => (
            <div key={item.step} className="text-center group">
              <div className="w-16 h-16 rounded-2xl bg-saffron-50 border border-saffron-100 flex items-center justify-center text-3xl mx-auto mb-4 group-hover:bg-saffron-100 transition-colors">
                {item.icon}
              </div>
              <div className="text-xs font-bold text-saffron-400 tracking-widest mb-2">{item.step}</div>
              <h3 className="font-semibold text-warm-900 mb-2">{item.title}</h3>
              <p className="text-warm-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-warm-100 py-8 text-center text-warm-400 text-sm">
        <p>Built for India. Built for dignity. &copy; 2025 SevakID</p>
        <p className="mt-1">
          Demo credentials — Admin: <code className="bg-warm-100 px-1 rounded">admin@sevakid.in / admin123</code>{" "}
          | Govt: <code className="bg-warm-100 px-1 rounded">govt@sevakid.in / govt123</code>{" "}
          | OTP: <code className="bg-warm-100 px-1 rounded">1234</code>
        </p>
      </footer>
    </main>
  );
}

function PortalCard({
  href,
  icon,
  label,
  sublabel,
  color,
}: {
  href: string;
  icon: string;
  label: string;
  sublabel: string;
  color: "saffron" | "teal" | "warm" | "blue";
}) {
  const colorMap = {
    saffron: "bg-saffron-50 border-saffron-200 hover:bg-saffron-100 hover:border-saffron-300",
    teal: "bg-teal-50 border-teal-200 hover:bg-teal-100 hover:border-teal-300",
    warm: "bg-warm-100 border-warm-200 hover:bg-warm-200 hover:border-warm-300",
    blue: "bg-blue-50 border-blue-200 hover:bg-blue-100 hover:border-blue-300",
  };

  return (
    <Link
      href={href}
      className={`card flex flex-col items-center gap-3 py-8 border-2 cursor-pointer ${colorMap[color]} transition-all hover:shadow-md hover:-translate-y-0.5`}
    >
      <span className="text-4xl">{icon}</span>
      <div className="text-center">
        <div className="font-semibold text-warm-900 text-sm">{label}</div>
        <div className="text-warm-500 text-xs mt-0.5">{sublabel}</div>
      </div>
    </Link>
  );
}
