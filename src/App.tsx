import { useEffect, useState, type MouseEvent } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
import {
  ArrowUpRight,
  Check,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import profileImg from './assets/profile.jpg';
import unibaLogo from './assets/uniba.png';
import googleDevLogo from './assets/google-developer.png';
import { Reveal } from './components/Reveal';

// Centralized Configuration
const CONFIG = {
  whatsappNumber: '6285176937348',
  githubUrl: 'https://github.com/hamidalfiansyah',
  githubUsername: 'hamidalfiansyah',
  instagramUrl: 'https://instagram.com/hamidallfiansyah',
  instagramUsername: 'hamidallfiansyah',
  linkedinUrl: 'https://www.linkedin.com/in/hamid-alfiansyah-560059377',
  email: 'hamidlfiansyah@gmail.com',
} as const;

function createWhatsAppLink(text: string): string {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function handleSpotlightMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty('--mouse-x', `${x}px`);
  event.currentTarget.style.setProperty('--mouse-y', `${y}px`);
}

type ProjectId = 'ascomp' | 'mekarsari' | 'tiramisu';

interface ProjectItem {
  id: ProjectId;
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  tech: string[];
  problem: string;
  solution: string;
  whatsappPrompt: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'ascomp',
    title: 'ASCOMP — Sistem Cek Resi & Chatbot CS AI',
    tag: 'AI Chatbot & Web App',
    summary:
      'Otomatisasi layanan pelanggan toko servis smartphone dan pelacakan status perbaikan secara real-time tanpa membebani admin.',
    highlights: [
      'Estimasi biaya servis otomatis',
      'Tracking nomor resi live',
      'Antarmuka chat minimalis & responsif',
    ],
    tech: ['React', 'TypeScript', 'Firebase', 'Gemini AI'],
    problem:
      'Admin toko servis kewalahan menjawab pertanyaan berulang seputar estimasi biaya perbaikan dan status pengerjaan perangkat pelanggan via chat manual.',
    solution:
      'Membangun web app pelacakan nomor resi berbasis Firebase Realtime/Firestore yang dipadukan dengan asisten AI berbasis Gemini API untuk menjawab estimasi harga dan kendala teknis secara instan 24/7.',
    whatsappPrompt:
      'Halo Hamid, saya tertarik membuat sistem cek resi dan chatbot AI seperti studi kasus ASCOMP untuk bisnis saya.',
  },
  {
    id: 'mekarsari',
    title: 'Portal Kelurahan Mekarsari',
    tag: 'Profil Instansi & Layanan Publik',
    summary:
      'Digitalisasi profil wilayah dan pusat informasi layanan publik Kecamatan Pulomerak, Kota Cilegon yang ringan diakses warga lewat ponsel.',
    highlights: [
      'Profil & struktur organisasi',
      'Publikasi kegiatan wilayah',
      'Navigasi mobile-first cepat',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Firebase'],
    problem:
      'Informasi layanan administrasi warga, struktur organisasi, dan dokumentasi kegiatan wilayah belum terpusat secara digital sehingga menyulitkan akses cepat dari perangkat seluler.',
    solution:
      'Merancang portal informasi instansi dengan arsitektur mobile-first yang sangat ringan, navigasi terstruktur untuk persyaratan layanan publik, serta panel pengelolaan konten kegiatan wilayah.',
    whatsappPrompt:
      'Halo Hamid, saya tertarik membuat website profil instansi atau layanan publik seperti Portal Kelurahan Mekarsari.',
  },
  {
    id: 'tiramisu',
    title: 'Tiramisu by Fin — Web E-Commerce',
    tag: 'Toko Online & Payment Gateway',
    summary:
      'Platform pemesanan produk kuliner dengan sistem pembayaran digital instan dan asisten pemesanan otomatis untuk mempercepat checkout.',
    highlights: [
      'Integrasi Midtrans (QRIS, GoPay, VA)',
      'Katalog produk interaktif',
      'Chatbot layanan pelanggan',
    ],
    tech: ['React', 'Firebase', 'Midtrans', 'Dialogflow'],
    problem:
      'Proses pemesanan kuliner masih bergantung pada rekap chat manual dan verifikasi bukti transfer satu per satu yang memperlambat konfirmasi pesanan saat jam sibuk.',
    solution:
      'Mengembangkan storefront e-commerce terintegrasi Midtrans Payment Gateway untuk pembayaran QRIS, GoPay, dan Virtual Account otomatis, dilengkapi asisten Dialogflow untuk panduan menu dan status order.',
    whatsappPrompt:
      'Halo Hamid, saya tertarik membuat toko online dengan payment gateway seperti studi kasus Tiramisu by Fin.',
  },
];

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Diskusi Kebutuhan',
    description:
      'Konsultasi konsep, target bisnis, dan fitur yang dibutuhkan via WhatsApp.',
  },
  {
    number: '02',
    title: 'Perancangan & Pengembangan',
    description:
      'Pembuatan tampilan modern dan pengkodean sistem dengan update progres berkala.',
  },
  {
    number: '03',
    title: 'Review & Revisi',
    description:
      'Uji coba tampilan langsung di perangkat HP dan desktop sebelum website dipublikasikan.',
  },
  {
    number: '04',
    title: 'Online & Serah Terima',
    description:
      'Website aktif menggunakan domain pilihan Anda beserta panduan pengelolaan dasar.',
  },
];

const TECH_STACK = [
  'Next.js',
  'TypeScript',
  'PostgreSQL',
  'Tailwind CSS',
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portofolio' },
  { label: 'Workflow', href: '#alur-kerja' },
  { label: 'Contact', href: '#contact' },
];

function ProjectMockup({ id }: { id: ProjectId }) {
  if (id === 'ascomp') {
    return (
      <div
        aria-hidden="true"
        className="rounded-lg border border-zinc-800 bg-zinc-950/90 p-3 font-mono text-[11px] text-zinc-400"
      >
        <div className="mb-2.5 flex items-center justify-between border-b border-zinc-800/80 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
          </div>
          <span className="text-[10px] text-zinc-500">ascomp.web.app</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5">
            <span className="text-zinc-300">#ASC-8924</span>
            <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-200">
              Selesai
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-900">
            <div className="h-full w-4/5 rounded-full bg-zinc-300" />
          </div>
          <div className="rounded border border-zinc-800/80 bg-zinc-900/40 p-2 font-sans text-[11px] leading-snug text-zinc-400">
            <span className="font-mono text-[10px] text-zinc-500">AI CS: </span>
            Estimasi ganti LCD OLED mulai Rp450.000, pengerjaan 2 jam.
          </div>
        </div>
      </div>
    );
  }

  if (id === 'mekarsari') {
    return (
      <div
        aria-hidden="true"
        className="rounded-lg border border-zinc-800 bg-zinc-950/90 p-3 font-mono text-[11px] text-zinc-400"
      >
        <div className="mb-2.5 flex items-center justify-between border-b border-zinc-800/80 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
          </div>
          <span className="text-[10px] text-zinc-500">kel-mekarsari.id</span>
        </div>
        <div className="space-y-2 font-sans">
          <div className="rounded border border-zinc-800 bg-zinc-900/70 p-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Kec. Pulomerak · Cilegon
            </div>
            <div className="mt-0.5 text-xs font-medium text-zinc-200">
              Portal Layanan & Informasi Warga
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] text-zinc-300">
            <div className="rounded border border-zinc-800 bg-zinc-900/50 py-1.5">
              Profil
            </div>
            <div className="rounded border border-zinc-800 bg-zinc-900/50 py-1.5">
              Layanan
            </div>
            <div className="rounded border border-zinc-800 bg-zinc-900/50 py-1.5">
              Agenda
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="rounded-lg border border-zinc-800 bg-zinc-950/90 p-3 font-mono text-[11px] text-zinc-400"
    >
      <div className="mb-2.5 flex items-center justify-between border-b border-zinc-800/80 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
        <span className="text-[10px] text-zinc-500">tiramisubyfin.com</span>
      </div>
      <div className="space-y-2 font-sans">
        <div className="flex items-center justify-between rounded border border-zinc-800 bg-zinc-900/70 px-2.5 py-2">
          <div>
            <div className="text-xs font-medium text-zinc-200">
              Classic Tiramisu Box
            </div>
            <div className="font-mono text-[10px] text-zinc-500">
              Rp85.000 · Ready
            </div>
          </div>
          <span className="rounded bg-zinc-50 px-2 py-1 text-[10px] font-medium text-zinc-950">
            Bayar
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
          <span className="rounded border border-zinc-800 bg-zinc-900/50 px-1.5 py-0.5">
            QRIS
          </span>
          <span className="rounded border border-zinc-800 bg-zinc-900/50 px-1.5 py-0.5">
            GoPay
          </span>
          <span className="rounded border border-zinc-800 bg-zinc-900/50 px-1.5 py-0.5">
            VA Bank
          </span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      anchors: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      const headings = gsap.utils.toArray<HTMLElement>('main h1, main h2');
      headings.forEach((heading) => {
        const split = new SplitText(heading, { type: 'words' });
        gsap.from(split.words, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const sections = gsap.utils.toArray<HTMLElement>('main section');
      sections.forEach((section) => {
        const items = section.querySelectorAll<HTMLElement>(
          '.btn-interactive, article, dl > div'
        );
        if (items.length === 0) return;

        gsap.from(items, {
          opacity: 0,
          y: 20,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2.5 focus:outline-none"
            aria-label="Beranda Hamid Alfiansyah"
          >
            <span className="text-base font-bold tracking-tight text-zinc-50">
              Hamid Alfiansyah
            </span>
            <span className="hidden font-mono text-[13px] tracking-wider text-zinc-500 sm:inline">
              | Web Developer
            </span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-2 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseMove={handleSpotlightMove}
                className="btn-interactive btn-spotlight rounded-lg border border-transparent px-3.5 py-1.5 text-sm font-medium text-zinc-400 hover:border-zinc-800 hover:bg-zinc-900/70 hover:text-zinc-50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={createWhatsAppLink(
                'Halo Hamid, saya tertarik dengan pembuatan website untuk bisnis saya.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive btn-primary-glow group inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-medium text-zinc-950 hover:bg-zinc-200 sm:text-sm"
            >
              <span>Wasup</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              onMouseMove={handleSpotlightMove}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              className="btn-interactive btn-spotlight inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-600 hover:text-zinc-50 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-zinc-800 bg-zinc-950/95 px-4 py-3 backdrop-blur-md md:hidden">
            <nav
              aria-label="Navigasi mobile"
              className="flex flex-col space-y-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseMove={handleSpotlightMove}
                  className="btn-interactive btn-spotlight rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-zinc-300 hover:border-zinc-800 hover:bg-zinc-900/70 hover:text-zinc-50"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Section A: Hero Section */}
        <section
          id="home"
          className="relative scroll-mt-16 overflow-hidden border-b border-zinc-800/80"
        >
          <div
            aria-hidden="true"
            className="hero-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Hero Copy & Actions */}
              <div className="lg:col-span-7">
                <Reveal animateOnMount delay={100}>
                  <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.12]">
                    I'm Hamid Alfiansyah,
                    <p>a web developer.</p>
                  </h1>
                </Reveal>

                <Reveal animateOnMount delay={200}>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                    I help build professional websites, ranging from company profiles,
                    chatbots/customer service, wedding invitations and online stores.
                  </p>
                </Reveal>

                {/* CTA Buttons */}
                <Reveal animateOnMount delay={300}>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href="#portofolio"
                      onMouseMove={handleSpotlightMove}
                      className="btn-interactive btn-spotlight group inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm font-medium text-zinc-100 hover:border-zinc-500"
                    >
                      <span>Lihat Project Saya</span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-100" />
                    </a>
                  </div>
                </Reveal>

                {/* Tech Stack Strip */}
                <Reveal animateOnMount delay={400}>
                  <div className="mt-10 border-t border-zinc-800/80 pt-6">
                    <div className="flex flex-wrap items-center gap-2">
                      {TECH_STACK.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 font-mono text-xs text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Right Column: Large Circular Profile Photo */}
              <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
                <Reveal animateOnMount delay={200}>
                  <div className="group relative flex flex-col items-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-4 rounded-full bg-zinc-500/10 blur-2xl transition-opacity duration-500 group-hover:bg-zinc-400/15"
                    />
                    <div className="relative rounded-full border border-zinc-800 bg-zinc-900/60 p-2 backdrop-blur-md transition-colors duration-300 group-hover:border-zinc-600">
                      <div className="h-56 w-56 overflow-hidden rounded-full ring-1 ring-zinc-700/70 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                        <img
                          src={profileImg}
                          alt="Hamid Alfiansyah"
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                      <a
                        href={CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseMove={handleSpotlightMove}
                        aria-label={`Instagram ${CONFIG.instagramUsername}`}
                        title={`Instagram (${CONFIG.instagramUsername})`}
                        className="btn-interactive btn-spotlight inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 backdrop-blur-md hover:border-zinc-500 hover:text-zinc-50"
                      >
                        <Instagram className="h-4 w-4" />
                      </a>

                      <a
                        href={CONFIG.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseMove={handleSpotlightMove}
                        aria-label={`GitHub ${CONFIG.githubUsername}`}
                        title={`GitHub (${CONFIG.githubUsername})`}
                        className="btn-interactive btn-spotlight inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 backdrop-blur-md hover:border-zinc-500 hover:text-zinc-50"
                      >
                        <Github className="h-4 w-4" />
                      </a>

                      <a
                        href={CONFIG.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseMove={handleSpotlightMove}
                        aria-label="LinkedIn Hamid Alfiansyah"
                        title="LinkedIn"
                        className="btn-interactive btn-spotlight inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 backdrop-blur-md hover:border-zinc-500 hover:text-zinc-50"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>

                      <a
                        href={`mailto:${CONFIG.email}`}
                        onMouseMove={handleSpotlightMove}
                        aria-label={`Email ${CONFIG.email}`}
                        title={CONFIG.email}
                        className="btn-interactive btn-spotlight inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 backdrop-blur-md hover:border-zinc-500 hover:text-zinc-50"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Section About */}
        <section
          id="about"
          className="scroll-mt-20 border-b border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <Reveal>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                    Full-Stack Web Developer
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    Saya adalah seorang Full-Stack Web Developer dengan pengalaman
                    satu tahun dalam pengembangan solusi perangkat lunak berbasis
                    web. Sebagai mahasiswa Ilmu Komputer Universitas Bina Bangsa
                    (2023-2027), fokus utama saya adalah merancang dan
                    mengimplementasikan sistem yang efisien, terukur, dan stabil
                    menggunakan <em>full-stack development</em>.
                  </p>
                </Reveal>
                <Reveal delay={150}>
                  <div className="mt-6 flex items-center gap-8">
                    <img
                      src={unibaLogo}
                      alt="Universitas Bina Bangsa"
                      title="Universitas Bina Bangsa"
                      className="h-24 w-auto object-contain grayscale opacity-70 transition-all duration-300 hover:scale-105 hover:grayscale-0 hover:opacity-100 hover:drop-shadow-[0_0_12px_rgba(234,179,8,0.35)]"
                    />
                    <img
                      src={googleDevLogo}
                      alt="Google Developer"
                      title="Google Developer"
                      className="h-20 w-auto object-contain grayscale opacity-70 transition-all duration-300 hover:scale-105 hover:grayscale-0 hover:opacity-100 hover:drop-shadow-[0_0_12px_rgba(66,133,244,0.35)]"
                    />
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-6">
                <Reveal delay={150}>
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6">
                    <h3 className="text-lg font-semibold text-zinc-50">
                      Tech Stack
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      Sebagai Full Stack Web Developer, spesialisasi saya ada
                      pada pengembangan sistem menggunakan TypeScript dengan
                      framework Next.js. Keahlian utama saya meliputi:
                    </p>

                    <dl className="mt-5 space-y-3 text-sm">
                      <div className="flex flex-col gap-1 border-t border-zinc-800/80 pt-3 sm:flex-row sm:gap-3">
                        <dt className="min-w-24 font-mono text-xs uppercase tracking-wider text-zinc-400">
                          Frontend
                        </dt>
                        <dd className="text-zinc-200">
                          Next.js, Tailwind CSS, shadcn/ui
                        </dd>
                      </div>
                      <div className="flex flex-col gap-1 border-t border-zinc-800/80 pt-3 sm:flex-row sm:gap-3">
                        <dt className="min-w-24 font-mono text-xs uppercase tracking-wider text-zinc-400">
                          Backend
                        </dt>
                        <dd className="text-zinc-200">
                          Next.js (Server Action / API Routes), Drizzle ORM,
                          Better Auth
                        </dd>
                      </div>
                      <div className="flex flex-col gap-1 border-t border-zinc-800/80 pt-3 sm:flex-row sm:gap-3">
                        <dt className="min-w-24 font-mono text-xs uppercase tracking-wider text-zinc-400">
                          Database
                        </dt>
                        <dd className="text-zinc-200">PostgreSQL</dd>
                      </div>
                      <div className="flex flex-col gap-1 border-t border-zinc-800/80 pt-3 sm:flex-row sm:gap-3">
                        <dt className="min-w-24 font-mono text-xs uppercase tracking-wider text-zinc-400">
                          Language
                        </dt>
                        <dd className="text-zinc-200">
                          TypeScript (Frontend &amp; Backend)
                        </dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Section B: Studi Kasus Proyek */}
        <section
          id="portofolio"
          className="scroll-mt-20 border-b border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <Reveal>
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                  Studi Kasus &amp; Project Saya
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Beberapa Project yang pernah saya kerjakan.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PROJECTS.map((project, index) => (
                <Reveal key={project.id} delay={index * 100} className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md transition-colors hover:border-zinc-600">
                    <div>
                      <ProjectMockup id={project.id} />

                      <div className="mt-5">
                        <span className="inline-block rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                          {project.tag}
                        </span>

                        <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-50">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                          {project.summary}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-zinc-300"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-500"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        onMouseMove={handleSpotlightMove}
                        className="btn-interactive btn-spotlight group mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs font-medium text-zinc-100 hover:border-zinc-500 hover:bg-zinc-900"
                      >
                        <span>Detail Studi Kasus</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section D: Alur Kerja */}
        <section
          id="alur-kerja"
          className="scroll-mt-20 border-b border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Alur Pengerjaan
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((step, index) => (
                <Reveal key={step.number} delay={index * 100} className="h-full">
                  <div className="h-full rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md transition-colors hover:border-zinc-600">
                    <span className="font-mono text-xs font-medium text-zinc-500">
                      {step.number}
                    </span>
                    <h3 className="mt-3 text-base font-semibold text-zinc-50">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section E: Contact */}
        <section
          id="contact"
          className="scroll-mt-20 border-b border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <Reveal>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Mari Terhubung &amp; Diskusikan Proyek Anda
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Punya ide website, sistem informasi, atau kebutuhan pengembangan
                aplikasi web? Hubungi saya melalui kanal di bawah ini.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Reveal delay={100}>
                <a
                  href={CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleSpotlightMove}
                  className="btn-interactive btn-spotlight flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md transition-colors hover:border-zinc-600"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        Instagram
                      </p>
                      <p className="font-mono text-xs text-zinc-400">
                        @{CONFIG.instagramUsername}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>
              </Reveal>

              <Reveal delay={150}>
                <a
                  href={CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleSpotlightMove}
                  className="btn-interactive btn-spotlight flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md transition-colors hover:border-zinc-600"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300">
                      <Github className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        GitHub
                      </p>
                      <p className="font-mono text-xs text-zinc-400">
                        @{CONFIG.githubUsername}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>
              </Reveal>

              <Reveal delay={200}>
                <a
                  href={CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleSpotlightMove}
                  className="btn-interactive btn-spotlight flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md transition-colors hover:border-zinc-600"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        LinkedIn
                      </p>
                      <p className="font-mono text-xs text-zinc-400">
                        Hamid Alfiansyah
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>
              </Reveal>

              <Reveal delay={250}>
                <a
                  href={`mailto:${CONFIG.email}`}
                  onMouseMove={handleSpotlightMove}
                  className="btn-interactive btn-spotlight flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md transition-colors hover:border-zinc-600"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-100">Email</p>
                      <p className="font-mono text-xs text-zinc-400">
                        {CONFIG.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 text-center text-xs text-zinc-500 sm:flex-row sm:px-6">
          <p>© 2026 Hamid Alfiansyah | Web Development.</p>
        </div>
      </footer>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                  {selectedProject.tag}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-3 text-xl font-semibold tracking-tight text-zinc-50"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail studi kasus"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Masalah Klien
                </h4>
                <p className="mt-1.5 leading-relaxed text-zinc-300">
                  {selectedProject.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Solusi Teknis
                </h4>
                <p className="mt-1.5 leading-relaxed text-zinc-300">
                  {selectedProject.solution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Fitur Utama
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.highlights.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-zinc-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Teknologi
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-zinc-800 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                onMouseMove={handleSpotlightMove}
                className="btn-interactive btn-spotlight rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-50"
              >
                Tutup
              </button>
              <a
                href={createWhatsAppLink(selectedProject.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive btn-primary-glow group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 hover:bg-zinc-200"
              >
                <MessageCircle className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                <span>Pesan Sistem Serupa via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
