
import React from "react";
import { ArrowRight, Mail, Phone, MapPin, CheckCircle } from "lucide-react";

const NavButton = ({ to, children }) => (
  <button onClick={() => document.getElementById(to)?.scrollIntoView({behavior:'smooth'})}
    className="hover:text-green-600">
    {children}
  </button>
);

const CTAButton = ({ children, onClick }) => (
  <button onClick={onClick}
    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-2xl">
    {children}
  </button>
);

export default function App() {
  return (
    <div className="min-h-screen text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/90 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-apk-eigenwoning.jpg" alt="APK‑Eigenwoning" className="h-10 w-auto rounded" />
            <span className="font-semibold tracking-tight">APK‑Eigenwoning</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavButton to="home">Home</NavButton>
            <NavButton to="diensten">Diensten</NavButton>
            <NavButton to="over">Over</NavButton>
            <NavButton to="contact">Contact</NavButton>
          </nav>
          <CTAButton onClick={() => document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>
            Offerte aanvragen
          </CTAButton>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="bg-gradient-to-b from-green-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-green-700">
              APK‑Eigenwoning
            </h1>
            <p className="mt-4 text-slate-600 text-lg">
              Specialist in energielabels voor woningen, bedrijven en nieuwbouwprojecten. Betrouwbaar, snel en volgens de laatste regelgeving.
            </p>
            <ul className="mt-4 space-y-2 text-slate-700">
              {["Snelle levering van het label","Heldere rapportage en uitleg","Afspraak op korte termijn mogelijk"].map((t,i)=>(
                <li key={i} className="flex items-start gap-2"><CheckCircle className="h-5 w-5 mt-0.5 text-green-600"/><span>{t}</span></li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3">
              <CTAButton onClick={() => document.getElementById('diensten')?.scrollIntoView({behavior:'smooth'})}>
                Onze diensten <ArrowRight className="inline ml-2 h-4 w-4" />
              </CTAButton>
              <button className="border border-green-600 text-green-600 hover:bg-green-50 px-5 py-2 rounded-2xl"
                onClick={() => document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>
                Contact opnemen
              </button>
            </div>
          </div>
          <div>
            <img src="/logo-apk-eigenwoning.jpg" alt="APK‑Eigenwoning" className="w-full max-w-sm mx-auto rounded" />
          </div>
        </div>
      </section>

      {/* Diensten */}
      <section id="diensten" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-green-700">Onze diensten</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { title: "Energielabel voor woningen", desc: "Volledig conform de EPBD-eisen. Snel en betrouwbaar geleverd." },
              { title: "Energielabel voor bedrijven", desc: "Voor kantoren, winkels en bedrijfspanden van elke omvang." },
              { title: "Energielabel nieuwbouw", desc: "Begeleiding en certificering voor nieuwe projecten." },
            ].map((card, i) => (
              <div key={i} className="rounded-2xl border border-green-200 p-6 bg-white shadow-sm">
                <h3 className="font-semibold text-lg text-green-700">{card.title}</h3>
                <p className="mt-2 text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Over */}
      <section id="over" className="py-20 bg-green-50 border-y border-green-100">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-green-700">Over ons</h2>
            <p className="mt-3 text-slate-600">
              Bij APK‑Eigenwoning combineren we vakkennis met klantgerichtheid. Ons doel: jou helpen aan een correct en snel energielabel.
              Met oog voor detail en duurzaamheid.
            </p>
          </div>
          <div>
            <div className="aspect-[4/3] rounded-2xl bg-white border border-green-100 shadow grid place-items-center">
              <span className="text-slate-500">Voeg hier later een team- of projectfoto toe</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-green-700">Contact</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <form className="space-y-4">
              <input placeholder="Naam" className="w-full border rounded-xl px-3 py-2" />
              <input type="email" placeholder="E‑mail" className="w-full border rounded-xl px-3 py-2" />
              <input type="tel" placeholder="Telefoon" className="w-full border rounded-xl px-3 py-2" />
              <textarea rows="5" placeholder="Uw bericht" className="w-full border rounded-xl px-3 py-2"></textarea>
              <CTAButton>Versturen</CTAButton>
            </form>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-1 text-green-600" />
                <div>
                  <div className="font-medium">E‑mail</div>
                  <div className="text-slate-600">info@apk-eigenwoning.nl</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-1 text-green-600" />
                <div>
                  <div className="font-medium">Telefoon</div>
                  <div className="text-slate-600">+31 6 12345678</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 text-green-600" />
                <div>
                  <div className="font-medium">Locatie</div>
                  <div className="text-slate-600">Nederland</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} APK‑Eigenwoning. Alle rechten voorbehouden.</p>
          <div className="flex items-center gap-3 text-sm">
            <a href="#" className="hover:text-green-600">Privacy</a>
            <a href="#" className="hover:text-green-600">Voorwaarden</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
