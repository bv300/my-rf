'use client';

import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';

import { cameraBrands, lensBrands } from '@/data/cameras-and-lenses';
import './cameras.css';

export default function CamerasPage() {
  const [activeTab, setActiveTab] = useState<'cameras' | 'lenses'>('cameras');

  const displayBrands = activeTab === 'cameras' ? cameraBrands : lensBrands;

  const totalModels = cameraBrands.reduce((sum, b) => sum + b.models.length, 0);

  return (
    <main className="cameras-page">
      {/* Hero Section */}
      <section className="cameras-hero">
        <div className="cameras-hero-content">
          {/* Left */}
          <div className="hero-left">
            <h1>
              <em>Capture</em>
              Every Moment
            </h1>
            <p>
              Professional cameras for wedding shoots, ad shoots, wildlife photography, and beginners —
              perfectly suited for every shooting style.
            </p>
            <div className="hero-cta-row">
              <Link href="#brands" className="hero-btn">
                Explore Cameras
              </Link>
            </div>
          </div>

          {/* Right Stats */}
          <div className="hero-right">
            <div className="hero-stat-row">
              <div className="hero-stat">
                <div className="stat-text">
                  <span className="hero-stat-label">Brands</span>
                  <span className="hero-stat-desc">Trusted manufacturers</span>
                </div>
                <span className="hero-stat-num">{cameraBrands.length}</span>
              </div>

              <div className="hero-stat">
                <div className="stat-text">
                  <span className="hero-stat-label">Models</span>
                  <span className="hero-stat-desc">Ready for every shoot</span>
                </div>
                <span className="hero-stat-num">{totalModels}+</span>
              </div>

              <div className="hero-stat">
                <div className="stat-text">
                  <span className="hero-stat-label">Use Cases</span>
                  <span className="hero-stat-desc">Wedding, Ads, Wildlife</span>
                </div>
                <span className="hero-stat-num">4</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="cameras-section" id="brands">
        <div className="container">
          {/* Tabs */}
          <div className="tabs-container">
            <button
              className={`tab-button ${activeTab === 'cameras' ? 'active' : ''}`}
              onClick={() => setActiveTab('cameras')}
            >
              Cameras
            </button>
            <button
              className={`tab-button ${activeTab === 'lenses' ? 'active' : ''}`}
              onClick={() => setActiveTab('lenses')}
            >
              Lenses
            </button>
          </div>

          {/* Header */}
          <div className="section-header">
            <h2>
              {activeTab === 'cameras' ? 'Camera Collection' : 'Lens Collection'}
            </h2>
            <p>
              {activeTab === 'cameras'
                ? 'Explore cameras designed for wedding shoots, ad shoots, wildlife photography, and beginners'
                : 'Choose the perfect lens to match your shooting needs'}
            </p>
          </div>

          {/* Grid */}
          <div className="brands-grid">
            {displayBrands.map((brand) => (
              <div key={brand.id}  className="brand-card">
                <div className="brand-image">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    priority
                  />
                </div>

                <div className="brand-content">
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}