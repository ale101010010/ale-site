import { useEffect, useState } from "react"

export default function App() {
  const [modal, setModal] = useState(null)
  const [galleryModal, setGalleryModal] = useState(null)
  const [formType, setFormType] = useState(null)
  const [loading, setLoading] = useState(true)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1300)
    return () => clearTimeout(timer)
  }, [])

  const whatsappNumber = "12263533023"

  const banners = [
    "/banners/banner1.png",
    "/banners/banner2.png",
    "/banners/banner3.png",
    "/banners/banner4.png",
    "/banners/banner5.png",
    "/banners/banner6.png",
    "/banners/banner7.png",
    "/banners/banner8.png",
    "/banners/banner9.png",
  ]

  const videos = [
    "https://res.cloudinary.com/docorxod3/video/upload/v1779353887/TRAMETIS_NOVO_a5ccuw.mp4",
    "https://res.cloudinary.com/docorxod3/video/upload/v1779354012/EGITO_V3_ukm4fa.mp4",
    "https://res.cloudinary.com/docorxod3/video/upload/v1779354066/JUNINHO011_zrojmw.mp4",
    "https://res.cloudinary.com/docorxod3/video/upload/v1779354126/CHAMADAO_iegc6t.mp4",
    "https://res.cloudinary.com/docorxod3/video/upload/v1779354148/NEGAO_ORIGINAL_PKS_azomnj.mp4",
    "https://res.cloudinary.com/docorxod3/video/upload/v1779354184/BARAO_V3_dzwcyl.mp4",
  ]

  const videoThumbs = videos

  const bannerItems = banners.map((src, index) => ({
    src,
    title: `BANNER ${index + 1}`,
  }))

  const videoItems = videos.map((src, index) => ({
    src,
    thumb: videoThumbs[index],
    title: `VÍDEO ${index + 1}`,
    duration: "1:00",
  }))

  function openOrder(type) {
    setFormType(type)
  }

  function sendWhatsApp(e) {
    e.preventDefault()

    const form = new FormData(e.target)

    const nome = form.get("nome") || ""
    const frase = form.get("frase") || ""
    const grupos = form.get("grupos") || ""
    const cores = form.get("cores") || ""
    const personagem = form.get("personagem") || ""
    const elementos = form.get("elementos") || ""
    const musica = form.get("musica") || ""

    const servico = formType === "video" ? "VÍDEO" : "BANNER"

    const mensagem = `🔥 NOVO PEDIDO ALE ORIGINAL

🎯 SERVIÇO:
${servico}

👤 NOME:
${nome}

💬 FRASE:
${frase}

👥 GRUPOS / EQUIPE:
${grupos}

🎨 CORES:
${cores}

🧠 PERSONAGEM:
${personagem}

⚡ ELEMENTOS:
${elementos}
${formType === "video" ? `
🎵 LINK DA MÚSICA:
${musica}
` : ""}
━━━━━━━━━━━━━━
Pedido enviado pelo site:
aleoriginal.store`

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensagem)}`
    window.open(url, "_blank")
  }

  return (
    <div className="site min-h-screen overflow-x-hidden bg-black text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600;700;800;900&display=swap');

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #000;
          font-family: Inter, sans-serif;
        }

        .display {
          font-family: Anton, sans-serif;
          letter-spacing: .035em;
        }

        .site {
          position: relative;
          isolation: isolate;
        }

        .site::before {
          content: "";
          position: fixed;
          inset: 0;
          z-index: -10;
          background:
            linear-gradient(180deg, rgba(0,0,0,.82), rgba(0,0,0,.94)),
            url("/imagens/cyber-bg.png");
          background-size: cover;
          background-position: center top;
          background-repeat: no-repeat;
          pointer-events: none;
        }

        .site::after {
          content: "";
          position: fixed;
          inset: 0;
          z-index: -9;
          pointer-events: none;
          background:
            radial-gradient(circle at 78% 12%, rgba(168,85,247,.26), transparent 30%),
            radial-gradient(circle at 16% 42%, rgba(217,70,239,.12), transparent 28%),
            linear-gradient(rgba(168,85,247,.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168,85,247,.04) 1px, transparent 1px);
          background-size: auto, auto, 42px 42px, 42px 42px;
        }

        .hero {
          position: relative;
          min-height: 710px;
          overflow: hidden;
          border-bottom: 1px solid rgba(217,70,239,.18);
          background:
            linear-gradient(90deg, rgba(0,0,0,.98) 0%, rgba(0,0,0,.92) 24%, rgba(0,0,0,.50) 48%, rgba(0,0,0,.88) 100%),
            linear-gradient(180deg, rgba(0,0,0,.18) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,.92) 100%),
            url("/imagens/cyber-bg.png");
          background-size: cover;
          background-position: center top;
          background-repeat: no-repeat;
        }

        .hero::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            radial-gradient(circle at 72% 18%, rgba(217,70,239,.26), transparent 26%),
            radial-gradient(circle at 84% 58%, rgba(168,85,247,.16), transparent 32%),
            linear-gradient(rgba(168,85,247,.032) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168,85,247,.032) 1px, transparent 1px);
          background-size: auto, auto, 42px 42px, 42px 42px;
        }

        .hero-art {
          position: absolute;
          right: 0;
          top: 0;
          width: 58%;
          height: 100%;
          z-index: 2;
          overflow: hidden;
          pointer-events: none;
        }

        .hero-art img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: right center;
          transform: scale(0.92);
          opacity: .88;
          filter: saturate(1.14) contrast(1.09) brightness(.94);
        }

        .hero-art::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
          background:
            linear-gradient(90deg, #000 0%, rgba(0,0,0,.98) 14%, rgba(0,0,0,.70) 30%, rgba(0,0,0,.18) 45%, rgba(0,0,0,0) 62%),
            linear-gradient(270deg, #000 0%, rgba(0,0,0,.88) 8%, rgba(0,0,0,.35) 20%, rgba(0,0,0,0) 36%),
            linear-gradient(180deg, #000 0%, rgba(0,0,0,.30) 12%, rgba(0,0,0,0) 35%, rgba(0,0,0,.92) 88%, #000 100%);
        }

        .hero-art::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
          background:
            radial-gradient(circle at 58% 28%, rgba(217,70,239,.24), transparent 25%),
            radial-gradient(circle at 80% 62%, rgba(168,85,247,.16), transparent 30%);
          mix-blend-mode: screen;
        }

        .metal {
          background: linear-gradient(180deg, #ffffff 0%, #f5f5f5 42%, #9ca3af 72%, #ffffff 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 0 18px rgba(255,255,255,.12);
        }

        .purple-title {
          background: linear-gradient(180deg, #f0abfc 0%, #c026d3 30%, #7e22ce 65%, #4c1d95 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 18px rgba(168,85,247,.55));
        }

        .line-glow {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(217,70,239,.95), transparent);
          box-shadow: 0 0 14px rgba(217,70,239,.75);
        }

        .hero-button {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(circle at 18% 50%, rgba(236,72,153,.18), transparent 40%),
            rgba(8,0,16,.76);
          border: 1px solid rgba(236,72,153,.9);
          box-shadow:
            0 0 18px rgba(236,72,153,.55),
            0 0 44px rgba(236,72,153,.22),
            inset 0 0 22px rgba(236,72,153,.10);
        }

        .hero-button.purple {
          background:
            radial-gradient(circle at 18% 50%, rgba(168,85,247,.18), transparent 40%),
            rgba(8,0,16,.76);
          border-color: rgba(168,85,247,.95);
          box-shadow:
            0 0 18px rgba(168,85,247,.62),
            0 0 44px rgba(168,85,247,.24),
            inset 0 0 22px rgba(168,85,247,.11);
        }

        .hero-button::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 0%, rgba(255,255,255,.14) 45%, transparent 58%);
          transform: translateX(-140%);
          transition: transform .75s ease;
        }

        .hero-button:hover::before {
          transform: translateX(140%);
        }

        .portfolio-card {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(217,70,239,.74);
          background: #050006;
          box-shadow:
            0 0 18px rgba(217,70,239,.22),
            inset 0 0 18px rgba(217,70,239,.06);
        }

        .portfolio-card::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(180deg, transparent 46%, rgba(0,0,0,.82) 100%),
            radial-gradient(circle at 50% 0%, rgba(217,70,239,.16), transparent 46%);
          opacity: .55;
        }

        .portfolio-card:hover {
          transform: translateY(-5px) scale(1.015);
          box-shadow:
            0 0 34px rgba(217,70,239,.44),
            0 0 70px rgba(126,34,206,.23);
        }

        .panel {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(circle at 15% 12%, rgba(217,70,239,.17), transparent 32%),
            radial-gradient(circle at 90% 90%, rgba(126,34,206,.17), transparent 36%),
            rgba(3,0,9,.82);
          border: 1px solid rgba(217,70,239,.68);
          box-shadow:
            0 0 34px rgba(217,70,239,.22),
            inset 0 0 48px rgba(126,34,206,.12);
        }

        .panel::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(168,85,247,.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168,85,247,.055) 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: .65;
          pointer-events: none;
        }

        input, textarea, select {
          outline: none;
        }


        @media (max-width: 1024px) {
          .hero {
            min-height: auto;
          }

          .hero-art {
            inset: 0;
            right: 0;
            width: 100%;
            opacity: .28;
          }

          .hero-art img {
            width: 100%;
            object-fit: cover;
            object-position: center;
            transform: none;
          }
        }


        @media (max-width: 1024px) {
          header .mx-auto {
            height: 82px;
          }

          .hero {
            min-height: auto;
          }

          .hero::before {
            opacity: .58;
            background:
              linear-gradient(90deg, rgba(0,0,0,.95), rgba(0,0,0,.74)),
              linear-gradient(180deg, rgba(0,0,0,.18), rgba(0,0,0,.92)),
              url("/imagens/hero-ale.png");
            background-size: cover;
            background-position: center;
          }
        }

        @media (max-width: 640px) {
          header .mx-auto {
            height: 76px;
            padding-left: 18px;
            padding-right: 18px;
          }

          header img {
            width: 125px !important;
          }

          .hero {
            text-align: left;
          }

          .hero > div {
            padding-top: 34px;
            padding-bottom: 44px;
          }

          .hero h1 {
            font-size: 54px !important;
            line-height: .88 !important;
          }

          .hero p {
            font-size: 15px;
            line-height: 26px;
          }

          .hero .grid.grid-cols-4 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .hero .grid.grid-cols-4 > div {
            border-right: 0;
            border: 1px solid rgba(217,70,239,.25);
            border-radius: 14px;
            padding: 12px 8px;
            background: rgba(0,0,0,.35);
          }

          .hero .grid.sm\\:grid-cols-2 {
            grid-template-columns: 1fr;
          }

          .hero-button {
            width: 100%;
          }

          section[id="portfolio"] h2,
          section h2.display {
            font-size: 26px !important;
          }

          .portfolio-card {
            border-radius: 14px;
          }

          #como-funciona .grid {
            grid-template-columns: 1fr !important;
          }

          #como-funciona .hidden {
            display: none !important;
          }

          #como-funciona .text-center {
            border: 1px solid rgba(217,70,239,.25);
            border-radius: 16px;
            padding: 16px 10px;
            background: rgba(0,0,0,.38);
          }

          #pedido .grid {
            grid-template-columns: 1fr !important;
          }

          #pedido h2 {
            text-align: center;
          }

          #pedido p {
            text-align: center;
          }

          #pedido .hero-button {
            min-height: 118px;
          }

          #pedido .hero-button span:first-child {
            height: 64px;
            width: 64px;
          }

          .fixed.inset-0 .grid:not(.gallery-safe-grid) {
            grid-template-columns: 1fr !important;
          }

          input,
          textarea,
          select {
            font-size: 16px !important;
          }
        }


        .loading-screen {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            radial-gradient(circle at 50% 42%, rgba(217,70,239,.22), transparent 36%),
            #000;
          transition: opacity .6s ease, visibility .6s ease;
        }

        .loading-screen.hide {
          opacity: 0;
          visibility: hidden;
        }

        .loading-logo {
          animation: loadingPulse 1.3s ease-in-out infinite;
        }

        @keyframes loadingPulse {
          0%, 100% {
            filter: drop-shadow(0 0 16px rgba(217,70,239,.55));
            transform: scale(1);
          }
          50% {
            filter: drop-shadow(0 0 38px rgba(217,70,239,.95));
            transform: scale(1.04);
          }
        }

        .particles {
          position: fixed;
          inset: 0;
          z-index: -8;
          pointer-events: none;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 999px;
          background: rgba(217,70,239,.78);
          box-shadow: 0 0 16px rgba(217,70,239,.9);
          animation: floatParticle var(--time) linear infinite;
          left: var(--x);
          top: 110%;
          opacity: var(--opacity);
        }

        @keyframes floatParticle {
          from {
            transform: translateY(0) translateX(0);
          }
          to {
            transform: translateY(-125vh) translateX(var(--drift));
          }
        }

        .hero::after {
          animation: heroGlow 4.5s ease-in-out infinite;
        }

        @keyframes heroGlow {
          0%, 100% {
            opacity: .85;
          }
          50% {
            opacity: 1;
          }
        }

        .hero img,
        .hero::before {
          animation: heroBreath 7s ease-in-out infinite;
        }

        @keyframes heroBreath {
          0%, 100% {
            filter: saturate(1.05) contrast(1.02);
          }
          50% {
            filter: saturate(1.18) contrast(1.08);
          }
        }

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          animation: revealUp .8s ease forwards;
        }

        .reveal-delay-1 {
          animation-delay: .12s;
        }

        .reveal-delay-2 {
          animation-delay: .24s;
        }

        .reveal-delay-3 {
          animation-delay: .36s;
        }

        @keyframes revealUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-panel {
          position: fixed;
          inset: 0;
          z-index: 90;
          background: rgba(0,0,0,.88);
          backdrop-filter: blur(14px);
        }

        .mobile-menu-card {
          background:
            radial-gradient(circle at 30% 0%, rgba(217,70,239,.20), transparent 40%),
            rgba(4,0,10,.96);
          border: 1px solid rgba(217,70,239,.65);
          box-shadow: 0 0 45px rgba(217,70,239,.25);
        }

        .video-preview {
          position: absolute;
          inset: 0;
          z-index: 1;
          height: 100%;
          width: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity .35s ease, transform .7s ease;
          transform: scale(1.03);
        }

        .group:hover .video-preview {
          opacity: 1;
          transform: scale(1.1);
        }

        .group:hover .video-thumb {
          opacity: 0;
        }


        .shine-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          width: 42%;
          background: linear-gradient(110deg, transparent, rgba(255,255,255,.45), transparent);
          transform: translateX(-160%) skewX(-18deg);
          animation: shineMove 2.9s ease-in-out infinite;
        }

        @keyframes shineMove {
          0%, 42% {
            transform: translateX(-160%) skewX(-18deg);
          }
          65%, 100% {
            transform: translateX(330%) skewX(-18deg);
          }
        }


        @media (max-width: 640px) {
          .particle:nth-child(n+13) {
            display: none;
          }

          .loading-screen {
            background: #000;
          }

          .video-preview {
            display: none;
          }
        }


        @media (hover: none), (pointer: coarse) {
          .video-preview {
            display: none !important;
          }

          .video-thumb {
            opacity: 1 !important;
          }
        }

        .modal-video-player {
          width: min(95vw, 520px);
          max-height: 88vh;
          aspect-ratio: 1 / 1;
          object-fit: contain;
          background: #000;
        }

        @media (max-width: 640px) {
          .modal-video-player {
            width: 92vw;
            max-height: 78vh;
          }
        }


        .safe-modal {
          position: fixed;
          inset: 0;
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow-y: auto;
          background: rgba(0,0,0,.96);
          padding: 18px;
          backdrop-filter: blur(10px);
          touch-action: auto;
        }

        .safe-modal-content {
          position: relative;
          z-index: 2;
          max-width: 96vw;
          max-height: 88dvh;
          touch-action: pinch-zoom pan-x pan-y;
        }

        .safe-modal-image {
          display: block;
          width: auto;
          height: auto;
          max-width: 96vw;
          max-height: 82dvh;
          object-fit: contain;
          border-radius: 18px;
          border: 1px solid rgba(217,70,239,.85);
          box-shadow: 0 0 55px rgba(217,70,239,.45);
          background: #000;
        }

        .safe-modal-video {
          display: block;
          width: min(94vw, 560px);
          max-height: 78dvh;
          object-fit: contain;
          border-radius: 18px;
          border: 1px solid rgba(217,70,239,.85);
          box-shadow: 0 0 55px rgba(217,70,239,.45);
          background: #000;
        }

        .safe-close {
          position: fixed;
          top: 14px;
          right: 14px;
          z-index: 10000;
          display: flex;
          height: 50px;
          width: 50px;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          border: 1px solid rgba(217,70,239,.75);
          background: rgba(0,0,0,.82);
          color: white;
          font-size: 34px;
          font-weight: 900;
          line-height: 1;
          box-shadow: 0 0 24px rgba(217,70,239,.45);
        }

        .gallery-safe {
          position: fixed;
          inset: 0;
          z-index: 9997;
          overflow-y: auto;
          background: rgba(0,0,0,.96);
          padding: 16px;
          backdrop-filter: blur(10px);
          -webkit-overflow-scrolling: touch;
        }

        .gallery-safe-card {
          margin-inline: auto;
          width: min(1120px, 100%);
          border-radius: 22px;
          border: 1px solid rgba(217,70,239,.68);
          background: rgba(5,0,8,.96);
          padding: 16px;
          box-shadow: 0 0 55px rgba(217,70,239,.28);
        }

        .gallery-safe-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        @media (min-width: 768px) {
          .gallery-safe-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .gallery-safe-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        @media (hover: none), (pointer: coarse) {
          .video-preview {
            display: none !important;
          }

          .video-thumb {
            opacity: 1 !important;
          }

          button,
          a,
          input,
          textarea,
          select {
            touch-action: manipulation;
          }
        }

        @media (max-width: 640px) {
          .safe-modal {
            padding: 12px;
            align-items: center;
          }

          .safe-modal-image {
            max-width: 94vw;
            max-height: 76dvh;
          }

          .safe-modal-video {
            width: 94vw;
            max-height: 70dvh;
          }

          .gallery-safe {
            padding: 12px;
          }

          .gallery-safe-card {
            border-radius: 18px;
            padding: 14px;
          }

          .gallery-safe-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px;
          }
        }

      `}</style>


      <div className={`loading-screen ${loading ? "" : "hide"}`}>
        <div className="text-center">
          <img
            src="/imagens/logo-ale.png"
            className="loading-logo mx-auto w-[190px]"
            alt="ALE ORIGINAL"
          />
          <p className="mt-5 text-xs font-black uppercase tracking-[6px] text-fuchsia-300">
            Carregando experiência
          </p>
        </div>
      </div>

      <div className="particles">
        {Array.from({ length: 28 }).map((_, index) => (
          <span
            key={index}
            className="particle"
            style={{
              "--x": `${(index * 37) % 100}%`,
              "--time": `${8 + (index % 7)}s`,
              "--drift": `${index % 2 === 0 ? 45 : -45}px`,
              "--opacity": `${0.25 + (index % 5) * 0.12}`,
              animationDelay: `${index * 0.42}s`,
            }}
          />
        ))}
      </div>

      <header className="sticky top-0 z-50 border-b border-fuchsia-500/35 bg-black/88 backdrop-blur-xl">
        <div className="mx-auto flex h-[88px] max-w-[1260px] items-center justify-between px-6 sm:px-8">
          <a href="#">
            <img src="/imagens/logo-ale.png" className="w-[155px] drop-shadow-[0_0_18px_rgba(217,70,239,.65)]" alt="ALE ORIGINAL" />
          </a>

          <nav className="hidden items-center gap-10 text-sm font-black uppercase lg:flex">
            <a href="#" className="border-b-2 border-fuchsia-500 pb-2 text-fuchsia-300">Início</a>
            <a href="#portfolio" className="transition hover:text-fuchsia-300">Portfólio</a>
            <a href="#como-funciona" className="transition hover:text-fuchsia-300">Como funciona</a>
            <a href="#pedido" className="transition hover:text-fuchsia-300">Fazer pedido</a>
          </nav>

          <a
            href={`https://wa.me/${whatsappNumber}?text=Olá%20ALE%20ORIGINAL,%20quero%20fazer%20um%20pedido.`}
            target="_blank"
            rel="noreferrer"
            className="shine-btn relative hidden items-center justify-center gap-3 overflow-hidden rounded-full border-2 border-fuchsia-200/80 bg-gradient-to-b from-fuchsia-400 via-purple-700 to-purple-950 px-9 py-4 text-sm font-black uppercase tracking-wide text-white shadow-[0_0_30px_rgba(168,85,247,.85),inset_0_2px_10px_rgba(255,255,255,.22)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_55px_rgba(168,85,247,1),inset_0_2px_14px_rgba(255,255,255,.28)] sm:inline-flex"
          >
            <span className="relative z-10 flex h-5 w-5 items-center justify-center text-white drop-shadow-[0_0_8px_rgba(255,255,255,.85)]">
              <WhatsIcon />
            </span>
            <span className="relative z-10">CHAMAR NO WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenu(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-fuchsia-500/70 bg-black/75 text-2xl font-black text-fuchsia-300 shadow-[0_0_20px_rgba(217,70,239,.35)] lg:hidden"
            aria-label="Abrir menu"
          >
            ☰
          </button>

        </div>
      </header>


      {mobileMenu && (
        <div className="mobile-panel lg:hidden">
          <div className="mobile-menu-card mx-5 mt-6 rounded-3xl p-6">
            <div className="mb-8 flex items-center justify-between">
              <img src="/imagens/logo-ale.png" className="w-[140px]" alt="ALE ORIGINAL" />

              <button
                type="button"
                onClick={() => setMobileMenu(false)}
                className="text-4xl font-black text-white"
                aria-label="Fechar menu"
              >
                ×
              </button>
            </div>

            <nav className="grid gap-4 text-lg font-black uppercase">
              <a onClick={() => setMobileMenu(false)} href="#" className="rounded-2xl border border-fuchsia-500/40 bg-black/45 px-5 py-4">
                Início
              </a>
              <a onClick={() => setMobileMenu(false)} href="#portfolio" className="rounded-2xl border border-fuchsia-500/40 bg-black/45 px-5 py-4">
                Portfólio
              </a>
              <a onClick={() => setMobileMenu(false)} href="#como-funciona" className="rounded-2xl border border-fuchsia-500/40 bg-black/45 px-5 py-4">
                Como funciona
              </a>
              <a onClick={() => setMobileMenu(false)} href="#pedido" className="rounded-2xl border border-fuchsia-500/40 bg-black/45 px-5 py-4">
                Fazer pedido
              </a>
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileMenu(false)
                openOrder("image")
              }}
              className="mt-6 w-full rounded-2xl bg-fuchsia-600 px-5 py-4 font-black uppercase shadow-[0_0_30px_rgba(217,70,239,.45)]"
            >
              Fazer pedido agora
            </button>
          </div>
        </div>
      )}

      <main>
        <section className="hero">
          <div className="hero-art"><img src="/imagens/hero-ale.png" alt="" /></div>
          <div className="relative z-20 mx-auto max-w-[1260px] px-6 pt-14 sm:px-8">
            <div className="reveal max-w-[560px] pb-12 pt-6">
              <p className="mb-5 text-sm font-black uppercase tracking-[5px] text-fuchsia-300 drop-shadow-[0_0_12px_rgba(217,70,239,.95)]">
                Artes e vídeos profissionais
              </p>

              <h1 className="display text-[68px] uppercase leading-[.88] sm:text-[86px] lg:text-[92px]">
                <span className="metal block">Perfis, banners</span>
                <span className="metal block">e vídeos que</span>
                <span className="purple-title block">chamam atenção.</span>
              </h1>

              <p className="mt-6 max-w-[520px] text-lg font-semibold leading-8 text-zinc-200">
                Visuais personalizados pra WhatsApp, status e identidade visual.
              </p>

              <div className="mt-9 grid grid-cols-4 gap-4 text-center">
                <Feature type="rocket" title1="Entrega" title2="rápida" />
                <Feature type="image" title1="Artes 100%" title2="personalizadas" />
                <Feature type="headset" title1="Atendimento" title2="via WhatsApp" />
                <Feature type="shield" title1="Qualidade" title2="profissional" />
              </div>

              <div className="mt-9">
                <div className="mb-4 flex items-center gap-4">
                  <p className="text-sm font-black uppercase tracking-[2px] text-zinc-100">
                    Escolha o que você precisa:
                  </p>
                  <span className="h-px w-20 bg-fuchsia-500 shadow-[0_0_14px_rgba(217,70,239,.8)]" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <HeroChoice type="image" title="Pedir banner" text="Ficha rápida para banner" onClick={() => openOrder("image")} />
                  <HeroChoice type="video" title="Pedir vídeo" text="Ficha rápida para vídeo" pink onClick={() => openOrder("video")} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <PortfolioSection
          id="portfolio"
          titleLeft="Imagens"
          titleRight="Banners"
          action="Ver todos"
          onViewAll={() => setGalleryModal("banners")}
          items={banners}
          render={(src, index) => (
            <button
              key={src}
              onClick={() => setModal({ type: "image", src })}
              className="portfolio-card group aspect-[1.16/1] rounded-lg transition duration-500"
            >
              <img src={src} alt={`Banner ${index + 1}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            </button>
          )}
        />

        <PortfolioSection
          titleLeft="Vídeos"
          titleRight="Motion"
          action="Ver todos"
          onViewAll={() => setGalleryModal("videos")}
          items={videos}
          render={(src, index) => (
            <button
              key={src}
              onClick={() => setModal({ type: "video", src, poster: videoThumbs[index] })}
              className="portfolio-card group aspect-square rounded-lg transition duration-500"
            >
              <img src={videoThumbs[index]} alt={`Vídeo ${index + 1}`} className="video-thumb h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
              <video
                src={src}
                muted
                loop
                playsInline
                preload="metadata"
                className="video-preview"
                onMouseEnter={(e) => {
                  if (window.matchMedia("(hover: hover)").matches) {
                    e.currentTarget.play().catch(() => {})
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.pause()
                  e.currentTarget.currentTime = 0
                }}
              />
              <span className="absolute inset-0 z-10 bg-gradient-to-t from-black/78 via-transparent to-black/10" />
              <span className="absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-fuchsia-200 bg-fuchsia-500/25 text-2xl text-white shadow-[0_0_35px_rgba(217,70,239,.95)] transition duration-500 group-hover:scale-110">
                ▶
              </span>
              <span className="absolute bottom-4 left-4 z-20 text-left text-xs font-black uppercase leading-5 text-white">
                VÍDEO {index + 1}
              </span>
              <span className="absolute bottom-4 right-4 z-20 text-xs font-bold text-zinc-300">
                1:00
              </span>
            </button>
          )}
        />

        <section id="como-funciona" className="reveal reveal-delay-2 mx-auto max-w-[1260px] px-6 py-8 sm:px-8">
          <div className="relative overflow-hidden rounded-xl border border-fuchsia-500/75 bg-black/58 px-6 py-5 shadow-[0_0_32px_rgba(217,70,239,.22),inset_0_0_35px_rgba(126,34,206,.10)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(217,70,239,.10),transparent_62%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(168,85,247,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,.035)_1px,transparent_1px)] bg-[size:32px_32px]" />

            <div className="relative z-10">
              <div className="mb-5 flex items-center gap-4">
                <h2 className="display shrink-0 text-[24px] uppercase leading-none sm:text-[28px]">
                  Como funciona
                </h2>
                <span className="line-glow flex-1" />
              </div>

              <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
                <Step number="1" icon="image" title="Escolha" text="Banner ou Vídeo" />
                <StepArrow />
                <Step number="2" icon="form" title="Preencha a ficha" text="Conte o que precisa" />
                <StepArrow />
                <Step number="3" icon="whats" title="Envio automático" text="A ficha chega pronta no WhatsApp" />
                <StepArrow />
                <Step number="4" icon="check" title="Aprovação e entrega" text="Você aprova e recebe sua arte ou vídeo" />
              </div>
            </div>
          </div>
        </section>

        <section id="pedido" className="reveal reveal-delay-3 mx-auto max-w-[1260px] px-6 py-6 sm:px-8">
          <div className="panel rounded-2xl p-7">
            <div className="relative z-10 grid gap-7 lg:grid-cols-[280px_1fr] lg:items-center">
              <div>
                <h2 className="display text-4xl uppercase leading-none sm:text-5xl">Faça seu pedido</h2>
                <p className="mt-4 text-sm font-semibold leading-7 text-zinc-300">
                  Escolha o serviço, preencha a ficha e envie direto para o WhatsApp.
                </p>
              </div>

              <div>
                <div className="grid gap-3 text-center text-xs font-black uppercase text-zinc-400 sm:grid-cols-3">
                  <div className="rounded-full border border-fuchsia-400 bg-fuchsia-600/35 px-4 py-3 text-white shadow-[0_0_26px_rgba(217,70,239,.45)]">1. Serviço</div>
                  <div className="rounded-full border border-purple-700 bg-black/60 px-4 py-3">2. Detalhes</div>
                  <div className="rounded-full border border-purple-700 bg-black/60 px-4 py-3">3. Contato</div>
                </div>

                <h3 className="mt-6 text-center text-sm font-black uppercase tracking-[4px] text-zinc-200">
                  Escolha o serviço
                </h3>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <PedidoOption type="image" title="Banner" text="Artes para posts, promoções, flyers, eventos e mais." onClick={() => openOrder("image")} />
                  <PedidoOption type="video" title="Vídeo" text="Vídeos animados, motion, reels e conteúdos." pink onClick={() => openOrder("video")} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="mx-auto max-w-[1260px] px-6 py-8 sm:px-8">
        <div className="flex flex-col items-center justify-center gap-4 border-t border-fuchsia-500/30 pt-8 text-center sm:flex-row sm:gap-6">
          <img
            src="/imagens/logo-ale.png"
            className="w-[150px] drop-shadow-[0_0_18px_rgba(217,70,239,.55)]"
            alt="ALE ORIGINAL"
          />

          <p className="text-sm font-black uppercase tracking-[3px] text-zinc-300">
            SITE FEITO POR ALE ORIGINAL 2026
          </p>
        </div>
      </footer>


      {galleryModal && (
        <GalleryModal
          type={galleryModal}
          banners={bannerItems}
          videos={videoItems}
          setGalleryModal={setGalleryModal}
          setModal={setModal}
        />
      )}

      {modal && (
        <div
          className="safe-modal"
          onClick={() => setModal(null)}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setModal(null)
            }}
            className="safe-close"
            aria-label="Fechar visualização"
          >
            ×
          </button>

          {modal.type === "image" && (
            <div
              className="safe-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={modal.src}
                className="safe-modal-image"
                alt="Banner ampliado"
              />
            </div>
          )}

          {modal.type === "video" && (
            <div
              className="safe-modal-content text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={modal.src}
                poster={modal.poster}
                controls
                playsInline
                preload="metadata"
                className="safe-modal-video"
              >
                Seu navegador não conseguiu carregar este vídeo.
              </video>

              <p className="mt-3 text-xs font-bold uppercase tracking-[2px] text-fuchsia-300 sm:hidden">
                Toque no play para assistir
              </p>
            </div>
          )}
        </div>
      )}

      {formType && (
        <FormModal formType={formType} setFormType={setFormType} sendWhatsApp={sendWhatsApp} />
      )}
    </div>
  )
}

function PortfolioSection({ id, titleLeft, titleRight, action, onViewAll, items, render }) {
  return (
    <section id={id} className="reveal reveal-delay-1 mx-auto max-w-[1260px] px-6 py-5 sm:px-8">
      <div className="mb-5 flex items-center gap-4">
        <h2 className="display shrink-0 text-3xl uppercase tracking-wide">
          {titleLeft} <span className="text-fuchsia-500">/</span> {titleRight}
        </h2>
        <span className="line-glow flex-1" />
        <button
          type="button"
          onClick={onViewAll}
          className="shrink-0 text-sm font-black uppercase text-fuchsia-400 transition hover:text-fuchsia-200"
        >
          {action} →
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {items.slice(0, 5).map(render)}
      </div>
    </section>
  )
}


function GalleryModal({ type, banners, videos, setGalleryModal, setModal }) {
  const isVideo = type === "videos"
  const items = isVideo ? videos : banners

  return (
    <div className="gallery-safe">
      <button
        type="button"
        onClick={() => setGalleryModal(null)}
        className="safe-close"
        aria-label="Fechar galeria"
      >
        ×
      </button>

      <div className="gallery-safe-card">
        <div className="mb-6 pr-14">
          <p className="text-xs font-black uppercase tracking-[5px] text-fuchsia-300">
            ALE ORIGINAL
          </p>

          <h2 className="display mt-2 text-3xl uppercase leading-none sm:text-5xl">
            {isVideo ? "Todos os vídeos" : "Todos os banners"}
          </h2>

          <div className="mt-4 h-px w-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-transparent shadow-[0_0_18px_rgba(217,70,239,.8)]" />
        </div>

        <div className="gallery-safe-grid">
          {items.map((item, index) => {
            if (isVideo) {
              return (
                <button
                  type="button"
                  key={item.src}
                  onClick={() => {
                    setGalleryModal(null)
                    setModal({ type: "video", src: item.src, poster: item.thumb })
                  }}
                  className="portfolio-card group relative aspect-square rounded-xl transition duration-500"
                >
                  <img
                    src={item.thumb}
                    alt={item.title}
                    className="video-thumb h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                  />

                  <video
                    src={item.src}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="video-preview"
                    onMouseEnter={(e) => {
                      if (window.matchMedia("(hover: hover)").matches) {
                        e.currentTarget.play().catch(() => {})
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.pause()
                      e.currentTarget.currentTime = 0
                    }}
                  />

                  <span className="absolute inset-0 z-10 bg-gradient-to-t from-black/82 via-transparent to-black/10" />

                  <span className="absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-fuchsia-200 bg-fuchsia-500/25 text-xl text-white shadow-[0_0_35px_rgba(217,70,239,.95)] transition duration-500 group-hover:scale-110 sm:h-16 sm:w-16 sm:text-2xl">
                    ▶
                  </span>

                  <span className="absolute bottom-3 left-3 z-20 text-left text-[10px] font-black uppercase leading-4 text-white sm:bottom-4 sm:left-4 sm:text-xs">
                    {item.title}
                  </span>

                  <span className="absolute bottom-3 right-3 z-20 text-[10px] font-bold text-zinc-300 sm:bottom-4 sm:right-4 sm:text-xs">
                    {item.duration}
                  </span>
                </button>
              )
            }

            return (
              <button
                type="button"
                key={item.src}
                onClick={() => {
                  setGalleryModal(null)
                  setModal({ type: "image", src: item.src })
                }}
                className="portfolio-card group relative aspect-[1.16/1] rounded-xl transition duration-500"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute bottom-3 left-3 z-20 text-left text-[10px] font-black uppercase leading-4 text-white drop-shadow-[0_0_10px_rgba(0,0,0,.9)] sm:bottom-4 sm:left-4 sm:text-xs">
                  {item.title}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}


function Feature({ type, title1, title2 }) {
  return (
    <div className="border-r border-fuchsia-500/35 last:border-r-0">
      <div className="mb-2 flex h-11 items-center justify-center text-fuchsia-400 drop-shadow-[0_0_16px_rgba(217,70,239,.85)]">
        <Icon type={type} />
      </div>
      <p className="text-[11px] font-black uppercase leading-4">
        {title1}
        <br />
        {title2}
      </p>
    </div>
  )
}

function HeroChoice({ type, title, text, onClick, pink = false }) {
  return (
    <button
      onClick={onClick}
      className={`hero-button group flex h-[72px] items-center justify-between rounded-[10px] px-4 text-left transition duration-500 hover:-translate-y-1 hover:scale-[1.015] sm:h-[76px] sm:px-5 ${pink ? "" : "purple"}`}
    >
      <div className="relative z-10 flex items-center gap-4">
        <span className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[8px] border bg-black/35 ${
          pink ? "border-fuchsia-300 text-fuchsia-200" : "border-purple-300 text-purple-200"
        }`}>
          <Icon type={type} />
        </span>

        <span>
          <b className="display block text-[20px] uppercase leading-none tracking-wide sm:text-[22px]">
            {title}
          </b>
          <small className="mt-1 block text-[11px] font-semibold leading-none text-zinc-300">
            {text}
          </small>
        </span>
      </div>

      <span className={`relative z-10 text-[28px] leading-none transition group-hover:translate-x-1 ${
        pink ? "text-fuchsia-200" : "text-purple-200"
      }`}>
        →
      </span>
    </button>
  )
}

function Step({ number, icon, title, text }) {
  return (
    <div className="text-center">
      <div className="mb-3 flex items-center justify-center">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-fuchsia-400 bg-purple-950/90 text-xl font-black text-white shadow-[0_0_26px_rgba(217,70,239,.75)]">
          {number}
        </span>
      </div>

      <h3 className="text-[12px] font-black uppercase leading-4 text-white sm:text-[13px]">{title}</h3>
      <p className="mx-auto mt-1 max-w-[180px] text-[11px] leading-4 text-zinc-400 sm:text-xs">{text}</p>
    </div>
  )
}

function StepArrow() {
  return (
    <div className="hidden items-center justify-center text-3xl text-fuchsia-500 drop-shadow-[0_0_14px_rgba(217,70,239,.9)] md:flex">
      →
    </div>
  )
}

function PedidoOption({ type, title, text, onClick, pink = false }) {
  return (
    <button
      onClick={onClick}
      className={`hero-button group flex items-center gap-5 rounded-xl p-5 text-left transition duration-500 hover:-translate-y-1 hover:scale-[1.01] ${pink ? "" : "purple"}`}
    >
      <span className={`relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border bg-black/35 ${
        pink ? "border-fuchsia-300 text-fuchsia-200" : "border-purple-300 text-purple-200"
      }`}>
        <Icon type={type} />
      </span>

      <span className="relative z-10">
        <b className={`display block text-3xl uppercase ${pink ? "text-fuchsia-300" : "text-purple-300"}`}>
          {title}
        </b>
        <small className="mt-1 block text-sm leading-6 text-zinc-300">{text}</small>
      </span>
    </button>
  )
}

function Icon({ type }) {
  const common = "h-7 w-7 stroke-current"

  if (type === "image") {
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.7">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8" cy="10" r="1.5" />
        <path d="M4 17l5-5 4 4 3-3 4 4" />
      </svg>
    )
  }

  if (type === "video") {
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9" />
        <path d="M10 8l6 4-6 4z" />
      </svg>
    )
  }

  if (type === "rocket") {
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.8">
        <path d="M13 3L4 14h6l-1 7 9-11h-6l1-7z" />
      </svg>
    )
  }

  if (type === "headset") {
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.7">
        <path d="M4 12a8 8 0 0116 0" />
        <path d="M4 12v4a2 2 0 002 2h1v-7H6a2 2 0 00-2 2z" />
        <path d="M20 12v4a2 2 0 01-2 2h-1v-7h1a2 2 0 012 2z" />
      </svg>
    )
  }

  if (type === "shield") {
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.7">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-5" />
      </svg>
    )
  }

  if (type === "form") {
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.7">
        <path d="M7 3h8l4 4v14H7z" />
        <path d="M15 3v5h5" />
        <path d="M10 13h6M10 17h6" />
      </svg>
    )
  }

  if (type === "whats") {
    return (
      <svg className="h-6 w-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.8">
        <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.7-1.1A9 9 0 1012 3z" />
        <path d="M9 8c.5 3 2 5 5 6l1.5-1.5" />
      </svg>
    )
  }

  if (type === "check") {
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.9">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12l3 3 5-6" />
      </svg>
    )
  }

  return (
    <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth="1.7">
      <path d="M6 4h12l4 6-10 11L2 10z" />
    </svg>
  )
}


function WhatsIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full fill-current" aria-hidden="true">
      <path d="M16.02 3.2C8.96 3.2 3.2 8.73 3.2 15.55c0 2.2.62 4.34 1.78 6.2L3.3 28.8l7.22-1.62a13.2 13.2 0 0 0 5.5 1.2c7.07 0 12.78-5.53 12.78-12.38S23.09 3.2 16.02 3.2Zm0 22.9c-1.75 0-3.46-.45-4.96-1.3l-.36-.2-4.26.96.98-4.1-.25-.39a10.05 10.05 0 0 1-1.6-5.52c0-5.56 4.7-10.08 10.45-10.08 5.77 0 10.46 4.52 10.46 10.08 0 5.78-4.58 10.55-10.46 10.55Z" />
      <path d="M21.86 18.78c-.32-.16-1.9-.92-2.2-1.02-.3-.1-.52-.16-.74.16-.22.32-.85 1.02-1.04 1.24-.2.22-.38.24-.7.08-.32-.16-1.35-.48-2.57-1.55-.95-.82-1.6-1.84-1.78-2.15-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.2.22-.32.32-.54.1-.22.05-.41-.03-.57-.08-.16-.74-1.73-1.02-2.37-.27-.62-.54-.54-.74-.55h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.1-1.14 2.67 0 1.57 1.17 3.1 1.34 3.31.16.22 2.3 3.42 5.58 4.8.78.33 1.39.53 1.86.68.78.24 1.5.2 2.06.12.63-.1 1.9-.76 2.17-1.5.27-.73.27-1.36.19-1.5-.08-.13-.3-.21-.64-.38Z" />
    </svg>
  )
}

function FormModal({ formType, setFormType, sendWhatsApp }) {
  const isVideo = formType === "video"

  return (
    <div className="fixed inset-0 z-[9999] overflow-y-auto bg-black/94 p-3 backdrop-blur-md sm:p-6">
      <div className="panel relative mx-auto max-w-[760px] rounded-3xl p-6 sm:p-9">
        <div className="relative z-10">
          <button
            onClick={() => setFormType(null)}
            className="absolute right-0 top-0 text-4xl font-black hover:text-fuchsia-300"
          >
            ×
          </button>

          <p className="mb-2 text-xs font-black uppercase tracking-[5px] text-fuchsia-300">
            Pedido automático
          </p>

          <h2 className="display mb-5 pr-10 text-4xl uppercase leading-none text-white sm:text-5xl">
            {isVideo ? "Ficha vídeo" : "Ficha banner"}
          </h2>

          <div className="mb-6 rounded-2xl border border-fuchsia-500/60 bg-black/45 p-4 shadow-[0_0_24px_rgba(217,70,239,.22)]">
            <p className="text-sm font-semibold leading-6 text-zinc-300">
              Preencha rápido. Ao enviar, a ficha chega pronta no WhatsApp da ALE ORIGINAL.
            </p>
          </div>

          <form onSubmit={sendWhatsApp} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <SimpleInput
                label="Nome"
                name="nome"
                placeholder="Ex: ALE ORIGINAL"
              />

              <SimpleInput
                label="Frase"
                name="frase"
                placeholder="Ex: Tudo posso naquele que me fortalece"
              />

              <SimpleInput
                label="Grupos / equipe"
                name="grupos"
                placeholder="Ex: Bonde dos MLK, Tropa do 5"
                required={false}
              />

              <SimpleInput
                label="Cores"
                name="cores"
                placeholder="Ex: Verde e branco brilhoso"
              />
            </div>

            <SimpleTextarea
              label="Personagem"
              name="personagem"
              placeholder="Ex: Tio Patinhas com uma camisa verde"
            />

            <SimpleTextarea
              label="Elementos"
              name="elementos"
              placeholder="Ex: Dinheiro, armas, um cifrão gigante"
            />

            {isVideo && (
              <SimpleInput
                label="Link da música"
                name="musica"
                placeholder="Ex: https://youtu.be/..."
              />
            )}

            <button
              type="submit"
              className="shine-btn relative mt-2 overflow-hidden rounded-2xl border-2 border-fuchsia-200/80 bg-gradient-to-b from-fuchsia-400 via-purple-700 to-purple-950 px-7 py-5 text-base font-black uppercase tracking-wide text-white shadow-[0_0_38px_rgba(168,85,247,.85),inset_0_2px_12px_rgba(255,255,255,.22)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_65px_rgba(168,85,247,1),inset_0_2px_16px_rgba(255,255,255,.28)]"
            >
              <span className="relative z-10">
                Enviar ficha no WhatsApp
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

function SimpleInput({ label, name, placeholder, required = true }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-[2px] text-fuchsia-300">
        {label}
      </span>

      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-fuchsia-700/80 bg-black/70 px-5 py-4 text-white placeholder:text-zinc-600 focus:border-fuchsia-300"
      />
    </label>
  )
}

function SimpleTextarea({ label, name, placeholder, required = true }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-[2px] text-fuchsia-300">
        {label}
      </span>

      <textarea
        name={name}
        rows="3"
        required={required}
        placeholder={placeholder}
        className="w-full resize-none rounded-2xl border border-fuchsia-700/80 bg-black/70 px-5 py-4 text-white placeholder:text-zinc-600 focus:border-fuchsia-300"
      />
    </label>
  )
}


function PriceBox({ formType }) {
  const isVideo = formType === "video"

  return (
    <div className="mb-8 rounded-2xl border border-fuchsia-500/70 bg-fuchsia-950/25 p-7 text-center shadow-[0_0_26px_rgba(217,70,239,.35)]">
      <p className="mb-2 text-xs font-black uppercase tracking-[4px] text-zinc-300">Valor do serviço</p>
      <h3 className="display mb-1 text-5xl text-fuchsia-400">{isVideo ? "R$ 150" : "R$ 80"}</h3>
      <p className="text-sm leading-6 text-zinc-300">
        {isVideo ? "Banner + vídeo + papel de parede + figurinha." : "Apenas banner personalizado."}
      </p>
    </div>
  )
}

function QuestionShell({ number, question, children }) {
  return (
    <div className="rounded-2xl border border-purple-900/70 bg-black/60 p-5 shadow-[inset_0_0_20px_rgba(126,34,206,.08)]">
      <div className="mb-4 flex items-start gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-700 font-black text-white shadow-[0_0_18px_rgba(217,70,239,.55)]">
          {number}
        </span>
        <div>
          <p className="text-lg font-black text-fuchsia-300">{question}</p>
          <p className="mt-1 text-sm text-zinc-500">Responda abaixo</p>
        </div>
      </div>
      {children}
    </div>
  )
}

function QuestionInput({ number, question, name, placeholder, required = true }) {
  return (
    <QuestionShell number={number} question={question}>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-fuchsia-700 bg-[#050505] px-5 py-4 text-white placeholder:text-zinc-600 focus:border-fuchsia-400"
      />
    </QuestionShell>
  )
}

function QuestionTextarea({ number, question, name, placeholder, required = true }) {
  return (
    <QuestionShell number={number} question={question}>
      <textarea
        name={name}
        rows="5"
        required={required}
        placeholder={placeholder}
        className="w-full resize-none rounded-xl border border-fuchsia-700 bg-[#050505] px-5 py-4 text-white placeholder:text-zinc-600 focus:border-fuchsia-400"
      />
    </QuestionShell>
  )
}

function QuestionSelect({ number, question, name }) {
  return (
    <QuestionShell number={number} question={question}>
      <select
        name={name}
        required
        className="w-full rounded-xl border border-fuchsia-700 bg-[#050505] px-5 py-4 text-white focus:border-fuchsia-400"
      >
        <option value="">Escolha um estilo</option>
        <option>Sombrio</option>
        <option>Anime</option>
        <option>Realista</option>
        <option>Cyberpunk</option>
        <option>Minimalista</option>
        <option>Outro</option>
      </select>
    </QuestionShell>
  )
}
