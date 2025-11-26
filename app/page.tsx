import Link from 'next/link';
import { getItems } from '@/src/lib/store';

export default function Home() {
  const items = getItems();

  return (
    <main className="min-h-screen bg-white">
      {/* Club Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* Placeholder for Logo - In a real app, use next/image */}
            <div className="w-10 h-10 bg-[#0047AB] rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-[#FFD700]">
              CC
            </div>
            <div className="text-xl font-bold text-[#0047AB] tracking-tight">
              CLUB CADÍ <span className="font-light">MARKET</span>
            </div>
          </div>
          <div className="space-x-4">
            <Link href="/vendre" className="px-5 py-2.5 rounded-md bg-[#FFD700] text-[#0047AB] font-bold hover:bg-[#FFC125] transition-colors shadow-md">
              Vendre Material
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Club Style */}
      <section className="relative h-[70vh] flex items-center bg-[#0047AB] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.png"
            alt="Slalom Kayak Illustration"
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0047AB] via-[#0047AB]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 bg-white/10 text-white text-sm font-semibold rounded-full border border-white/20">
              Mercat Oficial del Club
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              El teu material,<br />
              <span className="text-[#FFD700]">la nostra passió.</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-lg">
              L'espai exclusiu per als socis del Club Cadí Canoe Kayak. Compra i ven material de qualitat amb total confiança.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-3.5 rounded-md bg-[#FFD700] text-[#0047AB] font-bold text-lg hover:bg-[#FFC125] transition-colors shadow-lg">
                Veure Ofertes
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-10 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-3xl font-bold text-[#0047AB]">Material Destacat</h2>
            <p className="text-gray-500 mt-1">Oportunitats recents dels nostres socis</p>
          </div>
          <Link href="/explorar" className="text-[#0047AB] font-semibold hover:underline flex items-center gap-2">
            Veure tot el catàleg
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div key={item.id} className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-md text-xs font-bold text-[#0047AB] shadow-sm uppercase tracking-wider">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-[#0047AB] transition-colors">{item.title}</h3>
                  <span className="text-xl font-bold text-[#0047AB]">{item.price}€</span>
                </div>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{item.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#0047AB] text-white flex items-center justify-center text-xs font-bold">
                      {item.sellerName.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-600">{item.sellerName}</span>
                  </div>
                  <button className="text-sm font-semibold text-[#0047AB] hover:text-[#FFD700] transition-colors">
                    Contactar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
