import Link from 'next/link';
import { createItemAction } from '@/src/actions/createItem';

export default function VendrePage() {
    return (
        <main className="min-h-screen bg-gray-50">
            {/* Navbar (Simplified) */}
            <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-3 no-underline">
                        <div className="w-10 h-10 bg-[#0047AB] rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-[#FFD700]">
                            CC
                        </div>
                        <div className="text-xl font-bold text-[#0047AB] tracking-tight">
                            CLUB CADÍ <span className="font-light">MARKET</span>
                        </div>
                    </Link>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto px-6 py-12">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-[#0047AB] px-8 py-6">
                        <h1 className="text-2xl font-bold text-white">Publicar nou anunci</h1>
                        <p className="text-blue-100 mt-1">Omple les dades per vendre el teu material</p>
                    </div>

                    <form action={createItemAction} className="p-8 space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Títol de l'anunci</label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    placeholder="Ex: Pala Bracsa IV"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#0047AB] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Preu (€)</label>
                                <input
                                    type="number"
                                    name="price"
                                    required
                                    placeholder="0.00"
                                    step="0.01"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#0047AB] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Categoria</label>
                            <select
                                name="category"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#0047AB] focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white"
                            >
                                <option value="kayak">Caiac / Piragua</option>
                                <option value="pala">Pala</option>
                                <option value="ropa">Roba tècnica</option>
                                <option value="otros">Altres accessoris</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Descripció</label>
                            <textarea
                                name="description"
                                required
                                rows={4}
                                placeholder="Explica l'estat del producte, temps d'ús, etc."
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#0047AB] focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Imatge del producte</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0047AB] transition-colors bg-gray-50">
                                <input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    className="w-full"
                                />
                                <p className="text-xs text-gray-500 mt-2">Format: JPG, PNG, WEBP</p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">El teu Nom</label>
                                <input
                                    type="text"
                                    name="sellerName"
                                    required
                                    placeholder="Nom i Cognom"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#0047AB] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Telèfon de contacte</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="600 000 000"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#0047AB] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex gap-4">
                            <button
                                type="submit"
                                className="flex-1 bg-[#0047AB] text-white font-bold py-3 rounded-lg hover:bg-[#003366] transition-colors shadow-lg"
                            >
                                Publicar Anunci
                            </button>
                            <Link
                                href="/"
                                className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-bold hover:bg-gray-50 transition-colors"
                            >
                                Cancel·lar
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
