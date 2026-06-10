/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  ShoppingBag, 
  User, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Play, 
  Pause, 
  Maximize2, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  ArrowLeft, 
  X, 
  Disc, 
  Volume2, 
  Check, 
  AlertCircle,
  ArrowRight,
  Headphones,
  Sparkles,
  Music,
  Layers
} from "lucide-react";
import { ALBUMS } from "./data";
import { Album, CartItem, Track, ViewState } from "./types";

export default function App() {
  // Navigation & View States
  const [currentView, setCurrentView] = useState<ViewState>("home");
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>("born-pink");
  const [activeGenre, setActiveGenre] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Interactive Cart States
  const [cart, setCart] = useState<CartItem[]>(() => {
    const cached = localStorage.getItem("groove_glass_cart");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        return [];
      }
    }
    // Seed standard items as in mockup: Born Pink & AM (each 1 qty) to looks like mockup initially!
    const bornPinkAlbum = ALBUMS.find(a => a.id === "born-pink");
    const amAlbum = ALBUMS.find(a => a.id === "am");
    const initialSeed: CartItem[] = [];
    if (bornPinkAlbum) initialSeed.push({ album: bornPinkAlbum, quantity: 1 });
    if (amAlbum) initialSeed.push({ album: amAlbum, quantity: 1 });
    return initialSeed;
  });

  // Persist cart
  useEffect(() => {
    localStorage.setItem("groove_glass_cart", JSON.stringify(cart));
  }, [cart]);

  // Audio Playback States (Turntable Simulation)
  const [nowPlayingAlbum, setNowPlayingAlbum] = useState<Album | null>(ALBUMS.find(a => a.id === "born-pink") || null);
  const [nowPlayingTrack, setNowPlayingTrack] = useState<Track | null>(
    ALBUMS.find(a => a.id === "born-pink")?.tracks[0] || null
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(35); // Seed at 35%
  const audioIntervalRef = useRef<number | null>(null);

  // Web Audio Hook - Synthesize warm vinyl sound
  const audioCtxRef = useRef<AudioContext | null>(null);
  const vinylNoiseNodeRef = useRef<AudioWorkletNode | ScriptProcessorNode | null>(null);
  const signalGainRef = useRef<GainNode | null>(null);

  // Expanded details widgets
  const [isTracklistOpen, setIsTracklistOpen] = useState<boolean>(true);
  const [isSpecsOpen, setIsSpecsOpen] = useState<boolean>(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  // Checkout modal
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<"form" | "submitting" | "success">("form");
  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zipCode: "10110",
    cardNumber: "4000 1234 5678 9010",
    expiry: "12/28",
    cvv: "345"
  });

  // Custom Minimalist Notification toast
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" } | null>(null);

  const triggerToast = (message: string, type: "success" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(prev => prev?.message === message ? null : prev);
    }, 3000);
  };

  // Setup currently viewed album
  const currentAlbum = ALBUMS.find(a => a.id === selectedAlbumId) || ALBUMS[0];

  // Synthesize soft ambient retro chord & vinyl static noise on play!
  const startVinylStatic = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Create primary output gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.04, ctx.currentTime); // Low volume background static
      masterGain.connect(ctx.destination);
      signalGainRef.current = masterGain;

      // 1. Vinyl dust pops/crackle emulation using random buffer node
      const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        // White noise base
        let val = Math.random() * 2 - 1;
        // Periodic pops (low frequency impulse spikes)
        if (Math.random() < 0.00015) {
          val += (Math.random() > 0.5 ? 1 : -1) * 8.0; // Loud pop
        }
        output[i] = val;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      // Filter crackle to sound like old dust
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1200;
      filter.Q.value = 1.0;

      noiseSource.connect(filter);
      filter.connect(masterGain);
      noiseSource.start();
      
      // Keep track of noise node to close later
      (vinylNoiseNodeRef as any).currentNoiseSource = noiseSource;

      // 2. Plays a sweet, ultra soft mellow note based on album
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      
      osc.type = "sine";
      // Pick frequency based on album pricing or character
      const baseFreq = selectedAlbumId === "born-pink" ? 174.61 : 220.0; // F3 or A3
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      
      // Add minor dynamic vibrato
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.4, ctx.currentTime);
      lfoGain.gain.setValueAtTime(1.5, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      oscGain.gain.setValueAtTime(0.015, ctx.currentTime); // Whisper quiet vibe note
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start();
      
      (vinylNoiseNodeRef as any).currentSynthSource = osc;
      (vinylNoiseNodeRef as any).currentLfoSource = lfo;

    } catch (e) {
      console.log("Web Audio not allowed or initiated yet:", e);
    }
  };

  const stopVinylStatic = () => {
    try {
      const src = (vinylNoiseNodeRef as any).currentNoiseSource;
      if (src) {
        src.stop();
        (vinylNoiseNodeRef as any).currentNoiseSource = null;
      }
      const synth = (vinylNoiseNodeRef as any).currentSynthSource;
      if (synth) {
        synth.stop();
        (vinylNoiseNodeRef as any).currentSynthSource = null;
      }
      const lfo = (vinylNoiseNodeRef as any).currentLfoSource;
      if (lfo) {
        lfo.stop();
        (vinylNoiseNodeRef as any).currentLfoSource = null;
      }
    } catch (e) {}
  };

  // Tick simulation of audio player
  useEffect(() => {
    if (isPlaying) {
      startVinylStatic();
      audioIntervalRef.current = window.setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 100) {
            // Loops preview track subtly
            triggerToast(`Replaying: ${nowPlayingTrack?.name || "Track"}`, "info");
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      stopVinylStatic();
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
        audioIntervalRef.current = null;
      }
    }

    return () => {
      stopVinylStatic();
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
      }
    };
  }, [isPlaying, nowPlayingTrack, selectedAlbumId]);

  // Audio Play controls
  const handlePlayTrack = (track: Track, album: Album) => {
    setNowPlayingAlbum(album);
    setNowPlayingTrack(track);
    setIsPlaying(true);
    setAudioProgress(0);
    triggerToast(`Now Playing Track: ${track.name}`, "info");
  };

  const togglePlayback = () => {
    setIsPlaying(prev => !prev);
  };

  // Cart Management
  const addToCart = (album: Album) => {
    setCart(prev => {
      const existing = prev.find(item => item.album.id === album.id);
      if (existing) {
        triggerToast(`Increased ${album.title} quantity in Cart`, "success");
        return prev.map(item => 
          item.album.id === album.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      triggerToast(`Added ${album.title} to Cart`, "success");
      return [...prev, { album, quantity: 1 }];
    });
  };

  const updateQuantity = (albumId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.album.id === albumId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      });
    });
  };

  const removeFromCart = (albumId: string) => {
    const item = cart.find(i => i.album.id === albumId);
    if (item) {
      triggerToast(`Removed ${item.album.title} from Cart`, "info");
    }
    setCart(prev => prev.filter(i => i.album.id !== albumId));
  };

  // Instant Buy workflow triggers direct checkout
  const handleBuyNow = (album: Album) => {
    // Add to cart first if not exists
    setCart(prev => {
      const existing = prev.find(item => item.album.id === album.id);
      if (existing) return prev;
      return [...prev, { album, quantity: 1 }];
    });
    // Open checkout directly
    setCheckoutStep("form");
    setIsCheckoutOpen(true);
  };

  // Complete checkout handle
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutForm.name || !checkoutForm.email || !checkoutForm.address) {
      triggerToast("Please fill in billing detail fields.", "info");
      return;
    }
    setCheckoutStep("submitting");
    
    // Simulate real high end processor submission
    setTimeout(() => {
      setCheckoutStep("success");
      setCart([]); // Clear cart upon successful order
      triggerToast("Purchase completed successfully!", "success");
    }, 2000);
  };

  // Filters & Search
  const filteredAlbums = ALBUMS.filter(album => {
    const matchesSearch = 
      album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      album.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      album.genre.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesGenre = activeGenre === "ALL" || album.genre === activeGenre;
    
    return matchesSearch && matchesGenre;
  });

  // Calculate prices
  const cartSubtotal = cart.reduce((total, item) => total + (item.album.price * item.quantity), 0);
  const totalItemsCount = cart.reduce((count, item) => count + item.quantity, 0);
  const shippingFee = cartSubtotal > 0 ? 0 : 0; // Calculative free shipping
  const cartTotal = cartSubtotal + shippingFee;

  return (
    <div className="relative min-h-screen bg-[#121212] flex flex-col font-sans select-none pb-28 pt-20">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-6 z-[100] bg-[#1a1a1a] border border-[#d4af37] px-5 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-3 animate-fade-in">
          <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></div>
          <span className="text-xs uppercase tracking-widest font-mono text-on-surface">{toast.message}</span>
        </div>
      )}

      {/* Top Navigation Bar Component */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-[#121212]/90 backdrop-blur-md border-b border-[#2a2a2a] px-6 md:px-16 py-5 flex items-center justify-between">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <button 
            onClick={() => { setCurrentView("home"); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="font-serif text-xl md:text-2xl font-bold tracking-tight text-[#e4e2e1] hover:text-[#c8c6c5] transition-colors"
          >
            GROOVE & GLASS
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest text-[#c4c7c7]">
            <button 
              onClick={() => { setCurrentView("home"); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`hover:text-[#e4e2e1] transition-all uppercase cursor-pointer ${currentView === "home" ? "text-[#d4af37] border-b border-[#d4af37] pb-1" : ""}`}
            >
              Home
            </button>
            <button 
              onClick={() => { setCurrentView("shop"); setActiveGenre("ALL"); }}
              className={`hover:text-[#e4e2e1] transition-all uppercase cursor-pointer ${(currentView === "shop" || currentView === "detail") ? "text-[#d4af37] border-b border-[#d4af37] pb-1" : ""}`}
            >
              The Vault
            </button>
            <button 
              onClick={() => {
                const footer = document.querySelector('footer');
                if (footer) {
                  footer.scrollIntoView({ behavior: 'smooth' });
                  triggerToast("Smooth scroll to analogue manifesto", "info");
                }
              }}
              className="hover:text-[#e4e2e1] transition-all uppercase cursor-pointer"
            >
              Manifesto
            </button>
          </div>
        </div>

        {/* Right Search & Profile actions */}
        <div className="flex items-center gap-6 text-[#c8c6c5]">
          <div className="hidden lg:flex items-center relative border-b border-[#2a2a2a] py-1 px-1 focus-within:border-[#e4e2e1] transition-colors">
            <input 
              type="text" 
              placeholder="SEARCH CATALOGUE..." 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentView !== "shop") setCurrentView("shop");
              }}
              className="bg-transparent border-none text-[11px] font-mono tracking-wider focus:outline-none w-44 focus:w-60 transition-all text-[#e4e2e1]"
            />
            <Search className="w-3.5 h-3.5 text-[#8e9192]" />
          </div>

          {/* Cart Icon trigger with active counter indicator badge */}
          <button 
            onClick={() => setCurrentView("cart")}
            className="relative p-1 hover:text-[#d4af37] transition-all group cursor-pointer"
            title="View Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 text-[#e4e2e1] group-hover:scale-105 transition-transform" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-[#d4af37] text-[#121212] text-[9px] font-bold rounded-none flex items-center justify-center font-mono animate-bounce">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Profile User Icon */}
          <button 
            onClick={() => setCurrentView("login")}
            className="p-1 hover:text-[#d4af37] transition-colors cursor-pointer"
            title="Login"
          >
            <User className="w-5 h-5 text-[#e4e2e1]" />
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-12 w-full flex-grow mt-10 animate-fade-in">
        
        {/* VIEW 0: HOME LANDING PAGE */}
        {currentView === "home" && (
          <div className="animate-fade-in flex flex-col gap-20">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[60vh] md:min-h-[70vh] border-b border-[#2a2a2a] pb-16">
              {/* Left Column Text details */}
              <div className="lg:col-span-7 flex flex-col gap-6 selection:text-black">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-mono flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#d4af37]" />
                  Premium Wax Manufacture
                </span>
                <h1 className="font-serif text-5xl md:text-7xl font-light leading-[1.1] tracking-tight text-[#e4e2e1] lg:max-w-2xl uppercase">
                  Curated <span className="italic font-normal text-[#d4af37]">Analog</span> Artifacts For Elite Collectors
                </h1>
                <p className="text-[#c4c7c7] text-sm md:text-base font-sans font-light leading-relaxed max-w-xl">
                  Analog pressing is a process of physical devotion. Experience our ultra-limited collection of heavyweight 180-gram vinyl records, crafted with beautiful translucent gatefolds and pristine high-fidelity remastering.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <button 
                    onClick={() => { setCurrentView("shop"); setActiveGenre("ALL"); }}
                    className="px-8 py-4 bg-[#d4af37] text-[#121212] font-mono text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#e4e2e1] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Explore Vault Catalogue
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => {
                      const spotlight = document.getElementById("featured-spotlight");
                      if (spotlight) spotlight.scrollIntoView({ behavior: "smooth" });
                      triggerToast("Scrolled to featured master highlight", "info");
                    }}
                    className="px-8 py-4 border border-[#2a2a2a] text-[#e4e2e1] font-mono text-xs tracking-[0.2em] uppercase hover:border-[#e4e2e1] transition-all cursor-pointer"
                  >
                    View Spotlight
                  </button>
                </div>
              </div>

              {/* Right Column Interlocking Graphic Vinyl Sensation */}
              <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0">
                <div className="relative w-72 md:w-80 aspect-square bg-[#1a1a1a] border border-[#2a2a2a] overflow-visible group/hero shadow-2xl flex items-center justify-center">
                  
                  {/* Sliding animated vinyl disk inside the hero sleeve */}
                  <div 
                    className="absolute top-[10%] left-[10%] w-[80%] h-[80%] rounded-full shadow-[0_12px_24px_rgba(0,0,0,0.8)] flex items-center justify-center transform group-hover/hero:translate-x-[45%] group-hover/hero:rotate-90 transition-all duration-[1000ms] ease-out z-0"
                    style={{ backgroundColor: "#ff5e62" }}
                  >
                    <div className="absolute inset-2 rounded-full border border-black/10"></div>
                    <div className="absolute inset-5 rounded-full border border-black/15"></div>
                    <div className="absolute inset-8 rounded-full border border-black/20 font-mono text-[5px] text-black/15 text-center">LIMITLESS ANALOG AUDIO SYSTEM</div>
                    <div className="w-[32%] h-[32%] rounded-full bg-[#121212] flex items-center justify-center">
                      <div className="w-1/4 h-1/4 bg-[#ff5e62] rounded-full"></div>
                    </div>
                  </div>

                  {/* Main default high fidelity cover */}
                  <img 
                    src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1200&auto=format&fit=crop" 
                    alt="Premium Vinyl Manufacture Sleeve" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover z-10 shadow-2xl transition-transform duration-500 group-hover/hero:scale-[0.98]"
                  />

                  {/* Aesthetic badge overlay */}
                  <div className="absolute bottom-4 left-4 z-20 px-3 py-1 bg-[#121212]/90 backdrop-blur-sm border border-[#d4af37] text-[8px] font-mono tracking-widest text-[#d4af37] uppercase flex items-center gap-1.5 shadow-md">
                    <Disc className="w-3 h-3 animate-spin-slow" />
                    Interactive Wax Preview
                  </div>
                </div>
              </div>
            </section>

            {/* HIGH-FIDELITY GENRE FILTER (Home Section Requirement) */}
            <section className="flex flex-col gap-8 pb-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#2a2a2a] pb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8e9192] font-mono font-bold">1. CATEGORICAL ARCHIVES</span>
                  <h2 className="font-serif text-3xl md:text-5xl font-light text-[#e4e2e1] uppercase mt-1">Discover by Genre</h2>
                </div>
                <p className="text-[#8e9192] text-xs font-mono max-w-sm">
                  Filter our meticulously cataloged audio chambers. Select a sound to port directly into the Vault shop.
                </p>
              </div>

              {/* Home Genre Cards Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { name: "K-POP", sub: "Polished Vocal Symphonies", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop", color: "from-pink-500/10 to-transparent", count: ALBUMS.filter(a => a.genre === "K-POP").length },
                  { name: "ELECTRONIC", sub: "Synthwaves & Ambient Beats", image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop", color: "from-purple-500/10 to-transparent", count: ALBUMS.filter(a => a.genre === "ELECTRONIC").length },
                  { name: "INDIE", sub: "Acoustic Craft Storyboards", image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=600&auto=format&fit=crop", color: "from-amber-500/10 to-transparent", count: ALBUMS.filter(a => a.genre === "INDIE").length },
                  { name: "POP", sub: "Timeless Stellar Melodies", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=600&auto=format&fit=crop", color: "from-blue-500/10 to-transparent", count: ALBUMS.filter(a => a.genre === "POP").length },
                  { name: "R&B", sub: "Silk Harmonies & Velvet Bass", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop", color: "from-red-500/10 to-transparent", count: ALBUMS.filter(a => a.genre === "R&B").length },
                ].map((item) => (
                  <div 
                    key={item.name}
                    onClick={() => {
                      setActiveGenre(item.name);
                      setCurrentView("shop");
                      window.scrollTo({ top: 0 });
                      triggerToast(`Vault filtered by: ${item.name}`, "success");
                    }}
                    className="relative aspect-[3/4] bg-[#1a1a1a] border border-[#2a2a2a] overflow-hidden group cursor-pointer hover:border-[#d4af37]/50 transition-all duration-500 p-6 flex flex-col justify-end"
                  >
                    {/* Background visual artwork */}
                    <div className="absolute inset-0 z-0 opacity-40 group-hover:scale-105 transition-transform duration-[800ms] ease-out">
                      <div className={`absolute inset-0 bg-gradient-to-t ${item.color} via-[#111]/80 to-[#111]`}></div>
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale mix-blend-luminosity brightness-75"
                      />
                    </div>

                    {/* Content text */}
                    <div className="z-10 flex flex-col gap-1 select-none">
                      <span className="text-[9px] font-mono tracking-widest text-[#d4af37] font-bold uppercase">{item.count} ARCHIVAL PIECES</span>
                      <h3 className="font-serif text-xl text-[#e4e2e1] group-hover:text-[#d4af37] transition-all font-medium uppercase mt-1 flex items-center justify-between">
                        {item.name}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </h3>
                      <p className="text-[10px] font-mono text-[#8e9192] tracking-wider leading-relaxed mt-1">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SPOTLIGHT INTERACTIVE ALBUM BANNER (Bento Feature) */}
            <section id="featured-spotlight" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#1a1a1a] border border-[#2a2a2a] p-8 md:p-12 relative overflow-hidden transition-all hover:border-[#d4af37]/30">
              {/* Abs decoration backdrop circle */}
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-[#2a2a2a]/10 pointer-events-none z-0"></div>
              
              <div className="lg:col-span-4 flex items-center justify-center relative z-10">
                {/* Visual miniature with vinyl representation */}
                <div 
                  onClick={() => { setSelectedAlbumId("born-pink"); setCurrentView("detail"); window.scrollTo({ top: 0 }); }}
                  className="relative aspect-square w-64 md:w-full bg-[#111] overflow-hidden border border-[#2a2a2a] group/spot cursor-pointer flex items-center justify-center shadow-inner"
                >
                  <img 
                    src={ALBUMS[0].image} 
                    alt="Born Pink Highlight" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-500 group-hover/spot:scale-103 shadow-2xl"
                  />
                  {/* Glowing gold vinyl popping out slight right hover */}
                  <div className="absolute top-[8%] left-[8%] w-[84%] h-[84%] rounded-full bg-[#ff80ab] opacity-50 z-0 animate-spin-slow pointer-events-none"></div>
                </div>
              </div>

              {/* Text metadata */}
              <div className="lg:col-span-8 flex flex-col gap-5 relative z-10">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#d4af37] font-mono font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping"></span>
                  Bestseller Spotlight Highlight
                </span>
                <h3 className="font-serif text-3xl md:text-5xl text-[#e4e2e1] tracking-tight hover:text-[#d4af37] transition-colors leading-none font-medium uppercase">
                  {ALBUMS[0].title}
                </h3>
                <h4 className="font-mono text-xs text-[#8e9192] tracking-widest uppercase font-semibold">
                  BY {ALBUMS[0].artist}
                </h4>
                <p className="text-[#c4c7c7] text-xs md:text-sm font-sans font-light leading-relaxed max-w-2xl italic border-l border-[#d4af37]/40 pl-4 py-1">
                  "{ALBUMS[0].description}"
                </p>
                <div className="flex flex-wrap gap-6 items-center mt-2">
                  <span className="text-xl font-mono text-[#d4af37] font-semibold">${ALBUMS[0].price.toFixed(2)}</span>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => { setSelectedAlbumId(ALBUMS[0].id); setCurrentView("detail"); window.scrollTo({ top: 0 }); }}
                      className="px-6 py-2.5 bg-[#d4af37] text-[#121212] tracking-wider text-[10px] font-mono font-bold hover:bg-[#e4e2e1] transition-colors cursor-pointer"
                    >
                      Inspect Press Specs
                    </button>
                    <button 
                      onClick={() => addToCart(ALBUMS[0])}
                      className="px-6 py-2.5 border border-[#2a2a2a] text-[#e4e2e1] tracking-wider text-[10px] font-mono hover:border-[#e4e2e1] transition-colors cursor-pointer"
                    >
                      Instant Cart Add
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* LUXURY PHYSICAL MANUFACTURING MANIFESTO (Aesthetic values) */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#2a2a2a] pt-16 pb-6 mb-12">
              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 border border-[#2a2a2a] flex items-center justify-center text-[#d4af37] font-mono text-xs">I</div>
                <h4 className="font-serif text-lg text-[#e4e2e1] mt-2">180g Audiophile Quality</h4>
                <p className="text-[#8e9192] text-xs font-sans font-light leading-relaxed">
                  Heavyweight 180-gram vinyl pressings degrade significantly slower, preventing groove distortion and delivering maximum sonic purity with rich low-frequency resonance.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 border border-[#2a2a2a] flex items-center justify-center text-[#d4af37] font-mono text-xs">II</div>
                <h4 className="font-serif text-lg text-[#e4e2e1] mt-2">Gatefold Matte Lithography</h4>
                <p className="text-[#8e9192] text-xs font-sans font-light leading-relaxed">
                  We don't just sell sound; we build tactile sensations. Sleeve gatefolds are pressed with exquisite linen textures, heavy matte protective varnishes, and gorgeous inner lyrical inserts.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 border border-[#2a2a2a] flex items-center justify-center text-[#d4af37] font-mono text-xs">III</div>
                <h4 className="font-serif text-lg text-[#e4e2e1] mt-2">Protective Thermal Cases</h4>
                <p className="text-[#8e9192] text-xs font-sans font-light leading-relaxed">
                  Vinyl is sensitive to ambient air temperatures. Every dispatch is hermetically packed inside our custom design thermal-insulated mailers to protect against warped grooves and transit scratches.
                </p>
              </div>
            </section>
          </div>
        )}

        {/* VIEW LOGIN: User Authentication */}
        {currentView === "login" && (
          <div className="animate-fade-in flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-full max-w-md bg-[#1a1a1a] border border-[#2a2a2a] p-8 lg:p-10 shadow-2xl relative overflow-hidden group">
              {/* Decoration */}
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full border border-[#d4af37]/20 pointer-events-none group-hover:border-[#d4af37]/50 transition-colors"></div>
              
              <div className="flex flex-col gap-2 mb-8 relative z-10">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-mono font-bold flex items-center gap-2">
                  <User className="w-3.5 h-3.5" />
                  VIP Access
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#e4e2e1] uppercase font-light">
                  Audiophile Login
                </h2>
                <p className="text-[#8e9192] text-xs font-mono mt-1">
                  Enter your credentials to access exclusive pressings.
                </p>
              </div>

              <form className="flex flex-col gap-6 relative z-10" onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const email = formData.get("email");
                const password = formData.get("password");
                
                try {
                  const res = await fetch("http://localhost:8000/api/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify({ email, password })
                  });
                  const data = await res.json();
                  if (res.ok) {
                    triggerToast("Logged in successfully!", "success");
                    localStorage.setItem("token", data.access_token);
                    setCurrentView("home");
                  } else {
                    triggerToast(data.message || "Login failed", "info");
                  }
                } catch (error) {
                  triggerToast("Failed to connect to server", "info");
                }
              }}>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-[#8e9192] uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full bg-[#111] border border-[#2a2a2a] p-3 text-sm text-[#e4e2e1] focus:outline-none focus:border-[#d4af37] transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-[#8e9192] uppercase tracking-widest">Password</label>
                  <input 
                    type="password" 
                    name="password"
                    required
                    className="w-full bg-[#111] border border-[#2a2a2a] p-3 text-sm text-[#e4e2e1] focus:outline-none focus:border-[#d4af37] transition-colors"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full mt-2 py-4 bg-[#d4af37] text-[#121212] font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#e4e2e1] transition-colors cursor-pointer"
                >
                  Enter Vault
                </button>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 1: SHOP (Product Catalog with custom slide-out dynamic disk on hover) */}
        {currentView === "shop" && (
          <div className="animate-fade-in">
            {/* Header / Intro section */}
            <header className="mb-12 mt-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#2a2a2a] pb-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-mono mb-2">Curated Premium Wax Archive</p>
                <h1 className="font-serif text-4xl md:text-6xl font-normal leading-none tracking-tight text-[#e4e2e1]">
                  The Vault
                </h1>
                <p className="text-[#c4c7c7] text-sm max-w-xl mt-3 font-sans font-light leading-relaxed">
                  Analog sound demands intentional listening. Browse our library of heavy pressing masterpieces, pressed on deluxe limited color-ways.
                </p>
              </div>

              {/* Genre filter pills */}
              <div className="flex flex-wrap gap-2 pt-2 md:pt-0">
                {["ALL", "POP", "R&B", "ELECTRONIC", "INDIE", "K-POP"].map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setActiveGenre(genre)}
                    className={`px-4 py-2 border text-[10px] font-mono tracking-widest uppercase transition-all duration-300 ${
                      activeGenre === genre
                        ? "border-[#d4af37] text-[#d4af37] bg-[#d4af37]/5"
                        : "border-[#2a2a2a] text-[#8e9192] hover:border-[#e4e2e1] hover:text-[#e4e2e1]"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </header>

            {/* Catalog Grid */}
            {filteredAlbums.length === 0 ? (
              <div className="text-center py-20 border border-[#2a2a2a] text-[#8e9192] font-mono text-sm uppercase tracking-widest">
                <AlertCircle className="w-8 h-8 text-[#d4af37] mx-auto mb-4" />
                No matching vinyl pressings discovered in the vault
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-12">
                {filteredAlbums.map((album) => (
                  <article 
                    key={album.id}
                    onClick={() => { 
                      setSelectedAlbumId(album.id);
                      setCurrentView("detail"); 
                      window.scrollTo({ top: 0 });
                    }}
                    className="group flex flex-col gap-4 cursor-pointer focus:outline-none"
                  >
                    {/* Art sleeve with sliding custom vinyl disc preview underneath */}
                    <div className="relative aspect-square w-full bg-[#1a1a1a] overflow-hidden border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-all flex items-center justify-center">
                      
                      {/* Vinyl Record sliding preview */}
                      <div className="absolute top-[10%] left-[10%] w-[80%] h-[80%] rounded-full bg-[#0e0e0e] shadow-[0_12px_24px_rgba(0,0,0,0.8)] flex items-center justify-center transform group-hover:translate-x-[40%] group-hover:rotate-180 transition-all duration-[800ms] ease-out z-0">
                        {/* Grooves */}
                        <div className="absolute inset-2 rounded-full border border-zinc-900/40"></div>
                        <div className="absolute inset-5 rounded-full border border-zinc-900/50"></div>
                        <div className="absolute inset-8 rounded-full border border-zinc-900/60 font-mono text-[6px] text-zinc-700/20 text-center">ANALOG MASTERING TRANS</div>
                        <div className="absolute inset-12 rounded-full border border-zinc-900/80"></div>
                        {/* Custom Colored Wax Core Center */}
                        <div 
                          className="w-[32%] h-[32%] rounded-full flex items-center justify-center shadow-inner"
                          style={{ backgroundColor: album.vinylImage || "#111" }}
                        >
                          <div className="w-[20%] h-[20%] rounded-full bg-[#121212]"></div>
                        </div>
                      </div>

                      {/* Main album cardboard sleeve */}
                      <img 
                        src={album.image} 
                        alt={`${album.title} sleeve cover`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-500 group-hover:scale-[0.98] shadow-2xl"
                      />

                      {/* Overlays / tag indicator */}
                      {album.isExclusive && (
                        <span className="absolute top-3 left-3 z-20 bg-[#121212]/90 border border-[#d4af37] px-2 py-0.5 text-[8px] font-mono tracking-widest text-[#d4af37] uppercase">
                          Exclusive Press
                        </span>
                      )}
                    </div>

                    {/* Meta info block */}
                    <div className="flex flex-col gap-1 z-10 pr-2">
                      <div className="flex justify-between items-start gap-4">
                        <h2 className="font-serif text-lg text-[#e4e2e1] group-hover:text-[#d4af37] transition-colors leading-tight font-medium">
                          {album.title}
                        </h2>
                        <span className="font-mono text-xs text-[#d4af37] font-semibold">
                          ${album.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-[#8e9192] tracking-wider uppercase font-light">
                        {album.artist}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: PRODUCT DETAIL PAGE (Matched visually 100% to GROOVE & GLASS screenshot detail) */}
        {currentView === "detail" && (
          <div className="animate-fade-in">
            {/* Breadcrumb row */}
            <div className="flex items-center gap-2 mb-8 text-[10px] font-mono tracking-widest text-[#8e9192] uppercase">
              <button onClick={() => setCurrentView("shop")} className="hover:text-[#e4e2e1] transition-colors text-[#8e9192]">
                SHOP
              </button>
              <span>/</span>
              <button onClick={() => { setActiveGenre(currentAlbum.genre); setCurrentView("shop"); }} className="hover:text-[#e4e2e1] transition-colors text-[#8e9192]">
                {currentAlbum.genre}
              </button>
              <span>/</span>
              <span className="text-[#e4e2e1] font-medium">{currentAlbum.title}</span>
            </div>

            {/* Main Product detailed layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Side: Sleeve Image & Details placeholder (Grid span 7) */}
              <div className="lg:col-span-7 flex flex-col gap-8">
                
                {/* Main cover art visualizer with responsive Vinyl disk sliding out */}
                <div className="relative w-full aspect-square bg-[#0e0e0e] flex items-center justify-center overflow-hidden border border-[#2a2a2a] group shadow-2xl">
                  
                  {/* Circular Translucent coloured vinyl record pulling out subtly */}
                  <div 
                    className={`absolute top-[7.5%] left-[7.5%] w-[85%] h-[85%] rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex items-center justify-center border border-zinc-900/10 z-0 origin-center transition-all duration-1000 ${
                      isPlaying && nowPlayingAlbum?.id === currentAlbum.id ? "animate-spin-slow" : "animate-spin-slow-paused"
                    }`}
                    style={{ 
                      backgroundColor: currentAlbum.vinylImage || "#111" ,
                      transform: isPlaying && nowPlayingAlbum?.id === currentAlbum.id ? "translateX(25%)" : "translateX(22%)"
                    }}
                  >
                    {/* Grooves layer */}
                    <div className="absolute inset-4 rounded-full border border-black/10"></div>
                    <div className="absolute inset-8 rounded-full border border-black/10"></div>
                    <div className="absolute inset-12 rounded-full border border-black/15"></div>
                    <div className="absolute inset-16 rounded-full border border-black/15"></div>
                    <div className="absolute inset-20 rounded-full border border-black/20"></div>
                    <div className="absolute inset-28 rounded-full border border-black/20"></div>

                    {/* Vinyl core */}
                    <div className="w-[30%] h-[30%] rounded-full bg-[#121212] flex items-center justify-center shadow-inner relative border border-white/5">
                      <div className="w-1/4 h-1/4 rounded-full bg-[#121212] border-4 border-[#d4af37]"></div>
                      {/* Stylized tiny label */}
                      <span className="absolute text-[4px] text-[#e4e2e1]/30 font-mono tracking-widest text-center bottom-2 uppercase leading-none">
                        CURATED MASTER
                      </span>
                    </div>
                  </div>

                  {/* Album Cover Art cardboard sleeve (Z Index 10 to cover vinyl on left side) */}
                  <div className="absolute inset-0 w-full h-full pr-[18%] bg-[#0e0e0e] z-10">
                    <img 
                      src={currentAlbum.image} 
                      alt={currentAlbum.title} 
                      className="w-full h-full object-cover shadow-[8px_0_30px_rgba(0,0,0,0.5)] border-r border-[#1a1a1a]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* High Quality zoom action */}
                  <button 
                    onClick={() => setZoomedImage(currentAlbum.image)}
                    className="absolute bottom-4 right-[22%] z-20 w-10 h-10 bg-[#121212]/80 backdrop-blur-md text-[#e4e2e1] border border-[#2a2a2a] flex items-center justify-center hover:bg-[#1a1a1a] hover:text-[#d4af37] transition-colors"
                    title="Zoom Sleeve Artwork"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* Spin sound state indicator play overlay */}
                  <button
                    onClick={() => {
                      const firstTrack = currentAlbum.tracks[0];
                      if (firstTrack) {
                        handlePlayTrack(firstTrack, currentAlbum);
                      }
                    }}
                    className="absolute bottom-4 left-4 z-20 px-3 py-1.5 bg-[#121212]/80 backdrop-blur-md border border-[#2a2a2a] text-[9px] font-mono tracking-widest text-[#d4af37] uppercase flex items-center gap-2 hover:bg-[#1a1a1a] transition-all"
                  >
                    <div className={`w-2 h-2 rounded-full ${isPlaying && nowPlayingAlbum?.id === currentAlbum.id ? "bg-emerald-500 animate-ping" : "bg-[#d4af37]"}`}></div>
                    {isPlaying && nowPlayingAlbum?.id === currentAlbum.id ? "AUDIOPHILE FEED ACTIVE" : "SIMULATE WAX SOUND"}
                  </button>

                </div>

                {/* Grid layout for secondary studio photography layout (Looks gorgeous below) */}
                <div className="grid grid-cols-2 gap-4 hidden md:grid">
                  <div className="aspect-[4/3] bg-[#1a1a1a] border border-[#2a2a2a] p-6 flex flex-col justify-end relative overflow-hidden group">
                    <div className="absolute top-4 right-4 text-[9px] font-mono text-[#8e9192]">PREMIUM WAX</div>
                    <p className="font-serif text-sm italic text-[#c4c7c7] max-w-[80%] leading-relaxed">
                      "Heavyweight 180-gram pressing optimized for high-end low distortion cartridges."
                    </p>
                  </div>
                  <div className="aspect-[4/3] bg-[#1a1a1a] border border-[#2a2a2a] p-6 flex flex-col justify-end relative overflow-hidden group">
                    <div className="absolute top-4 right-4 text-[9px] font-mono text-[#8e9192]">PACKAGING</div>
                    <p className="font-serif text-sm italic text-[#c4c7c7] max-w-[80%] leading-relaxed">
                      "Exquisite matte varnished finish gatefold sleeve featuring exclusive lyric folders."
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Side: Product Metadata descriptions & actionable buys (Grid span 5) */}
              <div className="lg:col-span-5 flex flex-col pr-2">
                
                {/* Meta tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2.5 py-1 border border-[#2a2a2a] text-xs font-mono tracking-widest text-[#8e9192] uppercase">
                    {currentAlbum.genre}
                  </span>
                  {currentAlbum.isExclusive && (
                    <span className="px-2.5 py-1 border border-[#d4af37] text-xs font-mono tracking-widest text-[#d4af37] uppercase">
                      Exclusive Pressing
                    </span>
                  )}
                </div>

                {/* Title & Artist & Prices */}
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#e4e2e1] tracking-tight leading-tight mb-2 uppercase">
                  {currentAlbum.title}
                </h1>
                <h2 className="font-sans text-lg tracking-widest text-[#8e9192] uppercase font-light mb-6">
                  {currentAlbum.artist}
                </h2>

                <div className="text-3xl text-[#d4af37] font-mono tracking-tight font-medium mb-8">
                  ${currentAlbum.price.toFixed(2)}
                </div>

                {/* Descriptions blocks */}
                <div className="text-sm font-sans font-light tracking-wide text-[#c4c7c7] mb-8 leading-relaxed flex flex-col gap-4">
                  <p className="italic font-serif text-[#e4e2e1]">
                    {currentAlbum.description}
                  </p>
                  {currentAlbum.secondaryDesc && (
                    <p className="text-xs text-[#8e9192] leading-relaxed border-l-2 border-[#2a2a2a] pl-3">
                      {currentAlbum.secondaryDesc}
                    </p>
                  )}
                </div>

                {/* Primary User Operations (Buy, Add to Cart) - Highly Responsive */}
                <div className="flex flex-col gap-3 mb-10">
                  <button 
                    onClick={() => addToCart(currentAlbum)}
                    className="w-full py-4 px-6 border border-[#e4e2e1] text-[#e4e2e1] font-mono text-xs tracking-[0.2em] uppercase hover:bg-[#e4e2e1] hover:text-[#121212] transition-all duration-300 flex items-center justify-center gap-3 group active:scale-[0.99]"
                  >
                    ADD TO CART 
                    <Plus className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button 
                    onClick={() => handleBuyNow(currentAlbum)}
                    className="w-full py-4 px-6 bg-[#d4af37] border border-[#d4af37] text-[#121212] font-mono text-xs tracking-[0.2em] uppercase font-bold hover:bg-transparent hover:text-[#d4af37] transition-all duration-300 active:scale-[0.99]"
                  >
                    BUY IT NOW
                  </button>
                </div>

                {/* Collapsible Tracklist & Specs accordions */}
                <div className="border-t border-[#2a2a2a] flex flex-col">
                  
                  {/* Tracklist accordion */}
                  <div className="border-b border-[#2a2a2a] py-4">
                    <button 
                      onClick={() => setIsTracklistOpen(!isTracklistOpen)}
                      className="w-full flex items-center justify-between text-xs font-mono tracking-widest text-[#e4e2e1] uppercase"
                    >
                      <span>TRACKLIST</span>
                      {isTracklistOpen ? <ChevronUp className="w-4 h-4 text-[#8e9192]" /> : <ChevronDown className="w-4 h-4 text-[#8e9192]" />}
                    </button>
                    
                    {isTracklistOpen && (
                      <div className="pt-4 pb-2 animate-fade-in">
                        <ul className="flex flex-col gap-2">
                          {currentAlbum.tracks.map((track, i) => (
                            <li 
                              key={track.id}
                              onClick={() => handlePlayTrack(track, currentAlbum)}
                              className={`group cursor-pointer flex justify-between items-center py-2 px-3 hover:bg-[#1a1a1a] transition-all font-mono text-xs text-[#8e9192] border-b border-[#1a1a1a] ${
                                nowPlayingTrack?.id === track.id ? "bg-[#1a1a1a]/40 text-[#d4af37]" : ""
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                {nowPlayingTrack?.id === track.id && isPlaying ? (
                                  <div className="flex gap-0.5 items-end h-3 w-3">
                                    <div className="w-0.5 bg-[#d4af37] animate-[bounce_1s_infinite_100ms] h-full"></div>
                                    <div className="w-0.5 bg-[#d4af37] animate-[bounce_1s_infinite_300ms] h-2"></div>
                                    <div className="w-0.5 bg-[#d4af37] animate-[bounce_1s_infinite_550ms] h-full"></div>
                                  </div>
                                ) : (
                                  <Play className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#d4af37]" />
                                )}
                                <span className="group-hover:text-[#e4e2e1] transition-colors">{track.name}</span>
                              </div>
                              <span className="text-[10px] text-[#555] font-light">{track.duration}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Details and Specs Accordion */}
                  <div className="border-b border-[#2a2a2a] py-4">
                    <button 
                      onClick={() => setIsSpecsOpen(!isSpecsOpen)}
                      className="w-full flex items-center justify-between text-xs font-mono tracking-widest text-[#e4e2e1] uppercase"
                    >
                      <span>DETAILS & SPECS</span>
                      {isSpecsOpen ? <ChevronUp className="w-4 h-4 text-[#8e9192]" /> : <ChevronDown className="w-4 h-4 text-[#8e9192]" />}
                    </button>
                    
                    {isSpecsOpen && (
                      <div className="pt-4 pb-2 text-[11px] font-mono text-[#8e9192] leading-relaxed flex flex-col gap-1.5 animate-fade-in">
                        <p>LABEL: <span className="text-[#e4e2e1]">{currentAlbum.label}</span></p>
                        <p>RELEASE DATE: <span className="text-[#e4e2e1]">{currentAlbum.releaseDate}</span></p>
                        <p>FORMAT: <span className="text-[#e4e2e1]">{currentAlbum.format}</span></p>
                        <p>GENRE: <span className="text-[#e4e2e1]">{currentAlbum.genre}</span></p>
                        <p>WEIGHT: <span className="text-[#e4e2e1]">180 GRAM PRESS</span></p>
                      </div>
                    )}
                  </div>

                </div>

                {/* Go back helper */}
                <button 
                  onClick={() => setCurrentView("shop")}
                  className="mt-8 self-start flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#8e9192] hover:text-[#d4af37] transition-all uppercase"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to catalog
                </button>

              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: SHOPPING CART (Matched visually 100% to Cart layout) */}
        {currentView === "cart" && (
          <div className="animate-fade-in">
            <h1 className="font-serif text-4xl md:text-6xl text-[#e4e2e1] uppercase tracking-normal mb-1">
              Your Cart
            </h1>
            <p className="font-mono text-xs text-[#8e9192] uppercase tracking-widest mb-10 border-b border-[#2a2a2a] pb-4">
              {cart.length} {cart.length === 1 ? "Item" : "Items"} Reserved
            </p>

            {cart.length === 0 ? (
              <div className="text-center py-24 border border-[#2a2a2a] text-[#8e9192] flex flex-col items-center gap-4">
                <ShoppingBag className="w-10 h-10 text-brand-gold opacity-50" />
                <p className="font-mono text-xs uppercase tracking-widest">Your audiophile cart is empty</p>
                <button 
                  onClick={() => setCurrentView("shop")}
                  className="px-6 py-2.5 border border-[#e4e2e1] text-[#e4e2e1] font-mono text-[10px] tracking-widest uppercase hover:bg-[#e4e2e1] hover:text-[#121212] transition-colors mt-2"
                >
                  Browse the Vault
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Cart items list (Grid columns 8) */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                  {cart.map((item) => (
                    <div 
                      key={item.album.id}
                      className="flex flex-col sm:flex-row gap-6 border-b border-[#2a2a2a] pb-8 group"
                    >
                      {/* Product Mini artwork */}
                      <div 
                        onClick={() => { setSelectedAlbumId(item.album.id); setCurrentView("detail"); }}
                        className="w-full sm:w-[150px] aspect-square bg-[#1a1a1a] border border-[#2a2a2a] group-hover:border-[#3a3320] transition-colors relative overflow-hidden flex-shrink-0 cursor-pointer shadow-lg"
                      >
                        <img 
                          src={item.album.miniImage || item.album.image} 
                          alt={item.album.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Product detail updates */}
                      <div className="flex flex-col justify-between flex-grow">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h2 
                              onClick={() => { setSelectedAlbumId(item.album.id); setCurrentView("detail"); }}
                              className="font-serif text-2xl text-[#e4e2e1] hover:text-[#d4af37] transition-colors cursor-pointer leading-tight font-medium"
                            >
                              {item.album.title}
                            </h2>
                            <p className="text-xs text-[#8e9192] tracking-wider uppercase font-light font-mono mt-1">
                              {item.album.artist}
                            </p>
                            <span className="inline-block mt-2 px-2 py-0.5 border border-[#2a2a2a] text-[9px] text-[#555] font-mono uppercase tracking-widest">
                              {item.album.genre} / Wax LP
                            </span>
                          </div>

                          <div className="text-right">
                            <span className="font-mono text-lg text-[#d4af37] font-semibold">
                              ${(item.album.price * item.quantity).toFixed(2)}
                            </span>
                            <p className="text-[10px] text-[#555] font-mono font-light mt-0.5">
                              ${item.album.price.toFixed(2)} each
                            </p>
                          </div>
                        </div>

                        {/* Interactive Quantity inputs and delete */}
                        <div className="flex justify-between items-center mt-6">
                          <div className="flex items-center gap-3 border-b border-[#2a2a2a] pb-1 w-24">
                            <button 
                              onClick={() => updateQuantity(item.album.id, -1)}
                              className="text-[#8e9192] hover:text-[#d4af37] transition-colors p-0.5"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-sm text-[#e4e2e1] text-center flex-grow">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.album.id, 1)}
                              className="text-[#8e9192] hover:text-[#d4af37] transition-colors p-0.5"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button 
                            onClick={() => removeFromCart(item.album.id)}
                            className="font-mono text-[9px] uppercase tracking-widest text-[#8e9192] hover:text-[#e4e2e1] border-b border-transparent hover:border-[#e4e2e1] py-0.5 transition-all flex items-center gap-1.5"
                          >
                            <Trash2 className="w-3 h-3 text-[#555] group-hover:text-[#e4e2e1]" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Keep browsing check */}
                  <button 
                    onClick={() => setCurrentView("shop")}
                    className="self-start flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#8e9192] hover:text-[#d4af37] transition-all uppercase"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Continue Curation / Shop
                  </button>
                </div>

                {/* Subtotal Order Summary Box (Grid columns 4) */}
                <div className="lg:col-span-4 mt-8 lg:mt-0">
                  <div className="bg-[#1a1a1a] p-6 border border-[#2a2a2a] sticky top-32">
                    <h3 className="font-serif text-lg tracking-wider text-[#e4e2e1] uppercase border-b border-[#2a2a2a] pb-4 mb-4">
                      Order Summary
                    </h3>
                    
                    <div className="flex justify-between text-xs font-mono tracking-widest text-[#8e9192] mb-3">
                      <span>Reserve Subtotal</span>
                      <span className="text-[#e4e2e1]">${cartSubtotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-xs font-mono tracking-widest text-[#8e9192] border-b border-[#2a2a2a] pb-4 mb-4">
                      <span>Shipping (Courier)</span>
                      <span className="text-emerald-500 font-medium">COMPLIMENTARY</span>
                    </div>

                    <div className="flex justify-between items-center mb-6 pt-2">
                      <span className="font-serif text-lg text-[#e4e2e1]">Total Price</span>
                      <span className="font-mono text-2xl text-[#d4af37] font-semibold">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>

                    <button 
                      onClick={() => { setCheckoutStep("form"); setIsCheckoutOpen(true); }}
                      className="w-full py-4 text-xs font-mono tracking-[0.2em] uppercase font-bold text-center border border-[#e4e2e1] text-[#e4e2e1] hover:bg-[#e4e2e1] hover:text-[#121212] transition-all duration-300 active:scale-[0.99]"
                    >
                      PROCEED TO CHECKOUT
                    </button>

                    <div className="mt-4 flex items-center gap-2 justify-center text-[9px] font-mono text-[#8e9192] tracking-wider uppercase">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Securing analog sounds
                    </div>

                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER (Matched Visually to "GROOVE & GLASS" design specs) */}
      <footer className="w-full bg-[#0e0e0e] border-t border-[#2a2a2a] py-12 px-6 md:px-16 mt-20 z-10 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-[#1a1a1a] pb-8 mb-6">
          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#e4e2e1]">
              GROOVE & GLASS
            </h1>
            <p className="text-[10px] font-mono tracking-[0.2em] text-[#8e9192] uppercase">
              Curated Analog Sounds • Pressed on Premium Wax
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[10px] tracking-widest text-[#8e9192] uppercase">
            <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Standard Courier standard privacy policy loaded", "info"); }} className="hover:text-[#e4e2e1] transition-colors">PRIVACY POLICY</a>
            <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Standard purchase legal terms of service loaded", "info"); }} className="hover:text-[#e4e2e1] transition-colors">TERMS OF SERVICE</a>
            <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Worldwide protected vinyl mailing handles", "info"); }} className="hover:text-[#e4e2e1] transition-colors">SHIPPING DETAILS</a>
            <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Subscribed to the GOLD NOTE newsletter", "success"); }} className="hover:text-[#e4e2e1] transition-colors">NEWSLETTER</a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between text-[#8e9192] text-[10px] font-mono tracking-widest uppercase gap-4">
          <p>© {new Date().getFullYear()} GROOVE & GLASS. ALL RIGHTS RESERVED.</p>
          <span className="text-[#3a3a3a]">CRAFTED IN HIGH-FIDELITY DESIGN</span>
        </div>
      </footer>

      {/* Turntable Simulated floating audio deck player */}
      <div className="fixed bottom-0 left-0 w-full bg-[#121212]/95 backdrop-blur-md border-t border-[#2a2a2a] p-4 md:p-5 z-40 flex flex-col md:flex-row items-center gap-4 justify-between shadow-[0_-12px_40px_rgba(0,0,0,0.6)] px-6 md:px-16 animate-slide-up">
        
        {/* Info label */}
        <div className="flex items-center gap-4 w-full md:w-1/3">
          
          {/* Spin disk thumbnail */}
          <div className="relative w-12 h-12 flex-shrink-0 bg-[#000] border border-[#2a2a2a] overflow-hidden">
            <img 
              src={nowPlayingAlbum?.image || ALBUMS[0].image} 
              alt={nowPlayingAlbum?.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-70"
              referrerPolicy="no-referrer"
            />
            {/* Spinning indicator overlay */}
            <div className={`absolute inset-2 rounded-full border-2 border-dashed border-[#d4af37]/70 ${
              isPlaying ? "animate-spin-slow" : "animate-spin-slow-paused"
            }`}></div>
          </div>

          <div className="flex flex-col truncate">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] leading-none mb-1 flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75 ${isPlaying ? "" : "hidden"}`}></span>
                <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${isPlaying ? "bg-emerald-500" : "bg-[#d4af37]"}`}></span>
              </span>
              Now Spinning
            </span>
            <p className="font-serif text-sm text-[#e4e2e1] truncate leading-tight">
              {nowPlayingTrack?.name || "No Needle Hooked"}
            </p>
            <span className="text-[10px] font-mono tracking-wider text-[#8e9192] truncate uppercase">
              {nowPlayingAlbum?.artist || "Master Console"}
            </span>
          </div>

        </div>

        {/* Audio control core buttons */}
        <div className="flex flex-col items-center gap-1.5 w-full md:w-1/3">
          <div className="flex items-center gap-6">
            
            {/* Skip reverse helper */}
            <button 
              onClick={() => triggerToast("Direct physical queue jump restricted", "info")}
              className="text-[#8e9192] hover:text-[#e4e2e1] transition-colors p-1"
              title="Previous Groove"
            >
              <Minus className="w-4 h-4" />
            </button>

            {/* Core Play/Pause */}
            <button 
              onClick={togglePlayback}
              className="w-10 h-10 rounded-none border border-[#e4e2e1] text-[#e4e2e1] p-0 flex items-center justify-center bg-transparent hover:bg-[#e4e2e1] hover:text-[#121212] transition-colors active:scale-95"
              title={isPlaying ? "Lift Stylus Needle" : "Drop Stylus Needle"}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current text-current" /> : <Play className="w-4 h-4 fill-current text-current ml-0.5" />}
            </button>

            {/* Skip forward helper */}
            <button 
              onClick={() => triggerToast("Direct physical queue jump restricted", "info")}
              className="text-[#8e9192] hover:text-[#e4e2e1] transition-colors p-1"
              title="Next Groove"
            >
              <Plus className="w-4 h-4" />
            </button>

          </div>

          {/* Time progress bar */}
          <div className="w-full flex items-center gap-3">
            <span className="text-[9px] font-mono text-[#555]">
              0:{Math.floor(audioProgress * 0.3).toString().padStart(2, "0")}
            </span>
            
            {/* Custom interactive progress rail */}
            <div 
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickPos = (e.clientX - rect.left) / rect.width;
                setAudioProgress(Math.floor(clickPos * 100));
                triggerToast("Stylus needle micro-repositioned", "info");
              }}
              className="h-1 bg-[#2a2a2a] flex-grow flex items-center cursor-pointer relative group-hover:h-1.5 transition-all"
            >
              <div 
                className="h-full bg-[#d4af37] absolute top-0 left-0 transition-all duration-300"
                style={{ width: `${audioProgress}%` }}
              ></div>
              {/* Turntable needle bullet pin */}
              <div 
                className="w-1.5 h-3 bg-[#e4e2e1] absolute top-1/2 -translate-y-1/2 border border-[#121212]"
                style={{ left: `${audioProgress}%` }}
              ></div>
            </div>

            <span className="text-[9px] font-mono text-[#555]">
              0:30
            </span>
          </div>
        </div>

        {/* Technical specs of sound outputs rightward pane */}
        <div className="hidden md:flex items-center justify-end gap-6 w-1/3">
          
          {/* High speed play indicators */}
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#555] tracking-widest uppercase">
            <Volume2 className="w-4 h-4 text-[#8e9192]" />
            <span>HQ ANALOG 180G WAV</span>
          </div>

          <div className="border border-[#2a2a2a] px-3 py-1 text-[8px] font-mono tracking-widest text-[#d4af37] uppercase">
            33 RPM MASTER
          </div>
        </div>

      </div>

      {/* FULLY RESPONSIVE BILLING & CHECKOUT FORM OVERLAY */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-[#121212]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] max-w-lg w-full p-6 md:p-8 animate-fade-in text-[#e4e2e1] relative">
            
            {/* Close */}
            <button 
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 text-[#8e9192] hover:text-[#e4e2e1] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Check progress state */}
            {checkoutStep === "form" && (
              <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-6">
                <div>
                  <span className="text-[9px] font-mono tracking-[0.2em] text-[#d4af37] uppercase">Finalize Purchase</span>
                  <p className="font-serif text-2xl uppercase mt-1">Groove Checking Out</p>
                  <p className="text-xs text-[#8e9192] mt-1 font-mono tracking-wide">
                    Reserve items: {cart.length === 0 ? "Direct album buy" : `${totalItemsCount} pieces`} • Total due: ${cartTotal.toFixed(2)}
                  </p>
                </div>

                {/* Billing inputs */}
                <div className="flex flex-col gap-4 font-mono text-xs">
                  
                  {/* Delivery Info */}
                  <div className="flex flex-col gap-3">
                    <span className="text-[#8e9192] text-[9px] uppercase tracking-widest border-b border-[#2a2a2a] pb-1 font-bold">1. Delivery Address</span>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] tracking-widest uppercase text-[#8e9192] block mb-1">Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={checkoutForm.name}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                          placeholder="Your Name" 
                          className="w-full bg-[#121212] border border-[#2a2a2a] focus:border-[#d4af37] py-2 px-3 text-xs focus:ring-0 text-[#e4e2e1] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] tracking-widest uppercase text-[#8e9192] block mb-1">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={checkoutForm.email}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                          placeholder="VIP@email.com" 
                          className="w-full bg-[#121212] border border-[#2a2a2a] focus:border-[#d4af37] py-2 px-3 text-xs focus:ring-0 text-[#e4e2e1] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[9px] tracking-widest uppercase text-[#8e9192] block mb-1">Full Street Address</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.address}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                        placeholder="Vinyl Ave Street No. 33" 
                        className="w-full bg-[#121212] border border-[#2a2a2a] focus:border-[#d4af37] py-2 px-3 text-xs focus:ring-0 text-[#e4e2e1] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div className="flex flex-col gap-3 mt-1">
                    <span className="text-[#8e9192] text-[9px] uppercase tracking-widest border-b border-[#2a2a2a] pb-1 font-bold">2. Payment Cards</span>
                    <div>
                      <label className="text-[9px] tracking-widest uppercase text-[#8e9192] block mb-1">Credit Card Number</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.cardNumber}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, cardNumber: e.target.value })}
                        placeholder="4000 1234 5678 9010" 
                        className="w-full bg-[#121212] border border-[#2a2a2a] focus:border-[#d4af37] py-2 px-3 text-xs focus:ring-0 text-[#e4e2e1] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] tracking-widest uppercase text-[#8e9192] block mb-1">Expiry Date</label>
                        <input 
                          type="text" 
                          required
                          value={checkoutForm.expiry}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, expiry: e.target.value })}
                          placeholder="MM/YY" 
                          className="w-full bg-[#121212] border border-[#2a2a2a] focus:border-[#d4af37] py-2 px-3 text-xs focus:ring-0 text-[#e4e2e1] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] tracking-widest uppercase text-[#8e9192] block mb-1">CVV Security Code</label>
                        <input 
                          type="text" 
                          required
                          maxLength={3}
                          value={checkoutForm.cvv}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, cvv: e.target.value })}
                          placeholder="123" 
                          className="w-full bg-[#121212] border border-[#2a2a2a] focus:border-[#d4af37] py-2 px-3 text-xs focus:ring-0 text-[#e4e2e1] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                </div>

                <button 
                  type="submit"
                  className="w-full py-4 mt-2 bg-[#d4af37] text-[#121212] font-semibold text-xs tracking-[0.2em] uppercase hover:bg-[#e4e2e1] transition-all"
                >
                  PLACE ORDER • ${cartTotal.toFixed(2)}
                </button>
              </form>
            )}

            {checkoutStep === "submitting" && (
              <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
                <Disc className="w-12 h-12 text-[#d4af37] animate-spin" />
                <p className="font-mono text-sm uppercase tracking-widest">Processing secure transit gateway...</p>
                <p className="text-xs text-[#8e9192] font-light max-w-xs mt-1">
                  Staging direct payment ledger records with YG & Interscope database registries
                </p>
              </div>
            )}

            {checkoutStep === "success" && (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-5">
                <Check className="w-16 h-16 p-3 bg-emerald-500/10 text-emerald-500 rounded-full mb-3" />
                <div>
                  <span className="text-[9px] font-mono tracking-[0.2em] text-[#d4af37] uppercase">Secure Transit complete</span>
                  <p className="font-serif text-3xl uppercase mt-1">Vinyl Reserved!</p>
                  <p className="text-xs text-[#8e9192] mt-2 font-mono tracking-wide leading-relaxed">
                    Order ID: <span className="text-[#e4e2e1] font-bold">#GG-{Math.floor(100000 + Math.random() * 900000)}</span><br/>
                    A receipt confirmation has been issued to <span className="text-[#e4e2e1]">{checkoutForm.email}</span>.<br />
                    Secure premium courier packing initiated!
                  </p>
                </div>
                
                <button 
                  onClick={() => setIsCheckoutOpen(false)}
                  className="px-8 py-3.5 mt-4 border border-[#e4e2e1] text-[#e4e2e1] text-xs font-mono tracking-widest uppercase hover:bg-[#e4e2e1] hover:text-[#121212] transition-colors"
                >
                  Return to library
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* DETAILED HIGH QUALITY IMAGE ZOOM MODAL */}
      {zoomedImage && (
        <div 
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center cursor-zoom-out p-6"
        >
          <img 
            src={zoomedImage} 
            alt="Zoomed cardboard sleeve artwork" 
            className="max-h-[90vh] max-w-[90vw] object-contain shadow-[0_0_80px_rgba(212,175,55,0.2)] animate-fade-in"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

    </div>
  );
}
