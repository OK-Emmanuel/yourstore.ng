import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-brand-600">yourstore.ng</div>
          <nav className="flex gap-3 items-center">
            <Link href="/login" className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium no-underline transition-colors">
              Login
            </Link>
            <Link href="/register" className="px-5 py-2.5 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 no-underline transition-colors">
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <div className="bg-gradient-to-b from-brand-50 to-white">
          <div className="container mx-auto px-4 py-24">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-block px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-sm font-semibold mb-6">
                🇳🇬 Built for Nigerian Vendors
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Manage Your WhatsApp &amp; Instagram Store
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                The simplest way for Nigerian micro-vendors to track orders, manage inventory, and grow their business.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/register" className="px-8 py-4 bg-brand-600 text-white rounded-xl text-lg font-semibold hover:bg-brand-700 no-underline transition-all shadow-lg shadow-brand-600/25 hover:shadow-xl hover:shadow-brand-600/30">
                  Start Free Trial
                </Link>
                <Link href="#features" className="px-8 py-4 border-2 border-gray-300 rounded-xl text-lg font-semibold text-gray-700 hover:border-gray-400 hover:text-gray-900 no-underline transition-colors">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="container mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Everything you need to sell online</h2>
          <p className="text-gray-600 text-center mb-12 max-w-xl mx-auto">Simple tools built specifically for micro-vendors who sell via WhatsApp and social media.</p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Order Management</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Track all orders in one dashboard. No more lost messages or forgotten sales.
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Auto Inventory</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Stock reduces automatically with each order. Never oversell again.
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Payment Tracking</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Simple payment confirmation and revenue analytics at a glance.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 bg-gray-50">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
          © 2026 yourstore.ng — Built for Nigerian Vendors 🇳🇬
        </div>
      </footer>
    </div>
  );
}
