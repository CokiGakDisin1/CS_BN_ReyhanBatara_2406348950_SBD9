"use client";
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const brandScrollRef = useRef<HTMLDivElement>(null);

  const scrollBrands = (direction: 'left' | 'right') => {
    if (brandScrollRef.current) {
      const scrollAmount = 600;
      brandScrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const circularBrands = [
    { name: 'Onitsuka Tiger', isLogo: true, logo: <div className="flex flex-col items-center leading-tight"><span className="font-serif font-bold text-[14px]">Onitsuka</span><span className="font-serif italic text-[16px] font-bold">Tiger</span></div> },
    { name: 'Nike', isLogo: true, logo: <div className="relative w-[80px] h-[80px] mix-blend-screen"><Image src="/nike_logo_ref.png" alt="Nike" fill className="object-contain" /></div> },
    { name: 'On', isLogo: true, logo: <div className="flex flex-col items-center"><svg viewBox="0 0 100 150" width="30" height="45" fill="white"><g transform="rotate(-45 50 35)"><path fillRule="evenodd" clipRule="evenodd" d="M50 0 A 35 35 0 1 0 50 70 A 35 35 0 1 0 50 0 Z M50 20 A 15 15 0 1 1 50 50 A 15 15 0 1 1 50 20 Z" /><rect x="70" y="25" width="25" height="20" /></g><path d="M15,150 L35,150 L35,115 C35,106.72 41.72,100 50,100 C58.28,100 65,106.72 65,115 L65,150 L85,150 L85,115 C85,95.67 69.33,80 50,80 C30.67,80 15,95.67 15,115 L15,150 Z" /></svg><span className="text-[8px] mt-1 font-medium">Run on clouds.</span></div> },
    { name: 'Hush Puppies', isLogo: true, logo: <div className="relative w-[80px] h-[80px] mix-blend-multiply"><Image src="/hush_puppies_ref.png" alt="Hush Puppies" fill className="object-contain" /></div> },
    { name: 'MARHEN.J', isLogo: true, logo: <div className="text-[12px] tracking-[0.1em] font-medium">MARHEN.J</div> },
    { name: 'Voucher Deals' },
    { name: 'Fresh Arrival' },
    { name: 'ZALOKAL' },
    { name: 'Clearance Sale' },
    { name: 'Promo Partner' },
    { name: 'Earth Edit' },
    { name: 'Cara Menggunakan Voucher' },
  ];

  const renderMegaMenuContent = () => {
    switch (activeMenu) {
      case 'WANITA':
      case 'PRIA':
      case 'LUXURY':
      case 'BEAUTY':
        return (
          <>
            <div className="w-[250px] bg-[#fcfcfc] border-r border-gray-100 py-6 px-4 flex flex-col">
              <h3 className="text-xl font-light mb-4 px-4 capitalize">{activeMenu.toLowerCase()} <span className="text-sm text-gray-500 ml-2 cursor-pointer hover:underline">Belanja semua</span></h3>
              <div className="flex flex-col space-y-1">
                {['Produk Baru', 'Brands', 'Flagship Store', 'Luxury', 'Zalokal', 'Pakaian', 'Sepatu', 'Tas', 'Jam & Aksesoris'].map((item, i) => (
                  <div key={item} className={`px-4 py-2 cursor-pointer text-sm font-semibold ${i === 0 ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 p-8 bg-white flex gap-12">
              <div className="flex flex-col">
                <h4 className="font-bold text-sm mb-4">Produk Baru <span className="text-gray-400 font-normal ml-2 cursor-pointer hover:text-black">Belanja semua</span></h4>
                <div className="w-[150px]"></div>
              </div>
              <div className="flex flex-col">
                <h4 className="font-bold text-sm mb-4 flex items-center"><span className="mr-2">🏪</span> Brand Paling Top</h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  {['Nike', 'Adidas', 'Hush Puppies', 'H&M', 'Mango', 'On'].map(brand => <li key={brand} className="cursor-pointer hover:text-black">{brand}</li>)}
                </ul>
              </div>
              <div className="flex-1 grid grid-cols-3 gap-4">
                <div className="relative h-[150px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/nike_logo_new.png" alt="Nike" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
                <div className="relative h-[150px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/hush_puppies_text.png" alt="Hush Puppies" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
                <div className="relative h-[150px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all flex items-center justify-center"><div className="text-gray-800 font-bold text-2xl tracking-widest transition-transform group-hover:scale-110">MANGO</div></div>
                <div className="relative h-[150px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/adidas_logo.png" alt="Adidas" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
                <div className="relative h-[150px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/hm_logo.png" alt="H&M" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
                <div className="relative h-[150px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/on_logo.png" alt="On" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
              </div>
            </div>
          </>
        );
      case 'SPORTS':
        return (
          <>
            <div className="w-[250px] bg-[#fcfcfc] border-r border-gray-100 py-6 px-4 flex flex-col">
              <h3 className="text-xl font-light mb-4 px-4 capitalize">Sports <span className="text-sm text-gray-500 ml-2 cursor-pointer hover:underline">Belanja semua</span></h3>
              <div className="flex flex-col space-y-1">
                {['Produk Baru', 'Sports Wanita', 'Sports Pria', 'Sports Anak', 'Berdasarkan Aktivitas', 'Alat Olahraga & suplemen', 'Ramah Lingkungan', 'Zalora Magazine'].map((item, i) => (
                  <div key={item} className={`px-4 py-2 cursor-pointer text-sm font-semibold ${i === 0 ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 p-8 bg-white flex gap-12">
              <div className="flex flex-col w-[150px]">
                <h4 className="font-bold text-sm mb-4">Produk Baru <span className="text-gray-400 font-normal ml-2 cursor-pointer hover:text-black">Belanja semua</span></h4>
              </div>
              <div className="flex flex-col w-[150px]">
                <h4 className="font-bold text-sm mb-4 flex items-center"><span className="mr-2">🏪</span> Brand Paling Top</h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  {['Adidas', 'Nike', 'Under Armour', 'Vans', 'New Balance', 'On'].map(brand => <li key={brand} className="cursor-pointer hover:text-black">{brand}</li>)}
                </ul>
              </div>
              <div className="flex-1 flex flex-col">
                <h4 className="font-extrabold text-sm mb-4 uppercase tracking-widest border-b border-gray-200 pb-2 inline-block">Shop By Brands</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="relative h-[180px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/adidas_logo.png" alt="Adidas" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
                  <div className="relative h-[180px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/nike_logo_new.png" alt="Nike" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
                  <div className="relative h-[180px] bg-white border border-gray-100 group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all"><Image src="/on_logo.png" alt="On" fill className="object-contain p-8 transition-transform group-hover:scale-110" /></div>
                </div>
              </div>
            </div>
          </>
        );
      case 'ANAK':
        return (
          <>
            <div className="w-[250px] bg-[#fcfcfc] border-r border-gray-100 py-6 px-4 flex flex-col">
              <h3 className="text-xl font-light mb-4 px-4 capitalize">Anak <span className="text-sm text-gray-500 ml-2 cursor-pointer hover:underline">Belanja semua</span></h3>
              <div className="flex flex-col space-y-1">
                {['Sale', 'Produk Baru', 'Bayi', 'Perempuan', 'Laki-Laki', 'Zalokal', 'Pakaian', 'Sepatu', 'Jam & Aksesoris'].map((item, i) => (
                  <div key={item} className={`px-4 py-2 cursor-pointer text-sm font-semibold ${i === 0 ? 'bg-gray-100 text-red-700' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {i === 0 && <span className="mr-2">%</span>}
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 p-8 bg-white flex gap-12">
              <div className="flex flex-col">
                <h4 className="font-bold text-sm mb-4 text-red-700">% Sale <span className="text-gray-400 font-normal ml-2 cursor-pointer hover:text-black">Belanja semua</span></h4>
                <ul className="space-y-4 text-sm text-gray-600 font-medium">
                  {['Up To 20%', '20% To 40%', '40% To 60%', '60% To 80%', '80% And Above'].map(perc => <li key={perc} className="cursor-pointer hover:text-black">{perc}</li>)}
                </ul>
              </div>
            </div>
          </>
        );
      default: return null;
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Top Banner */}
      <div className="bg-[#f5f5f5] text-[11px] text-gray-700 py-2 hidden md:flex justify-center space-x-12">
        <div className="flex items-center space-x-1 cursor-pointer hover:text-black transition-colors">
          <span className="font-semibold text-gray-500 border border-gray-400 rounded-full w-4 h-4 flex items-center justify-center text-[8px]">30</span>
          <span>Gratis Pengembalian | S&K berlaku {'>'}</span>
        </div>
        <div className="flex items-center space-x-2 cursor-pointer hover:text-black transition-colors">
          <span className="bg-[#5c2d91] text-white px-1.5 rounded text-[9px] font-bold tracking-wider">VIP</span>
          <span className="font-semibold text-gray-800">ZALORA VIP: <span className="font-normal text-gray-600">UNLIMITED FREE & FASTER DELIVERY {'>'}</span></span>
        </div>
        <div className="flex items-center space-x-2 cursor-pointer hover:text-black transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
          <span>Download & dapatkan DISKON 25% + CASHBACK 5% + DISKON ONGKIR {'>'}</span>
        </div>
      </div>

      <header className="px-6 pt-6 pb-0">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between mb-6">
          <div className="text-4xl font-light tracking-[0.25em] text-[#333]">ZALORA</div>

          <div className="flex-1 max-w-2xl mx-10 relative">
            <input
              type="text"
              placeholder="Cari produk, tren, dan merek."
              value={isSearchFocused ? "All-Day Sneaker Energy \uD83C\uDF3B" : ""}
              onChange={() => { }}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              className="w-full border border-gray-300 rounded-full py-2.5 px-5 pr-12 focus:outline-none focus:border-gray-500 focus:shadow-md text-sm font-medium text-gray-800 transition-all"
            />
            <button className="absolute right-1.5 top-1.5 h-8 w-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors z-10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Search Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-[120%] left-0 w-full bg-white rounded-xl shadow-2xl border border-gray-100 z-50 p-6 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-6 border-b border-gray-100 pb-4 cursor-pointer hover:text-black">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                  <span className="font-medium">All-Day Sneaker Energy 🌻</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-4 text-[15px]">Pencarian populer</h3>
                <div className="flex flex-col space-y-4">
                  {['herschel', 'h&m', 'new balance 1906', 'tumbler', 'playboy', 'obermain', 'shoulder bag', 'speedcat'].map(item => (
                    <div key={item} className="flex items-center space-x-4 text-gray-500 hover:text-black cursor-pointer group">
                      <svg className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                      <span className="text-[14px]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-7 text-[#333]">
            <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="font-bold text-[13px]">Masuk / Daftar</span>
            </div>
            <div className="cursor-pointer hover:text-gray-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div className="cursor-pointer hover:text-gray-600 transition-colors relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
        </div>

        <nav
          className="max-w-[1200px] mx-auto flex space-x-10 text-[13px] font-extrabold text-[#333] tracking-[0.05em] uppercase relative"
          onMouseLeave={() => setActiveMenu(null)}
        >
          {['WANITA', 'PRIA', 'SPORTS', 'ANAK', 'LUXURY', 'BEAUTY'].map(menu => (
            <div
              key={menu}
              className=""
              onMouseEnter={() => setActiveMenu(menu)}
            >
              <Link href="#" className={`block py-3 ${activeMenu === menu ? 'text-black border-b-[3px] border-black' : 'hover:text-black'}`}>
                {menu}
              </Link>
            </div>
          ))}

          {/* Mega Menu Dropdown */}
          {activeMenu && (
            <div className="absolute top-[100%] left-0 w-full bg-white shadow-2xl rounded-b-xl border border-gray-100 z-50 flex min-h-[400px] animate-in slide-in-from-top-2 duration-200">
              {renderMegaMenuContent()}
            </div>
          )}
        </nav>
      </header>

      <main>
        {/* Circular Brands Carousel */}
        <section className="w-full max-w-[1200px] mx-auto px-6 py-8 relative group">
          <style dangerouslySetInnerHTML={{
            __html: `
            .hide-scroll::-webkit-scrollbar { display: none; }
          `}} />
          <div
            ref={brandScrollRef}
            className="flex space-x-6 overflow-x-auto snap-x snap-mandatory items-center pb-4 hide-scroll"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {circularBrands.map((brand, idx) => (
              <div key={idx} className="snap-start flex-shrink-0 flex flex-col items-center space-y-2 cursor-pointer">
                <div className="w-[100px] h-[100px] rounded-full bg-[#2f427b] flex items-center justify-center text-white text-center p-2 shadow-sm hover:scale-105 transition-transform duration-300">
                  {brand.isLogo ? (
                    brand.logo
                  ) : (
                    <span className="text-[13px] font-bold leading-tight px-2">
                      {brand.name.split(' ').map((word, i) => <div key={i}>{word}</div>)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Buttons */}
          <button
            className="absolute left-0 top-[35%] w-10 h-10 bg-white/90 shadow-md hover:bg-white flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
            onClick={() => scrollBrands('left')}
          >
            <span className="text-black text-xl font-bold">{'<'}</span>
          </button>
          <button
            className="absolute right-0 top-[35%] w-10 h-10 bg-white/90 shadow-md hover:bg-white flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
            onClick={() => scrollBrands('right')}
          >
            <span className="text-black text-xl font-bold">{'>'}</span>
          </button>
        </section>

        {/* Got You Splurging Title */}
        <div className="w-full text-center mb-8">
          <h2 className="text-[#333] text-[28px] font-extrabold tracking-wide">Got You Splurging</h2>
        </div>
        <section className="relative w-full h-[600px] mb-10 overflow-hidden group">
          <div
            className="flex w-full h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {/* Slide 1: ZALORA Fashion Wear */}
            <div className="relative w-full h-full flex-shrink-0 bg-[#6db3e6] overflow-hidden flex items-center">
              <div className="absolute right-0 bottom-0 h-full w-[65%] md:w-[60%]">
                <Image src="/hero_banner.png" alt="Fashion Models Running" fill className="object-cover object-left-bottom" priority />
              </div>
              <div className="absolute bottom-0 left-0 w-full h-[15%] bg-[#d235e2] z-0"></div>
              <div className="relative z-10 max-w-[1200px] mx-auto w-full px-12 flex flex-col justify-center pb-12">
                <div className="text-4xl font-light tracking-[0.25em] text-white mb-10">ZALORA</div>
                <div className="font-serif font-extrabold leading-[1.1] mb-8 tracking-wide">
                  <h1 className="text-[5.5rem] text-white drop-shadow-md">Fashion</h1>
                  <h1 className="text-[5.5rem] text-[#d235e2] drop-shadow-md">Wear</h1>
                </div>
                <p className="text-xl text-white max-w-sm leading-relaxed drop-shadow-sm font-medium">
                  Fresh drops. Standout looks.<br />Curated pieces. Exclusive deals.
                </p>
              </div>
            </div>

            {/* Slide 2: ON Cloudsurfer Next */}
            <div className="relative w-full h-full flex-shrink-0 flex overflow-hidden">
              <div className="w-[55%] h-full relative bg-gray-200">
                <Image src="/cloudsurfer_shoe.png" alt="ON Cloudsurfer Next" fill className="object-cover" priority />
              </div>
              <div className="w-[45%] h-full bg-black relative flex flex-col justify-center pl-16 pr-10">
                <div className="absolute top-10 right-10 text-white">
                  <svg viewBox="0 0 100 150" width="55" height="82.5" fill="white">
                    <g transform="rotate(-45 50 35)">
                      <path fillRule="evenodd" clipRule="evenodd" d="M50 0 A 35 35 0 1 0 50 70 A 35 35 0 1 0 50 0 Z M50 20 A 15 15 0 1 1 50 50 A 15 15 0 1 1 50 20 Z" />
                      <rect x="70" y="25" width="25" height="20" />
                    </g>
                    <path d="M15,150 L35,150 L35,115 C35,106.72 41.72,100 50,100 C58.28,100 65,106.72 65,115 L65,150 L85,150 L85,115 C85,95.67 69.33,80 50,80 C30.67,80 15,95.67 15,115 L15,150 Z" />
                  </svg>
                </div>
                <div className="font-serif font-extrabold text-[4.2rem] leading-[0.95] text-white tracking-widest mb-10">
                  <h2 style={{ fontFamily: 'Georgia, serif' }}>CLOUDSURFER</h2>
                  <h2 style={{ fontFamily: 'Georgia, serif' }}>NEXT</h2>
                </div>
                <p className="text-2xl text-gray-200 font-medium tracking-wide mb-16">
                  Real Rolling Energy
                </p>
                <div>
                  <button className="bg-[#e8e8e8] text-black text-sm font-bold tracking-widest px-8 py-3 hover:bg-white transition-colors">
                    SHOP NOW {'>'}
                  </button>
                </div>
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-black/60 flex items-center justify-center z-20">
                <div className="text-white text-sm font-bold tracking-widest transform -rotate-90 whitespace-nowrap">
                  EXCLUSIVE DROP!
                </div>
              </div>
            </div>

            {/* Slide 3: Garmin Fenix 8 */}
            <div className="relative w-full h-full flex-shrink-0 flex overflow-hidden">
              <div className="w-[45%] h-full bg-black relative flex flex-col justify-center pl-20 pr-10">
                <div className="absolute top-12 left-20 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#e87a30] rounded flex items-center justify-center text-white font-bold text-xl">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z" /><path d="M9 9h6v6H9z" /></svg>
                  </div>
                  <span className="text-white text-2xl font-bold tracking-wider">MACHTWATCH</span>
                </div>
                <div className="font-serif font-extrabold text-[4.5rem] leading-[1.1] text-white tracking-wider mb-12 mt-10">
                  <h2 style={{ fontFamily: 'Georgia, serif' }}>Mastered Your</h2>
                  <h2 style={{ fontFamily: 'Georgia, serif' }}>Sports with</h2>
                  <h2 style={{ fontFamily: 'Georgia, serif' }}>Fenix 8</h2>
                </div>
                <div>
                  <button className="bg-[#e8e8e8] text-black text-sm font-bold tracking-widest px-8 py-3 hover:bg-white transition-colors">
                    SHOP NOW {'>'}
                  </button>
                </div>
              </div>
              <div className="w-[55%] h-full relative bg-red-900">
                <Image src="/garmin_watch.png" alt="Garmin Fenix 8" fill className="object-cover" priority />
                <div className="absolute top-12 right-12 text-right">
                  <div className="text-white text-xs font-bold tracking-widest mb-1">ZALORA</div>
                  <div className="text-white text-2xl font-black leading-tight">SUPER<br />BRAND<br />DAY</div>
                </div>
              </div>
            </div>
            {/* Slide 4: Marathon Season */}
            <div className="relative w-full h-full flex-shrink-0 flex overflow-hidden bg-[#111]">
              {/* Right Side: The User's Friend Image */}
              <div className="absolute right-0 top-0 w-[60%] h-full z-10" style={{ maskImage: 'linear-gradient(to right, transparent, black 15%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%)' }}>
                <Image src="/friend_running_4k.png" alt="Running" fill className="object-cover object-[center_30%]" priority quality={100} unoptimized />
              </div>

              {/* Left Side: Text Area */}
              <div className="w-[50%] h-full relative flex flex-col justify-center pl-20 pr-10 z-20">
                {/* Background Orange Elements (Simulating the shape from Image 17) */}
                <div className="absolute left-[70%] top-0 bottom-0 w-[40%] flex flex-col justify-between py-10 opacity-90 mix-blend-screen pointer-events-none">
                  <div className="w-full h-[40%] bg-[#e86e24] rounded-r-[100px] blur-[1px]"></div>
                  <div className="w-full h-[40%] bg-[#e86e24] rounded-r-[100px] blur-[1px]"></div>
                </div>

                <div className="text-gray-200 text-xl font-semibold tracking-[0.1em] mb-6 drop-shadow-md">
                  MARATHON SEASON 2026
                </div>
                <div className="font-serif font-black italic text-[4.2rem] leading-[1.05] tracking-wide mb-12 drop-shadow-xl uppercase relative z-30">
                  <h2 className="text-white" style={{ fontFamily: 'Georgia, serif' }}>RUNNINGDAY,</h2>
                  <h2 className="text-[#e86e24]" style={{ fontFamily: 'Georgia, serif' }}>BEYOND</h2>
                  <h2 className="text-[#e86e24]" style={{ fontFamily: 'Georgia, serif' }}>ADVANCE</h2>
                </div>
                <div className="relative z-30">
                  <button className="text-white text-sm font-bold tracking-widest hover:text-[#e86e24] transition-colors flex items-center">
                    SHOP NOW <span className="ml-2 font-black">{'>'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3 z-30">
            {[0, 1, 2, 3].map((idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${currentSlide === idx ? 'bg-white' : 'bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/50 hover:bg-white flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-30"
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? 3 : prev - 1))}
          >
            <span className="text-black text-xl font-bold">{'<'}</span>
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/50 hover:bg-white flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-30"
            onClick={() => setCurrentSlide((prev) => (prev === 3 ? 0 : prev + 1))}
          >
            <span className="text-black text-xl font-bold">{'>'}</span>
          </button>
        </section>

        {/* --- SECTION: PROMO BANNERS --- */}
        <section className="max-w-[1200px] mx-auto px-4 mt-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[16/9] bg-gray-100 group cursor-pointer overflow-hidden">
              <Image src="/nike_runner_4k_1776943721066.png" alt="Promo" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-6 left-6 text-white z-10">
                <h3 className="text-3xl font-black italic uppercase tracking-wider mb-2 drop-shadow-md">RUN FURTHER</h3>
                <p className="font-semibold underline underline-offset-4 drop-shadow-sm">SHOP NOW</p>
              </div>
            </div>
            <div className="relative aspect-[16/9] bg-gray-100 group cursor-pointer overflow-hidden">
              <Image src="/onitsuka_street_4k_1776943738247.png" alt="Promo" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-6 left-6 text-white z-10">
                <h3 className="text-3xl font-black italic uppercase tracking-wider mb-2 drop-shadow-md">STREET STYLE</h3>
                <p className="font-semibold underline underline-offset-4 drop-shadow-sm">SHOP NOW</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION: TRENDING PRODUCT CAROUSEL --- */}
        <section className="max-w-[1200px] mx-auto px-4 mt-16 relative group">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold tracking-widest uppercase">TRENDING NOW</h2>
            <Link href="#" className="text-sm font-semibold hover:underline">VIEW ALL</Link>
          </div>
          <div className="flex space-x-4 overflow-x-auto pb-6 hide-scroll" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {[
              { brand: 'Nike', name: "Men's Air Zoom", price: 'Rp 2.499.000', img: '/product_nike_shoe_1776943754848.png', oldPrice: 'Rp 2.999.000', tag: '-15%' },
              { brand: 'Onitsuka Tiger', name: "Mexico 66", price: 'Rp 1.899.000', img: '/onitsuka_street_4k_1776943738247.png', tag: 'NEW' },
              { brand: 'Adidas', name: "Ultraboost Light", price: 'Rp 3.300.000', img: '/product_adidas_shoe_1776943768894.png' },
              { brand: 'Hush Puppies', name: "Men's Heath Sneaker", price: 'Rp 1.299.000', img: '/product_hush_puppies_1776943784241.png' },
              { brand: 'On', name: "Cloudmonster", price: 'Rp 2.899.000', img: '/cloudsurfer_shoe.png' },
              { brand: 'Garmin', name: "Fenix 8 Sapphire", price: 'Rp 16.599.000', img: '/garmin_watch.png', oldPrice: 'Rp 17.599.000', tag: '-5%' }
            ].map((item, idx) => (
              <div key={idx} className="flex-shrink-0 w-[220px] cursor-pointer group/card">
                <div className="relative aspect-[3/4] bg-gray-100 mb-3 overflow-hidden">
                  <Image src={item.img} alt="Product" fill className="object-cover group-hover/card:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/5 transition-colors z-10" />
                  <div className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm z-20">
                    <svg className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  </div>
                  {item.tag && <div className={`absolute top-0 left-0 text-white text-[10px] font-bold px-2 py-1 tracking-wider uppercase z-20 ${item.tag === 'NEW' ? 'bg-black' : 'bg-red-600'}`}>{item.tag}</div>}

                  {/* Hover Add to Cart Button */}
                  <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover/card:translate-y-0 transition-transform duration-300 z-20">
                    <button className="w-full bg-white text-black text-xs font-bold py-3 uppercase hover:bg-gray-100">Tambahkan ke tas</button>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="font-bold text-sm tracking-wide">{item.brand}</span>
                  <span className="text-gray-600 text-xs truncate">{item.name}</span>
                  <div className="flex space-x-2 items-center mt-1">
                    {item.oldPrice ? (
                      <>
                        <span className="text-red-600 font-bold text-sm">{item.price}</span>
                        <span className="text-gray-400 text-xs line-through">{item.oldPrice}</span>
                      </>
                    ) : (
                      <span className="font-bold text-sm">{item.price}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="absolute left-0 top-[45%] w-10 h-10 bg-white/90 shadow-md hover:bg-white flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-30">
            <span className="text-black text-xl font-bold">{'<'}</span>
          </button>
          <button className="absolute right-0 top-[45%] w-10 h-10 bg-white/90 shadow-md hover:bg-white flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-30">
            <span className="text-black text-xl font-bold">{'>'}</span>
          </button>
        </section>

        {/* --- SECTION: SHOP BY CATEGORY --- */}
        <section className="max-w-[1200px] mx-auto px-4 mt-16">
          <h2 className="text-xl font-bold tracking-widest uppercase mb-6 text-center">SHOP BY CATEGORY</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { cat: 'SNEAKERS', img: '/category_sneakers_1776943799173.png' },
              { cat: 'SPORTSWEAR', img: '/nike_runner_4k_1776943721066.png' },
              { cat: 'WATCHES', img: '/garmin_watch.png' },
              { cat: 'ACCESSORIES', img: '/friend_running.jpg' }
            ].map((item, i) => (
              <div key={item.cat} className="relative aspect-square bg-gray-100 group cursor-pointer overflow-hidden rounded-full">
                <Image src={item.img} alt={item.cat} fill className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-white/90 text-black px-4 py-2 text-sm font-bold tracking-widest group-hover:bg-white transition-colors">{item.cat}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- SECTION: TOP BRANDS --- */}
        <section className="max-w-[1200px] mx-auto px-4 mt-16 mb-20">
          <h2 className="text-xl font-bold tracking-widest uppercase mb-6 text-center">FEATURED BRANDS</h2>
          <div className="grid grid-cols-5 gap-4">
            {['/nike_logo_new.png', '/adidas_logo.png', '/on_logo.png', '/hm_logo.png', '/hush_puppies_text.png'].map((logo, i) => (
              <div key={i} className="aspect-[3/2] border border-gray-200 flex items-center justify-center p-6 hover:shadow-md transition-shadow cursor-pointer bg-white">
                <div className="relative w-full h-full">
                  <Image src={logo} alt="Brand" fill className="object-contain" />
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* --- SECTION: SEO TEXT --- */}
      <section className="max-w-[1200px] mx-auto px-4 mt-20 mb-12 text-[#666] text-[11px] leading-relaxed">
        <h3 className="font-semibold text-[13px] mb-3 text-black">BELANJA ONLINE FASHION PRIA TERBARU</h3>
        <p className="mb-4">
          ZALORA Indonesia adalah pusat tren fashion pria, mempunyai ribuan produk mulai dari kaos, celana jeans, sepatu kets hingga sepatu formal, dompet, dan ikat pinggang. Kami memiliki label desainer dan brand terbaru, mencakup beragam gaya mulai modern minimalis, professional, akhir pekan santai, dan banyak lagi. Pilihan Kami sangat bisa melengkapi gaya Anda dari atas ke bawah dimana Anda dapat menemukan kemeja dengan gaya klasik dan kontemporer, dan bahkan perlengkapan olahraga seperti sepatu lari, sepatu slip on, pakaian, kaos lengan pendek, kaos lengan panjang, kaos polo dan perlengkapan olahraga.<br /><br />
          Selain pakaian, ZALORA Indonesia juga menyediakan sejumlah aksesoris untuk melengkapi gayamu. Berbagai jenis jam tangan, seperti smart watch, jam tangan klasik, dan jam mewah. Koleksi tas lengkap: tas punggung, ransel, selempang, dan tas laptop. ZALORA Indonesia juga memenuhi kebutuhan perawatan pria, mulai dari perawatan kulit dan rambut, serta kebutuhan mencukur dan parfum. Kacamata pria juga tersedia dan Anda dapat memilih model yang trendi atau fungsional. Selain pakaian sehari-hari tersedia juga perlengakapan sholat dan baju koko untuk dikenakan saat beribadah serta masih banyak lagi.<br /><br />
          Teruntuk pria yang selalu ingin membuat kesan terbaik melalui penampilan, ZALORA Indonesia adalah pilihan tepat dan memiliki semua yang Anda butuhkan.
        </p>

        <h3 className="font-semibold text-[13px] mb-3 text-black mt-6">Koleksi Lengkap Fashion Pria dari Brand-brand Terbaik</h3>
        <p className="mb-4">
          Fashion tidak hanya bagi kaum wanita, fashion juga sangat erat hubungannya dengan para pria dan seolah sudah menjadi kebutuhan. Oleh sebab itu ZALORA Indonesia juga berupaya menjawab kebutuhan fashion pria ini dengan menawarkan berbagai macam produk fashion lengkap dari mulai pakaian pria, sepatu pria, aksesoris pria, dan juga baju muslim untuk pria dengan harga spesial. Brand-brand ternama lokal dan internasional dengan kualitas terbaik yang siap memberikan kepuasan akan trend fashion pria saat ini dapat Anda jumpai di ZALORA Indonesia. Untuk tampil menarik dan lebih baik selalu ikuti perkembangan fashion pria bersama ZALORA Indonesia.<br /><br />
          Kami juga memberikan layanan GRATIS pengembalian jika barang yang Anda pesan tidak sesuai. Disaat Anda mencari kebutuhan fashion pria, ZALORA Indonesia adalah toko fashion online yang paling tepat untuk Anda. Selamat berbelanja dan selalu cek di zalora.co.id!
        </p>

        <h3 className="font-semibold text-[13px] mb-3 text-black mt-6">Kategori Fashion Pria di ZALORA Indonesia</h3>
        <p className="mb-4">
          <strong className="text-black">Atasan Pria:</strong> Temukan koleksi atasan pria mulai dari t-shirt, kemeja, polo shirt, hoodie, hingga jaket. ZALORA menawarkan berbagai pilihan bahan yang nyaman seperti katun, linen, dan polyester, dengan beragam motif dan warna yang stylish.<br />
          <strong className="text-black">Bawahan Pria:</strong> ZALORA juga menyediakan berbagai jenis bawahan pria, termasuk celana jeans, chino, jogger, celana pendek, dan celana formal. Dapatkan gaya yang tepat untuk setiap aktivitas, baik untuk tampilan santai maupun profesional.<br />
          <strong className="text-black">Outerwear Pria:</strong> Tampil gaya dan hangat dengan koleksi outerwear pria terbaru, termasuk jaket bomber, jaket parka, blazer, hingga jaket varsity. Outerwear ini bisa menjadi elemen penting untuk melengkapi tampilan Anda di cuaca dingin atau saat bepergian.<br />
          <strong className="text-black">Aksesoris Pria:</strong> Lengkapi penampilan Anda dengan aksesoris pria terkini seperti topi, sabuk, kacamata hitam, hingga jam tangan. Aksesoris yang tepat bisa memberikan sentuhan elegan dan gaya pada pakaian Anda.<br />
          <strong className="text-black">Sepatu Pria:</strong> Temukan berbagai pilihan sepatu pria yang stylish dan nyaman di ZALORA. Dari sneakers kasual, sepatu formal, boots, hingga sandal, semuanya tersedia untuk melengkapi gaya Anda.<br />
          <strong className="text-black">Olahraga dan Pakaian Aktif:</strong> ZALORA juga menyediakan pakaian olahraga dan aktif untuk pria, termasuk kaos olahraga, celana training, dan sepatu running dari brand-brand ternama yang dirancang untuk kenyamanan dan performa optimal.
        </p>

        <h3 className="font-semibold text-[13px] mb-3 text-black mt-6">Keunggulan Berbelanja Fashion Pria di ZALORA Indonesia</h3>
        <p className="mb-4">
          <strong className="text-black">Pilihan Merek Terlengkap:</strong> ZALORA menyediakan berbagai pilihan merek fashion pria, mulai dari brand lokal terkenal hingga brand internasional premium. Anda dapat menemukan item fashion dari merek-merek seperti Nike, Adidas, Levi's, H&M, Mango Man, dan masih banyak lagi.<br />
          <strong className="text-black">Tren Terkini:</strong> Dengan koleksi yang selalu diperbarui, ZALORA memastikan Anda selalu mengikuti tren fashion pria terbaru. Dapatkan item fashion yang sedang tren, mulai dari streetwear hingga smart casual, untuk tampil stylish di setiap kesempatan.<br />
          <strong className="text-black">Belanja Mudah dan Aman:</strong> Nikmati kemudahan belanja online di ZALORA dengan sistem pembayaran yang aman, berbagai metode pembayaran, serta opsi pembayaran di tempat (COD) yang tersedia di seluruh Indonesia.<br />
          <strong className="text-black">Pengiriman Cepat dan Gratis:</strong> ZALORA menawarkan pengiriman cepat dengan opsi pengiriman gratis untuk pembelian di atas jumlah tertentu, memastikan barang Anda sampai dengan cepat dan tepat.<br />
          <strong className="text-black">Kebijakan Pengembalian yang Mudah:</strong> Jika ukuran atau item yang Anda beli tidak sesuai, ZALORA menawarkan kebijakan pengembalian yang fleksibel sehingga Anda bisa berbelanja tanpa khawatir.
        </p>

        <div className="flex items-center space-x-2 mt-8">
          <strong className="text-black text-[10px] uppercase">KATEGORI:</strong>
          <div className="flex flex-wrap gap-2 text-[10px]">
            {['Luxury', 'Zalokal', 'Pakaian', 'Sepatu', 'Tas', 'Jam & Aksesoris', 'Baju Muslim', 'Sports', 'Batik', "Men's Care"].map(cat => (
              <span key={cat} className="hover:underline cursor-pointer border-l border-gray-400 pl-2 first:border-0 first:pl-0 text-black">{cat}</span>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: DIRECTORY GRIDS --- */}
      <section className="max-w-[1200px] mx-auto px-4 mt-8 pb-12 border-t border-b border-gray-200">
        <div className="grid grid-cols-2 gap-12 mt-8">
          <div>
            <h3 className="font-bold text-xs mb-6 uppercase tracking-wider">Brand Paling Top</h3>
            <div className="grid grid-cols-3 gap-y-3 text-[11px] text-[#666]">
              <span className="hover:underline cursor-pointer">Guess</span>
              <span className="hover:underline cursor-pointer">Birkenstock</span>
              <span className="hover:underline cursor-pointer">Melissa</span>
              <span className="hover:underline cursor-pointer">Havaianas</span>
              <span className="hover:underline cursor-pointer">CHRISTIAN LOUBOUTIN</span>
              <span className="hover:underline cursor-pointer">Nike</span>
              <span className="hover:underline cursor-pointer">Wrangler</span>
              <span className="hover:underline cursor-pointer">CLARKS</span>
              <span className="hover:underline cursor-pointer">Superdry</span>
              <span className="hover:underline cursor-pointer">Dr. Martens</span>
              <span className="hover:underline cursor-pointer">Dior</span>
              <span className="hover:underline cursor-pointer">VANS</span>
              <span className="hover:underline cursor-pointer">ALDO</span>
              <span className="hover:underline cursor-pointer">Lacoste</span>
              <span className="hover:underline cursor-pointer">Skechers</span>
              <span className="hover:underline cursor-pointer">Timberland</span>
              <span className="hover:underline cursor-pointer">FILA</span>
              <span className="hover:underline cursor-pointer">Samsonite</span>
              <span className="hover:underline cursor-pointer">Converse</span>
              <span className="hover:underline cursor-pointer">Puma</span>
              <span className="hover:underline cursor-pointer">New Balance</span>
              <span className="hover:underline cursor-pointer">Keds</span>
              <span className="hover:underline cursor-pointer">ADIDAS</span>
              <span className="hover:underline cursor-pointer">Levi's Jeans</span>
              <span className="hover:underline cursor-pointer">Rockport</span>
              <span className="hover:underline cursor-pointer">Crocs</span>
              <span className="hover:underline cursor-pointer">Mango</span>
              <span className="hover:underline cursor-pointer">Hush Puppies</span>
              <span className="hover:underline cursor-pointer">Volcom</span>
              <span className="hover:underline cursor-pointer">Rip Curl</span>
            </div>
            <p className="text-[11px] font-bold mt-4 underline cursor-pointer">Show More</p>
          </div>
          <div>
            <h3 className="font-bold text-xs mb-6 uppercase tracking-wider">Pencarian Populer</h3>
            <div className="grid grid-cols-3 gap-y-3 text-[11px] text-[#666]">
              <span className="hover:underline cursor-pointer">Baju Lebaran</span>
              <span className="hover:underline cursor-pointer">Baju Koko</span>
              <span className="hover:underline cursor-pointer">Baju Gamis</span>
              <span className="hover:underline cursor-pointer">Baju Atasan Wanita</span>
              <span className="hover:underline cursor-pointer">Sepatu Wanita</span>
              <span className="hover:underline cursor-pointer">Batik</span>
              <span className="hover:underline cursor-pointer">Baju Tidur</span>
              <span className="hover:underline cursor-pointer">Harbolnas 12.12</span>
              <span className="hover:underline cursor-pointer">Fashion Terbaru</span>
              <span className="hover:underline cursor-pointer">Jilbab</span>
              <span className="hover:underline cursor-pointer">Jam Tangan</span>
              <span className="hover:underline cursor-pointer">Harbolnas</span>
              <span className="hover:underline cursor-pointer">Dompet Pria</span>
              <span className="hover:underline cursor-pointer">Sepatu Sneakers Pria</span>
              <span className="hover:underline cursor-pointer">Baju Wanita</span>
              <span className="hover:underline cursor-pointer">Pakaian Olahraga</span>
              <span className="hover:underline cursor-pointer">Jam Tangan Pria</span>
              <span className="hover:underline cursor-pointer">elektronik</span>
              <span className="hover:underline cursor-pointer">Promo 11.11</span>
              <span className="hover:underline cursor-pointer">Big Sale</span>
              <span className="hover:underline cursor-pointer">Tote Bag Luxury</span>
              <span className="hover:underline cursor-pointer">Skincare</span>
              <span className="hover:underline cursor-pointer">Baju Muslim</span>
              <span className="hover:underline cursor-pointer">Sepatu Running</span>
              <span className="hover:underline cursor-pointer">Sepatu Sneakers Wanita</span>
              <span className="hover:underline cursor-pointer">Outfit Pria</span>
              <span className="hover:underline cursor-pointer">Jumpsuits</span>
              <span className="hover:underline cursor-pointer">Tas</span>
              <span className="hover:underline cursor-pointer">Fashion Anak</span>
              <span className="hover:underline cursor-pointer">Tas Luxury Wanita</span>
            </div>
            <p className="text-[11px] font-bold mt-4 underline cursor-pointer">Show More</p>
          </div>
        </div>
      </section>

      {/* --- SECTION: TRUST BADGES & PARTNERS --- */}
      <section className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="grid grid-cols-6 gap-6">
          <div>
            <h4 className="font-bold text-[11px] mb-4 text-black">A company by</h4>
            <div className="text-3xl font-black tracking-tighter">GFG <span className="text-[9px] font-normal leading-tight inline-block align-middle ml-1">GLOBAL<br />FASHION<br />GROUP</span></div>
          </div>
          <div>
            <h4 className="font-bold text-[11px] mb-4 text-black">Lokasi kami</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="w-6 h-4 bg-red-600 relative overflow-hidden"><div className="absolute top-0 right-0 w-full h-1/2 bg-white border-b border-gray-200"></div></div>
              <div className="w-6 h-4 bg-yellow-400 relative overflow-hidden flex items-center justify-center"><div className="w-3 h-3 bg-red-600 rounded-full"></div></div>
              <div className="w-6 h-4 bg-white border border-gray-200 relative"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] text-red-600">★</div></div>
              <div className="w-6 h-4 bg-red-600 relative overflow-hidden flex items-center justify-center"><div className="text-white text-[8px]">⭐</div></div>
              <div className="w-6 h-4 bg-blue-800 relative overflow-hidden"><div className="absolute bottom-0 w-full h-1/2 bg-red-600"></div><div className="absolute left-0 w-1/3 h-full bg-white flex items-center justify-center text-yellow-500 text-[6px]">☼</div></div>
              <div className="w-6 h-4 bg-red-600 relative overflow-hidden"><div className="absolute bottom-0 w-full h-1/2 bg-white"></div></div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[11px] mb-4 text-black">Pembayaran</h4>
            <div className="grid grid-cols-3 gap-2">
              <span className="text-[10px] font-bold text-blue-800 border border-gray-200 text-center py-0.5">VISA</span>
              <span className="text-[10px] font-bold text-orange-600 border border-gray-200 text-center py-0.5">MC</span>
              <span className="text-[10px] font-bold text-blue-600 border border-gray-200 text-center py-0.5">BCA</span>
              <span className="text-[10px] font-bold text-green-700 border border-gray-200 text-center py-0.5">BNI</span>
              <span className="text-[10px] font-bold text-yellow-600 border border-gray-200 text-center py-0.5">mandiri</span>
              <span className="text-[10px] font-bold text-blue-500 border border-gray-200 text-center py-0.5">CIMB</span>
              <span className="text-[10px] font-bold text-purple-600 border border-gray-200 text-center py-0.5">OVO</span>
              <span className="text-[10px] font-bold text-blue-400 border border-gray-200 text-center py-0.5">DANA</span>
              <span className="text-[8px] font-bold text-green-600 border border-gray-200 text-center py-0.5 whitespace-nowrap overflow-hidden">Indomaret</span>
              <span className="text-[10px] font-bold text-gray-500 border border-gray-200 text-center py-0.5">COD</span>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[11px] mb-4 text-black">Jasa pengiriman</h4>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-[10px] font-bold text-red-600 border border-gray-200 text-center py-0.5">JNE</span>
              <span className="text-[10px] font-bold text-red-500 border border-gray-200 text-center py-0.5">J&T</span>
              <span className="text-[10px] font-bold text-black border border-gray-200 text-center py-0.5">Sicepat</span>
              <span className="text-[10px] font-bold text-blue-600 border border-gray-200 text-center py-0.5">Ninja</span>
              <span className="text-[10px] font-bold text-yellow-600 border border-gray-200 text-center py-0.5">Pos</span>
              <span className="text-[10px] font-bold text-blue-400 border border-gray-200 text-center py-0.5">Anteraja</span>
              <span className="text-[10px] font-bold text-green-600 border border-gray-200 text-center py-0.5">Grab</span>
              <span className="text-[10px] font-bold text-green-500 border border-gray-200 text-center py-0.5">Gojek</span>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[11px] mb-4 text-black">Partner kami</h4>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-[10px] font-bold text-blue-600 border border-gray-200 text-center py-0.5">BCA</span>
              <span className="text-[10px] font-bold text-green-700 border border-gray-200 text-center py-0.5">BNI</span>
              <span className="text-[10px] font-bold text-yellow-600 border border-gray-200 text-center py-0.5">mandiri</span>
              <span className="text-[10px] font-bold text-blue-500 border border-gray-200 text-center py-0.5">BRI</span>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[11px] mb-4 text-black uppercase">Sistem Keamanan</h4>
            <div className="flex flex-col space-y-2 text-[10px] text-[#666]">
              <div className="flex items-center"><span className="text-green-500 mr-2">✓</span> PCI Security Standard</div>
              <div className="flex items-center"><span className="text-green-500 mr-2">✓</span> Cardholder Protection</div>
              <div className="flex items-center"><span className="text-green-500 mr-2">✓</span> Encrypted Network</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MASSIVE BLACK FOOTER --- */}
      <footer className="bg-black text-white pt-16 pb-8 text-xs font-sans">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-12 gap-8 mb-12">

          <div className="col-span-3">
            <div className="text-3xl font-light tracking-[0.2em] mb-6 text-gray-300">ZALORA</div>
            <p className="text-[10px] text-gray-400 leading-relaxed mb-6">
              Sebagai Pusat Fashion Online di Asia, kami menciptakan kemungkinan-kemungkinan gaya tanpa batas dengan cara memperluas jangkauan produk, mulai dari produk internasional hingga produk lokal dambaan. Kami menjadikan Anda sebagai pusatnya. <strong className="text-white">Bersama ZALORA, You Own Now.</strong>
            </p>
            <h4 className="font-bold text-[10px] mb-2 text-white">Layanan Pengaduan Konsumen</h4>
            <div className="text-[10px] text-gray-400 space-y-1">
              <p><strong className="text-gray-300">ZALORA</strong></p>
              <p>E-mail: customer@id.zalora.com</p>
              <p>Telepon: 021-29490100</p>
              <p><strong className="text-gray-300">Direktorat Jenderal Perlindungan Konsumen dan Tertib Niaga</strong></p>
              <p>Kementerian Perdagangan RI</p>
              <p>WhatsApp: +62 853 1111 1010</p>
            </div>
          </div>

          <div className="col-span-2">
            <h3 className="font-bold tracking-wider uppercase mb-6 text-[10px]">Layanan</h3>
            <ul className="space-y-3 text-[10px] text-gray-400">
              {['Bantuan', 'Cara Pengembalian', 'Product Index', 'Promo Partner Kami', 'Konfirmasi Transfer', 'Hubungi Kami', 'Cara Berjualan', 'Pengembalian Ongkir', 'Status Order', 'Brand di Zalora'].map(link => <li key={link} className="hover:text-white cursor-pointer transition-colors">{link}</li>)}
            </ul>
          </div>

          <div className="col-span-2">
            <h3 className="font-bold tracking-wider uppercase mb-6 text-[10px]">Tentang Kami</h3>
            <ul className="space-y-3 text-[10px] text-gray-400">
              {['About Us', 'Promosikan Brand Anda', 'Pers/Media', 'Karir', 'Persyaratan & Ketentuan', 'Kebijakan Privasi', 'Responsible Disclosure', 'Influencer Program', 'ZALORA THREAD'].map(link => <li key={link} className="hover:text-white cursor-pointer transition-colors">{link}</li>)}
            </ul>
          </div>

          <div className="col-span-5 pl-8">
            <h3 className="font-bold tracking-wider uppercase mb-4 text-[11px]">Anda Baru Di Zalora</h3>
            <p className="text-[10px] text-gray-400 mb-4 leading-relaxed">
              Dapatkan berita mode terbaru dan penawaran produk hanya dengan subscribe newsletter kami.
            </p>
            <div className="mb-4">
              <label className="text-[10px] text-gray-400 block mb-1">Alamat email Kamu</label>
              <input type="text" className="w-full bg-white text-black text-xs px-3 py-2 outline-none rounded-sm" />
            </div>
            <div className="flex space-x-2 mb-4">
              <button className="flex-1 border border-white text-white text-[10px] font-bold py-2 uppercase hover:bg-white hover:text-black transition-colors rounded-sm">WANITA</button>
              <button className="flex-1 border border-white text-white text-[10px] font-bold py-2 uppercase hover:bg-white hover:text-black transition-colors rounded-sm">PRIA</button>
            </div>
            <p className="text-[9px] text-gray-500 mb-10 leading-relaxed">
              Dengan mendaftar, Anda menyetujui persyaratan dalam <span className="underline cursor-pointer">Kebijakan Privasi</span> kami
            </p>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold tracking-wider uppercase mb-4 text-[10px]">Temukan Kami</h3>
                <div className="flex space-x-3">
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-gray-200 text-black font-bold">f</div>
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-gray-200 text-black font-bold">in</div>
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-gray-200 text-black font-bold">ig</div>
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-gray-200 text-black font-bold">yt</div>
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-gray-200 text-black font-bold">tt</div>
                </div>
              </div>
              <div>
                <h3 className="font-bold tracking-wider uppercase mb-4 text-[10px]">Download App Kami Sekarang</h3>
                <div className="flex space-x-2">
                  <div className="h-8 border border-gray-600 rounded flex-1 flex items-center justify-center text-[8px] cursor-pointer hover:bg-white/10 transition-colors">Google Play</div>
                  <div className="h-8 border border-gray-600 rounded flex-1 flex items-center justify-center text-[8px] cursor-pointer hover:bg-white/10 transition-colors">App Store</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-[1200px] mx-auto px-4 mt-16 pt-6 border-t border-gray-800 flex justify-between items-end text-[9px] text-gray-500">
          <div className="flex space-x-4">
            <span>Anda punya pertanyaan? Kami siap membantu.</span>
            <span className="hover:text-white cursor-pointer transition-colors font-bold">Kontak</span>
            <span className="hover:text-white cursor-pointer transition-colors font-bold">Bantuan</span>
          </div>
          <div className="text-right">
            <div className="mb-2">
              <span className="hover:text-white cursor-pointer transition-colors">Tentang Zalora</span> | <span className="hover:text-white cursor-pointer transition-colors">Kebijakan Privasi</span> | <span className="hover:text-white cursor-pointer transition-colors">Persyaratan dan Ketentuan</span>
            </div>
            <div>Developer: Reyhan Batara | NPM: 2406348950</div>
            <div className="mt-1">© 2012-2026 Zalora</div>
          </div>
        </div>
      </footer>
    </div>
  );
}