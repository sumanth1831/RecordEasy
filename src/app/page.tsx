"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { 
  FileText, 
  Sparkles, 
  Download, 
  Printer, 
  Palette, 
  BookOpen, 
  ArrowRight, 
  CheckCircle,
  Menu,
  X,
  Code
} from "lucide-react";

export default function Home() {
  const { user, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoText, setDemoText] = useState("Hey Prof, here is my assignment on Quantum Algorithms! Let me know if you need any adjustments to the code structure. Cheers!");
  const [demoFont, setDemoFont] = useState("font-handwriting-caveat");
  const [demoInk, setDemoInk] = useState("text-blue-700");

  const fontOptions = [
    { name: "Elegant Cursive", class: "font-handwriting-caveat", sample: "Caveat Font" },
    { name: "Neat Print", class: "font-handwriting-architects", sample: "Architects Daughter" },
    { name: "Sleek Casual", class: "font-handwriting-shadows", sample: "Shadows Into Light" },
    { name: "Bold Marker", class: "font-handwriting-marker", sample: "Marker Font" },
    { name: "Messy Board", class: "font-handwriting-gloria", sample: "Gloria Font" },
    { name: "Airy Script", class: "font-handwriting-indie", sample: "Indie Flower" },
  ];

  const inkColors = [
    { name: "Royal Blue", class: "text-blue-700", bg: "bg-blue-700" },
    { name: "Classic Black", class: "text-slate-900", bg: "bg-slate-950" },
    { name: "Dark Navy", class: "text-indigo-900", bg: "bg-indigo-950" },
    { name: "Gel Purple", class: "text-purple-700", bg: "bg-purple-700" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Dynamic Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="font-handwriting-caveat text-white text-2xl font-bold">R</span>
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
              RecordEasy
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#demo" className="hover:text-blue-400 transition-colors">Live Demo</a>
            <a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a>
            {user ? (
              <Link href="/dashboard" className="hover:text-blue-400 transition-colors">Dashboard</Link>
            ) : null}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-400">Hello, {user.email?.split("@")[0]}</span>
                <button 
                  onClick={() => signOut()}
                  className="px-4 py-2 text-sm font-medium hover:text-white text-slate-400 transition-colors"
                >
                  Sign Out
                </button>
                <Link 
                  href="/dashboard"
                  className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md hover:shadow-lg hover:shadow-blue-500/10"
                >
                  Dashboard
                </Link>
              </div>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 text-sm font-medium hover:text-white text-slate-400 transition-colors">
                  Log In
                </Link>
                <Link 
                  href="/signup"
                  className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md hover:shadow-lg hover:shadow-blue-500/10"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-b border-slate-900 bg-slate-950 px-4 py-4 space-y-3"
          >
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white">Features</a>
            <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white">Live Demo</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white">Pricing</a>
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white">Dashboard</Link>
                <button 
                  onClick={() => { signOut(); setMobileMenuOpen(false); }}
                  className="w-full text-left block px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="pt-2 border-t border-slate-900 flex flex-col gap-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block text-center px-4 py-2 rounded-lg hover:bg-slate-900 text-slate-400 hover:text-white transition-colors">
                  Log In
                </Link>
                <Link 
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-lg text-white font-medium"
                >
                  Get Started Free
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <main className="flex-grow pt-24">
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          {/* Abstract blobs */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs sm:text-sm font-medium mb-6"
            >
              <Sparkles className="h-4 w-4" />
              <span>Convert Code, Assignments & Notes to PDF</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight"
            >
              Turn Digital Text Into Beautiful{" "}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                Handwritten Pages
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-xl text-slate-400 max-w-2xl mx-auto"
            >
              Ditch the boring typeface. Generate gorgeous assignments, essays, study sheets, and notebooks using highly realistic handwriting fonts instantly.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <Link 
                href={user ? "/dashboard" : "/signup"}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-2xl text-white font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition-all"
              >
                Create Your First Page <ArrowRight className="h-5 w-5" />
              </Link>
              <a 
                href="#demo"
                className="px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-2xl text-slate-300 font-semibold hover:text-white hover:scale-[1.02] transition-all"
              >
                Try the Live Demo
              </a>
            </motion.div>
          </div>
        </section>

        {/* Live Interactive Demo Section */}
        <section id="demo" className="py-16 bg-slate-950/40 relative border-y border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">See It In Action</h2>
              <p className="text-slate-400 mt-2">Type below to watch your text transform on the paper live!</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Controls & Editor Mock */}
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-300">Choose Handwriting Font</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {fontOptions.map((font) => (
                      <button
                        key={font.class}
                        onClick={() => setDemoFont(font.class)}
                        className={`p-3 text-xs text-left rounded-xl border transition-all ${
                          demoFont === font.class 
                            ? "bg-blue-600/10 border-blue-500 text-blue-400" 
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <div className="font-semibold">{font.name}</div>
                        <div className={`${font.class} text-lg mt-1 truncate`}>{font.sample}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-300">Choose Ink Color</label>
                  <div className="flex gap-3">
                    {inkColors.map((color) => (
                      <button
                        key={color.class}
                        onClick={() => setDemoInk(color.class)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition-all ${
                          demoInk === color.class 
                            ? "bg-blue-600/10 border-blue-500 text-blue-400" 
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <span className={`h-3 w-3 rounded-full ${color.bg}`} />
                        {color.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-300">Edit Text</label>
                  <textarea
                    rows={4}
                    value={demoText}
                    onChange={(e) => setDemoText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Type anything here..."
                  />
                </div>
              </div>

              {/* Notebook Paper Preview */}
              <div className="relative">
                <div className="absolute -inset-1.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl blur opacity-20" />
                <div className="relative bg-[#fbf9f5] rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 aspect-[4/5] sm:aspect-[3/4] p-8 flex flex-col">
                  {/* Paper Ring Binding simulation */}
                  <div className="absolute left-3 top-0 bottom-0 flex flex-col justify-around py-4 w-4">
                    {[...Array(12)].map((_, i) => (
                      <div key={i} className="h-3 w-3 rounded-full bg-slate-400/30 border border-slate-400/50" />
                    ))}
                  </div>

                  {/* Page line paper */}
                  <div className="paper-ruled h-full pl-6 overflow-y-auto pr-2 text-left">
                    <div className={`${demoFont} ${demoInk} text-xl sm:text-2xl pt-1 whitespace-pre-wrap select-none`}>
                      {demoText || "Type something to preview your gorgeous note page..."}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Designed For Better Notes
            </h2>
            <p className="text-slate-400 mt-4 text-base sm:text-lg">
              Everything you need to transform text documents into authentic handwritten pages.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-8 hover:border-slate-800 transition-all hover:scale-[1.01] group">
              <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500/20 transition-all">
                <Palette className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">Multiple Writing Styles</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Choose from cursive, neat print, workbook style, or bold marker. Adjust size and select blue, black, navy, or purple gel ink.
              </p>
            </div>

            <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-8 hover:border-slate-800 transition-all hover:scale-[1.01] group">
              <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500/20 transition-all">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">Notebook Templates</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Set up lined, blank, grid, or legal pad layout. Fine-tune lines spacing, margins, and paper color tones.
              </p>
            </div>

            <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-8 hover:border-slate-800 transition-all hover:scale-[1.01] group">
              <div className="h-12 w-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400 mb-6 group-hover:bg-sky-500/20 transition-all">
                <Download className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">High-Resolution PDF</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Export files directly to high-quality PDF. Print pages directly onto A4 or Letter sizes with realistic margins.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 bg-slate-900/20 border-t border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold">Simple, Flat Pricing</h2>
              <p className="text-slate-400 mt-2">Zero hidden fees. Unlock all templates and handwriting styles.</p>
            </div>

            <div className="grid md:grid-cols-2 max-w-4xl mx-auto gap-8">
              {/* Free Tier */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-300">Basic</h3>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-5xl font-extrabold">$0</span>
                    <span className="ml-1 text-sm text-slate-400">/ forever</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-400">Perfect for trying out handwriting conversion.</p>
                  
                  <ul className="mt-8 space-y-4 text-sm text-slate-300">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                      <span>3 projects limit</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                      <span>3 handwriting styles</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                      <span>Standard PDF export</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/signup"
                  className="mt-8 w-full text-center py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-sm font-semibold transition-all"
                >
                  Get Started
                </Link>
              </div>

              {/* Premium Tier */}
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur opacity-30" />
                <div className="relative bg-slate-900 border border-blue-500/50 rounded-3xl p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold text-white">Pro Pass</h3>
                      <span className="px-2.5 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 rounded-full border border-blue-500/20">
                        Popular
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline">
                      <span className="text-5xl font-extrabold text-white">$4.99</span>
                      <span className="ml-1 text-sm text-slate-400">/ month</span>
                    </div>
                    <p className="mt-4 text-sm text-slate-400">Unlimited handwritten pages and assignments.</p>

                    <ul className="mt-8 space-y-4 text-sm text-slate-200">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                        <span>Unlimited projects & pages</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                        <span>Access all 6 premium styles</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                        <span>High-resolution PDF prints (No watermarks)</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                        <span>Custom page spacing & layout styling</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    href="/signup"
                    className="mt-8 w-full text-center py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg shadow-blue-500/20"
                  >
                    Upgrade to Pro
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <span className="font-handwriting-caveat text-blue-400 text-sm font-bold">R</span>
            </div>
            <span>RecordEasy &copy; {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
