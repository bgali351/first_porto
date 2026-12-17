"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Types
interface SkillModalData {
  title: string;
  category: string;
  description: string;
  tools: string[];
  keyHighlight: string;
}

interface HeatmapModalData {
  title: string;
  badge: string;
  imageSrc: string;
  caption: string;
  optimalParams: string;
  lowestParams: string;
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<SkillModalData | null>(null);
  const [activeHeatmapModal, setActiveHeatmapModal] = useState<HeatmapModalData | null>(null);
  const [thesisTab, setThesisTab] = useState<"ndcg" | "casestudy">("ndcg");

  // Counter animation state for 14,04%
  const [countValue, setCountValue] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Contact Form State
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModal(null);
        setActiveHeatmapModal(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Intersection Observer for animated counter
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const end = 14.04;
          const duration = 1500;
          const startTime = performance.now();

          const updateCounter = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = parseFloat((easeOut * end).toFixed(1));
            setCountValue(current);

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              setCountValue(end);
            }
          };

          requestAnimationFrame(updateCounter);
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  // Skill Card Data (strictly from prompt!)
  const skillsData: SkillModalData[] = [
    {
      title: "Data Processing & Analysis",
      category: "Keahlian 01",
      description:
        "Pengalaman komprehensif dalam membersihkan, mentransformasi, dan mengolah data berskala besar dari ribuan hingga jutaan baris menjadi dataset yang siap dianalisis untuk menghasilkan insight bisnis yang bernilai.",
      tools: ["Python", "Pandas", "NumPy", "Excel"],
      keyHighlight: "Pengolahan data skala besar (ribuan hingga jutaan baris)",
    },
    {
      title: "Machine Learning & Recommender System",
      category: "Keahlian 02",
      description:
        "Perancangan dan implementasi algoritma machine learning dengan spesialisasi sistem rekomendasi, menggabungkan metode memory-based dan model-based serta algoritma Naïve Bayes dengan seleksi tetangga.",
      tools: ["Scikit-Learn", "Naïve Bayes", "Memory-based", "Model-based"],
      keyHighlight: "Peningkatan akurasi rekomendasi sebesar 14,04%",
    },
    {
      title: "SQL & Database",
      category: "Keahlian 03",
      description:
        "Kemampuan mengekstraksi dan memanipulasi data relasional kompleks dengan efisien menggunakan query tingkat lanjut untuk keperluan analisis mendalam dan pelaporan data.",
      tools: ["GROUP BY", "HAVING", "INNER JOIN", "UNION"],
      keyHighlight: "Query relasional terstruktur & optimasi filter",
    },
    {
      title: "Web Development",
      category: "Keahlian 04",
      description:
        "Pengalaman merancang website sederhana dan integrasi sistem antarmuka pemrograman aplikasi (API) untuk menyajikan hasil analisis data secara interaktif dan terstruktur.",
      tools: ["PHP", "Laravel", "REST API"],
      keyHighlight: "Pengalaman merancang website sederhana & integrasi API",
    },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pesan Portofolio dari ${formName}`);
    const body = encodeURIComponent(
      `Nama: ${formName}\nEmail: ${formEmail}\n\nPesan:\n${formMessage}`
    );
    window.location.href = `mailto:oktabgali123@gmail.com?subject=${subject}&body=${body}`;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen py-4 px-2 sm:px-4 md:py-8 md:px-8 flex flex-col items-center justify-center relative">
      
      {/* =====================================================
          [OUTER CANVAS DECORATIVE FLANKS (2XL+ DESKTOP SCREENS)]
          Elemen architectural neo-brutalist di luar kartu utama
      ====================================================== */}
      
      {/* Left Flank Ambient Decor */}
      <aside aria-hidden="true" className="hidden 2xl:flex fixed left-5 3xl:left-12 top-1/2 -translate-y-1/2 flex-col gap-6 z-0 pointer-events-none select-none items-start">
        {/* Tilted Lime Sticker */}
        <div className="pointer-events-auto sticker-tilt-left bg-[#B6F23C] border-2 border-[#1A1A1A] p-3 rounded-xl shadow-[4px_4px_0_#1A1A1A] max-w-[200px] cursor-default">
          <div className="flex items-center gap-1.5 mb-1 text-[10px] font-mono font-bold text-[#1A1A1A] uppercase tracking-wider">
            <span>✦</span>
            <span>RESEARCH SYSTEM</span>
          </div>
          <p className="font-mono text-xs font-bold text-[#1A1A1A] leading-tight">
            NAÏVE BAYES // RECSYS
          </p>
          <div className="mt-2 bg-[#1A1A1A] text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded text-center">
            AKURASI +14,04%
          </div>
        </div>

        {/* Blueprint Ruler Strip */}
        <div className="flex items-center gap-3 text-xs font-mono font-bold text-[#1A1A1A] opacity-60 pl-2">
          <span className="w-2 h-2 rounded-full bg-[#1A1A1A]"></span>
          <span className="tracking-widest uppercase [writing-mode:vertical-lr] rotate-180 text-[10px]">
            DATASET // 100.000 RATINGS LPPM UTM
          </span>
          <div className="h-16 w-0.5 bg-[#1A1A1A]/40"></div>
        </div>

        {/* Orbit Wireframe */}
        <div className="w-16 h-16 relative animate-spin-slow opacity-60 ml-2">
          <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#1A1A1A]" fill="none" strokeWidth="2">
            <ellipse cx="50" cy="50" rx="46" ry="18" transform="rotate(-30 50 50)" />
            <circle cx="85" cy="35" r="4" fill="#B6F23C" stroke="#1A1A1A" strokeWidth="1.5" />
          </svg>
        </div>
      </aside>

      {/* Right Flank Ambient Decor */}
      <aside aria-hidden="true" className="hidden 2xl:flex fixed right-5 3xl:right-12 top-1/2 -translate-y-1/2 flex-col gap-6 z-0 pointer-events-none select-none items-end">
        {/* Tilted Dark Status Sticker */}
        <div className="pointer-events-auto sticker-tilt-right bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] p-3 rounded-xl shadow-[4px_4px_0_#FFFFFF] max-w-[200px] cursor-default">
          <div className="flex items-center gap-1.5 mb-1 text-[10px] font-mono font-bold text-[#B6F23C]">
            <span className="w-2 h-2 rounded-full bg-[#B6F23C] animate-pulse"></span>
            <span>STATUS: TERSEDIA</span>
          </div>
          <p className="font-mono text-xs font-bold text-white leading-tight">
            DATA SCIENTIST &amp; ANALYST
          </p>
          <div className="mt-2 text-[10px] font-mono text-zinc-400">
            Surabaya, Jawa Timur
          </div>
        </div>

        {/* Blueprint Coordinates */}
        <div className="flex items-center gap-3 text-xs font-mono font-bold text-[#1A1A1A] opacity-60 pr-2">
          <div className="h-16 w-0.5 bg-[#1A1A1A]/40"></div>
          <span className="tracking-widest uppercase [writing-mode:vertical-lr] text-[10px]">
            LAT -07°15' // LON 112°45'
          </span>
          <span className="w-2 h-2 rounded-full bg-[#1A1A1A]"></span>
        </div>

        {/* Floating Star */}
        <div className="w-12 h-12 relative animate-float opacity-70 mr-3">
          <svg viewBox="0 0 24 24" className="w-full h-full fill-[#B6F23C] stroke-[#1A1A1A]" strokeWidth="1.5">
            <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" />
          </svg>
        </div>
      </aside>

      {/* Decorative Canvas Margin Crosshairs (Technical Blueprint Detail) */}
      <div className="w-full max-w-[1140px] hidden lg:flex items-center justify-between text-xs font-mono font-bold text-[#1A1A1A] opacity-50 select-none px-2 mb-2">
        <span className="flex items-center gap-1.5">
          <span className="text-base leading-none font-bold">+</span>
          <span>BLUEPRINT GRID [64px // 16px] • ARCH: DATA_PLATFORM</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span>COORDINATES: -7.2575° S, 112.7521° E</span>
          <span className="text-base leading-none font-bold">+</span>
        </span>
      </div>

      {/* Top Architectural Engineering Banner */}
      <div className="w-full max-w-[1100px] hidden md:flex items-center justify-between px-4 py-2 mb-3 bg-[#1A1A1A] text-white rounded-xl font-mono text-[11px] font-bold shadow-[3px_3px_0_#B6F23C] border-2 border-[#1A1A1A]">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#B6F23C] animate-pulse"></span>
          <span>SYS_ARCH // DATA SCIENTIST &amp; ANALYST</span>
          <span className="text-zinc-600">|</span>
          <span className="text-[#B6F23C]">OKTAVEIAN ALIANSYAH</span>
        </div>
        <div className="flex items-center gap-3 text-zinc-300">
          <span>DATA SCALE: 100K+ RATINGS</span>
          <span className="text-zinc-600">|</span>
          <span>SURABAYA, JAWA TIMUR</span>
        </div>
      </div>

      {/* Top Floating Status Pill on Canvas (Mobile & Tablet) */}
      <div className="w-full max-w-[1100px] flex md:hidden items-center justify-between px-2 pb-3 font-mono text-[11px] text-[#1A1A1A]">
        <div className="inline-flex items-center gap-2 bg-white/95 border-2 border-[#1A1A1A] px-3.5 py-1 rounded-full shadow-[2px_2px_0_#1A1A1A] font-bold">
          <span className="w-2 h-2 rounded-full bg-[#B6F23C] border border-[#1A1A1A] animate-pulse"></span>
          <span>OKTAVEIAN ALIANSYAH</span>
        </div>

        <div className="inline-flex items-center gap-2 bg-white/95 border-2 border-[#1A1A1A] px-3 py-1 rounded-full shadow-[2px_2px_0_#1A1A1A] font-bold">
          <span>SURABAYA</span>
          <span className="text-[#1A1A1A]">✦</span>
          <span>2026</span>
        </div>
      </div>

      {/* Kartu Halaman Utama (Main Canvas Card - Neo-Brutalist WizardZ Style) */}
      <div className="w-full max-w-[1100px] bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] brutal-canvas-shadow p-5 sm:p-8 md:p-14 border-2 border-[#1A1A1A] relative z-10">
        
        {/* =====================================================
            [NAVBAR]
        ====================================================== */}
        <header className="flex items-center justify-between pb-6 md:pb-10 border-b-2 border-zinc-100">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group cursor-pointer"
            aria-label="Kembali ke atas"
          >
            {/* Ikon Bintang Hitam 4 Sudut */}
            <svg
              className="w-6 h-6 md:w-7 md:h-7 transition-transform group-hover:rotate-45 duration-300 text-[#1A1A1A]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" />
            </svg>
            <span className="font-sans font-bold text-xl pr-2 md:text-2xl tracking-tight text-[#1A1A1A]">
              Oktaveian
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-5 xl:gap-7 font-mono text-xs xl:text-sm text-[#1A1A1A]"
          >
            <a href="#tentang" className="hover:text-black hover:underline underline-offset-4 transition-colors font-medium">
              Tentang
            </a>
            <a href="#keahlian" className="hover:text-black hover:underline underline-offset-4 transition-colors font-medium">
              Keahlian
            </a>
            <a href="#penelitian" className="hover:text-black hover:underline underline-offset-4 transition-colors font-medium">
              Penelitian
            </a>
            <a href="#hasil-skripsi" className="hover:text-black hover:underline underline-offset-4 transition-colors font-medium">
              Hasil Skripsi
            </a>
            <a href="#pengalaman" className="hover:text-black hover:underline underline-offset-4 transition-colors font-medium">
              Pengalaman
            </a>
            <a href="#sertifikasi" className="hover:text-black hover:underline underline-offset-4 transition-colors font-medium">
              Sertifikasi
            </a>
            <a href="#kontak" className="hover:text-black hover:underline underline-offset-4 transition-colors font-medium">
              Kontak
            </a>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden sm:block px-5" >
            <a
              href="mailto:oktabgali123@gmail.com"
              className="inline-block border-2 border-[#1A1A1A] px-3 py-2.5 rounded-[10px] font-mono text-xs md:text-sm font-bold hover:bg-[#1A1A1A] hover:text-white transition-all duration-200 brutal-shadow-sm active:translate-y-0.5"
            >
              Hubungi Saya
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-zinc-100 cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-4 pb-6 border-b-2 border-zinc-200 flex flex-col gap-3 font-mono text-sm">
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 hover:bg-[#F1F1F1] rounded-md font-medium"
            >
              Tentang
            </a>
            <a
              href="#keahlian"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 hover:bg-[#F1F1F1] rounded-md font-medium"
            >
              Keahlian
            </a>
            <a
              href="#penelitian"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 hover:bg-[#F1F1F1] rounded-md font-medium"
            >
              Penelitian
            </a>
            <a
              href="#hasil-skripsi"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 hover:bg-[#F1F1F1] rounded-md font-medium"
            >
              Hasil Skripsi
            </a>
            <a
              href="#pengalaman"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 hover:bg-[#F1F1F1] rounded-md font-medium"
            >
              Pengalaman
            </a>
            <a
              href="#sertifikasi"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 hover:bg-[#F1F1F1] rounded-md font-medium"
            >
              Sertifikasi
            </a>
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 hover:bg-[#F1F1F1] rounded-md font-medium"
            >
              Kontak
            </a>
            <a
              href="mailto:oktabgali123@gmail.com"
              className="mt-2 text-center border-2 border-[#1A1A1A] py-3 rounded-xl bg-[#1A1A1A] text-white font-bold brutal-shadow-sm"
            >
              Hubungi Saya
            </a>
          </div>
        )}

        <main className="mt-8 md:mt-14 space-y-16 md:space-y-24">
          
          {/* =====================================================
              [HERO SECTION]
          ====================================================== */}
          <section id="tentang" className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Location Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-[#1A1A1A] bg-[#F1F1F1] text-[#1A1A1A] text-xs font-mono font-bold shadow-[2px_2px_0_#1A1A1A]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B6F23C] border border-[#1A1A1A] animate-pulse"></span>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Surabaya, Jawa Timur
              </div>

              {/* Headline */}
              <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight text-[#1A1A1A]">
                Mengubah data menjadi wawasan yang bermakna
              </h1>

              {/* Sub-text */}
              <p className="font-sans text-base sm:text-lg text-zinc-700 leading-relaxed max-w-xl">
                Saya <strong className="text-[#1A1A1A] font-bold">Oktaveian Aliansyah</strong>, lulusan Teknik Informatika Universitas Trunojoyo Madura. Berpengalaman mengolah data berskala besar (ribuan hingga jutaan baris) dengan Python (Pandas, NumPy, Scikit-Learn), lalu memproyeksikan hasilnya menjadi insight yang mudah dipahami.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                <a
                  href="#penelitian"
                  className="bg-[#1A1A1A] text-white px-6 py-3.5 rounded-[10px] font-mono text-xs sm:text-sm font-bold hover:bg-[#333] transition-all flex items-center gap-2 group brutal-shadow-sm active:translate-y-0.5"
                >
                  Lihat Penelitian Saya
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                
                {/* Secondary Button: Unduh CV */}
                <a
                  href="/CV-Oktaveian-Aliansyah.pdf"
                  download="CV-Oktaveian-Aliansyah.pdf"
                  className="border-2 border-[#1A1A1A] bg-white text-[#1A1A1A] px-5 py-3.5 rounded-[10px] font-mono text-xs sm:text-sm font-bold hover:bg-[#F1F1F1] transition-all flex items-center gap-2 brutal-shadow-sm active:translate-y-0.5"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Unduh CV
                </a>
              </div>
            </div>

            {/* Right Hero Graphic: Data Science Composition + Profile Photo */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
                
                {/* Orbital Ellipse Rings (WizardZ Hallmark) */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none animate-spin-slow opacity-60"
                  viewBox="0 0 380 380"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="190"
                    cy="190"
                    rx="175"
                    ry="80"
                    stroke="#1A1A1A"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                    transform="rotate(-25 190 190)"
                  />
                  <ellipse
                    cx="190"
                    cy="190"
                    rx="160"
                    ry="65"
                    stroke="#1A1A1A"
                    strokeWidth="1.75"
                    transform="rotate(35 190 190)"
                  />
                </svg>

                {/* Floating 4-point Lime Star */}
                <div className="absolute -top-2 left-6 z-10 animate-bounce duration-1000">
                  <svg className="w-8 h-8 text-[#B6F23C]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" />
                  </svg>
                </div>

                {/* Floating Black Star */}
                <div className="absolute bottom-6 right-2 z-10 animate-pulse">
                  <svg className="w-6 h-6 text-[#1A1A1A]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" />
                  </svg>
                </div>

                {/* Floating Data Badge 1: Bar chart */}
                <div className="absolute top-4 right-4 z-20 bg-white border-2 border-[#1A1A1A] p-2.5 rounded-2xl shadow-[3px_3px_0_#1A1A1A] animate-float">
                  <svg className="w-5 h-5 text-[#1A1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="12" width="4" height="8" rx="1" fill="#B6F23C" />
                    <rect x="10" y="8" width="4" height="12" rx="1" />
                    <rect x="17" y="4" width="4" height="16" rx="1" fill="#B6F23C" />
                  </svg>
                </div>

                {/* Floating Data Badge 2: Network / Nodes */}
                <div className="absolute bottom-4 left-4 z-20 bg-[#1A1A1A] text-white p-2.5 rounded-2xl shadow-[3px_3px_0_#B6F23C] animate-float" style={{ animationDelay: "1.5s" }}>
                  <svg className="w-5 h-5 text-[#B6F23C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="18" cy="5" r="3" fill="#B6F23C" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" fill="#B6F23C" />
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </svg>
                </div>

                {/* Profile Photo in Neo-Brutalist Frame */}
                <div className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 rounded-[28px] border-2 border-[#1A1A1A] overflow-hidden bg-zinc-100 brutal-shadow transform hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/profile.jpg"
                    alt="Foto Profil Oktaveian Aliansyah"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  {/* Subtle Corner Lime Tag */}
                  <div className="absolute bottom-2 right-2 bg-[#B6F23C] text-[#1A1A1A] text-[10px] font-mono px-2 py-0.5 rounded font-bold border-1.5 border-[#1A1A1A]">
                    Data Analyst
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* =====================================================
              [TECH STACK BAR]
          ====================================================== */}
          <section className="border-y-2 border-[#1A1A1A] py-4 sm:py-5 overflow-hidden -mx-5 sm:-mx-8 md:-mx-14 bg-white">
            <div className="animate-marquee font-mono text-xs sm:text-sm font-bold tracking-wider text-[#1A1A1A] uppercase">
              <span className="mx-6 sm:mx-8">Python</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Pandas</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">NumPy</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Scikit-Learn</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">SQL</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">PHP</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Laravel</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">REST API</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Excel</span>
              <span className="text-[#B6F23C]">✦</span>

              {/* Duplicate for seamless infinite marquee loop */}
              <span className="mx-6 sm:mx-8">Python</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Pandas</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">NumPy</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Scikit-Learn</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">SQL</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">PHP</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Laravel</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">REST API</span>
              <span className="text-[#B6F23C]">✦</span>
              <span className="mx-6 sm:mx-8">Excel</span>
              <span className="text-[#B6F23C]">✦</span>
            </div>
          </section>

          {/* =====================================================
              [SEKSI "KEAHLIAN"]
          ====================================================== */}
          <section id="keahlian" className="space-y-8">
            {/* Header with Lime Highlight Badge */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans self-start border border-[#1A1A1A]">
                Keahlian
              </span>
              <p className="font-sans text-sm sm:text-base text-zinc-600 max-w-xl">
                Keahlian teknis dalam pengolahan data berskala besar, implementasi machine learning & sistem rekomendasi, optimasi SQL database, dan perancangan website.
              </p>
            </div>

            {/* 2x2 Alternating Grid (White & Black) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              
              {/* Card 1: Data Processing & Analysis (White Card) */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[28px] p-6 sm:p-8 brutal-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-lg sm:text-xl px-2.5 py-1 rounded-[6px] inline-block font-sans border border-[#1A1A1A]">
                      Data Processing & Analysis
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-zinc-700 leading-relaxed mt-4">
                    Python, Pandas, NumPy, dan Excel untuk mengolah data ribuan hingga jutaan baris.
                  </p>
                </div>

                <div className="mt-8 pt-4 flex items-center justify-between border-t border-zinc-200">
                  <button
                    onClick={() => setActiveModal(skillsData[0])}
                    className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold text-[#1A1A1A] group-hover:text-black hover:underline cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center transition-transform group-hover:scale-110">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                    Lihat detail
                  </button>

                  {/* Line-Art Illustration: Data Sheet / Bars */}
                  <div className="w-16 h-12 flex items-center justify-end opacity-80 group-hover:opacity-100 transition-opacity">
                    <svg viewBox="0 0 64 48" className="w-full h-full" fill="none" stroke="#1A1A1A" strokeWidth="1.5" aria-hidden="true">
                      <rect x="4" y="6" width="56" height="36" rx="4" fill="#F1F1F1" />
                      <line x1="4" y1="16" x2="60" y2="16" />
                      <line x1="22" y1="6" x2="22" y2="42" />
                      <rect x="28" y="22" width="6" height="14" rx="1" fill="#B6F23C" />
                      <rect x="38" y="18" width="6" height="18" rx="1" fill="#1A1A1A" />
                      <rect x="48" y="26" width="6" height="10" rx="1" fill="#B6F23C" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Card 2: Machine Learning & Recommender System (Black Card) */}
              <div className="bg-[#1A1A1A] text-white rounded-[28px] p-6 sm:p-8 brutal-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group border-2 border-black">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-white text-[#1A1A1A] font-bold text-lg sm:text-xl px-2.5 py-1 rounded-[6px] inline-block font-sans">
                      Machine Learning & Recommender System
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed mt-4">
                    Scikit-Learn, Naïve Bayes, serta metode memory-based dan model-based.
                  </p>
                </div>

                <div className="mt-8 pt-4 flex items-center justify-between border-t border-zinc-800">
                  <button
                    onClick={() => setActiveModal(skillsData[1])}
                    className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold text-white group-hover:text-[#B6F23C] hover:underline cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-full bg-white text-[#1A1A1A] group-hover:bg-[#B6F23C] flex items-center justify-center transition-transform group-hover:scale-110">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                    Lihat detail
                  </button>

                  {/* Line-Art Illustration: AI Nodes */}
                  <div className="w-16 h-12 flex items-center justify-end opacity-90 group-hover:opacity-100 transition-opacity">
                    <svg viewBox="0 0 64 48" className="w-full h-full" fill="none" stroke="white" strokeWidth="1.5" aria-hidden="true">
                      <circle cx="16" cy="14" r="5" fill="#B6F23C" stroke="#B6F23C" />
                      <circle cx="16" cy="34" r="5" stroke="white" />
                      <circle cx="48" cy="24" r="6" fill="white" stroke="white" />
                      <line x1="21" y1="16" x2="42" y2="22" stroke="#B6F23C" />
                      <line x1="21" y1="32" x2="42" y2="26" stroke="white" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Card 3: SQL & Database (Black Card) */}
              <div className="bg-[#1A1A1A] text-white rounded-[28px] p-6 sm:p-8 brutal-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group border-2 border-black">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-white text-[#1A1A1A] font-bold text-lg sm:text-xl px-2.5 py-1 rounded-[6px] inline-block font-sans">
                      SQL & Database
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed mt-4">
                    GROUP BY, HAVING, INNER JOIN, UNION.
                  </p>
                </div>

                <div className="mt-8 pt-4 flex items-center justify-between border-t border-zinc-800">
                  <button
                    onClick={() => setActiveModal(skillsData[2])}
                    className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold text-white group-hover:text-[#B6F23C] hover:underline cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-full bg-white text-[#1A1A1A] group-hover:bg-[#B6F23C] flex items-center justify-center transition-transform group-hover:scale-110">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                    Lihat detail
                  </button>

                  {/* Line-Art Illustration: Database cylinder */}
                  <div className="w-16 h-12 flex items-center justify-end opacity-90 group-hover:opacity-100 transition-opacity">
                    <svg viewBox="0 0 64 48" className="w-full h-full" fill="none" stroke="white" strokeWidth="1.5" aria-hidden="true">
                      <ellipse cx="32" cy="14" rx="20" ry="6" fill="#B6F23C" stroke="#B6F23C" />
                      <path d="M12 14v10c0 3.3 9 6 20 6s20-2.7 20-6V14" stroke="white" />
                      <path d="M12 24v10c0 3.3 9 6 20 6s20-2.7 20-6V24" stroke="white" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Card 4: Web Development (White Card) */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[28px] p-6 sm:p-8 brutal-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-lg sm:text-xl px-2.5 py-1 rounded-[6px] inline-block font-sans border border-[#1A1A1A]">
                      Web Development
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-zinc-700 leading-relaxed mt-4">
                    PHP, Laravel, dan API, dengan pengalaman merancang website sederhana.
                  </p>
                </div>

                <div className="mt-8 pt-4 flex items-center justify-between border-t border-zinc-200">
                  <button
                    onClick={() => setActiveModal(skillsData[3])}
                    className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold text-[#1A1A1A] group-hover:text-black hover:underline cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center transition-transform group-hover:scale-110">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                    Lihat detail
                  </button>

                  {/* Line-Art Illustration: Browser Window + Code */}
                  <div className="w-16 h-12 flex items-center justify-end opacity-80 group-hover:opacity-100 transition-opacity">
                    <svg viewBox="0 0 64 48" className="w-full h-full" fill="none" stroke="#1A1A1A" strokeWidth="1.5" aria-hidden="true">
                      <rect x="6" y="8" width="52" height="34" rx="4" fill="#F1F1F1" />
                      <line x1="6" y1="16" x2="58" y2="16" />
                      <circle cx="12" cy="12" r="1.5" fill="#1A1A1A" />
                      <circle cx="18" cy="12" r="1.5" fill="#1A1A1A" />
                      <path d="M22 28l-4-4 4-4" stroke="#1A1A1A" />
                      <path d="M42 20l4 4-4 4" stroke="#1A1A1A" />
                      <line x1="34" y1="19" x2="30" y2="29" stroke="#B6F23C" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* =====================================================
              [BANNER CTA (WIZARDZ STYLE)]
          ====================================================== */}
          <section className="bg-[#F1F1F1] rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 md:p-12 relative overflow-hidden border-2 border-[#1A1A1A] brutal-shadow">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              {/* Teks Kiri */}
              <div className="md:col-span-7 space-y-3">
                <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A]">
                  Mari berkolaborasi
                </h2>
                <p className="font-sans text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md">
                  Tertarik berdiskusi soal data, machine learning, atau peluang kerja sama? Hubungi saya.
                </p>
                <div className="pt-2">
                  <a
                    href="mailto:oktabgali123@gmail.com"
                    className="inline-block bg-[#1A1A1A] text-white px-6 py-3.5 rounded-[10px] font-mono text-xs sm:text-sm font-bold hover:bg-[#333] transition-all brutal-shadow-sm active:translate-y-0.5"
                  >
                    Kirim Email
                  </a>
                </div>
              </div>

              {/* Kanan: Ilustrasi Smiley + Orbit + Bintang Lime (Persis Gambar Referensi) */}
              <div className="md:col-span-5 flex justify-center items-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  
                  {/* Orbit Ring */}
                  <svg className="absolute inset-0 w-full h-full animate-spin-slow opacity-60" viewBox="0 0 160 160" fill="none" aria-hidden="true">
                    <ellipse
                      cx="80"
                      cy="80"
                      rx="75"
                      ry="35"
                      stroke="#1A1A1A"
                      strokeWidth="1.75"
                      transform="rotate(-15 80 80)"
                    />
                  </svg>

                  {/* Smiley Hitam */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-[#1A1A1A] flex items-center justify-center brutal-shadow-sm border-2 border-[#1A1A1A]">
                    {/* Dua mata bulat putih */}
                    <div className="flex gap-2.5">
                      <div className="w-3 h-5 bg-white rounded-full"></div>
                      <div className="w-3 h-5 bg-white rounded-full"></div>
                    </div>
                  </div>

                  {/* Bintang Lime 4 Sudut di dekat Smiley */}
                  <div className="absolute bottom-2 right-2 z-20">
                    <svg className="w-10 h-10 text-[#B6F23C] animate-pulse" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" />
                    </svg>
                  </div>

                  {/* Bintang Kecil Abu */}
                  <div className="absolute top-2 right-6 z-10">
                    <svg className="w-6 h-6 text-zinc-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================
              [SEKSI "PENELITIAN" (PANEL HITAM 3 KOLOM - CASE STUDY)]
          ====================================================== */}
          <section id="penelitian" className="space-y-8" ref={counterRef}>
            {/* Header with Lime Highlight */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans self-start border border-[#1A1A1A]">
                Penelitian
              </span>
              <p className="font-sans text-sm sm:text-base text-zinc-600 max-w-xl">
                Studi kasus penelitian empiris sistem rekomendasi berbasis probabilitas dengan pembuktian akurasi signifikan.
              </p>
            </div>

            {/* Giant Black Panel (3 Columns separated by vertical lines) */}
            <div className="bg-[#1A1A1A] text-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 md:p-12 brutal-shadow border-2 border-black">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-zinc-800">
                
                {/* Kolom 1: Skripsi */}
                <div className="lg:pr-8 pt-4 lg:pt-0 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="inline-block px-2.5 py-1 bg-zinc-800 text-[#B6F23C] font-mono text-xs rounded border border-zinc-700 font-bold">
                      Riset Skripsi
                    </div>
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-white leading-snug">
                      Penerapan Seleksi Tetangga pada Sistem Rekomendasi Film Berbasis Probabilitas Naïve Bayes
                    </h3>
                    <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                      Menginvestigasi efektivitas pemilihan tetangga terdekat dalam algoritma klasifikasi probabilitas untuk menyaring noise preferensi pengguna pada dataset rating film.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href="#hasil-skripsi"
                      className="inline-flex items-center gap-2 text-[#B6F23C] font-mono text-xs sm:text-sm font-bold hover:underline"
                    >
                      Lihat hasil &amp; heatmap skripsi
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Kolom 2: Penelitian di LPPM UTM */}
                <div className="lg:px-8 pt-8 lg:pt-0 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="inline-block px-2.5 py-1 bg-zinc-800 text-white font-mono text-xs rounded border border-zinc-700 font-bold">
                      LPPM UTM • Peneliti Utama
                    </div>
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-white leading-snug">
                      Agustus–Desember 2025
                    </h3>
                    <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                      Penelitian di LPPM UTM (Agustus–Desember 2025, Peneliti Utama): mengembangkan metode sistem rekomendasi yang menggabungkan pendekatan memory-based dan model-based dengan dataset 100.000 rating film.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href="#pengalaman"
                      className="inline-flex items-center gap-2 text-[#B6F23C] font-mono text-xs sm:text-sm font-bold hover:underline"
                    >
                      Detail riwayat LPPM
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Kolom 3: Hasil & Dampak (Animated Counter 17,8%) */}
                <div className="lg:pl-8 pt-8 lg:pt-0 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="inline-block px-2.5 py-1 bg-zinc-800 text-[#B6F23C] font-mono text-xs rounded border border-zinc-700 font-bold">
                      Hasil & Publikasi
                    </div>
                    
                    {/* Big Animated Counter */}
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-5xl sm:text-6xl font-black text-[#B6F23C] tracking-tight">
                        {countValue.toFixed(2).replace(".", ",")}%
                      </span>
                    </div>

                    <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                      Penerapan seleksi &quot;tetangga&quot; pada Naïve Bayes meningkatkan akurasi rekomendasi film sebesar 14,04%. Artikel ilmiah berstandar internasional telah disubmit ke CENIM 2026.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 text-zinc-400 font-mono text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-[#B6F23C]"></span>
                      CENIM 2026 Submitted
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* =====================================================
              [SEKSI "HASIL SKRIPSI" (VISUALISASI HEATMAP & EVALUASI)]
          ====================================================== */}
          <section id="hasil-skripsi" className="space-y-8">
            {/* Header with Lime Highlight */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans self-start border border-[#1A1A1A] shrink-0">
                Hasil Skripsi
              </span>
              <p className="font-sans text-sm sm:text-base text-zinc-600 max-w-2xl">
                Dokumentasi eksperimen dan evaluasi skripsi <strong className="text-[#1A1A1A]">&ldquo;Penerapan Seleksi Tetangga pada Sistem Rekomendasi Film Berbasis Probabilitas Naïve Bayes&rdquo;</strong> (Universitas Trunojoyo Madura, 2026).
              </p>
            </div>

            {/* 4 Key Thesis Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Metric 1: N-NBCF_ITR vs NBCF */}
              <div className="bg-[#B6F23C] border-2 border-[#1A1A1A] rounded-[24px] p-5 brutal-shadow flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
                    N-NBCF_ITR
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1A1A1A]">NDCG@20</span>
                </div>
                <div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tight">
                    +17,8%
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-medium text-[#1A1A1A] mt-1.5 leading-snug">
                    Peningkatan akurasi terhadap NBCF (<span className="font-mono font-bold">0,0818</span> vs <span className="font-mono font-bold">0,0695</span>; tepat <span className="font-mono font-bold">17,78%</span>).
                  </p>
                </div>
              </div>

              {/* Metric 2: N-NBCF_PCC vs NBCF */}
              <div className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] rounded-[24px] p-5 brutal-shadow flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-white text-[#1A1A1A]">
                    N-NBCF_PCC
                  </span>
                  <span className="font-mono text-xs font-bold text-[#B6F23C]">NDCG@20</span>
                </div>
                <div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#B6F23C] tracking-tight">
                    +13,5%
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-zinc-300 mt-1.5 leading-snug">
                    Peningkatan akurasi terhadap NBCF (<span className="font-mono font-bold text-white">0,0788</span> vs <span className="font-mono font-bold text-white">0,0695</span>) dengan <span className="font-mono">k_user=10, k_item=100</span>.
                  </p>
                </div>
              </div>

              {/* Metric 3: ITR vs PCC */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[24px] p-5 brutal-shadow flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-[#B6F23C] text-[#1A1A1A] border border-[#1A1A1A]">
                    ITR vs PCC
                  </span>
                  <span className="font-mono text-xs font-bold text-zinc-600">Komparasi</span>
                </div>
                <div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tight">
                    +3,77%
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-zinc-700 mt-1.5 leading-snug">
                    Fungsi similaritas ITR lebih unggul daripada PCC pada Top-20 dan konsisten unggul dari Top-1 hingga Top-20.
                  </p>
                </div>
              </div>

              {/* Metric 4: Dataset & Sparsity */}
              <div className="bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-[24px] p-5 brutal-shadow flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-white text-[#1A1A1A] border border-[#1A1A1A]">
                    MovieLens-100k
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1A1A1A]">5-Fold CV</span>
                </div>
                <div>
                  <div className="font-mono text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tight">
                    93,69%
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-zinc-700 mt-1.5 leading-snug">
                    Tingkat <em>sparsity</em> dari <span className="font-mono font-bold text-[#1A1A1A]">100.000</span> rating (<span className="font-mono font-bold">943</span> user, <span className="font-mono font-bold">1.682</span> film), diuji 80% train / 20% test.
                  </p>
                </div>
              </div>
            </div>

            {/* Ringkasan Masalah, Metode Usulan & Lingkungan Uji */}
            <div className="bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-[28px] p-6 sm:p-8 brutal-shadow grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 bg-white border border-[#1A1A1A] px-3 py-1 rounded-full font-mono text-[11px] font-bold text-[#1A1A1A]">
                  <span className="w-2 h-2 rounded-full bg-[#B6F23C] border border-[#1A1A1A]"></span>
                  ARSITEKTUR N-NBCF (NEIGHBORHOOD NAÏVE BAYES CF)
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-snug">
                  Menyaring <em>Noise</em> pada NBCF melalui Seleksi Tetangga Berbasis Similaritas
                </h3>
                <p className="font-sans text-sm text-zinc-700 leading-relaxed">
                  <em>Naïve Bayes Collaborative Filtering</em> (NBCF) mampu mengatasi kelangkaan data (<em>sparsity</em>) dengan <em>Laplace Smoothing</em> (<span className="font-mono font-bold">α = 0,01</span>), namun rentan terhadap <em>noise</em> karena mengikutsertakan seluruh himpunan <em>user</em> dan <em>item</em> dengan preferensi berbeda. Penelitian ini mengusulkan <strong>N-NBCF</strong> yang mengintegrasikan seleksi tetangga terdekat (<em>user-based</em>, <em>item-based</em>, dan <em>hybrid-based</em>) menggunakan <strong>Pearson Correlation Coefficient (PCC)</strong> serta <strong>Improved Triangle&apos; Similarity Complemented with User Rating Preference (ITR)</strong>.
                </p>
              </div>

              <div className="lg:col-span-5 bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 space-y-3 shadow-[4px_4px_0_#1A1A1A]">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A] border-b border-zinc-200 pb-2">
                  Parameter &amp; Lingkungan Eksperimen
                </h4>
                <dl className="space-y-2 text-xs sm:text-sm font-sans">
                  <div className="flex justify-between gap-2">
                    <dt className="text-zinc-600 font-medium">Kombinasi Tetangga</dt>
                    <dd className="font-mono font-bold text-[#1A1A1A] text-right">k_user, k_item ∈ &#123;10,20,30,40,50,100&#125;</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-zinc-600 font-medium">Validasi &amp; Metrik</dt>
                    <dd className="font-mono font-bold text-[#1A1A1A] text-right">5-Fold CV • NDCG@1 – NDCG@20</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-zinc-600 font-medium">Stack Implementasi</dt>
                    <dd className="font-mono font-bold text-[#1A1A1A] text-right">Python, NumPy, Pandas, Joblib</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-zinc-600 font-medium">Visualisasi</dt>
                    <dd className="font-mono font-bold text-[#1A1A1A] text-right">Matplotlib &amp; Seaborn</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-zinc-600 font-medium">Tanggal Sidang</dt>
                    <dd className="font-mono font-bold text-[#1A1A1A] text-right">29 Juni 2026 (UTM)</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Visualisasi Heatmap Hasil Penelitian (2-Column Gallery) */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                    Visualisasi Heatmap Skor NDCG@20
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-600">
                    Pemetaan pengaruh kombinasi jumlah tetangga <span className="font-mono font-semibold text-[#1A1A1A]">k_User</span> dan <span className="font-mono font-semibold text-[#1A1A1A]">k_Item</span> terhadap akurasi rekomendasi Top-20. Klik gambar untuk memperbesar.
                  </p>
                </div>
                <span className="font-mono text-xs bg-[#1A1A1A] text-[#B6F23C] px-3 py-1 rounded-full font-bold self-start sm:self-auto">
                  Heatmap NDCG@20 N-NBCF_PCC & N-NBCF_ITR
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {/* Heatmap 1: N-NBCF_ITR */}
                <article className="bg-white border-2 border-[#1A1A1A] rounded-[28px] p-5 sm:p-6 brutal-shadow flex flex-col justify-between group">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="bg-[#B6F23C] text-[#1A1A1A] font-mono text-xs font-bold px-3 py-1 rounded-md border border-[#1A1A1A]">
                        NDCG@20 • N-NBCF_ITR
                      </span>
                      <span className="font-mono text-xs font-bold text-[#1A1A1A] bg-[#F1F1F1] px-2.5 py-1 rounded border border-zinc-300">
                        Max: 0,0818 (k=10,10)
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveHeatmapModal({
                          title: "Heatmap Skor NDCG@20 — N-NBCF_ITR",
                          badge: "Gambar 4.2 Skripsi",
                          imageSrc: "/heatmap-n-nbcf-itr.jpg",
                          caption:
                            "Visualisasi skor rata-rata NDCG@20 dari 5-Fold Cross-Validation untuk metode N-NBCF_ITR. Warna kuning terang menunjukkan skor akurasi tertinggi.",
                          optimalParams: "k_User = 10, k_Item = 10 → Skor 0,0818",
                          lowestParams: "k_User = 100, k_Item = 100 → Skor 0,0644",
                        })
                      }
                      className="block w-full relative rounded-[18px] overflow-hidden border-2 border-[#1A1A1A] bg-white cursor-zoom-in focus:outline-none"
                      aria-label="Perbesar gambar Heatmap NDCG@20 N-NBCF_ITR"
                    >
                      <Image
                        src="/heatmap-n-nbcf-itr.jpg"
                        alt="Heatmap skor NDCG@20 metode N-NBCF_ITR pada berbagai kombinasi k_User dan k_Item"
                        width={1024}
                        height={861}
                        className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-3 right-3 bg-[#1A1A1A]/90 text-white font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border border-white/20 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-[#B6F23C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          <line x1="11" y1="8" x2="11" y2="14" />
                          <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                        Perbesar
                      </span>
                    </button>

                    <div className="mt-4 space-y-2">
                      <h4 className="font-sans text-base sm:text-lg font-bold text-[#1A1A1A]">
                        Heatmap Skor NDCG@20 N-NBCF_ITR
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-zinc-700 leading-relaxed">
                        Menunjukkan keunggulan seleksi tetangga berbasis ITR: akurasi puncak (<strong className="text-[#1A1A1A]">0,0818</strong>) langsung tercapai hanya dengan kombinasi tetangga ringkas <span className="font-mono font-bold">k_User = 10</span> dan <span className="font-mono font-bold">k_Item = 10</span>. Penambahan tetangga hingga <span className="font-mono">100×100</span> menurunkan skor ke <span className="font-mono font-bold">0,0644</span> karena preferensi kurang relevan mulai masuk.
                      </p>
                    </div>
                  </div>
                </article>

                {/* Heatmap 2: N-NBCF_PCC */}
                <article className="bg-white border-2 border-[#1A1A1A] rounded-[28px] p-5 sm:p-6 brutal-shadow flex flex-col justify-between group">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="bg-[#1A1A1A] text-white font-mono text-xs font-bold px-3 py-1 rounded-md border border-[#1A1A1A]">
                        NDCG@20 • N-NBCF_PCC
                      </span>
                      <span className="font-mono text-xs font-bold text-[#1A1A1A] bg-[#F1F1F1] px-2.5 py-1 rounded border border-zinc-300">
                        Max: 0,0788 (k=10,100)
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveHeatmapModal({
                          title: "Heatmap Skor NDCG@20 — N-NBCF_PCC",
                          badge: "Gambar 4.1 Skripsi",
                          imageSrc: "/heatmap-n-nbcf-pcc.jpg",
                          caption:
                            "Visualisasi skor rata-rata NDCG@20 dari 5-Fold Cross-Validation untuk metode N-NBCF_PCC. Warna semakin terang menandakan performa semakin tinggi.",
                          optimalParams: "k_User = 10, k_Item = 100 → Skor 0,0788",
                          lowestParams: "k_User = 100, k_Item = 40 → Skor 0,0651",
                        })
                      }
                      className="block w-full relative rounded-[18px] overflow-hidden border-2 border-[#1A1A1A] bg-white cursor-zoom-in focus:outline-none"
                      aria-label="Perbesar gambar Heatmap NDCG@20 N-NBCF_PCC"
                    >
                      <Image
                        src="/heatmap-n-nbcf-pcc.jpg"
                        alt="Heatmap skor NDCG@20 metode N-NBCF_PCC pada berbagai kombinasi k_User dan k_Item"
                        width={1024}
                        height={861}
                        className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-3 right-3 bg-[#1A1A1A]/90 text-white font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border border-white/20 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-[#B6F23C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          <line x1="11" y1="8" x2="11" y2="14" />
                          <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                        Perbesar
                      </span>
                    </button>

                    <div className="mt-4 space-y-2">
                      <h4 className="font-sans text-base sm:text-lg font-bold text-[#1A1A1A]">
                        Heatmap Skor NDCG@20 N-NBCF_PCC
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-zinc-700 leading-relaxed">
                        Menunjukkan pola berbeda pada PCC: performa terbaik (<strong className="text-[#1A1A1A]">0,0788</strong>) membutuhkan jumlah tetangga <em>user</em> kecil (<span className="font-mono font-bold">k_User = 10</span>) namun cakupan tetangga <em>item</em> besar (<span className="font-mono font-bold">k_Item = 100</span>). Skor terendah (<span className="font-mono font-bold">0,0651</span>) terjadi pada <span className="font-mono">k_User = 100, k_Item = 40</span>.
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            {/* Interactive Tabbed Evaluation Table & Case Study */}
            <div className="bg-white border-2 border-[#1A1A1A] rounded-[28px] p-5 sm:p-8 brutal-shadow space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-zinc-100 pb-4">
                <div>
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-[#1A1A1A]">
                    Evaluasi Performa &amp; Studi Kasus Rekomendasi
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-600">
                    Data hasil uji coba dari Bab IV Skripsi (Tabel 4.10 &amp; Tabel 4.11–4.13).
                  </p>
                </div>

                {/* Tab Controls */}
                <div className="inline-flex p-1 bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-xl self-start sm:self-auto" role="tablist" aria-label="Pilih tampilan data hasil skripsi">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={thesisTab === "ndcg"}
                    onClick={() => setThesisTab("ndcg")}
                    className={`px-3.5 py-2 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                      thesisTab === "ndcg"
                        ? "bg-[#1A1A1A] text-[#B6F23C]"
                        : "text-[#1A1A1A] hover:bg-white/70"
                    }`}
                  >
                    Perbandingan NDCG
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={thesisTab === "casestudy"}
                    onClick={() => setThesisTab("casestudy")}
                    className={`px-3.5 py-2 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                      thesisTab === "casestudy"
                        ? "bg-[#1A1A1A] text-[#B6F23C]"
                        : "text-[#1A1A1A] hover:bg-white/70"
                    }`}
                  >
                    Studi Kasus User 13
                  </button>
                </div>
              </div>

              {thesisTab === "ndcg" ? (
                <div className="space-y-4">
                  <div className="overflow-x-auto rounded-2xl border-2 border-[#1A1A1A]">
                    <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#1A1A1A] text-white">
                          <th className="py-3 px-4 font-bold">Top-N</th>
                          <th className="py-3 px-4 font-bold text-[#B6F23C]">N-NBCF_ITR</th>
                          <th className="py-3 px-4 font-bold">N-NBCF_PCC</th>
                          <th className="py-3 px-4 font-bold text-zinc-300">NBCF (Baseline)</th>
                          <th className="py-3 px-4 font-bold text-[#B6F23C]">ITR vs NBCF</th>
                          <th className="py-3 px-4 font-bold">PCC vs NBCF</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 bg-white">
                        {[
                          { topN: "Top-1", itr: "0,1114", pcc: "0,0976", nbcf: "0,0977", itrVsNbcf: "+13,97%", pccVsNbcf: "-0,17%", highlight: false },
                          { topN: "Top-5", itr: "0,0895", pcc: "0,0821", nbcf: "0,0753", itrVsNbcf: "+18,87%", pccVsNbcf: "+9,01%", highlight: false },
                          { topN: "Top-6 (Puncak)", itr: "0,0884", pcc: "0,0804", nbcf: "0,0736", itrVsNbcf: "+20,04%", pccVsNbcf: "+9,26%", highlight: true },
                          { topN: "Top-10", itr: "0,0836", pcc: "0,0777", nbcf: "0,0702", itrVsNbcf: "+19,13%", pccVsNbcf: "+10,7%", highlight: false },
                          { topN: "Top-15", itr: "0,0821", pcc: "0,0779", nbcf: "0,0690", itrVsNbcf: "+19,01%", pccVsNbcf: "+12,87%", highlight: false },
                          { topN: "Top-20 (Utama)", itr: "0,0818", pcc: "0,0788", nbcf: "0,0695", itrVsNbcf: "+17,78%", pccVsNbcf: "+13,5%", highlight: true },
                        ].map((row) => (
                          <tr key={row.topN} className={row.highlight ? "bg-[#B6F23C]/25 font-bold" : "hover:bg-[#F1F1F1]/70"}>
                            <td className="py-3 px-4 text-[#1A1A1A] font-bold">{row.topN}</td>
                            <td className="py-3 px-4 text-[#1A1A1A] font-bold">{row.itr}</td>
                            <td className="py-3 px-4 text-zinc-800">{row.pcc}</td>
                            <td className="py-3 px-4 text-zinc-600">{row.nbcf}</td>
                            <td className="py-3 px-4">
                              <span className="inline-block bg-[#B6F23C] text-[#1A1A1A] px-2 py-0.5 rounded border border-[#1A1A1A] font-bold">
                                {row.itrVsNbcf}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-[#1A1A1A]">{row.pccVsNbcf}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="font-sans text-xs text-zinc-600">
                    * Sumber: Tabel 4.10 Skripsi. Metode <strong>N-NBCF_ITR</strong> mencatat peningkatan puncak sebesar <strong className="text-[#1A1A1A]">+20,04%</strong> pada Top-6 dan peningkatan <strong className="text-[#1A1A1A]">+17,78% (17,8%)</strong> pada evaluasi utama Top-20 dibandingkan baseline NBCF.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-[#B6F23C]/30 border-2 border-[#1A1A1A] rounded-2xl p-4">
                      <span className="font-mono text-[11px] font-bold uppercase text-[#1A1A1A] block mb-1">
                        N-NBCF_ITR (Fold 5 • User 13)
                      </span>
                      <div className="font-mono text-2xl font-black text-[#1A1A1A]">5 Item Cocok</div>
                      <p className="font-mono text-xs text-[#1A1A1A] mt-1 font-bold">NDCG@20 = 0,2336</p>
                    </div>

                    <div className="bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-2xl p-4">
                      <span className="font-mono text-[11px] font-bold uppercase text-zinc-600 block mb-1">
                        N-NBCF_PCC (Fold 5 • User 13)
                      </span>
                      <div className="font-mono text-2xl font-black text-[#1A1A1A]">3 Item Cocok</div>
                      <p className="font-mono text-xs text-zinc-700 mt-1 font-bold">NDCG@20 = 0,1116</p>
                    </div>

                    <div className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] rounded-2xl p-4">
                      <span className="font-mono text-[11px] font-bold uppercase text-zinc-400 block mb-1">
                        NBCF Baseline (Fold 5 • User 13)
                      </span>
                      <div className="font-mono text-2xl font-black text-white">1 Item Cocok</div>
                      <p className="font-mono text-xs text-[#B6F23C] mt-1 font-bold">NDCG@20 = 0,0334</p>
                    </div>
                  </div>

                  <div className="bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-2xl p-4 sm:p-5">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3">
                      5 Rekomendasi Relevan (Sesuai Ground Truth) pada Top-20 User 13 — N-NBCF_ITR:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "#2 Apollo 13 (1995) [ID 28]",
                        "#11 2001: A Space Odyssey (1968) [ID 135]",
                        "#13 Reservoir Dogs (1992) [ID 166]",
                        "#16 Delicatessen (1991) [ID 182]",
                        "#20 Secrets & Lies (1996) [ID 285]",
                      ].map((movie) => (
                        <span
                          key={movie}
                          className="bg-white border-2 border-[#1A1A1A] font-mono text-xs font-bold text-[#1A1A1A] px-3 py-1.5 rounded-lg shadow-[2px_2px_0_#1A1A1A]"
                        >
                          {movie}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* =====================================================
              [SEKSI "PENGALAMAN"] (TIMELINE VERTIKAL)
          ====================================================== */}
          <section id="pengalaman" className="space-y-8">
            {/* Header with Lime Highlight */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans self-start border border-[#1A1A1A]">
                Pengalaman
              </span>
              <p className="font-sans text-sm sm:text-base text-zinc-600 max-w-xl">
                Rekam jejak penelitian data science terapan serta keterlibatan organisasi teknologi.
              </p>
            </div>

            {/* Vertical Timeline */}
            <div className="relative border-l-2 border-[#1A1A1A] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-10 sm:space-y-12">
              
              {/* Item 1: CENIM 2026 */}
              <div className="relative group">
                {/* Timeline Pin Indicator */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#1A1A1A] border-2 border-white ring-4 ring-[#B6F23C]"></div>

                <div className="bg-white border-2 border-[#1A1A1A] rounded-[24px] p-6 sm:p-8 brutal-shadow hover:-translate-y-0.5 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-[#1A1A1A]">
                      CENIM 2026 
                    </h3>
                    <span className="font-mono text-xs sm:text-sm bg-[#F1F1F1] px-3 py-1 rounded-full text-[#1A1A1A] border border-zinc-300 font-bold">
                      24–25 November 2026 • El Hotel-Banyuwangi
                    </span>
                  </div>

                  <ul className="space-y-2.5 font-sans text-sm sm:text-base text-zinc-700 list-disc list-outside ml-5">
                    <li>
                      Mengembangkan metode sistem rekomendasi film untuk meningkatkan akurasi dalam melakukan prediksi rating pada metode Naive Bayes Collaborative Filtering (NBCF)
                    </li>
                    <li>
                      Menerapkan teknik seleksi &quot;tetangga&quot; pada algoritma Naïve Bayes untuk membuktikan peningkatan performa rekomendasi film.
                    </li>
                    <li>
                      <strong className="text-[#1A1A1A]">Hasil:</strong> peningkatan akurasi sebesar 14,04%.
                    </li>
                    <li>
                      Mempresentasikan hasil penelitian di acara <strong>CENIM 2026</strong> menggunakan bahasa Inggris dan menerima penghargaan &quot;Honorable Mention Paper&quot;
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative group">
                {/* Timeline Pin Indicator */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#1A1A1A] border-2 border-white ring-4 ring-[#B6F23C]"></div>

                <div className="bg-white border-2 border-[#1A1A1A] rounded-[24px] p-6 sm:p-8 brutal-shadow hover:-translate-y-0.5 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-[#1A1A1A]">
                      Peneliti Utama — LPPM Universitas Trunojoyo Madura
                    </h3>
                    <span className="font-mono text-xs sm:text-sm bg-[#F1F1F1] px-3 py-1 rounded-full text-[#1A1A1A] border border-zinc-300 font-bold">
                      Agustus 2025–Desember 2025 • Bangkalan
                    </span>
                  </div>

                  <ul className="space-y-2.5 font-sans text-sm sm:text-base text-zinc-700 list-disc list-outside ml-5">
                    <li>
                      Mengembangkan metode sistem rekomendasi dengan menggabungkan metode memory-based dan model-based pada dataset 100.000 rating film.
                    </li>
                    <li>
                      Menerapkan teknik seleksi &quot;tetangga&quot; pada algoritma Naïve Bayes untuk membuktikan peningkatan performa rekomendasi film.
                    </li>
                    <li>
                      <strong className="text-[#1A1A1A]">Hasil:</strong> peningkatan akurasi sebesar 14,04%.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Item 2: Creative Computer Club */}
              <div className="relative group">
                {/* Timeline Pin Indicator */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#1A1A1A] border-2 border-white ring-4 ring-zinc-300"></div>

                <div className="bg-white border-2 border-[#1A1A1A] rounded-[24px] p-6 sm:p-8 brutal-shadow hover:-translate-y-0.5 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-[#1A1A1A]">
                      Anggota Muda — Creative Computer Club
                    </h3>
                    <span className="font-mono text-xs sm:text-sm bg-[#F1F1F1] px-3 py-1 rounded-full text-[#1A1A1A] border border-zinc-300 font-bold">
                      Agustus 2023–Desember 2023
                    </span>
                  </div>

                  <ul className="space-y-2.5 font-sans text-sm sm:text-base text-zinc-700 list-disc list-outside ml-5">
                    <li>Membuat rancangan website sederhana.</li>
                    <li>Mengoordinasi kegiatan silaturahmi bersama alumni.</li>
                  </ul>
                </div>
              </div>

            </div>
          </section>

          {/* =====================================================
              [SEKSI "PENDIDIKAN"]
          ====================================================== */}
          <section id="pendidikan" className="space-y-8">
            {/* Header with Lime Highlight */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans self-start border border-[#1A1A1A]">
                Pendidikan
              </span>
              <p className="font-sans text-sm sm:text-base text-zinc-600 max-w-xl">
                Latar belakang pendidikan formal dalam rekayasa perangkat lunak dan komputasi cerdas.
              </p>
            </div>

            {/* Pendidikan Card */}
            <div className="bg-white border-2 border-[#1A1A1A] rounded-[28px] p-6 sm:p-8 brutal-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
                <div>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                    Universitas Trunojoyo Madura
                  </h3>
                  <p className="font-sans text-base text-zinc-700 mt-1">
                    Bangkalan, Jawa Timur • S.Kom Teknik Informatika
                  </p>
                  <p className="font-mono text-xs sm:text-sm text-zinc-500 mt-1 font-medium">
                    Agustus 2022–Desember 2026
                  </p>
                </div>

                {/* IPK Badge */}
                <div className="self-start lg:self-auto bg-[#B6F23C] border-2 border-[#1A1A1A] rounded-[16px] px-5 py-3 text-center shadow-[3px_3px_0_#1A1A1A]">
                  <span className="block font-mono text-xs uppercase tracking-wider text-[#1A1A1A] font-bold">
                    Indeks Prestasi Kumulatif
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-black text-[#1A1A1A]">
                    IPK 3,42 <span className="text-sm font-normal text-zinc-800">/ 4,00</span>
                  </span>
                </div>
              </div>

              {/* Skripsi Info */}
              <div className="pt-6">
                <span className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-1">
                  Judul Skripsi
                </span>
                <p className="font-sans text-base sm:text-lg font-medium text-[#1A1A1A] leading-relaxed">
                  Penerapan Seleksi Tetangga pada Sistem Rekomendasi Film Berbasis Probabilitas Naïve Bayes.
                </p>
              </div>
            </div>
          </section>

          {/* =====================================================
              [SEKSI "SERTIFIKASI"] (GRID KARTU KECIL)
          ====================================================== */}
          <section id="sertifikasi" className="space-y-8">
            {/* Header with Lime Highlight */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans self-start border border-[#1A1A1A]">
                Sertifikasi
              </span>
              <p className="font-sans text-sm sm:text-base text-zinc-600 max-w-xl">
                Sertifikasi kredensial profesional di bidang Machine Learning, Data Science, dan SQL.
              </p>
            </div>

            {/* Grid of Certification Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              
              {/* Cert 1 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
                      DQLab
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Okt 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Project Machine Learning with Python: Building Recommender System
                  </h4>
                </div>
              </div>

              {/* Cert 2 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
                      DQLab
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Okt 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Data Science Challenge with Python
                  </h4>
                </div>
              </div>

              {/* Cert 3 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
                      DQLab
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Okt 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Fundamental SQL: Group By and Having
                  </h4>
                </div>
              </div>

              {/* Cert 4 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
                      DQLab
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Okt 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Fundamental SQL: Using INNER JOIN and UNION
                  </h4>
                </div>
              </div>

              {/* Cert 5 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
                      DQLab
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Okt 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Python Fundamental for Data Science
                  </h4>
                </div>
              </div>

              {/* Cert 6 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#B6F23C] text-[#1A1A1A] border border-[#1A1A1A]">
                      freeCodeCamp
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Sep 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Data Analysis with Python
                  </h4>
                </div>
              </div>

              {/* Cert 7 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#F1F1F1] text-[#1A1A1A] border border-zinc-400">
                      Portolabs
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Sep 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Side Income Zaman Now: Panduan Buat Produk Digital Siap Jual
                  </h4>
                </div>
              </div>

              {/* Cert 8 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#FF653F] text-[#1A1A1A] border border-zinc-400">
                      Simplilearn
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Nov 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Data Analyst 101
                  </h4>
                </div>
              </div>

              {/* Cert 8 */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all flex flex-col justify-between sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#FF653F] text-[#1A1A1A] border border-zinc-400">
                      Simplilearn
                    </span>
                    <span className="font-mono text-xs text-zinc-500 font-medium">Nov 2026</span>
                  </div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                    Excel Macros & VBA for Beginners
                  </h4>
                </div>
              </div>

            </div>
          </section>

          {/* =====================================================
              [SEKSI "SKILLS & LAINNYA"]
          ====================================================== */}
          <section id="skills" className="space-y-8">
            {/* Header with Lime Highlight */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans self-start border border-[#1A1A1A]">
                Skills &amp; Lainnya
              </span>
              <p className="font-sans text-sm sm:text-base text-zinc-600 max-w-xl">
                Daftar komprehensif keahlian teknis, kemampuan interpersonal, bahasa, dan capaian riset.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Hard Skills */}
              <div className="bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-[24px] p-6 brutal-shadow">
                <h3 className="font-sans text-lg font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]"></span>
                  Hard Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Coding",
                    "Python",
                    "PHP",
                    "Laravel",
                    "SQL",
                    "API",
                    "Excel",
                    "Word",
                    "Pandas",
                    "NumPy",
                    "Scikit-Learn",
                    "Data Analyst",
                    "Business Analyst",
                    "Power BI",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="bg-white border-2 border-[#1A1A1A] font-mono text-xs px-3 py-1.5 rounded-lg text-[#1A1A1A] font-bold shadow-[2px_2px_0_#1A1A1A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[24px] p-6 brutal-shadow">
                <h3 className="font-sans text-lg font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B6F23C] border border-[#1A1A1A]"></span>
                  Soft Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Analisa kuat",
                    "Berpikir kreatif",
                    "Komunikasi",
                    "Adaptasi",
                  ].map((softSkill) => (
                    <span
                      key={softSkill}
                      className="bg-[#F1F1F1] border-1.5 border-zinc-400 font-sans text-xs sm:text-sm px-3.5 py-1.5 rounded-full text-[#1A1A1A] font-semibold"
                    >
                      {softSkill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bahasa */}
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[24px] p-6 brutal-shadow">
                <h3 className="font-sans text-lg font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B6F23C] border border-[#1A1A1A]"></span>
                  Bahasa
                </h3>
                <div className="space-y-3 font-sans text-sm">
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                    <span className="font-bold text-[#1A1A1A]">Bahasa Indonesia</span>
                    <span className="font-mono text-xs bg-[#B6F23C] text-[#1A1A1A] px-2.5 py-0.5 rounded font-bold border border-[#1A1A1A]">
                      Native
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-bold text-[#1A1A1A]">Bahasa Inggris</span>
                    <span className="font-mono text-xs bg-[#F1F1F1] text-zinc-700 px-2.5 py-0.5 rounded border border-zinc-400 font-semibold">
                      Pemula
                    </span>
                  </div>
                </div>
              </div>

              {/* Pencapaian */}
              <div className="bg-[#1A1A1A] text-white rounded-[24px] p-6 brutal-shadow flex flex-col justify-between border-2 border-black">
                <div>
                  <h3 className="font-sans text-lg font-bold text-[#B6F23C] mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#B6F23C]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
                    </svg>
                    Pencapaian
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-zinc-200 leading-relaxed">
                    Submit artikel ilmiah berstandar internasional ke konferensi bergengsi <strong className="text-white underline decoration-[#B6F23C] decoration-2 underline-offset-4">CENIM 2026</strong>.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-zinc-800">
                  <span className="font-mono text-xs text-[#B6F23C] font-semibold">
                    ✦ Rekomendasi Film Berbasis Naïve Bayes (+14,04% Akurasi)
                  </span>
                </div>
              </div>

            </div>
          </section>

          {/* =====================================================
              [FOOTER / KONTAK]
          ====================================================== */}
          <section id="kontak" className="pt-8 border-t-2 border-[#1A1A1A] space-y-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-2xl sm:text-3xl px-3.5 py-1 rounded-[6px] inline-block font-sans border border-[#1A1A1A]">
                  Ayo terhubung
                </span>
                <p className="font-sans text-sm sm:text-base text-zinc-600 mt-2 max-w-lg">
                  Saya siap berkontribusi dalam posisi Data Analyst, Data Scientist, atau Machine Learning engineer. Hubungi saya melalui kanal di bawah.
                </p>
              </div>
            </div>

            {/* Grid Kontak & Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Kolom Informasi Kontak (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Email Item */}
                <a
                  href="mailto:oktabgali123@gmail.com"
                  className="block bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all group"
                >
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider block mb-1 font-bold">
                    Email Resmi
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm sm:text-base font-bold text-[#1A1A1A] group-hover:underline">
                      oktabgali123@gmail.com
                    </span>
                    <svg className="w-5 h-5 text-[#1A1A1A] transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </a>

                {/* WhatsApp Item */}
                <a
                  href="https://wa.me/628999881292"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all group"
                >
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider block mb-1 font-bold">
                    WhatsApp
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm sm:text-base font-bold text-[#1A1A1A] group-hover:underline">
                      +62 899-9881-292
                    </span>
                    <svg className="w-5 h-5 text-[#1A1A1A] transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </a>

                {/* LinkedIn Item */}
                <a
                  href="https://www.linkedin.com/in/oktaveian-aliansyah-0a95692a5/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A] hover:-translate-y-1 transition-all group"
                >
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider block mb-1 font-bold">
                    LinkedIn Profil
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm sm:text-base font-bold text-[#1A1A1A] group-hover:underline">
                      Oktaveian Aliansyah
                    </span>
                    <svg className="w-5 h-5 text-[#1A1A1A] transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </a>

                {/* Lokasi Item */}
                <div className="bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-[20px] p-5 shadow-[4px_4px_0_#1A1A1A]">
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider block mb-1 font-bold">
                    Lokasi Domisili
                  </span>
                  <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#1A1A1A]">
                    <svg className="w-4 h-4 text-[#1A1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Surabaya, Jawa Timur, Indonesia
                  </div>
                </div>

              </div>

              {/* Kolom Formulir Kontak Sederhana (7 cols) */}
              <div className="lg:col-span-7 bg-white border-2 border-[#1A1A1A] rounded-[28px] p-6 sm:p-8 brutal-shadow">
                <h3 className="font-sans text-xl font-bold text-[#1A1A1A] mb-2">
                  Kirim Pesan Langsung
                </h3>
                <p className="font-sans text-xs sm:text-sm text-zinc-600 mb-6">
                  Formulir ini akan langsung membuka aplikasi email Anda dengan format pesan rapi.
                </p>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="form-name" className="block font-mono text-xs font-bold text-[#1A1A1A] uppercase mb-1">
                      Nama Lengkap / Perusahaan
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Contoh: Sarah - Recruiter HR"
                      className="w-full bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-xl px-4 py-3 font-sans text-sm text-[#1A1A1A] placeholder:text-zinc-400 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="form-email" className="block font-mono text-xs font-bold text-[#1A1A1A] uppercase mb-1">
                      Alamat Email
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="email@perusahaan.com"
                      className="w-full bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-xl px-4 py-3 font-sans text-sm text-[#1A1A1A] placeholder:text-zinc-400 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="form-message" className="block font-mono text-xs font-bold text-[#1A1A1A] uppercase mb-1">
                      Pesan / Undangan Interview
                    </label>
                    <textarea
                      id="form-message"
                      rows={4}
                      required
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Halo Oktaveian, kami tertarik untuk mendiskusikan peluang kerja sama..."
                      className="w-full bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-xl px-4 py-3 font-sans text-sm text-[#1A1A1A] placeholder:text-zinc-400 focus:bg-white transition-colors"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1A1A1A] text-white py-3.5 rounded-[12px] font-mono text-sm font-bold hover:bg-[#333] transition-all brutal-shadow-sm active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Kirim Pesan ke oktabgali123@gmail.com
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </form>
              </div>

            </div>

            {/* Copyright & Back to Top */}
            <div className="pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-600">
              <p>© 2026 Oktaveian Aliansyah. Portofolio Data Scientist / Data Analyst.</p>
              
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] px-4 py-2 rounded-lg text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all group font-bold brutal-shadow-sm active:translate-y-0.5 cursor-pointer"
                aria-label="Kembali ke atas"
              >
                Kembali ke atas
                <svg
                  className="w-4 h-4 transition-transform group-hover:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
              </button>
            </div>
          </section>

        </main>
      </div>

      {/* Canvas Bottom Blueprint Metadata */}
      <footer className="w-full max-w-[1100px] mt-4 hidden sm:flex items-center justify-between px-3 py-2 text-xs font-mono font-bold text-[#1A1A1A] opacity-75 select-none">
        <div className="flex items-center gap-2">
          <span>[ + ] 1100PX ARCHITECTURAL CANVAS</span>
          <span>•</span>
          <span>WIZARDZ SPECIFICATION</span>
        </div>
        <div className="flex items-center gap-2">
          <span>OKTAVEIAN ALIANSYAH // SURABAYA</span>
          <span>[ + ]</span>
        </div>
      </footer>

      {/* =====================================================
          [MODAL DETAIL KEAHLIAN]
      ====================================================== */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white border-2 border-[#1A1A1A] rounded-[28px] max-w-lg w-full p-6 sm:p-8 brutal-shadow relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full border-2 border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] font-bold hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
              aria-label="Tutup modal"
            >
              ✕
            </button>

            {/* Category Pill */}
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 block mb-1">
              {activeModal.category}
            </span>

            {/* Title with Highlight */}
            <div className="mb-4">
              <span className="bg-[#B6F23C] text-[#1A1A1A] font-bold text-xl sm:text-2xl px-2.5 py-0.5 rounded inline-block font-sans border border-[#1A1A1A]">
                {activeModal.title}
              </span>
            </div>

            {/* Key Highlight Banner */}
            <div className="bg-[#F1F1F1] border-l-4 border-[#1A1A1A] p-3 rounded-r-lg mb-4">
              <p className="font-mono text-xs text-[#1A1A1A] font-bold">
                ✦ {activeModal.keyHighlight}
              </p>
            </div>

            {/* Description */}
            <p className="font-sans text-sm sm:text-base text-zinc-700 leading-relaxed mb-6">
              {activeModal.description}
            </p>

            {/* Tools List */}
            <div className="mb-8">
              <h4 className="font-mono text-xs font-bold text-[#1A1A1A] uppercase mb-2.5">
                Tools &amp; Teknologi Terkait:
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeModal.tools.map((tool) => (
                  <span
                    key={tool}
                    className="bg-[#1A1A1A] text-white font-mono text-xs font-bold px-3 py-1.5 rounded-md border border-[#1A1A1A]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200">
              <button
                onClick={() => setActiveModal(null)}
                className="bg-[#1A1A1A] text-white px-5 py-2.5 rounded-[10px] font-mono text-xs font-bold hover:bg-[#333] transition-colors brutal-shadow-sm active:translate-y-0.5 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          [MODAL LIGHTBOX HEATMAP HASIL SKRIPSI]
      ====================================================== */}
      {activeHeatmapModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeHeatmapModal.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={() => setActiveHeatmapModal(null)}
        >
          <div
            className="bg-white border-2 border-[#1A1A1A] rounded-[28px] max-w-3xl w-full p-5 sm:p-8 brutal-shadow relative max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveHeatmapModal(null)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full border-2 border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] font-bold hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
              aria-label="Tutup pratinjau heatmap"
            >
              ✕
            </button>

            <span className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 block mb-1.5">
              {activeHeatmapModal.badge}
            </span>

            <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#1A1A1A] pr-10 mb-4">
              <span className="bg-[#B6F23C] px-2.5 py-0.5 rounded border border-[#1A1A1A] inline-block">
                {activeHeatmapModal.title}
              </span>
            </h3>

            <div className="rounded-[20px] border-2 border-[#1A1A1A] overflow-hidden bg-white mb-4">
              <Image
                src={activeHeatmapModal.imageSrc}
                alt={activeHeatmapModal.title}
                width={1024}
                height={861}
                className="w-full h-auto"
              />
            </div>

            <p className="font-sans text-sm text-zinc-700 leading-relaxed mb-4">
              {activeHeatmapModal.caption}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <div className="bg-[#B6F23C]/30 border-2 border-[#1A1A1A] rounded-xl p-3">
                <span className="font-mono text-[11px] font-bold uppercase text-[#1A1A1A] block">
                  Kombinasi Optimal
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-[#1A1A1A]">
                  {activeHeatmapModal.optimalParams}
                </span>
              </div>
              <div className="bg-[#F1F1F1] border-2 border-[#1A1A1A] rounded-xl p-3">
                <span className="font-mono text-[11px] font-bold uppercase text-zinc-600 block">
                  Skor Terendah
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-[#1A1A1A]">
                  {activeHeatmapModal.lowestParams}
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-zinc-200">
              <button
                onClick={() => setActiveHeatmapModal(null)}
                className="bg-[#1A1A1A] text-white px-5 py-2.5 rounded-[10px] font-mono text-xs font-bold hover:bg-[#333] transition-colors brutal-shadow-sm active:translate-y-0.5 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
