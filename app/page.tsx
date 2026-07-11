"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { sliderItems, categories, products, testimonials } from "./data";
import { Product } from "./types";

export default function Home() {
  // UI States
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  // Auto-play Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % sliderItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Show temporary toast alerts
  const showToast = (message: string) => {
    setAlertMessage(message);
    setTimeout(() => {
      setAlertMessage(null);
    }, 3000);
  };

  // Cart & Wishlist Actions
  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCartCount((prev) => prev + 1);
    showToast(`Added "${product.title}" to Cart!`);
  };

  const handleToggleWishlist = (productId: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlist.includes(productId)) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast("Removed item from Wishlist.");
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast("Added item to Wishlist!");
    }
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % sliderItems.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + sliderItems.length) % sliderItems.length);
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Filter products by category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen text-white font-sans overflow-x-hidden selection:bg-po-green selection:text-white">
      
      {/* Toast Alert */}
      {alertMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-po-green text-white px-6 py-3 rounded-lg shadow-2xl border border-white/20 animate-fade-in flex items-center gap-3">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm-1 11.414l-3.707-3.707 1.414-1.414L9 10.586l4.293-4.293 1.414 1.414L9 13.414z"/>
          </svg>
          <span className="font-medium text-sm md:text-base">{alertMessage}</span>
        </div>
      )}

      {/* 1. Header Section */}
      <header className="w-full relative z-40 bg-translucent-darker border-b border-white/10">
        
        {/* Top Info Bar */}
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm font-light gap-2 md:gap-0">
          {/* Left Contact Details */}
          <div className="flex items-center gap-4 text-white/95">
            <a href="tel:9428671259" className="flex items-center gap-1.5 hover:text-po-hover transition-colors">
              <svg className="w-4 h-4 fill-po-hover" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              <span>+91 94286 71259</span>
            </a>
            <span className="text-white/30">|</span>
            <a href="mailto:info@paramparaorganic.com" className="flex items-center gap-1.5 hover:text-po-hover transition-colors">
              <svg className="w-4 h-4 fill-po-hover" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              <span>info@paramparaorganic.com</span>
            </a>
          </div>

          {/* Right Social & Language Bar */}
          <div className="flex items-center gap-5">
            {/* Social Media icons */}
            <div className="flex items-center gap-3">
              <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-po-hover text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-po-hover text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-po-hover text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>

            <span className="text-white/30">|</span>

            {/* Language Selection */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-po-hover transition-colors font-medium">
                <span>EN - English</span>
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </button>
              <div className="absolute right-0 top-full mt-1.5 hidden group-hover:block bg-po-brown text-white border border-white/10 rounded shadow-xl min-w-[120px] overflow-hidden">
                <button onClick={() => showToast("Language switched to English")} className="w-full text-left px-3 py-1.5 hover:bg-po-green text-xs transition-colors">English</button>
                <button onClick={() => showToast("Language switched to Hindi")} className="w-full text-left px-3 py-1.5 hover:bg-po-green text-xs transition-colors">Hindi (हिंदी)</button>
                <button onClick={() => showToast("Language switched to Gujarati")} className="w-full text-left px-3 py-1.5 hover:bg-po-green text-xs transition-colors">Gujarati (ગુજરાતી)</button>
              </div>
            </div>

            <span className="text-white/30">|</span>

            {/* Login Link */}
            <button onClick={() => showToast("Sign In Portal coming soon!")} className="flex items-center gap-1.5 hover:text-po-hover transition-colors font-medium">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <span>Login</span>
            </button>
          </div>
        </div>

        {/* Pattern Banner Image Divider */}
        <div className="header-pattern shadow-inner"></div>

        {/* Main Header / Navigation */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center relative">
          
          {/* Mobile Hamburguer Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white hover:text-po-hover transition-colors" aria-label="Toggle Menu">
            <svg className="w-7 h-7 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Left Side Links (Large Screens) */}
          <nav className="hidden md:flex items-center gap-8 font-display text-sm lg:text-base font-medium tracking-wide">
            <a href="#" className="text-po-hover border-b-2 border-po-hover pb-1">Home</a>
            
            {/* About Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                onBlur={() => setTimeout(() => setAboutDropdownOpen(false), 200)}
                className="flex items-center gap-1 hover:text-po-hover pb-1 transition-colors"
              >
                <span>About Us</span>
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </button>
              {aboutDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 bg-po-brown/95 backdrop-blur-md text-white border border-white/10 rounded-lg shadow-xl py-2 z-50">
                  <a href="#about" className="block px-4 py-2 text-sm hover:bg-po-green hover:text-white transition-colors">Our History</a>
                  <a href="#certificate" className="block px-4 py-2 text-sm hover:bg-po-green hover:text-white transition-colors">Our Certificates</a>
                  <a href="#why-organic" className="block px-4 py-2 text-sm hover:bg-po-green hover:text-white transition-colors">Why Organic?</a>
                  <a href="#blog" className="block px-4 py-2 text-sm hover:bg-po-green hover:text-white transition-colors">News / Blog</a>
                </div>
              )}
            </div>

            <a href="#loyalty" className="hover:text-po-hover pb-1 transition-colors flex items-center gap-1">
              <span>Loyalty Card</span>
              <span className="w-2 h-2 bg-po-green rounded-full shadow-lg animate-ping"></span>
            </a>
          </nav>

          {/* Centered Logo (Absolute on Desktop, Relative on Mobile) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 md:relative md:left-0 md:top-0 md:translate-x-0 md:translate-y-0">
            <a href="#" className="block hover:scale-105 transition-transform duration-200">
              <Image 
                src="/images/Parampara_logo.png" 
                alt="Parampara Organic Logo" 
                width={120} 
                height={80} 
                className="w-auto h-12 md:h-16 lg:h-20"
                priority
              />
            </a>
          </div>

          {/* Right Side Links (Large Screens) */}
          <div className="flex items-center gap-4 lg:gap-6 font-display text-sm lg:text-base font-medium tracking-wide">
            <nav className="hidden md:flex items-center gap-8">
              <a href="#products" className="hover:text-po-hover pb-1 transition-colors flex items-center gap-1">
                <span>Products</span>
                <span className="w-1.5 h-1.5 bg-po-hover rounded-full"></span>
              </a>
              <a href="#gifting" className="hover:text-po-hover pb-1 transition-colors">Gifting</a>
              <a href="#offers" className="hover:text-po-hover pb-1 transition-colors">Top Offers</a>
            </nav>

            <span className="hidden md:inline text-white/30">|</span>

            {/* Quick Actions (Search, Wishlist, Cart) */}
            <div className="flex items-center gap-3">
              {/* Search Toggle */}
              <button onClick={() => setSearchOpen(!searchOpen)} className="hover:text-po-hover text-white transition-colors p-1" aria-label="Search">
                <svg className="w-5.5 h-5.5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Wishlist Link */}
              <a href="#wishlist" onClick={() => showToast(`Wishlist has ${wishlist.length} items`)} className="hover:text-po-hover text-white transition-colors p-1 relative" aria-label="Wishlist">
                <svg className="w-5.5 h-5.5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-po-hover text-po-brown text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {wishlist.length}
                  </span>
                )}
              </a>

              {/* Cart Button */}
              <button onClick={() => showToast(`Your cart has ${cartCount} items.`)} className="hover:text-po-hover text-white transition-colors p-1 relative" aria-label="Cart">
                <svg className="w-5.5 h-5.5 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-po-green text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Overlay dropdown */}
        {searchOpen && (
          <div className="bg-po-brown/95 backdrop-blur-md py-4 px-4 border-t border-white/10 animate-fade-in">
            <div className="max-w-3xl mx-auto flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search premium organic products (e.g. Rice, Ghee, Turmeric)..."
                className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-po-green placeholder:text-white/40"
              />
              <button 
                onClick={() => {
                  setSearchOpen(false);
                  const el = document.getElementById("products");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-po-green hover:bg-po-green/80 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Search
              </button>
              <button onClick={() => { setSearchQuery(""); setSearchOpen(false); }} className="text-white hover:text-po-hover p-2">
                Close
              </button>
            </div>
          </div>
        )}

        {/* Responsive Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-po-brown/95 backdrop-blur-lg border-t border-white/10 px-4 py-6 flex flex-col gap-4 font-display text-base font-medium animate-fade-in shadow-2xl">
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover border-b border-white/5 py-1">Home</a>
            
            <div className="flex flex-col">
              <span className="text-white/50 text-xs tracking-wider uppercase mb-1">About Us</span>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover py-1 pl-4 border-b border-white/5 text-sm">Our History</a>
              <a href="#certificate" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover py-1 pl-4 border-b border-white/5 text-sm">Our Certificates</a>
              <a href="#why-organic" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover py-1 pl-4 border-b border-white/5 text-sm">Why Organic?</a>
            </div>

            <a href="#loyalty" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover border-b border-white/5 py-1 flex items-center justify-between">
              <span>Loyalty Card</span>
              <span className="bg-po-green text-[10px] px-2 py-0.5 rounded-full text-white uppercase tracking-wider font-bold">New</span>
            </a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover border-b border-white/5 py-1">Products</a>
            <a href="#gifting" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover border-b border-white/5 py-1">Gifting</a>
            <a href="#offers" onClick={() => setMobileMenuOpen(false)} className="hover:text-po-hover py-1">Top Offers</a>
          </div>
        )}
      </header>

      {/* 2. Hero Banner Swiper Slider */}
      <section className="relative w-full aspect-[21/9] min-h-[320px] max-h-[640px] overflow-hidden bg-black/20 group">
        
        {/* Slider Items wrapper */}
        {sliderItems.map((slide, idx) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          >
            {/* Gradient Overlay over image */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30 z-10"></div>
            
            <img 
              src={slide.image} 
              alt={slide.title || "Parampara Organic Slider"} 
              className="w-full h-full object-cover object-center"
            />

            {/* Slider Content */}
            {slide.title && (
              <div className="absolute inset-0 z-20 flex flex-col justify-center items-start px-6 md:px-16 lg:px-24 text-left">
                <div className="max-w-2xl bg-black/30 p-6 md:p-8 rounded-2xl backdrop-blur-sm border border-white/10 animate-fade-in shadow-2xl">
                  <span className="text-po-hover font-display text-xs md:text-sm font-semibold tracking-widest uppercase mb-2 block">
                    Parampara Organic Premium
                  </span>
                  <h1 className="text-2xl md:text-5xl lg:text-6xl font-display font-bold leading-tight tracking-tight text-white mb-4">
                    {slide.title}
                  </h1>
                  <p className="text-sm md:text-xl font-light text-white/90 mb-6 italic font-serif">
                    &ldquo;{slide.subtitle}&rdquo;
                  </p>
                  <a 
                    href="#products" 
                    className="inline-block bg-po-green hover:bg-po-green/90 text-white font-medium text-xs md:text-sm px-6 md:px-8 py-3 rounded-full tracking-wider transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    SHOP COLLECTION
                  </a>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Navigation arrows (On-hover visible) */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-po-green text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105"
          aria-label="Previous Slide"
        >
          <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-po-green text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105"
          aria-label="Next Slide"
        >
          <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Indicator pagination dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
          {sliderItems.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === activeSlide ? "bg-po-green scale-125 w-6" : "bg-white/40 hover:bg-white/70"}`}
              aria-label={`Go to slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </section>

      {/* Main Content Area (Textured wooden background) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-12 md:py-16 flex flex-col gap-16 md:gap-24 relative z-20">

        {/* 3. Popular Categories Section */}
        <section id="categories" className="bg-translucent-dark rounded-3xl p-6 md:p-10 shadow-2xl border border-white/5 relative overflow-hidden">
          {/* Subtle glow border */}
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-po-hover to-transparent"></div>
          
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-3xl font-display font-semibold tracking-wide relative inline-block pb-3">
              Popular Categories
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-po-green"></span>
            </h2>
          </div>

          {/* Categories Grid list */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  const productsEl = document.getElementById("products");
                  if (productsEl) productsEl.scrollIntoView({ behavior: "smooth" });
                  showToast(`Filtering products by category: ${cat.name}`);
                }}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl bg-translucent-light transition-all duration-300 ${selectedCategory === cat.name ? "ring-2 ring-po-hover bg-po-brown/40 scale-105" : "hover:scale-105 bg-translucent-light-hover"}`}
              >
                <div className="w-16 h-16 rounded-full bg-po-green/20 flex items-center justify-center mb-4 border border-po-green/20 relative group-hover:rotate-12 transition-transform duration-300">
                  <Image 
                    src={cat.icon} 
                    alt={cat.name} 
                    width={40} 
                    height={40}
                    className="w-10 h-10 object-contain filter brightness-100"
                  />
                </div>
                <span className="font-display font-medium text-sm md:text-base tracking-wide text-white">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Best Deals / Products Section */}
        <section id="products" className="bg-translucent-dark rounded-3xl p-6 md:p-10 shadow-2xl border border-white/5 relative">
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-po-green to-transparent"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 md:gap-0">
            <div>
              <h2 className="text-xl md:text-3xl font-display font-semibold tracking-wide relative inline-block pb-2">
                Best Deals on All Products
                <span className="absolute bottom-0 left-0 w-24 h-[2px] bg-po-green"></span>
              </h2>
              <p className="text-xs md:text-sm text-white/60 font-light mt-1">
                Satvik, fresh, and premium chemical-free organic groceries
              </p>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 text-xs md:text-sm font-medium">
              <button 
                onClick={() => setSelectedCategory("All")}
                className={`px-4 py-2 rounded-full transition-all ${selectedCategory === "All" ? "bg-po-green text-white shadow-md" : "bg-white/10 hover:bg-white/20 text-white"}`}
              >
                All
              </button>
              {categories.slice(0, 4).map((cat) => (
                <button 
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 py-2 rounded-full transition-all ${selectedCategory === cat.name ? "bg-po-green text-white shadow-md" : "bg-white/10 hover:bg-white/20 text-white"}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 text-white/60">
              <svg className="w-12 h-12 stroke-current stroke-1.5 mx-auto mb-4" viewBox="0 0 24 24" fill="none">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-base font-light">No products found matching your filters.</p>
              <button onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} className="mt-4 bg-po-green hover:bg-po-green/80 text-white font-medium px-6 py-2 rounded-full text-sm">Reset Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map((prod) => (
                <div 
                  key={prod.id} 
                  className="group bg-translucent-light rounded-2xl overflow-hidden border border-white/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between"
                >
                  {/* Image container with Hover Overlay Actions */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/5 flex items-center justify-center p-4">
                    <img 
                      src={prod.image} 
                      alt={prod.title} 
                      className="w-full h-full object-contain mix-blend-normal transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Tag badge */}
                    {prod.tag && (
                      <span className="absolute top-4 left-4 bg-po-hover text-po-brown text-2xs md:text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                        {prod.tag}
                      </span>
                    )}

                    {/* Translucent overlay containing actions on hover */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
                      
                      {/* Wishlist Icon Action */}
                      <button 
                        type="button"
                        onClick={(e) => handleToggleWishlist(prod.id, e)}
                        className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${wishlist.includes(prod.id) ? "bg-po-hover text-po-brown hover:scale-110" : "bg-white/15 hover:bg-po-green text-white hover:scale-110"}`}
                        title="Add to Wishlist"
                      >
                        <svg className={`w-5 h-5 fill-current ${wishlist.includes(prod.id) ? "" : "fill-none stroke-current stroke-2"}`} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>

                      {/* Quick View Icon Action */}
                      <button 
                        type="button"
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedProduct(prod); }}
                        className="w-11 h-11 bg-white/15 hover:bg-po-green text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:scale-110"
                        title="Quick View"
                      >
                        <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>

                      {/* Compare Icon Action */}
                      <button 
                        type="button"
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); showToast(`Comparison feature coming soon for ${prod.title}!`); }}
                        className="w-11 h-11 bg-white/15 hover:bg-po-green text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:scale-110"
                        title="Compare"
                      >
                        <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Card Details Body */}
                  <div className="p-5 flex flex-col flex-1 justify-between gap-3.5 bg-black/20">
                    <div className="flex flex-col gap-1.5">
                      {/* Product Category name */}
                      <span className="text-white/60 font-light text-xs tracking-wider uppercase">
                        {prod.category}
                      </span>
                      
                      {/* Product Title */}
                      <h3 className="font-display font-medium text-base md:text-lg tracking-wide hover:text-po-hover transition-colors">
                        <a href="#" onClick={(e) => { e.preventDefault(); setSelectedProduct(prod); }}>
                          {prod.title}
                        </a>
                      </h3>

                      {/* Stars Rating */}
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <svg 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < Math.floor(prod.rating) ? "fill-po-hover text-po-hover" : "fill-white/10 text-white/20"}`} 
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                          ))}
                        </div>
                        <span className="text-2xs text-white/50">({prod.rating.toFixed(2)})</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      {/* Price Details */}
                      <div className="font-semibold text-white/95 font-display text-base md:text-lg">
                        {prod.maxPrice ? (
                          <span>₹ {prod.price.toFixed(2)} - ₹ {prod.maxPrice.toFixed(2)}</span>
                        ) : (
                          <span>₹ {prod.price.toFixed(2)}</span>
                        )}
                      </div>

                      {/* Primary CTA Add to Cart Button */}
                      <button
                        onClick={(e) => handleAddToCart(prod, e)}
                        className="w-full bg-po-green hover:bg-po-green/85 text-white font-medium text-xs md:text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 shadow-md group/btn"
                      >
                        <span>Add to Cart</span>
                        <svg className="w-4 h-4 fill-none stroke-current stroke-2 group-hover/btn:translate-x-0.5 transition-transform" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 5. Gifting / Featured Section */}
        <section id="gifting" className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1 */}
          <div className="bg-translucent-dark border border-white/5 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 bg-po-green text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider rounded-br-2xl">
              Gift Pack
            </div>
            <div className="w-32 h-32 md:w-44 md:h-44 flex-shrink-0 bg-white/5 rounded-2xl flex items-center justify-center p-4">
              <Image 
                src="/images/products/Krishna_Kamod_Rice.jpeg" 
                alt="Organic Festive Gifting" 
                width={150} 
                height={150} 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-lg md:text-2xl font-display font-semibold mb-2 text-po-hover">
                Organic Festival Gift Boxes
              </h3>
              <p className="text-xs md:text-sm font-light text-white/70 mb-4 leading-relaxed">
                Gift your loved ones the purity of satvik, fresh, chemical-free groceries. Custom boxes available with heritage grains, ghee, and exotic spices.
              </p>
              <button 
                onClick={() => showToast("Gifting catalogue coming soon!")}
                className="bg-po-green hover:bg-po-green/80 text-white font-medium text-xs px-5 py-2.5 rounded-lg transition-colors shadow"
              >
                Explore Gift Hampers
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-translucent-dark border border-white/5 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 bg-po-hover text-po-brown text-[10px] font-bold px-3 py-1 uppercase tracking-wider rounded-br-2xl">
              Loyalty Offer
            </div>
            <div className="w-32 h-32 md:w-44 md:h-44 flex-shrink-0 bg-white/5 rounded-2xl flex items-center justify-center p-4">
              <Image 
                src="/images/products/Brown_Basmati_Rice.jpeg" 
                alt="Loyalty Card Details" 
                width={150} 
                height={150} 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-lg md:text-2xl font-display font-semibold mb-2 text-po-hover">
                Get Your Loyalty Card Now
              </h3>
              <p className="text-xs md:text-sm font-light text-white/70 mb-4 leading-relaxed">
                Join our premium loyalty club! Earn 1 reward point for every ₹ 10 spent. Redeem points on heritage rice, cold-pressed oils, and monthly grocery lists.
              </p>
              <button 
                onClick={() => showToast("Registering loyalty card...")}
                className="bg-po-green hover:bg-po-green/80 text-white font-medium text-xs px-5 py-2.5 rounded-lg transition-colors shadow"
              >
                Apply for Card
              </button>
            </div>
          </div>
        </section>

        {/* 6. Testimonial Section */}
        <section id="testimonials" className="bg-translucent-dark rounded-3xl p-6 md:p-10 shadow-2xl border border-white/5 relative overflow-hidden text-center">
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-po-hover to-transparent"></div>

          <div className="mb-6">
            <h2 className="text-xl md:text-3xl font-display font-semibold tracking-wide relative inline-block pb-3">
              What Our Customers Say
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-po-green"></span>
            </h2>
          </div>

          {/* Testimonial slider card */}
          <div className="max-w-3xl mx-auto px-4 py-6 relative">
            <div className="absolute -top-4 left-0 text-7xl font-serif text-po-green/10 pointer-events-none select-none">&ldquo;</div>
            <div className="absolute bottom-4 right-0 text-7xl font-serif text-po-green/10 pointer-events-none select-none">&rdquo;</div>

            <div className="animate-fade-in flex flex-col items-center gap-6">
              <p className="text-sm md:text-lg font-light text-white/90 leading-relaxed italic">
                {testimonials[activeTestimonial].text}
              </p>
              
              <div className="flex items-center gap-4 text-left">
                {/* Initials Avatar */}
                <div className="w-12 h-12 rounded-full bg-po-green/90 text-white flex items-center justify-center font-bold text-sm border border-white/10 shadow-lg">
                  {testimonials[activeTestimonial].avatar}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm md:text-base text-po-hover">
                    {testimonials[activeTestimonial].reviewerName}
                  </h4>
                  <p className="text-2xs md:text-xs text-white/50 uppercase tracking-widest font-light mt-0.5">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Manual controls */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button 
              onClick={prevTestimonial}
              className="bg-white/10 hover:bg-po-green text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow"
              aria-label="Previous Testimonial"
            >
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeTestimonial ? "bg-po-green scale-125 w-4" : "bg-white/20 hover:bg-white/40"}`}
                  aria-label={`Go to review ${idx + 1}`}
                ></button>
              ))}
            </div>

            <button 
              onClick={nextTestimonial}
              className="bg-white/10 hover:bg-po-green text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow"
              aria-label="Next Testimonial"
            >
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

      </main>

      {/* 7. Footer Section */}
      <footer className="w-full bg-translucent-darker border-t border-white/10 mt-12 md:mt-24 pt-12 md:pt-16 pb-8 relative z-20">
        
        {/* Pattern Banner strip inside footer bottom */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-po-green via-po-hover to-po-green"></div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-left mb-12">
          
          {/* Logo & Contact details */}
          <div className="flex flex-col gap-5">
            <Image 
              src="/images/Parampara_logo.png" 
              alt="Parampara Organic Logo" 
              width={140} 
              height={90} 
              className="w-auto h-12 md:h-16"
            />
            <p className="text-xs md:text-sm font-light text-white/70 leading-relaxed">
              Satvik Aahar, Shuddh Vichar. We bring you premium certified organic staples and cold-pressed oils.
            </p>
            <div className="flex flex-col gap-3 font-light text-xs md:text-sm text-white/90">
              <p className="flex items-start gap-2.5">
                <svg className="w-5 h-5 fill-po-hover mt-0.5 flex-shrink-0" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>Ahmedabad, Gujarat, India.</span>
              </p>
              <a href="tel:9428671259" className="flex items-center gap-2.5 hover:text-po-hover transition-colors">
                <svg className="w-5 h-5 fill-po-hover flex-shrink-0" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                <span>Call: +91 94286 71259</span>
              </a>
              <a href="mailto:info@paramparaorganic.com" className="flex items-center gap-2.5 hover:text-po-hover transition-colors">
                <svg className="w-5 h-5 fill-po-hover flex-shrink-0" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
                <span>Email: info@paramparaorganic.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-base md:text-lg tracking-wide border-b border-white/10 pb-2">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 font-light text-xs md:text-sm text-white/80">
              <li><a href="#" className="hover:text-po-hover transition-colors">Home Page</a></li>
              <li><a href="#about" className="hover:text-po-hover transition-colors">About Parampara</a></li>
              <li><a href="#products" className="hover:text-po-hover transition-colors">Shop Products</a></li>
              <li><a href="#gifting" className="hover:text-po-hover transition-colors">Gifting Hampers</a></li>
              <li><a href="#loyalty" className="hover:text-po-hover transition-colors">Loyalty Portal</a></li>
              <li><a href="#offers" className="hover:text-po-hover transition-colors">Special Offers</a></li>
            </ul>
          </div>

          {/* Information & Policies */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-base md:text-lg tracking-wide border-b border-white/10 pb-2">
              Information
            </h4>
            <ul className="flex flex-col gap-2.5 font-light text-xs md:text-sm text-white/80">
              <li><a href="#" className="hover:text-po-hover transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-po-hover transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-po-hover transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-po-hover transition-colors">Our organic certificate</a></li>
              <li><a href="#" className="hover:text-po-hover transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-po-hover transition-colors">Support Portal</a></li>
            </ul>
          </div>

          {/* Newsletter Sign up */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-base md:text-lg tracking-wide border-b border-white/10 pb-2">
              Subscribe Us
            </h4>
            <p className="text-xs md:text-sm font-light text-white/70 leading-relaxed">
              Subscribe to get updates on heritage grain harvest cycles, special loyalty club multipliers and top seasonal deals.
            </p>
            <div className="flex flex-col gap-2.5 mt-2">
              <input 
                type="email" 
                placeholder="Your email address..." 
                className="bg-black/35 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-po-green placeholder:text-white/45"
              />
              <button 
                onClick={() => showToast("Thank you for subscribing to our newsletter!")}
                className="bg-po-green hover:bg-po-green/85 text-white font-medium text-xs py-2.5 rounded-lg transition-colors shadow-md uppercase tracking-wider"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright segment */}
        <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-2xs md:text-xs text-white/55">
          <p>© 2026 Parampara Organic ®️. All Rights Reserved. Manufactured by Satvik Aahar.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-po-hover transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-po-hover transition-colors">Terms of Use</a>
          </div>
        </div>
      </footer>

      {/* 8. Quick View Dialog Modal Popup */}
      {selectedProduct && (
        (() => {
          const prod = selectedProduct;
          return (
            <div 
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in cursor-pointer"
            >
              {/* Modal Container */}
              <div 
                className="relative w-full max-w-4xl bg-po-brown/95 text-white rounded-3xl border border-white/15 shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh] md:max-h-none cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button 
                  type="button"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedProduct(null); }}
                  className="absolute top-4 right-4 z-10 bg-black/40 hover:bg-po-green text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-lg"
                  aria-label="Close Modal"
                >
                  <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Left Column: Product Image */}
                <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-white/5 p-8 flex items-center justify-center relative border-b md:border-b-0 md:border-r border-white/10">
                  <img 
                    src={prod.image} 
                    alt={prod.title} 
                    className="w-full h-full max-h-[320px] md:max-h-[420px] object-contain"
                  />
                  {prod.tag && (
                    <span className="absolute top-4 left-4 bg-po-hover text-po-brown text-2xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                      {prod.tag}
                    </span>
                  )}
                </div>

                {/* Right Column: Product Info details */}
                <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
                  <div className="flex flex-col gap-4">
                    <div>
                      <span className="text-po-hover font-display text-xs tracking-wider uppercase mb-1.5 block">
                        {prod.category}
                      </span>
                      <h3 className="font-display font-semibold text-xl md:text-3xl tracking-wide text-white">
                        {prod.title}
                      </h3>
                      
                      {/* Rating Stars */}
                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <svg 
                              key={i} 
                              className={`w-4 h-4 ${i < Math.floor(prod.rating) ? "fill-po-hover text-po-hover" : "fill-white/10 text-white/20"}`} 
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                          ))}
                        </div>
                        <span className="text-xs text-white/60">({prod.rating.toFixed(2)} based on customer reviews)</span>
                      </div>
                    </div>

                    <div className="font-display font-semibold text-xl md:text-2xl text-white/95">
                      {prod.maxPrice ? (
                        <span>₹ {prod.price.toFixed(2)} - ₹ {prod.maxPrice.toFixed(2)}</span>
                      ) : (
                        <span>₹ {prod.price.toFixed(2)}</span>
                      )}
                    </div>

                    <div>
                      <h5 className="text-xs tracking-wider uppercase text-white/50 mb-1.5 font-medium">Description</h5>
                      <p className="text-xs md:text-sm font-light text-white/80 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    {/* Stock tag */}
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-po-green animate-pulse"></span>
                      <span className="text-xs text-po-green font-medium">In Stock (Available at Ahmedabad Store)</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 mt-8">
                    <button 
                      type="button"
                      onClick={(e) => { handleAddToCart(prod, e); setSelectedProduct(null); }}
                      className="flex-1 bg-po-green hover:bg-po-green/85 text-white font-medium text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                    >
                      <span>Add to Shopping Cart</span>
                      <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </button>

                    <button 
                      type="button"
                      onClick={(e) => handleToggleWishlist(prod.id, e)}
                      className={`px-4 rounded-xl flex items-center justify-center border transition-all ${wishlist.includes(prod.id) ? "border-po-hover bg-po-hover text-po-brown" : "border-white/20 hover:border-po-green hover:text-po-green text-white"}`}
                      title={wishlist.includes(prod.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <svg className={`w-5.5 h-5.5 fill-current ${wishlist.includes(prod.id) ? "" : "fill-none stroke-current stroke-2"}`} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })()
      )}

    </div>
  );
}
