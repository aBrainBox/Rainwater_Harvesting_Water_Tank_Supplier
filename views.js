/* ==========================================================================
   AQUAVELT - Page HTML Views Templates Registry (49 Sections Expanded Version)
   ========================================================================== */

const Views = {};

// --------------------------------------------------------------------------
// 1. HOME VIEW (Page 1) - 7 Sections
// --------------------------------------------------------------------------
Views.home = () => {
  return `
    <!-- S1: HERO SECTION -->
    <section class="section reveal-fade hero-home" style="background: linear-gradient(rgba(9, 13, 22, 0.75), rgba(9, 13, 22, 0.9)), url('assets/hero_bg.png') no-repeat center center/cover;">
      <div class="container hero-container">
        <div class="hero-left reveal-up">
          <span class="card-tag" style="font-size: 1rem; color: #10b981; font-weight: var(--fw-btn);">SUSTAINABLE DOMESTIC LIVING</span>
          <h1 style="color: #ffffff; margin: 1rem 0; font-weight: var(--fw-h1); line-height: 1.1;">Architectural Rainwater <br><span class="gradient-text">Harvesting for Estates</span></h1>
          <p style="font-size: 1.2rem; margin-bottom: 2rem; max-width: 550px; font-weight: var(--fw-body); color: #cbd5e1;">
            Empowering luxury villas and private estates with zero-leak rainwater harvesting systems and custom architectural storage options.
          </p>
          <div style="display: flex; gap: 1.25rem; flex-wrap: wrap;">
            <a href="#/products" class="btn btn-primary" style="font-weight: var(--fw-btn);">Residential Solutions <i data-lucide="arrow-right"></i></a>
            <a href="#/guide" class="btn btn-secondary-light" style="font-weight: var(--fw-btn);">Hydrological Guide</a>
          </div>
        </div>
        
        <!-- Interactive 3D Canvas Area -->
        <div class="hero-right reveal-up" style="position: relative; height: 480px; width: 100%; display: flex; align-items: center; justify-content: center;">
          <div class="glass always-dark-card" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; border-radius: 24px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size:0.85rem; font-weight:var(--fw-nav); color: var(--text-tertiary);">3D CONSERVATION SIMULATION</span>
              <span style="display: flex; align-items: center; gap: 6px; font-size:0.8rem; font-weight: var(--fw-nav); color: var(--primary);">
                <span style="width:8px; height:8px; background-color:var(--primary); border-radius:50%; display:inline-block; animation: pulse 2s infinite;"></span> Interactive
              </span>
            </div>
            <div id="hero-3d-canvas" style="flex-grow: 1; width: 100%; height: 100%; cursor: grab;"></div>
            <div style="padding: 1rem; text-align: center; font-size: 0.8rem; font-weight: var(--fw-body); color: var(--text-tertiary); border-top: 1px solid var(--border-color);">
              Drag to rotate 3D Tank • Scroll to zoom
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S2: ECO TRUST CERTIFICATIONS BANNER -->
    <section class="section" style="background-color: var(--bg-secondary); padding: var(--space-sm) 0; border-bottom: 1px solid var(--border-color);">
      <div class="container" style="display: flex; justify-content: space-around; align-items: center; gap: 2rem; flex-wrap: wrap; opacity: 0.85;">
        <span style="font-family: var(--font-heading); font-weight: var(--fw-h4-h6); font-size: 0.9rem; letter-spacing: 0.1em; color: var(--text-tertiary);">COMPLIANCE LABELS</span>
        <div style="display: flex; align-items: center; gap: 8px; font-weight: var(--fw-body);"><i data-lucide="award" style="color: var(--primary);"></i> <span>Potable Certified</span></div>
        <div style="display: flex; align-items: center; gap: 8px; font-weight: var(--fw-body);"><i data-lucide="shield" style="color: var(--primary);"></i> <span>ISO 9001 QA</span></div>
        <div style="display: flex; align-items: center; gap: 8px; font-weight: var(--fw-body);"><i data-lucide="check-circle" style="color: var(--primary);"></i> <span>AS/NZS 4020</span></div>
        <div style="display: flex; align-items: center; gap: 8px; font-weight: var(--fw-body);"><i data-lucide="heart" style="color: var(--primary);"></i> <span>Microplastic Free</span></div>
      </div>
    </section>

    <!-- S3: HOMEOWNER HARVESTING JOURNEY (5-STEP PROCESS) -->
    <section class="section" style="background-color: var(--bg-primary); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Your Journey</span>
          <h2>The Complete Rainwater Harvesting Process</h2>
          <p style="color: var(--text-secondary); margin-top: 0.5rem; max-width: 600px; margin-inline: auto;">
            From the first drop of rain on your roof to the crystal-clear water flowing through your home, understand how our premium systems work for you.
          </p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-md);" class="reveal-up">
          <!-- Step 1 -->
          <div class="glass" style="border-radius: 16px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="height: 140px; position: relative;">
              <img src="assets/commercial_rooftop_harvesting.png" alt="Roof Collection" style="width: 100%; height: 100%; object-fit: cover;">
              <div style="position: absolute; top: 10px; left: 10px; width: 32px; height: 32px; background-color: var(--primary); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1rem; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">1</div>
            </div>
            <div style="padding: 1.5rem; text-align: center; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Roof Collection</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">Rain is cleanly captured from your roof and safely directed into our targeted water channels.</p>
            </div>
          </div>
          <!-- Step 2 -->
          <div class="glass" style="border-radius: 16px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="height: 140px; position: relative;">
              <img src="assets/product_agricultural.png" alt="Smart Filtration" style="width: 100%; height: 100%; object-fit: cover;">
              <div style="position: absolute; top: 10px; left: 10px; width: 32px; height: 32px; background-color: var(--primary); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1rem; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">2</div>
            </div>
            <div style="padding: 1.5rem; text-align: center; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Smart Filtration</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">Advanced vortex filters remove leaves, twigs, and fine debris before water enters the tank.</p>
            </div>
          </div>
          <!-- Step 3 -->
          <div class="glass" style="border-radius: 16px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="height: 140px; position: relative;">
              <img src="assets/product_underground.png" alt="Secure Storage" style="width: 100%; height: 100%; object-fit: cover;">
              <div style="position: absolute; top: 10px; left: 10px; width: 32px; height: 32px; background-color: var(--primary); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1rem; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">3</div>
            </div>
            <div style="padding: 1.5rem; text-align: center; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Secure Storage</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">Your water is stored in UV-protected, microplastic-free tanks that blend into your landscape.</p>
            </div>
          </div>
          <!-- Step 4 -->
          <div class="glass" style="border-radius: 16px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="height: 140px; position: relative;">
              <img src="assets/about_manufacturing.png" alt="Seamless Installation" style="width: 100%; height: 100%; object-fit: cover;">
              <div style="position: absolute; top: 10px; left: 10px; width: 32px; height: 32px; background-color: var(--primary); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1rem; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">4</div>
            </div>
            <div style="padding: 1.5rem; text-align: center; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Seamless Installation</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">Our certified technicians handle the entire setup, ensuring zero leaks and perfect integration.</p>
            </div>
          </div>
          <!-- Step 5 -->
          <div class="glass" style="border-radius: 16px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="height: 140px; position: relative;">
              <img src="assets/project_residential.png" alt="Water Reuse" style="width: 100%; height: 100%; object-fit: cover;">
              <div style="position: absolute; top: 10px; left: 10px; width: 32px; height: 32px; background-color: var(--primary); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1rem; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">5</div>
            </div>
            <div style="padding: 1.5rem; text-align: center; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Water Reuse</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">Enjoy long-term benefits with crystal-clear water for your garden, pool, and household usage.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S4: WATER AUTONOMY SHOWCASE -->
    <section class="section" style="background-color: var(--bg-tertiary); border-bottom: 1px solid var(--border-color);">
      <div class="container" style="display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Resource Integration</span>
          <h2 style="font-weight: var(--fw-h2);">Autonomy Built for Luxury Villas</h2>
          <p style="color: var(--text-secondary); font-weight: var(--fw-body); margin: 1.5rem 0;">
            AQUAVELT designs fit into your estate landscaping. Slim graphite border tanks form elegant perimeter walls, while subterranean vaults hide completely beneath lawns and driveways.
          </p>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <div style="display: flex; gap: 1rem; align-items: flex-start;">
              <i data-lucide="check" style="color: var(--primary); flex-shrink: 0; margin-top: 4px;"></i>
              <div>
                <strong style="color: var(--text-primary); font-weight: var(--fw-h4-h6);">Acoustic Decibel Controls</strong>
                <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary);">Submerged booster pumps operate below 25dB, offering silent flows.</p>
              </div>
            </div>
            <div style="display: flex; gap: 1rem; align-items: flex-start;">
              <i data-lucide="check" style="color: var(--primary); flex-shrink: 0; margin-top: 4px;"></i>
              <div>
                <strong style="color: var(--text-primary); font-weight: var(--fw-h4-h6);">Landscape Integration</strong>
                <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary);">Polymer tanks finished in anti-UV slate textures that match garden pathways.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="reveal-up">
          <div style="position: relative; height: 350px; border-radius: 20px; overflow: hidden; border: 1px solid var(--border-color);">
            <img src="assets/project_residential.png" alt="Residential Eco Integration" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
        </div>
      </div>
    </section>

    <!-- S4: DOMESTIC WATER TREATMENT TIMELINE -->
    <section class="section" style="background-color: var(--bg-primary); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Multi-Stage Filtration</span>
          <h2 style="font-weight: var(--fw-h2);">High-End Residential Filtration Loop</h2>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); align-items: stretch;" class="reveal-up">
          <div class="glass" style="padding: 2rem; border-radius: 16px; display: flex; gap: 1.5rem; flex-direction: column; height: 100%;">
            <div style="aspect-ratio: 16/9; border-radius: 12px; overflow: hidden; border: 1px solid var(--border-color); flex-shrink: 0;">
              <img src="assets/vortex_filter.png" alt="Vortex Filter Setup" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div style="display: flex; flex-direction: column; flex-grow: 1;">
              <span style="font-size: 0.8rem; color: var(--primary); font-weight: var(--fw-nav); text-transform: uppercase; display: block; margin-bottom: 0.5rem;">STAGE 1 • HYDRODYNAMIC VORTEX</span>
              <h3 style="font-weight: var(--fw-h3); margin-bottom: 0.5rem;">Pure Pre-filtration Grids</h3>
              <p style="font-size: 0.9rem; font-weight: var(--fw-body); color: var(--text-secondary); margin-top: auto;">
                Rainwater is routed through high-flow vortex pre-filters to isolate twigs, leaves, and organic sediment before the storage inlet.
              </p>
            </div>
          </div>

          <div class="glass" style="padding: 2rem; border-radius: 16px; display: flex; gap: 1.5rem; flex-direction: column; height: 100%;">
            <div style="aspect-ratio: 16/9; border-radius: 12px; overflow: hidden; border: 1px solid var(--border-color); flex-shrink: 0;">
              <img src="assets/vault_storage.png" alt="Subterranean Storage" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div style="display: flex; flex-direction: column; flex-grow: 1;">
              <span style="font-size: 0.8rem; color: var(--primary); font-weight: var(--fw-nav); text-transform: uppercase; display: block; margin-bottom: 0.5rem;">STAGE 2 • DISINFECTION & STORAGE</span>
              <h3 style="font-weight: var(--fw-h3); margin-bottom: 0.5rem;">Subterranean Microplastic-Free Vaults</h3>
              <p style="font-size: 0.9rem; font-weight: var(--fw-body); color: var(--text-secondary); margin-top: auto;">
                Water is preserved inside anti-microbial polymer-lined vaults. Continuous UV sterilization circuits prevent bacterial development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S5: RESIDENTIAL PRODUCT SHOWCASE -->
    <section class="section" style="background-color: var(--bg-secondary); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Curated Tank Designs</span>
          <h2 style="font-weight: var(--fw-h2);">Aesthetic Domestic Water Systems</h2>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--space-md);" class="reveal-up">
          <div class="card" style="border-radius:16px; display: flex; flex-direction: column; height: 100%;">
            <div class="card-img-wrapper" style="height: 180px;">
              <img src="assets/product_showcase.png" alt="Slimline Garden Tank">
            </div>
            <div class="card-body" style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Slimline Perimeter Tank</h4>
              <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary); margin-bottom: 1.5rem; flex-grow: 1;">
                Designed to run flush against boundary brick walls, integrating with perimeter lines.
              </p>
              <a href="#/products?cat=residential" class="btn btn-secondary btn-sm" style="font-weight: var(--fw-btn); margin-top: auto; align-self: flex-start;">View Specifications</a>
            </div>
          </div>

          <div class="card" style="border-radius:16px; display: flex; flex-direction: column; height: 100%;">
            <div class="card-img-wrapper" style="height: 180px;">
              <img src="assets/product_overhead.png" alt="Gravity Feed Tower">
            </div>
            <div class="card-body" style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Decorative Gravity Tower</h4>
              <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary); margin-bottom: 1.5rem; flex-grow: 1;">
                Elevated architectural cylinder that harnesses gravity pressure for landscape irrigation grids.
              </p>
              <a href="#/products?cat=overhead" class="btn btn-secondary btn-sm" style="font-weight: var(--fw-btn); margin-top: auto; align-self: flex-start;">View Specifications</a>
            </div>
          </div>

          <div class="card" style="border-radius:16px; display: flex; flex-direction: column; height: 100%;">
            <div class="card-img-wrapper" style="height: 180px;">
              <img src="assets/product_modular.png" alt="Sub-Deck Storage">
            </div>
            <div class="card-body" style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Sub-Deck Modular Array</h4>
              <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary); margin-bottom: 1.5rem; flex-grow: 1;">
                Low-profile modular panels designed to connect beneath pool decking or patio floors.
              </p>
              <a href="#/products?cat=modular" class="btn btn-secondary btn-sm" style="font-weight: var(--fw-btn); margin-top: auto; align-self: flex-start;">View Specifications</a>
            </div>
          </div>

          <div class="card" style="border-radius:16px; display: flex; flex-direction: column; height: 100%;">
            <div class="card-img-wrapper" style="height: 180px;">
              <img src="assets/about_manufacturing.png" alt="Eco Shield Storage">
            </div>
            <div class="card-body" style="padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1;">
              <h4 style="font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Multi-Barrier Eco Shield</h4>
              <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary); margin-bottom: 1.5rem; flex-grow: 1;">
                Engineered with high tensile cross-linked polymer linings to keep water microplastic-free.
              </p>
              <a href="#/products?cat=accessories" class="btn btn-secondary btn-sm" style="font-weight: var(--fw-btn); margin-top: auto; align-self: flex-start;">View Specifications</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S6: SMART IRRIGATION INTEGRATION -->
    <section class="section" style="background-color: var(--bg-tertiary); border-bottom: 1px solid var(--border-color);">
      <div class="container" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <div style="position: relative; height: 350px; border-radius: 20px; overflow: hidden; border: 1px solid var(--border-color);">
            <img src="assets/commercial_rooftop_harvesting.png" alt="Estate Landscape Irrigation" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
        </div>
        
        <div class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Landscape Autonomy</span>
          <h2 style="font-weight: var(--fw-h2);">Smart Automated Estate Irrigation</h2>
          <p style="color: var(--text-secondary); font-weight: var(--fw-body); margin: 1.5rem 0;">
            AQUAVELT domestic systems integrate directly with smart home control hubs. Weather forecasting algorithms monitor regional rain patterns to adjust lawn sprinklers and drip tubes automatically.
          </p>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div style="display: flex; gap: 8px; align-items: center;">
              <i data-lucide="check" style="color: var(--primary); flex-shrink: 0;"></i>
              <span style="font-size: 0.9rem; font-weight: var(--fw-body);">Predictive Climatology</span>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <i data-lucide="check" style="color: var(--primary); flex-shrink: 0;"></i>
              <span style="font-size: 0.9rem; font-weight: var(--fw-body);">BMS System Control</span>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <i data-lucide="check" style="color: var(--primary); flex-shrink: 0;"></i>
              <span style="font-size: 0.9rem; font-weight: var(--fw-body);">Drip Zone Telemetry</span>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <i data-lucide="check" style="color: var(--primary); flex-shrink: 0;"></i>
              <span style="font-size: 0.9rem; font-weight: var(--fw-body);">Zero Energy Gravity Feed</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S7: LUXURY RESIDENTIAL TESTIMONIAL SLIDER -->
    <section class="section" style="background-color: var(--bg-primary);">
      <div class="container" style="display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Reviews</span>
          <h2 style="font-weight: var(--fw-h2);">Villa Owners Testimonials</h2>
          <p style="color: var(--text-secondary); font-weight: var(--fw-body); margin-top: 1rem;">
            AQUAVELT systems provide complete resource autonomy, helping luxury homeowners secure their water reserves while adding architectural value to the property footprint.
          </p>
        </div>
        <div class="reveal-up" style="display:flex; flex-direction:column; gap:1.25rem;">
          <div class="glass" style="padding: 2rem; border-radius: 16px; display:flex; gap:1.5rem; align-items:center;">
            <img src="assets/media_icon.webp" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary);" alt="Dr. Samuel Vance">
            <div>
              <div style="display: flex; gap: 2px; margin-bottom: 0.5rem; color: #fbbf24;">
                <i data-lucide="star" style="width:14px; height:14px; fill:currentColor;"></i>
                <i data-lucide="star" style="width:14px; height:14px; fill:currentColor;"></i>
                <i data-lucide="star" style="width:14px; height:14px; fill:currentColor;"></i>
                <i data-lucide="star" style="width:14px; height:14px; fill:currentColor;"></i>
                <i data-lucide="star" style="width:14px; height:14px; fill:currentColor;"></i>
              </div>
              <p style="font-style: italic; font-size: 0.9rem; font-weight: var(--fw-body); color: var(--text-secondary);">
                "We irrigate our 2-acre landscape garden entirely on harvested rain. The system paid back its cost in just 3 years."
              </p>
              <strong style="display:block; margin-top: 0.5rem; font-size:0.85rem; font-weight: var(--fw-h4-h6);">Dr. Samuel Vance, California Estate Owner</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

// --------------------------------------------------------------------------
// 2. HOME 2 VIEW (Commercial Focus) - 7 Sections
// --------------------------------------------------------------------------
Views.commercial = () => {
  return `
    <!-- S1: INDUSTRIAL ENTERPRISE HERO -->
    <section class="h2-hero-section reveal-fade" style="padding: 0;">
      <div class="container h2-hero-grid">
        <!-- Left Column: SCADA Telemetry Console -->
        <div class="hero-left reveal-up" style="position: relative; height: 500px; width: 100%; display: flex; flex-direction: column;">
          <div class="glass always-dark-card" style="width: 100%; height: 100%; border-radius: 24px; overflow: hidden; display: flex; flex-direction: column;">
            <!-- Console Header -->
            <div style="padding: 0.8rem 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; background: rgba(9, 13, 22, 0.455);">
              <span style="font-size: 0.8rem; font-weight: var(--fw-nav); color: var(--accent); display: flex; align-items: center; gap: 8px; text-transform: uppercase;">
                <i data-lucide="activity" style="width: 14px; height: 14px; stroke-width: 2.5;"></i> SCADA Telemetry Console
              </span>
              <span style="display: flex; align-items: center; gap: 6px; font-size: 0.75rem; font-weight: var(--fw-nav); color: var(--accent);">
                <span style="width: 8px; height: 8px; background-color: var(--accent); border-radius: 50%; display: inline-block; animation: pulse 2s infinite;"></span> Live Link
              </span>
            </div>
            
            <!-- Console Body: 3D Scene + Sidebar Metrics -->
            <div style="flex-grow: 1; display: grid; grid-template-columns: 2fr 1fr; height: calc(100% - 90px);">
              <!-- 3D Area -->
              <div style="position: relative; width: 100%; height: 100%; cursor: grab;">
                <div id="commercial-3d-canvas" style="width: 100%; height: 100%;"></div>
                <!-- Interactive instructions overlay -->
                <div style="position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); font-size: 0.75rem; color: #94a3b8; font-weight: var(--fw-body); pointer-events: none; text-shadow: 0 1px 4px rgba(0,0,0,0.8);">
                  Drag model to rotate
                </div>
              </div>
              
              <!-- Metrics Sidebar -->
              <div style="border-left: 1px solid rgba(255, 255, 255, 0.08); padding: 1.25rem; display: flex; flex-direction: column; gap: 1.25rem; background: rgba(9, 13, 22, 0.3); overflow-y: auto; font-family: monospace;">
                <div>
                  <span style="font-size: 0.7rem; color: #94a3b8; display: block; text-transform: uppercase;">Storage Level</span>
                  <div style="font-size: 1.15rem; font-weight: var(--fw-h2); color: var(--accent); margin-top: 2px;">78.4%</div>
                  <div style="width: 100%; background: rgba(255, 255, 255, 0.05); height: 4px; border-radius: 2px; margin-top: 6px; overflow: hidden;">
                    <div style="width: 78.4%; background: var(--accent); height: 100%;"></div>
                  </div>
                </div>
                
                <div>
                  <span style="font-size: 0.7rem; color: #94a3b8; display: block; text-transform: uppercase;">Inlet Flow Rate</span>
                  <div style="font-size: 1.15rem; font-weight: var(--fw-h2); color: #10b981; margin-top: 2px;">142.5 L/s</div>
                </div>
                
                <div>
                  <span style="font-size: 0.7rem; color: #94a3b8; display: block; text-transform: uppercase;">Outlet Press.</span>
                  <div style="font-size: 1.15rem; font-weight: var(--fw-h2); color: #fbbf24; margin-top: 2px;">4.2 Bar</div>
                </div>

                <div>
                  <span style="font-size: 0.7rem; color: #94a3b8; display: block; text-transform: uppercase;">pH Status</span>
                  <div style="font-size: 1.15rem; font-weight: var(--fw-h2); color: var(--accent); margin-top: 2px;">7.2 pH</div>
                </div>
              </div>
            </div>
            
            <!-- Console Footer Status Log Ticker -->
            <div style="padding: 0.75rem 1.25rem; border-top: 1px solid rgba(255, 255, 255, 0.08); display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem; background: rgba(9, 13, 22, 0.45); font-family: monospace; color: #cbd5e1;">
              <span style="display: flex; align-items: center; gap: 6px;">
                <i data-lucide="shield" style="width:12px; height:12px; color:#10b981;"></i> SYS STATUS: NORMAL RESILIENT
              </span>
              <span style="color: var(--accent); font-weight: var(--fw-btn);">NODE SECURE</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Enterprise Text Copy -->
        <div class="hero-right reveal-up" style="display: flex; flex-direction: column; justify-content: center; align-items: flex-start; text-align: left;">
          <span class="card-tag" style="color: #38bdf8; font-weight: var(--fw-btn); font-size: 1rem; align-self: flex-start;">Enterprise Utilities & Smart Storage</span>
          <h1 style="color: #ffffff; margin: 1rem 0; font-weight: var(--fw-h1); line-height: 1.15; font-size: clamp(2.2rem, 3.5vw + 1rem, 3.8rem);">Industrial Smart <br><span class="gradient-text">Utility Storage Array</span></h1>
          <p style="font-size: 1.1rem; margin-bottom: 2rem; max-width: 550px; font-weight: var(--fw-body); color: #cbd5e1;">
            High-integrity steel panel reservoirs, telemetry SCADA integrations, and custom foundation engineering for commercial estates.
          </p>
          <div style="display: flex; gap: 1.25rem; flex-wrap: wrap; margin-bottom: 2rem;">
            <button class="btn btn-primary open-inquiry" style="font-weight: var(--fw-btn);">Request Technical RFP <i data-lucide="file-text"></i></button>
            <a href="#/products?cat=commercial" class="btn btn-secondary-light" style="font-weight: var(--fw-btn);">Commercial Catalog</a>
          </div>
        </div>
      </div>
    </section>

    <!-- S2: COMMERCIAL ROI CALCULATOR PANEL -->
    <section class="section" style="background-color: var(--bg-secondary); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Yield Estimation</span>
          <h2 style="font-weight: var(--fw-h2);">Corporate Water Savings Estimator</h2>
        </div>

        <div class="calculator-panel reveal-up">
          <div class="calculator-controls">
            <div class="control-group">
              <label for="sim-roof" style="font-weight: var(--fw-h4-h6);">Roof Surface Footprint: <span id="sim-roof-val" style="color: var(--primary);">1,000 m²</span></label>
              <input type="range" id="sim-roof" min="200" max="20000" step="100" value="1500">
            </div>
            
            <div class="control-group">
              <label for="sim-rainfall" style="font-weight: var(--fw-h4-h6);">Annual Regional Precipitation: <span id="sim-rainfall-val" style="color: var(--primary);">750 mm</span></label>
              <input type="range" id="sim-rainfall" min="200" max="2500" step="50" value="850">
            </div>
          </div>
          
          <div class="calculator-controls" style="background-color: var(--bg-tertiary); display:flex; flex-direction:column; justify-content:center; gap: 1.5rem;">
            <div>
              <span style="font-size: 0.85rem; font-weight: var(--fw-nav); text-transform: uppercase; color: var(--text-tertiary); display:block; margin-bottom: 0.25rem;">ANNUAL HARVESTED VOLUME</span>
              <div id="sim-result-savings" style="font-family: var(--font-heading); font-weight: var(--fw-h2); font-size: 2.2rem; color: var(--primary); line-height: 1;">0 Liters / yr</div>
            </div>
            <div>
              <span style="font-size: 0.85rem; font-weight: var(--fw-nav); text-transform: uppercase; color: var(--text-tertiary); display:block; margin-bottom: 0.25rem;">ANNUAL UTILITY VALUE</span>
              <div id="sim-result-cash" style="font-family: var(--font-heading); font-weight: var(--fw-h2); font-size: 2rem; color: var(--accent); line-height: 1;">$0</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S3: STRATEGIC INFRASTRUCTURE ADVANTAGES -->
    <section class="section" style="background-color: var(--bg-tertiary); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Industrial Engineering</span>
          <h2 style="font-weight: var(--fw-h2);">Heavy-Duty Infrastructure Standards</h2>
        </div>
        
        <div class="card-grid reveal-up">
          <div class="card">
            <div class="card-body" style="padding: 2rem; display: flex; flex-direction: column; height: 100%;">
              <div style="background-color: var(--accent-light); width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--accent); margin-bottom: 1.5rem;">
                <i data-lucide="shield-check"></i>
              </div>
              <h3 class="card-title" style="font-weight: var(--fw-h3); margin-bottom: 0.75rem;">Seismic Code Compliant</h3>
              <p class="card-desc" style="font-size: 0.9rem; font-weight: var(--fw-body); color: var(--text-secondary); flex-grow: 1;">
                Engineered to exceed high-seismic active zone requirements, featuring multi-anchor base ring slab fixtures.
              </p>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body" style="padding: 2rem; display: flex; flex-direction: column; height: 100%;">
              <div style="background-color: var(--primary-light); width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--primary); margin-bottom: 1.5rem;">
                <i data-lucide="cpu"></i>
              </div>
              <h3 class="card-title" style="font-weight: var(--fw-h3); margin-bottom: 0.75rem;">BMS Telemetry & SCADA</h3>
              <p class="card-desc" style="font-size: 0.9rem; font-weight: var(--fw-body); color: var(--text-secondary); flex-grow: 1;">
                Transmits real-time tank metrics, water levels, discharge analytics, and valve reports to building control rooms.
              </p>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body" style="padding: 2rem; display: flex; flex-direction: column; height: 100%;">
              <div style="background-color: rgba(234, 179, 8, 0.1); width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #eab308; margin-bottom: 1.5rem;">
                <i data-lucide="coins"></i>
              </div>
              <h3 class="card-title" style="font-weight: var(--fw-h3); margin-bottom: 0.75rem;">Utility Offset Credits</h3>
              <p class="card-desc" style="font-size: 0.9rem; font-weight: var(--fw-body); color: var(--text-secondary); flex-grow: 1;">
                Bypasses local municipal stormwater drainage fees, providing capital expenditure returns inside 5 fiscal years.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S4: GREEN SKYSCRAPER COMPLIANCE (LEED POINTS) -->
    <section class="section" style="background-color: var(--bg-primary); border-bottom: 1px solid var(--border-color);">
      <div class="container" style="display: grid; grid-template-columns: 1.1fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">LEED Compliance</span>
          <h2 style="font-weight: var(--fw-h2);">Earning Green Star Certification Points</h2>
          <p style="color: var(--text-secondary); font-weight: var(--fw-body); margin: 1.5rem 0;">
            AQUAVELT commercial installations provide the exact water telemetry logging and capture volumes needed to satisfy LEED v4 Rainwater Management criteria.
          </p>
          <div style="padding: 1.5rem; border-radius: 12px; background-color: var(--bg-tertiary); border-left: 4px solid var(--accent);">
            <strong style="font-weight: var(--fw-h4-h6);">System BMS Log Access</strong>
            <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary); margin-top: 0.5rem;">Outputs REST APIs, Modbus and BACnet telemetry loops continuously.</p>
          </div>
        </div>
        <div class="reveal-up">
          <div style="position: relative; height: 320px; border-radius: 20px; overflow: hidden; border: 1px solid var(--border-color);">
            <img src="assets/h2_leed.png" alt="Green Facade Sustainable Rooftop" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
        </div>
      </div>
    </section>

    <!-- S5: COMMERCIAL CASE STUDIES SHOWCASE -->
    <section class="section" style="background-color: var(--bg-secondary); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag" style="font-weight: var(--fw-btn);">Case Studies</span>
          <h2 style="font-weight: var(--fw-h2);">Enterprise Installation Studies</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-md);" class="reveal-up">
          <div class="card" style="border-radius:12px;">
            <div class="card-img-wrapper" style="height: 180px;">
              <img src="assets/h2_project1.png" alt="Subterranean Concrete">
            </div>
            <div class="card-body" style="padding: 1.5rem; display: flex; flex-direction: column;">
              <h4 class="card-title" style="font-size: 1.1rem; font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Vanguard Retail Center</h4>
              <p class="card-desc" style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary);">Subterranean 250,000L reinforced concrete chamber sitting below active customer parking decks.</p>
            </div>
          </div>
          <div class="card" style="border-radius:12px;">
            <div class="card-img-wrapper" style="height: 180px;">
              <img src="assets/h2_project2.png" alt="Rooftop Capture">
            </div>
            <div class="card-body" style="padding: 1.5rem; display: flex; flex-direction: column;">
              <h4 class="card-title" style="font-size: 1.1rem; font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Apex Green Tower</h4>
              <p class="card-desc" style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary);">Balanced rainwater catchment and gravity distribution systems feeding vertical garden planters.</p>
            </div>
          </div>
          <div class="card" style="border-radius:12px;">
            <div class="card-img-wrapper" style="height: 180px;">
              <img src="assets/h2_project3.png" alt="Winery Tanks">
            </div>
            <div class="card-body" style="padding: 1.5rem; display: flex; flex-direction: column;">
              <h4 class="card-title" style="font-size: 1.1rem; font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Valley Wine Estates</h4>
              <p class="card-desc" style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary);">Tri-tank 500,000L corrugated steel storage arrays providing high pressure irrigation reserves.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S6: MECHANICAL BOOSTER & TELEMETRY STANDARDS -->
    <section class="section" style="background-color: var(--bg-tertiary); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--space-lg); align-items: center;">
          <div class="reveal-up" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
            <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
              <img src="assets/h2_spec1.png" alt="Booster pumps" style="width:100%; height:120px; object-fit:cover; border-radius:8px; margin-bottom:0.75rem;">
              <h4 style="font-size: 1rem; font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">Pump Manifolds</h4>
              <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary);">Variable-speed booster pump networks handling high corporate flow rates.</p>
            </div>
            <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
              <img src="assets/h2_spec2.png" alt="Automation SCADA screen" style="width:100%; height:120px; object-fit:cover; border-radius:8px; margin-bottom:0.75rem;">
              <h4 style="font-size: 1rem; font-weight: var(--fw-h4-h6); margin-bottom: 0.5rem;">IoT Telemetry SCADA</h4>
              <p style="font-size: 0.85rem; font-weight: var(--fw-body); color: var(--text-secondary);">Real-time monitoring panel displaying water purity, sensor logs and valve states.</p>
            </div>
          </div>
          <div class="reveal-up">
            <span class="card-tag" style="font-weight: var(--fw-btn);">Mechanical Science</span>
            <h2 style="font-weight: var(--fw-h2);">Enterprise Pump & Telemetry Rooms</h2>
            <p style="color: var(--text-secondary); font-weight: var(--fw-body); margin-top: 1rem;">
              We assemble customized mechanical pump skid grids. Every system undergoes extensive pressure test loops, confirming structural safety compliance before delivery to building sites.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- S7: PROCUREMENT RFP SUBMISSION SECTION -->
    <section class="section" style="padding: 0; min-height: 50vh; display: flex; align-items: center; background: linear-gradient(rgba(9, 13, 22, 0.8), rgba(9, 13, 22, 0.95)), url('assets/commercial_hero.png') no-repeat center center/cover;">
      <div class="container" style="max-width: 800px; padding-top: 60px; padding-bottom: 60px;">
        <div style="text-align: center; margin-bottom: var(--space-md);" class="reveal-up">
          <span class="card-tag" style="color:var(--accent); font-weight: var(--fw-btn);">Corporate Procurement</span>
          <h2 style="color:white; font-weight: var(--fw-h2);">Submit Industrial RFP Scope</h2>
        </div>
        <form class="glass reveal-up rfp-form always-dark-card" style="padding: 2.5rem; border-radius: 16px;" onsubmit="event.preventDefault(); alert('RFP scope received. An asset engineer will call you in 2 hours.'); this.reset();">
          <div class="form-group" style="grid-column: span 1;">
            <label style="color:white; font-weight: var(--fw-body);">Corporate Name</label>
            <input type="text" required placeholder="e.g. Apex Holdings">
          </div>
          <div class="form-group" style="grid-column: span 1;">
            <label style="color:white; font-weight: var(--fw-body);">Contact Email</label>
            <input type="email" required placeholder="name@company.com">
          </div>
          <div class="form-group" style="grid-column: span 2;">
            <label style="color:white; font-weight: var(--fw-body);">Project Scope Details</label>
            <textarea rows="3" required placeholder="Briefly describe target roof footprints, volumetric demand estimates, or LEED certification goals..."></textarea>
          </div>
          <button type="submit" class="btn btn-accent" style="grid-column: span 2; width: 100%; font-weight: var(--fw-btn);">Submit Brief RFP</button>
        </form>
      </div>
    </section>
  `;
};

// --------------------------------------------------------------------------
// 3. ABOUT VIEW - 7 Sections
// --------------------------------------------------------------------------
Views.about = () => {
  return `
    <!-- S1: CORPORATE HISTORY & VISION HERO -->
    <section class="section reveal-fade" style="padding-top:140px; padding-bottom:80px; background-color: var(--bg-primary);">
      <div class="container" style="display: grid; grid-template-columns: 1.1fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag">Corporate Profile</span>
          <h1 style="margin: 1rem 0; font-size: clamp(2.2rem, 4vw + 1rem, 4rem); line-height: 1.15;">Pioneering Global <br><span class="gradient-text">Resource Autonomy</span></h1>
          <p style="font-size: 1.15rem; margin-bottom: 1.5rem; color: var(--text-secondary);">
            AQUAVELT is an international ecological engineering corporation. We build elite architectural water preservation systems that combine premium luxury designs with long-term ecological responsibility.
          </p>
        </div>
        <div class="reveal-up about-3d-wrapper" style="position: relative; height: 380px; width: 100%;">
          <div class="glass" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; border-radius: 20px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="padding: 0.8rem 1.2rem; border-bottom: 1px solid var(--border-color); font-size:0.8rem; color: var(--text-tertiary); text-transform: uppercase;">
              Eco conservation element
            </div>
            <div id="about-3d-canvas" style="flex-grow:1; width:100%; height:100%; cursor:grab;"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- S2: VISION & MISSION VALUES GRID -->
    <section class="section" style="background-color: var(--bg-secondary); border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color);">
      <div class="container">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: var(--space-md);">
          <div class="glass" style="padding: 2.5rem; border-radius: 16px;">
            <div style="color: var(--primary); margin-bottom: 1rem;"><i data-lucide="eye" style="width:32px; height:32px;"></i></div>
            <h3 style="font-weight:var(--fw-h3); margin-bottom: 1rem;">Our Vision</h3>
            <p style="font-size:0.95rem; color:var(--text-secondary);">
              To establish decentralized rainwater harvesting as a global architectural standard, eliminating municipal water dependency for modern residential and corporate structures.
            </p>
          </div>
          <div class="glass" style="padding: 2.5rem; border-radius: 16px;">
            <div style="color: var(--accent); margin-bottom: 1rem;"><i data-lucide="target" style="width:32px; height:32px;"></i></div>
            <h3 style="font-weight:var(--fw-h3); margin-bottom: 1rem;">Our Mission</h3>
            <p style="font-size:0.95rem; color:var(--text-secondary);">
              To engineer and supply highly reliable, zero-leak water harvesting infrastructure. We empower developers with certified structural integrity, advanced filtration, and telemetry reserves.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- S3: GLOBAL LITERS SAVED COUNTER -->
    <section class="section" style="background-color: var(--bg-tertiary);">
      <div class="container" style="text-align: center;">
        <span class="card-tag">Our Impact</span>
        <h2 style="margin: 0.5rem 0 2rem;">Quantifiable Environmental Contribution</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
          <div class="glass" style="padding: 2rem; border-radius: 12px;">
            <div class="counter" data-target="24" data-suffix="M" style="font-size: 2.8rem; font-family: var(--font-heading); color: var(--primary); font-weight:var(--fw-h1);">0M</div>
            <span style="font-size: 0.9rem; color: var(--text-secondary);">Annual Liters Saved</span>
          </div>
          <div class="glass" style="padding: 2rem; border-radius: 12px;">
            <div class="counter" data-target="150" data-prefix="+" style="font-size: 2.8rem; font-family: var(--font-heading); color: var(--primary); font-weight:var(--fw-h1);">0</div>
            <span style="font-size: 0.9rem; color: var(--text-secondary);">Corporate Partners</span>
          </div>
          <div class="glass" style="padding: 2rem; border-radius: 12px;">
            <div class="counter" data-target="99.2" data-suffix="%" style="font-size: 2.8rem; font-family: var(--font-heading); color: var(--primary); font-weight:var(--fw-h1);">0%</div>
            <span style="font-size: 0.9rem; color: var(--text-secondary);">Client Retention Rate</span>
          </div>
        </div>
      </div>
    </section>

    <!-- S4: MILESTONES TIMELINE -->
    <section class="section" style="background-color: var(--bg-secondary); border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Chronology</span>
          <h2>Milestones of Water Engineering</h2>
        </div>

        <div class="timeline-wrapper">
          <div class="timeline-item left">
            <div class="timeline-box">
              <span style="font-weight:var(--fw-h2); color:var(--primary); font-size:1.2rem;">2018</span>
              <h4 style="margin: 0.5rem 0;">AQUAVELT Founded</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Inception of our multi-barrier rainwater filtration laboratory focusing on urban stormwater reclaim.</p>
            </div>
          </div>
          <div class="timeline-item right">
            <div class="timeline-box">
              <span style="font-weight:var(--fw-h2); color:var(--accent); font-size:1.2rem;">2021</span>
              <h4 style="margin: 0.5rem 0;">Modular Tank Systems patent</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Released our signature steel structural modular columns, letting builders scale reserves indefinitely.</p>
            </div>
          </div>
          <div class="timeline-item left">
            <div class="timeline-box">
              <span style="font-weight:var(--fw-h2); color:var(--primary); font-size:1.2rem;">2024</span>
              <h4 style="margin: 0.5rem 0;">Global Compliance Audits</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Acquired ISO 14001 certification and drinking compliance certifications across 12 countries.</p>
            </div>
          </div>
          <div class="timeline-item right">
            <div class="timeline-box">
              <span style="font-weight:var(--fw-h2); color:var(--accent); font-size:1.2rem;">2026</span>
              <h4 style="margin: 0.5rem 0;">2026 Smart IoT Integration</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Deploying real-time autonomous volumetric metering and flow analytics.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S5: ZERO-EMISSION MANUFACTURING PROCESS -->
    <section class="section" id="manufacturing">
      <div class="container" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <div style="width: 100%; height: 350px; border-radius: 20px; overflow: hidden; border:1px solid var(--border-color);">
            <img src="assets/about_manufacturing.png" alt="Advanced Manufacturing Process" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
        </div>
        <div class="reveal-up">
          <span class="card-tag">Precision Fabrication</span>
          <h2>Automated Precision Production</h2>
          <p style="color: var(--text-secondary); margin: 1.5rem 0;">
            Our facility employs robotic sheet forming and double-barrier coating lines, ensuring steel integrity holds perfectly without leak risks.
          </p>
          <div style="display: flex; gap: 1rem; align-items: center;">
            <i data-lucide="check-circle" style="color: var(--primary);"></i>
            <span>Zero scrap-metal waste policy</span>
          </div>
        </div>
      </div>
    </section>

    <!-- S6: ACCREDITATIONS & CERTIFICATIONS LIST -->
    <section class="section" style="background-color: var(--bg-tertiary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Accreditation Details</span>
          <h2>Engineered Standards Compliance</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;" class="reveal-up">
          <div class="glass" style="padding: 2rem; border-radius: 12px;">
            <h4>ISO 14001 Compliance</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">Reflecting active environmental manufacturing loops and systematic carbon monitoring.</p>
          </div>
          <div class="glass" style="padding: 2rem; border-radius: 12px;">
            <h4>NSF/ANSI Standard 61</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">Structural test audits verifying that structural materials are safe for direct contact with potable reserves.</p>
          </div>
          <div class="glass" style="padding: 2rem; border-radius: 12px;">
            <h4>AS/NZS 1170 Standards</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">High load structural wind and seismic tolerance ratings for architectural safety.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- S7: BOARD OF ENGINEERING DIRECTORS -->
    <section class="section">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Leadership</span>
          <h2>The Engineering Pioneers</h2>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--space-md);">
          <div class="card" style="border-radius:12px; text-align:center;">
            <div style="padding:2rem 1rem 1rem; display:flex; justify-content:center;">
              <div style="width:120px; height:120px; border-radius:50%; overflow:hidden; border: 2px solid var(--primary); display:flex; align-items:center; justify-content:center; background-color:var(--bg-tertiary);">
                <img src="https://photos.zillowstatic.com/fp/a5f6450c83fc8bda85763c3678bb99d7-h_l.jpg" alt="Dr. Helena Vance" style="width:100%; height:100%; object-fit:cover; display:block;">
              </div>
            </div>
            <div class="card-body" style="padding:1rem 1.5rem 2rem;">
              <h4 class="card-title" style="margin-bottom:0.25rem;">Dr. Helena Vance</h4>
              <span style="font-size:0.8rem; color:var(--text-tertiary); display:block; margin-bottom:1rem;">Chief Technology Officer</span>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Former research lead of Global Hydrological Sciences at MIT.</p>
            </div>
          </div>
          
          <div class="card" style="border-radius:12px; text-align:center;">
            <div style="padding:2rem 1rem 1rem; display:flex; justify-content:center;">
              <div style="width:120px; height:120px; border-radius:50%; overflow:hidden; border: 2px solid var(--accent); display:flex; align-items:center; justify-content:center; background-color:var(--bg-tertiary);">
                <img src="https://tse2.mm.bing.net/th/id/OIP.1rNTw2MwgUd26EpS3GjyyAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Marcus Thorne" style="width:100%; height:100%; object-fit:cover; display:block;">
              </div>
            </div>
            <div class="card-body" style="padding:1rem 1.5rem 2rem;">
              <h4 class="card-title" style="margin-bottom:0.25rem;">Marcus Thorne</h4>
              <span style="font-size:0.8rem; color:var(--text-tertiary); display:block; margin-bottom:1rem;">Director of Engineering</span>
              <p style="font-size:0.85rem; color:var(--text-secondary);">22 years directing high-integrity storage structural engineering.</p>
            </div>
          </div>

          <div class="card" style="border-radius:12px; text-align:center;">
            <div style="padding:2rem 1rem 1rem; display:flex; justify-content:center;">
              <div style="width:120px; height:120px; border-radius:50%; overflow:hidden; border: 2px solid var(--primary); display:flex; align-items:center; justify-content:center; background-color:var(--bg-tertiary);">
                <img src="https://tse1.mm.bing.net/th/id/OIP.isgS3lhs-xt3fPgkaUDk8AAAAA?w=322&h=429&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Siddharth Sen" style="width:100%; height:100%; object-fit:cover; display:block;">
              </div>
            </div>
            <div class="card-body" style="padding:1rem 1.5rem 2rem;">
              <h4 class="card-title" style="margin-bottom:0.25rem;">Siddharth Sen</h4>
              <span style="font-size:0.8rem; color:var(--text-tertiary); display:block; margin-bottom:1rem;">Lead Eco Architect</span>
              <p style="font-size:0.85rem; color:var(--text-secondary);">Specialist in low-profile aesthetic water integration designs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

// --------------------------------------------------------------------------
// 4. PRODUCTS VIEW - 7 Sections
// --------------------------------------------------------------------------
Views.products = (params) => {
  return `
    <!-- S1: SEARCH & FILTERS HEADER -->
    <section class="section reveal-fade products-hero-section">
      <div class="container">
        <div class="products-hero-row" style="display:flex; justify-content:between; align-items:flex-end; flex-wrap:wrap; gap: 2rem; margin-bottom: var(--space-md);">
          <div style="flex-grow:1;">
            <span class="card-tag">AQUAVELT CATALOG</span>
            <h1 style="margin-top:0.5rem;">Precision Storage & <br><span class="gradient-text">Harvesting Systems</span></h1>
          </div>
          <div class="products-search-container" style="width: 100%; max-width: 380px; position:relative;">
            <input type="text" id="product-search" placeholder="Search catalog..." style="width: 100%; padding:0.8rem 1rem 0.8rem 2.8rem; border-radius:30px; border:1px solid var(--border-color); background-color:var(--bg-secondary); color:var(--text-primary); outline:none; font-family:var(--font-body); font-size:0.95rem;">
            <i data-lucide="search" style="position:absolute; left: 1rem; top:50%; transform:translateY(-50%); width: 18px; color:var(--text-tertiary);"></i>
          </div>
        </div>

        <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-bottom: var(--space-lg);">
          <button class="btn btn-primary filter-btn active" data-category="all">All Solutions</button>
          <button class="btn btn-secondary filter-btn" data-category="residential">Residential Tanks</button>
          <button class="btn btn-secondary filter-btn" data-category="commercial">Commercial Tanks</button>
          <button class="btn btn-secondary filter-btn" data-category="agricultural">Agricultural Tanks</button>
          <button class="btn btn-secondary filter-btn" data-category="underground">Underground Vaults</button>
          <button class="btn btn-secondary filter-btn" data-category="overhead">Overhead Tanks</button>
          <button class="btn btn-secondary filter-btn" data-category="modular">Modular Systems</button>
          <button class="btn btn-secondary filter-btn" data-category="accessories">Accessories</button>
        </div>
      </div>
    </section>

    <!-- S2: 3D CAPACITY CYLINDER VISUALIZER -->
    <section class="section" style="background-color: var(--bg-tertiary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Engineering Tool</span>
          <h2>Cylinder Height & Scale Modeler</h2>
        </div>
        <div class="calculator-panel reveal-up">
          <div class="calculator-controls">
            <div class="control-group">
              <label for="calc-diameter">Tank Diameter: <span id="calc-diameter-val" style="color: var(--primary);">3.5 m</span></label>
              <input type="range" id="calc-diameter" min="1.0" max="8.0" step="0.1" value="3.5">
            </div>
            <div class="control-group">
              <label for="calc-height">Cylinder Height: <span id="calc-height-val" style="color: var(--primary);">4.0 m</span></label>
              <input type="range" id="calc-height" min="1.5" max="10.0" step="0.1" value="4.0">
            </div>
            <div class="calculator-output">
              <div class="output-row">
                <span class="output-label">Total Volume:</span>
                <span class="output-value" id="calc-out-capacity">0 Liters</span>
              </div>
              <div class="output-row">
                <span class="output-label">Total Height:</span>
                <span class="output-value" id="calc-out-height">0.0 meters</span>
              </div>
              <div class="output-row">
                <span class="output-label">Empty Tank Weight:</span>
                <span class="output-value" id="calc-out-weight">0 kg</span>
              </div>
            </div>
          </div>
          <div class="glass" style="height: 400px; width:100%; border-radius: 20px; overflow:hidden; position:relative; display:flex; flex-direction:column;">
            <div id="capacity-3d-canvas" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; cursor: grab;"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- S3: PRODUCT CATALOG GRID (7 unique cards) -->
    <section class="section">
      <div class="container">
        <div class="card-grid" id="products-catalog-grid">
          
          <!-- Product Card 1 -->
          <div class="card product-card" data-category="residential">
            <div class="card-img-wrapper">
              <img src="assets/project_residential.png" alt="Residential Tank">
            </div>
            <div class="card-body">
              <span class="card-tag">Residential</span>
              <h3 class="card-title">Apex Residential Cylindrical Tank</h3>
              <p class="card-desc">Slimline storage designed to fit seamlessly next to residential boundaries while providing heavy-duty rainwater retention.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">5,000L - 20,000L</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">Ultra-Reinforced Carbon Polymer</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">15 Years Structural Guarantee</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">High Load Wind rated AS/NZS 1170.2</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="res-1"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 2 -->
          <div class="card product-card" data-category="commercial">
            <div class="card-img-wrapper">
              <img src="assets/project_commercial.png" alt="Commercial Tank">
            </div>
            <div class="card-body">
              <span class="card-tag">Commercial</span>
              <h3 class="card-title">Vanguard Industrial Core Tank</h3>
              <p class="card-desc">Large footprint architectural storage for corporate complexes, factories, and central metropolitan storm runoff capture nodes.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">50,000L - 500,000L</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">Architectural Corrugated Zincalume</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">20 Years Structural Guarantee</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">Seismic Category A-D Rated, High Load Structural</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="com-1"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 3 -->
          <div class="card product-card" data-category="agricultural">
            <div class="card-img-wrapper">
              <img src="assets/product_agricultural.png" alt="Agricultural Tank">
            </div>
            <div class="card-body">
              <span class="card-tag">Agricultural</span>
              <h3 class="card-title">Terra Agricultural Deep Reservoir</h3>
              <p class="card-desc">Heavy-duty water storage optimized for farm irrigation systems, high-flow outlets, and extreme environmental heat shielding.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">100,000L - 1,000,000L</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">AS/NZS Certified Galv Steel</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">20 Years Heavy-Duty Warranty</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">High UV Stabilization Index, extreme resistance</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="agr-1"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 4 -->
          <div class="card product-card" data-category="underground">
            <div class="card-img-wrapper">
              <img src="assets/product_underground.png" alt="Underground Tank">
            </div>
            <div class="card-body">
              <span class="card-tag">Underground</span>
              <h3 class="card-title">Crypt-S Subterranean Concrete Vault</h3>
              <p class="card-desc">Low profile, zero land-footprint vaults that sit under driveways or lawns. Equipped with built-in high-pressure pumps.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">10,000L - 100,000L</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">Precast Structural Reinforced Concrete</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">25 Years Soil-Resistant Guarantee</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">Full driveway vehicle traffic load bearing</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="und-1"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 5 -->
          <div class="card product-card" data-category="overhead">
            <div class="card-img-wrapper">
              <img src="assets/product_overhead.png" alt="Overhead Tank">
            </div>
            <div class="card-body">
              <span class="card-tag">Overhead</span>
              <h3 class="card-title">Summit Elevated Gravity Reservoir</h3>
              <p class="card-desc">Elevated tower storage systems engineered to feed continuous high pressure gravity distribution flows to modern properties.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">10,000L - 50,000L</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">Premium Non-Corrosive Zincalume</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">15 Years Structural Guarantee</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">Elevated seismic stand, wind load AS1170 compliant</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="ove-1"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 6 -->
          <div class="card product-card" data-category="modular">
            <div class="card-img-wrapper">
              <img src="assets/product_modular.png" alt="Modular System">
            </div>
            <div class="card-body">
              <span class="card-tag">Modular</span>
              <h3 class="card-title">Nexus Interlinked Modular Battery</h3>
              <p class="card-desc">Space-efficient interlinked modules that fit in tight corridors or basement paths to scale capacity incrementally.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">3,000L - 30,000L (modular)</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">Food-grade High Density Polyethylene</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">10 Years Replacement Guarantee</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">Modular interlocking, zero leak connections</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="mod-1"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 7 -->
          <div class="card product-card" data-category="accessories">
            <div class="card-img-wrapper">
              <img src="assets/h2_spec1.png" alt="Filter Accessories">
            </div>
            <div class="card-body">
              <span class="card-tag">Accessories</span>
              <h3 class="card-title">Aero-Pure Bio-Filtration Vortex</h3>
              <p class="card-desc">Hydrodynamic vortex pre-filter system to separate sand, leaves, and micro-particles from high-flow roof runoffs.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">Up to 15L/sec Flow</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">S316 Medical Stainless Steel Mesh</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">5 Years Mechanical Guarantee</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">Self-cleaning mechanical hydrodynamic action</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="acc-1"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 8 -->
          <div class="card product-card" data-category="residential">
            <div class="card-img-wrapper">
              <img src="assets/product_showcase.png" alt="Aura Slimline Buffer">
            </div>
            <div class="card-body">
              <span class="card-tag">Residential</span>
              <h3 class="card-title">Aura Premium Slimline Buffer</h3>
              <p class="card-desc">Ultra-thin, architectural-grade storage cell designed to blend into luxury residential foyers or narrow side passages.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">3,000L - 10,000L</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">Composite Glass-Reinforced Polymer</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">12 Years Structural Guarantee</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">High UV stabilization, impact-resistant shield</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="res-2"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

          <!-- Product Card 9 -->
          <div class="card product-card" data-category="commercial">
            <div class="card-img-wrapper">
              <img src="assets/h2_project3.png" alt="Vanguard Titan Reservoir">
            </div>
            <div class="card-body">
              <span class="card-tag">Commercial</span>
              <h3 class="card-title">Vanguard Titan Storage Reservoir</h3>
              <p class="card-desc">High-capacity bolted steel panel reservoir designed for industrial complexes, fire sprinkler reserves, and municipal backup.</p>
              <div class="card-specs">
                <div class="card-specs-row"><span>Capacity:</span><span class="card-specs-val" data-spec="capacity">250,000L - 2,000,000L</span></div>
                <div class="card-specs-row"><span>Material:</span><span class="card-specs-val" data-spec="material">Architectural Hot-Dip Galvanized Steel</span></div>
                <div class="card-specs-row"><span>Warranty:</span><span class="card-specs-val" data-spec="warranty">25 Years Heavy-Duty Warranty</span></div>
                <div class="card-specs-row" style="display:none;"><span data-spec="durability">Seismic Zone 4 certified, wind rated to 280km/h</span></div>
              </div>
              <div style="display:flex; align-items:center; margin-bottom:1.5rem; font-size:0.85rem;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <input type="checkbox" class="compare-checkbox" data-id="com-2"> Compare specs
                </label>
              </div>
              <div class="card-action">
                <button class="btn btn-primary open-inquiry" style="width: 100%;">Request Quote</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- S4: PRODUCT COMPARISON MODAL DESCRIPTION BLOCK -->
    <section class="section" style="background-color: var(--bg-secondary); border-top: 1px solid var(--border-color); padding: var(--space-md) 0;">
      <div class="container" style="text-align: center;">
        <p style="font-size: 0.95rem; color: var(--text-tertiary);">
          * Want to analyze multiple tank specs side by side? Check the "Compare specs" checkbox on any product card to open the floating compare grid.
        </p>
      </div>
    </section>

    <!-- S5: SPECIALIZED MATERIALS ENGINEERING DETAILS -->
    <section class="section">
      <div class="container" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag">Engineering Quality</span>
          <h2>Anti-leaching Barrier Protection</h2>
          <p style="color: var(--text-secondary); margin-top: 1rem;">
            AQUAVELT tanks use inner lining materials made of high-density cross-linked polymer fabrics. With zero toxic plasticizers or phthalates, they prevent microplastics from dissolving into the water supply.
          </p>
        </div>
        <div class="reveal-up" style="display:flex; flex-direction:column; gap:1rem;">
          <div class="glass" style="padding:1.25rem; border-radius:8px;">
            <strong>Tensile strength limits:</strong> 25 MPa under ASTMD638 test standards.
          </div>
          <div class="glass" style="padding:1.25rem; border-radius:8px;">
            <strong>Elongation threshold:</strong> Up to 600% elasticity index before rupture.
          </div>
        </div>
      </div>
    </section>

    <!-- S6: STRUCTURAL COMPLIANCE & WIND LOAD DETAILS -->
    <section class="section" style="background-color: var(--bg-tertiary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-lg); align-items: center;">
          <div class="reveal-up">
            <span class="card-tag">Structural Testing</span>
            <h2>Seismic Load & Settlement Auditing</h2>
            <p style="color: var(--text-secondary); margin-top: 1rem;">
              Our engineers perform digital load simulation checks on every tank model. Anchor bracket concrete slab detailing complies with extreme Category A-E earthquake factors.
            </p>
          </div>
          <div class="reveal-up" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="glass" style="padding: 1.5rem; border-radius:12px;">
              <strong>Wind Speed Tolerance</strong>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Rated up to 250 km/h structural gust speeds.</p>
            </div>
            <div class="glass" style="padding: 1.5rem; border-radius:12px;">
              <strong>Soil Sinking Factor</strong>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Engineered support rings prevent local foundation slide.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S7: BULK ENGINEERING QUOTATION FORM -->
    <section class="section">
      <div class="container" style="max-width: 800px;">
        <div style="text-align: center; margin-bottom: var(--space-md);" class="reveal-up">
          <span class="card-tag">Special Pricing</span>
          <h2>Request Volume Contractor Quote</h2>
        </div>
        <form class="glass reveal-up rfp-form" style="padding: 2.5rem; border-radius: 16px;" onsubmit="event.preventDefault(); alert('Quotation request successfully logged. An estimator will contact you within 3 hours.'); this.reset();">
          <div class="form-group" style="grid-column: span 1;">
            <label>Developer Company</label>
            <input type="text" required placeholder="e.g. Green Villa Builders">
          </div>
          <div class="form-group" style="grid-column: span 1;">
            <label>Required Tank Quantity</label>
            <input type="number" required placeholder="e.g. 15">
          </div>
          <div class="form-group" style="grid-column: span 2;">
            <label>Specific Product Model interest</label>
            <select style="width: 100%; padding:0.8rem 1rem; border-radius:8px; border:1px solid var(--border-color); background-color:var(--bg-primary); color:var(--text-primary);">
              <option>Apex Residential Cylindrical Tank</option>
              <option>Vanguard Industrial Core Tank</option>
              <option>Crypt-S Subterranean concrete vault</option>
              <option>Nexus Interlinked Modular Battery</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary" style="grid-column: span 2; width:100%;">Submit Quotation Scope</button>
        </form>
      </div>
    </section>
  `;
};

// --------------------------------------------------------------------------
// 5. RAINWATER HARVESTING GUIDE VIEW - 7 Sections
// --------------------------------------------------------------------------
Views.guide = () => {
  return `
    <!-- S1: HYDROLOGY OPENING HERO -->
    <section class="section reveal-fade guide-hero-section">
      <div class="container hero-grid">
        <div class="reveal-up">
          <span class="card-tag" style="font-size: 1rem; color: var(--primary); font-weight: var(--fw-btn);">Technical Manual</span>
          <h1 style="margin: 1rem 0; font-weight: var(--fw-h1); line-height: 1.1;">Rainwater Harvesting <br><span class="gradient-text">Engineering Guide</span></h1>
          <p style="font-size: 1.15rem; color: var(--text-secondary); margin-bottom: 2rem; max-width: 550px;">
            Learn how state-of-the-art rainwater harvesting capturing loops operate across modern architectural structures to recycle, clean, and store premium fresh water.
          </p>
          <div style="display: flex; gap: 1.25rem; flex-wrap: wrap;">
            <a href="#/products" class="btn btn-primary" style="font-weight: var(--fw-btn);">Explore Catalog</a>
            <a href="#/guide?section=calculator" class="btn btn-secondary" style="font-weight: var(--fw-btn);">ROI Calculator</a>
          </div>
        </div>

        <!-- Right Column: Hydrological Schematic Card -->
        <div class="reveal-up guide-card-wrapper" style="position: relative; height: 380px; width: 100%; display: flex; align-items: center; justify-content: center;">
          <div class="glass" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; border-radius: 24px; overflow: hidden; display: flex; flex-direction: column;">
            <div style="padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size:0.85rem; font-weight:var(--fw-nav); color: var(--text-tertiary); letter-spacing: 0.05em;">HYDROLOGICAL SYSTEM</span>
              <span style="display: flex; align-items: center; gap: 6px; font-size:0.8rem; font-weight: var(--fw-nav); color: var(--primary);">
                <span style="width:8px; height:8px; background-color:var(--primary); border-radius:50%; display:inline-block; animation: pulse 2s infinite;"></span> Active Loop
              </span>
            </div>
            <div style="flex-grow: 1; width: 100%; overflow: hidden; position: relative;">
              <img src="assets/h2_spec1.png" alt="Rainwater Catchment Loop" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div style="padding: 1rem; text-align: center; font-size: 0.8rem; font-weight: var(--fw-body); color: var(--text-tertiary); border-top: 1px solid var(--border-color);">
              Rooftop Catchment & Vortex Filtration Flow Integration
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S1.5: HOMEOWNER BASICS -->
    <section class="section" style="background-color: var(--bg-primary);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Rainwater 101</span>
          <h2>Understanding the Basics</h2>
          <p style="color: var(--text-secondary); margin-top: 0.5rem; max-width: 650px; margin-inline: auto;">
            Before diving into the technical specifications, it's important to understand how simple and beneficial a rainwater harvesting system can be for your home. It's about capturing free water, cleaning it efficiently, and using it to power your household and garden.
          </p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--space-md);" class="reveal-up">
          <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
            <h4 style="color: var(--primary); margin-bottom: 0.5rem;">Why Harvest Rainwater?</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Reduce your reliance on municipal water, lower your utility bills, and ensure you have an eco-friendly backup water supply during restrictions.</p>
          </div>
          <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
            <h4 style="color: var(--primary); margin-bottom: 0.5rem;">Is it Safe for Home Use?</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Absolutely. Our multi-stage UV and carbon filtration loops purify the collected rain, making it exceptionally clean and safe for irrigation, laundry, and daily use.</p>
          </div>
          <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
            <h4 style="color: var(--primary); margin-bottom: 0.5rem;">How Hard is Maintenance?</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Our smart systems are designed for minimal homeowner upkeep. With automated flushing and self-cleaning filters, maintenance is simple and infrequent.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- S2: INTERACTIVE HARVESTING LOOP INFOGRAPHIC -->
    <section class="section" style="background-color: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); align-items: center;">
          <div class="glass reveal-up" style="padding: 2rem; border-radius: 20px; display: flex; flex-direction: column; gap: 1.5rem;">
            <h3 style="font-weight:var(--fw-h3); margin-bottom: 0.5rem;" class="gradient-text">The Harvesting Loop</h3>
            
            <div style="display:flex; flex-direction:column; gap:1.25rem;">
              <div class="guide-point-row" style="display:flex; gap:1.25rem;">
                <div style="background-color: var(--primary-light); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--primary); flex-shrink:0;">1</div>
                <div>
                  <h4 style="font-weight:var(--fw-h4-h6); margin-bottom:0.25rem;">1. Catchment Collection</h4>
                  <p style="font-size:0.85rem; color:var(--text-secondary);">Rain falls onto premium architectural roof tiles, flowing down targeted channels.</p>
                </div>
              </div>
              <div class="guide-point-row" style="display:flex; gap:1.25rem;">
                <div style="background-color: var(--accent-light); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--accent); flex-shrink:0;">2</div>
                <div>
                  <h4 style="font-weight:var(--fw-h4-h6); margin-bottom:0.25rem;">2. First Flush Vortex Filter</h4>
                  <p style="font-size:0.85rem; color:var(--text-secondary);">The initial wash containing roof sediment is automatically diverted.</p>
                </div>
              </div>
              <div class="guide-point-row" style="display:flex; gap:1.25rem;">
                <div style="background-color: var(--primary-light); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--primary); flex-shrink:0;">3</div>
                <div>
                  <h4 style="font-weight:var(--fw-h4-h6); margin-bottom:0.25rem;">3. Tank Reservoir Storage</h4>
                  <p style="font-size:0.85rem; color:var(--text-secondary);">Filtered water rests in our steel/polymer lined tanks, safe from UV rays.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="reveal-up">
            <span class="card-tag">System Design</span>
            <h2>Optimal Sizing Guidelines</h2>
            <p style="color: var(--text-secondary); margin-top: 1rem;">
              Balanced component sizing avoids run-off volume losses. Our handbook outlines capacity dimensioning ratios matching local rainfall and household profiles.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- S3: HYDROLOGICAL COST/ROI CALCULATOR -->
    <section class="section" style="background-color: var(--bg-tertiary);" id="calculator">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">ROI Modeler</span>
          <h2>RWH Financial ROI Calculator</h2>
        </div>

        <div class="calculator-panel reveal-up">
          <div class="calculator-controls">
            <div class="control-group">
              <label for="roi-roof">Roof Surface Area: <span id="roi-roof-val" style="color: var(--primary);">350 m²</span></label>
              <input type="range" id="roi-roof" min="50" max="5000" step="10" value="350">
            </div>
            <div class="control-group">
              <label for="roi-rain">Average Annual Rainfall: <span id="roi-rain-val" style="color: var(--primary);">950 mm</span></label>
              <input type="range" id="roi-rain" min="150" max="2000" step="10" value="950">
            </div>
          </div>
          
          <div class="calculator-controls" style="background-color: var(--bg-secondary); border: 1px solid var(--border-color);">
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
              <div style="border-right: 1px solid var(--border-color); padding-right:1rem;">
                <span style="font-size:0.75rem; color:var(--text-tertiary); text-transform:uppercase; display:block;">Harvested Volume</span>
                <strong id="roi-out-volume" style="font-family:var(--font-heading); font-size:1.4rem; color:var(--primary); font-weight:var(--fw-h2);">0 Liters / yr</strong>
              </div>
              <div>
                <span style="font-size:0.75rem; color:var(--text-tertiary); text-transform:uppercase; display:block;">Financial Savings</span>
                <strong id="roi-out-savings" style="font-family:var(--font-heading); font-size:1.4rem; color:var(--accent); font-weight:var(--fw-h2);">$0 / yr</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S4: 4-LEVEL MAINTENANCE CHECKLIST -->
    <section class="section" style="background-color: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Routine Upkeep</span>
          <h2>System Maintenance Schedule</h2>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem;" class="reveal-up">
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;">
            <strong style="color: var(--primary);">Quarterly</strong>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Clean debris from leaf filter meshes.</p>
          </div>
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;">
            <strong style="color: var(--primary);">Semi-Annual</strong>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Flush out the first flush diversion chambers.</p>
          </div>
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;">
            <strong style="color: var(--accent);">Annual Checkup</strong>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Inspect the hydrodynamic vortex filter assemblies.</p>
          </div>
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;">
            <strong style="color: var(--accent);">Multi-Year</strong>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">Vacuum pump fine sediment accumulation from tank base.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- S5: WATER QUALITY & TREATMENT STANDARDS -->
    <section class="section">
      <div class="container" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag">Hygiene Standards</span>
          <h2>Multi-Barrier Sanitation Loops</h2>
          <p style="color: var(--text-secondary); margin-top: 1rem;">
            AQUAVELT harvesting loops incorporate secondary sanitation loops. By utilizing certified UV sterilizers and absolute carbon block cartridges, collected water stays pathogen-free.
          </p>
        </div>
        <div class="reveal-up" style="display: flex; flex-direction: column; gap: 1rem;">
          <div class="glass" style="padding: 1.25rem; border-radius: 8px;">
            <strong>UV-C Intensity:</strong> 40 mJ/cm² disinfection dosage rates.
          </div>
          <div class="glass" style="padding: 1.25rem; border-radius: 8px;">
            <strong>Filtration Grade:</strong> 5-micron active particulate filtering.
          </div>
        </div>
      </div>
    </section>

    <!-- S6: GOVERNMENT REBATE LOOKUP MODULE -->
    <section class="section" style="background-color: var(--bg-tertiary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Incentives Program</span>
          <h2>Tax Exemptions & Council Rebates</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;" class="reveal-up">
          <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
            <h4>Council Rebate Credits</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">Receive up to $1,500 direct invoice credit for structural tanks exceeding 10,000L capacity.</p>
          </div>
          <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
            <h4>Stormwater Levy Exemptions</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">Save 40% on annual sewer drainage levies by maintaining stormwater runoff volumes on-property.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- S7: BLUEPRINT DRAWINGS REPOSITORY -->
    <section class="section">
      <div class="container" style="text-align: center;">
        <span class="card-tag">Downloads</span>
        <h2>Technical Specification Sheets</h2>
        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Access dimensional CAD drawings and construction slab specifications.</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-secondary" onclick="alert('Downloading standard concrete slab layout blueprint PDF...')"><i data-lucide="download"></i> Slab Blueprint.dwg</button>
          <button class="btn btn-secondary" onclick="alert('Downloading RWH loop mechanical drawing PDF...')"><i data-lucide="download"></i> RWH Flow Plan.pdf</button>
        </div>
      </div>
    </section>
  `;
};

// --------------------------------------------------------------------------
// 6. GALLERY, DISTRIBUTORS & FAQ VIEW - 7 Sections
// --------------------------------------------------------------------------
Views.gallery = () => {
  return `
    <!-- S1: MASONRY PROJECTS PORTFOLIO GRID -->
    <section class="section reveal-fade gallery-hero-section">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Showcase portfolio</span>
          <h1>Installation Architectural Gallery</h1>
          <p style="color: var(--text-secondary); max-width: 600px; margin: 0.5rem auto 1.5rem;">
            Explore photographic showcases of completed premium residential villas, agricultural complexes, and high-performance commercial facilities.
          </p>
          <div style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn-primary gal-filter-btn active" data-filter="all">All Projects</button>
            <button class="btn btn-secondary gal-filter-btn" data-filter="residential">Residential</button>
            <button class="btn btn-secondary gal-filter-btn" data-filter="commercial">Commercial</button>
            <button class="btn btn-secondary gal-filter-btn" data-filter="agricultural">Agricultural</button>
          </div>
        </div>

        <style>
          .gallery-masonry { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
          .gallery-item { position: relative; border-radius: 12px; overflow: hidden; border: 1px solid var(--border-color); background-color: var(--bg-secondary); cursor: pointer; box-shadow: var(--shadow-sm); transition: transform var(--transition-medium), box-shadow var(--transition-medium); }
          .gallery-item:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); }
          .gallery-item img { width: 100%; height: 250px; object-fit: cover; display: block; }
          .gallery-info { padding: 1.25rem; }
          .gallery-info h4 { font-weight: var(--fw-btn); font-size: 1.1rem; margin-bottom: 0.25rem; }
          .gallery-info p { font-size: 0.85rem; color: var(--text-secondary); }
        </style>

        <div class="gallery-masonry reveal-up">
          <div class="gallery-item lightbox-trigger" data-category="residential"><img src="assets/project_residential.png" alt="Residential Eco-Villa Setup"><div class="gallery-info"><h4>Eco-Villa Retreat</h4><p>Slimline 15,000L modular tank buffer integrated with solar roof panels.</p></div></div>
          <div class="gallery-item lightbox-trigger" data-category="commercial"><img src="assets/project_commercial.png" alt="Corporate Plaza Systems"><div class="gallery-info"><h4>Metropolis Commercial Center</h4><p>Dual 120,000L corrugated steel reservoirs supplying landscape irrigation.</p></div></div>
          <div class="gallery-item lightbox-trigger" data-category="agricultural"><img src="assets/product_agricultural.png" alt="Agricultural Deep Storage"><div class="gallery-info"><h4>Valley Vineyards</h4><p>500,000L custom zincalume tank array designed for farm irrigation.</p></div></div>
          <div class="gallery-item lightbox-trigger" data-category="residential"><img src="assets/product_showcase.png" alt="Modern Garden Tank Integration"><div class="gallery-info"><h4>Aura Architectural Residence</h4><p>High-end graphite cylindrical tank matching slate garden layout.</p></div></div>
          <div class="gallery-item lightbox-trigger" data-category="commercial"><img src="assets/logistics_park.png" alt="Industrial Manufacturing Site"><div class="gallery-info"><h4>Logistics Park Center</h4><p>Large volume storm water retention facility with vortex multi-filtration.</p></div></div>
          <div class="gallery-item lightbox-trigger" data-category="agricultural"><img src="assets/product_overhead.png" alt="Extreme Weather Resilience"><div class="gallery-info"><h4>Outback Agro Storage</h4><p>High wind rated 150,000L galvanised tank with thermal shield coating.</p></div></div>
        </div>
      </div>
    </section>

    <!-- S2: GEOGRAPHICAL COORDINATES DISTRIBUTION MAP -->
    <section class="section" style="background-color: var(--bg-tertiary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);" id="distributors">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Distribution Map</span>
          <h2>Global Registered HQ & Logistics Hubs</h2>
        </div>
        <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--space-lg); align-items: center;" class="reveal-up">
          <div class="glass" style="height:350px; border-radius:20px; overflow:hidden; display:flex; align-items:center; justify-content:center; position:relative; background-color: var(--bg-primary);">
            <svg viewBox="0 0 800 400" style="width:90%; height:90%; opacity:0.85;">
              <path d="M100 200 Q200 100 400 200 T700 200" fill="none" stroke="var(--border-color)" stroke-width="1.5" stroke-dasharray="5,5" />
              <path d="M150 250 Q300 150 450 250 T650 250" fill="none" stroke="var(--border-color)" stroke-width="1.5" stroke-dasharray="5,5" />
              <circle cx="210" cy="170" r="6" fill="var(--primary)" /><circle cx="210" cy="170" r="16" fill="var(--primary)" opacity="0.2" />
              <circle cx="340" cy="220" r="6" fill="var(--primary)" /><circle cx="340" cy="220" r="16" fill="var(--primary)" opacity="0.2" />
              <circle cx="580" cy="140" r="6" fill="var(--accent)" /><circle cx="580" cy="140" r="16" fill="var(--accent)" opacity="0.2" />
              <circle cx="670" cy="280" r="6" fill="var(--primary)" /><circle cx="670" cy="280" r="16" fill="var(--primary)" opacity="0.2" />
              <text x="220" y="165" font-family="var(--font-heading)" font-size="12" fill="var(--text-primary)" font-weight="var(--fw-btn)">California Hub</text>
              <text x="350" y="215" font-family="var(--font-heading)" font-size="12" fill="var(--text-primary)" font-weight="var(--fw-btn)">Texas Office</text>
              <text x="590" y="135" font-family="var(--font-heading)" font-size="12" fill="var(--text-primary)" font-weight="var(--fw-btn)">Europe Logistics</text>
              <text x="680" y="275" font-family="var(--font-heading)" font-size="12" fill="var(--text-primary)" font-weight="var(--fw-btn)">Sydney HQ</text>
            </svg>
          </div>
          <div style="display:flex; flex-direction:column; gap:1.25rem;">
            <div class="card" style="flex-direction:row; padding:1.25rem; border-radius:12px; align-items:center; gap:1.25rem;">
              <div style="background-color: var(--primary-light); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--primary); flex-shrink:0;"><i data-lucide="map-pin"></i></div>
              <div>
                <h4 style="font-weight:var(--fw-btn); font-size:0.95rem;">AQUAVELT America Inc.</h4>
                <p style="font-size:0.8rem; color:var(--text-secondary);">420 Grand Avenue, Los Angeles, CA</p>
              </div>
            </div>
            <div class="card" style="flex-direction:row; padding:1.25rem; border-radius:12px; align-items:center; gap:1.25rem;">
              <div style="background-color: var(--primary-light); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--primary); flex-shrink:0;"><i data-lucide="map-pin"></i></div>
              <div>
                <h4 style="font-weight:var(--fw-btn); font-size:0.95rem;">AQUAVELT Australia Ltd.</h4>
                <p style="font-size:0.8rem; color:var(--text-secondary);">12 York Street, Sydney, NSW</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S3: REGIONAL DEALER LOCATOR SEARCH -->
    <section class="section">
      <div class="container" style="max-width: 700px; text-align: center;">
        <span class="card-tag">Local Assistance</span>
        <h2>Search Territory Registered Installers</h2>
        <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">Input details to trace certified crews nearby.</p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <select style="flex-grow: 1; padding: 0.8rem; border-radius: 8px; border: 1px solid var(--border-color); background-color: var(--bg-secondary); color: var(--text-primary);" onchange="alert('Local installation team located in California')">
            <option>Select Region</option>
            <option>California / West Coast</option>
            <option>Texas / South</option>
            <option>Sydney / NSW</option>
          </select>
          <button class="btn btn-primary" onclick="alert('Locating certified distributors...')">Query Region</button>
        </div>
      </div>
    </section>

    <!-- S4: FAQ ACCORDION DATABASE -->
    <section class="section" id="faq" style="background-color: var(--bg-secondary); border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color);">
      <div class="container">
        <div style="max-width: 650px; margin: 0 auto var(--space-lg) auto; text-align:center;" class="reveal-up">
          <span class="card-tag">Compliance FAQ</span>
          <h2>AQUAVELT Compliance FAQs</h2>
        </div>
        <div class="faq-accordion reveal-up" style="max-width: 800px; margin: 0 auto;">
          <div class="faq-item">
            <div class="faq-header"><h4>Are AQUAVELT water tanks compliant with drinking water specifications?</h4><div class="faq-icon"></div></div>
            <div class="faq-body"><div class="faq-content">Yes. All AQUAVELT storage tanks utilize specialized interior polymer linings certified fully under AS/NZS 4020 and NSF/ANSI Standard 61 requirements. They do not leach chemicals or microplastics.</div></div>
          </div>
          <div class="faq-item">
            <div class="faq-header"><h4>What structural wind loads can your aboveground tanks withstand?</h4><div class="faq-icon"></div></div>
            <div class="faq-body"><div class="faq-content">Our steel cylindrical tanks are structurally engineered to meet Region C and Region D cyclonic wind load constraints under standards AS/NZS 1170.2 (rated up to 250 km/h gusts).</div></div>
          </div>
          <div class="faq-item">
            <div class="faq-header"><h4>Can I integrate my existing property automation/BMS system with the IoT metrics?</h4><div class="faq-icon"></div></div>
            <div class="faq-body"><div class="faq-content">Yes, our IoT sensor rigs support Modbus TCP, BACnet IP, and standard REST API endpoints to output volumetric levels and pump diagnostics.</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- S5: 5-PHASE INSTALLATION SCHEDULE WALKTHROUGH -->
    <section class="section">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Execution Process</span>
          <h2>Professional Field Assembly Roadmap</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;" class="reveal-up">
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;"><strong>Phase 1: Excavation</strong><p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.25rem;">Clearing ground surface margins and checking soil compaction profiles.</p></div>
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;"><strong>Phase 2: Slab Pouring</strong><p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.25rem;">Pouring steel-reinforced concrete base slabs matching design dimensions.</p></div>
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;"><strong>Phase 3: Panel Erection</strong><p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.25rem;">Bolting modular structural steel sheets and securing base gaskets.</p></div>
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;"><strong>Phase 4: Liner Fitting</strong><p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.25rem;">Laying the interior food-contact polymer membrane vault linings.</p></div>
          <div class="glass" style="padding: 1.5rem; border-radius: 8px;"><strong>Phase 5: Hydro-testing</strong><p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.25rem;">Filling to check seal compliance, checking pumps, and telemetry lines.</p></div>
        </div>
      </div>
    </section>

    <!-- S6: WALKTHROUGH VIDEO HIGHLIGHTS LAYOUT -->
    <section class="section" style="background-color: var(--bg-tertiary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag">Visual Walkthrough</span>
          <h2>Field Operations Highlights</h2>
          <p style="color: var(--text-secondary); margin-top: 1rem;">
            Watch our technician teams erect structural modular panel tanks and configure the telemetry vortex filters in less than 36 hours.
          </p>
        </div>
        <div class="reveal-up">
          <!-- Stylized Video Cover -->
          <div class="glass" style="width: 100%; height: 240px; border-radius: 16px; overflow: hidden; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 1px solid var(--border-color); background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('assets/project_commercial.png') no-repeat center center/cover;" onclick="alert('Simulated: Video tutorial starting to load...')">
            <div style="background-color: var(--primary); width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; box-shadow: var(--shadow-lg);">
              <i data-lucide="play" style="fill: currentColor; margin-left: 4px;"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S7: VERIFIABLE CLIENT REVIEW GRID -->
    <section class="section">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Endorsements</span>
          <h2>Verifiable Developer Feedbacks</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;" class="reveal-up">
          <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
            <p style="font-size: 0.9rem; font-style: italic; color: var(--text-secondary);">"The modular Nexus battery was the only system that fit inside our tight high-rise utility corridors. Brilliant design."</p>
            <span style="font-size: 0.8rem; display:block; margin-top: 1rem; font-weight:var(--fw-btn);">- Sarah Jenkins, Lead Civil Engineer</span>
          </div>
          <div class="glass" style="padding: 1.5rem; border-radius: 12px;">
            <p style="font-size: 0.9rem; font-style: italic; color: var(--text-secondary);">"Outstanding compliance paperwork. AQUAVELT saved us 4 weeks during municipal water licensing clearance checks."</p>
            <span style="font-size: 0.8rem; display:block; margin-top: 1rem; font-weight:var(--fw-btn);">- Robert Chen, Compliance Officer</span>
          </div>
        </div>
      </div>
    </section>
  `;
};

// --------------------------------------------------------------------------
// 7. CONTACT VIEW - 7 Sections
// --------------------------------------------------------------------------
Views.contact = () => {
  return `
    <!-- S1: GLOBAL OFFICE LOCATOR HERO -->
    <section class="section reveal-fade contact-hero-section">
      <div class="container" style="display: grid; grid-template-columns: 1.12fr 1fr; gap: var(--space-lg); align-items: start;">
        <div class="reveal-up">
          <span class="card-tag">Get in Touch</span>
          <h1 style="margin: 0.5rem 0 1.5rem 0;">Request Professional <br><span class="gradient-text">Site Consultation</span></h1>
          
          <style>
            .contact-tabs { display:flex; gap:1rem; margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; }
            .contact-tab-btn { background:none; border:none; cursor:pointer; color:var(--text-tertiary); font-family:var(--font-heading); font-weight:var(--fw-btn); font-size:1.05rem; padding-bottom:0.5rem; position:relative; }
            .contact-tab-btn.active { color:var(--primary); }
            .contact-tab-btn.active::after { content:''; position:absolute; bottom:-10px; left:0; width:100%; height:2px; background-color:var(--primary); }
            .contact-form-wrapper { display:none; }
            .contact-form-wrapper.active { display:block; }
          </style>

          <div class="contact-tabs">
            <button class="contact-tab-btn active" onclick="document.querySelectorAll('.contact-tab-btn').forEach(b => b.classList.remove('active')); this.classList.add('active'); document.getElementById('form-general').classList.add('active'); document.getElementById('form-detailed').classList.remove('active');">General Message</button>
            <button class="contact-tab-btn" onclick="document.querySelectorAll('.contact-tab-btn').forEach(b => b.classList.remove('active')); this.classList.add('active'); document.getElementById('form-detailed').classList.add('active'); document.getElementById('form-general').classList.remove('active');">Detailed Consultation</button>
          </div>

          <div class="contact-form-wrapper active" id="form-general">
            <form id="contact-form">
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
                <div class="form-group"><label>Full Name</label><input type="text" required placeholder="Alice Vance"></div>
                <div class="form-group"><label>Email Address</label><input type="email" required placeholder="alice@example.com"></div>
              </div>
              <div class="form-group"><label>Subject</label><input type="text" required placeholder="slimline options"></div>
              <div class="form-group"><label>Message</label><textarea rows="4" required placeholder="Your message..."></textarea></div>
              <button type="submit" class="btn btn-primary" style="width:100%;">Send Message</button>
            </form>
          </div>

          <div class="contact-form-wrapper" id="form-detailed">
            <form id="consult-form">
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
                <div class="form-group"><label>Contact Person</label><input type="text" required placeholder="Dr. Samuel Carter"></div>
                <div class="form-group"><label>Company</label><input type="text" placeholder="Apex Living Estates"></div>
              </div>
              <div class="form-group"><label>Details</label><textarea rows="4" placeholder="Specific site dimensions, height clearances, target LEED certifications..."></textarea></div>
              <button type="submit" class="btn btn-accent" style="width:100%;">Submit RFP Details</button>
            </form>
          </div>
        </div>

        <div class="reveal-up" style="display:flex; flex-direction:column; gap: var(--space-md); width: 100%;">
          <div class="glass" style="width: 100%; height: 350px; border-radius: 20px; overflow:hidden; position:relative; display:flex; flex-direction:column;">
            <div id="contact-3d-canvas" style="flex-grow:1; cursor:grab;"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- S2: WORLDWIDE OFFICES & DIRECTIONS -->
    <section class="section" style="background-color: var(--bg-secondary); border-top: 1px solid var(--border-color);">
      <div class="container">
        <div style="text-align: center; margin-bottom: var(--space-lg);" class="reveal-up">
          <span class="card-tag">Global Presence</span>
          <h2>Corporate Offices & Visit Directions</h2>
          <p style="color: var(--text-secondary); margin-top: 0.5rem;">
            Schedule an in-person meeting at our regional headquarters.
          </p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: var(--space-md);" class="reveal-up">
          <div class="glass" style="padding: 2rem; border-radius: 16px; display: flex; flex-direction: column; gap: 1rem;">
            <div style="color: var(--primary);"><i data-lucide="map-pin" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-weight: var(--fw-h3);">Sydney APAC Headquarters</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              <strong>Address:</strong> Level 36, 12 York Street, Sydney, NSW<br>
              <strong>Phone:</strong> +61 2 9888 1200
            </p>
            <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-color);">
              <span style="font-size: 0.8rem; font-weight: var(--fw-btn); color: var(--primary); text-transform: uppercase;">Directions</span>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Located in the CBD core. Access via Wynyard Transit terminal, York street exit bounds.</p>
            </div>
          </div>
          
          <div class="glass" style="padding: 2rem; border-radius: 16px; display: flex; flex-direction: column; gap: 1rem;">
            <div style="color: var(--primary);"><i data-lucide="map-pin" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-weight: var(--fw-h3);">Los Angeles Office</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              <strong>Address:</strong> 420 Grand Avenue, Los Angeles, CA<br>
              <strong>Phone:</strong> +1 (800) 555-0199
            </p>
            <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-color);">
              <span style="font-size: 0.8rem; font-weight: var(--fw-btn); color: var(--primary); text-transform: uppercase;">Directions</span>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Central downtown district. Take Grand Ave access exit off Highway 110.</p>
            </div>
          </div>
          
          <div class="glass" style="padding: 2rem; border-radius: 16px; display: flex; flex-direction: column; gap: 1rem;">
            <div style="color: var(--primary);"><i data-lucide="map-pin" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-weight: var(--fw-h3);">London European Depot</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              <strong>Address:</strong> Greenway Logistics park, London, UK<br>
              <strong>Phone:</strong> +44 20 7946 0958
            </p>
            <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-color);">
              <span style="font-size: 0.8rem; font-weight: var(--fw-btn); color: var(--primary); text-transform: uppercase;">Directions</span>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Off the M25 orbital. Enter via the heavy transport gate 4 for visitor parking.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- S3: WHATSAPP CALL ROUTING -->
    <section class="section" style="background-color: var(--bg-tertiary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container" style="text-align: center;">
        <span class="card-tag">Instant Connection</span>
        <h2>Connect with Technical Representative</h2>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Skip support queues. Connect immediately with sales engineers.</p>
        <a href="https://wa.me/1234567890" target="_blank" class="btn btn-primary" style="background-color: #25d366; border-color: #25d366; box-shadow: 0 4px 14px rgba(37, 211, 102, 0.25);">
          <i data-lucide="message-square"></i> Open Live WhatsApp Chat
        </a>
      </div>
    </section>

    <!-- S4: OUT-OF-HOURS EMERGENCY TELEMETRY SUPPORT -->
    <section class="section">
      <div class="container" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--space-lg); align-items: center;">
        <div class="reveal-up">
          <span class="card-tag">Crisis Operations</span>
          <h2>24/7 Telemetry Alert Monitoring</h2>
          <p style="color: var(--text-secondary); margin-top: 1.25rem;">
            If telemetry warnings reflect pressure drop or filtration leaks, our emergency desk logs maintenance dispatches automatically within 30 minutes.
          </p>
        </div>
        <div class="reveal-up" style="display: flex; flex-direction: column; gap: 1rem;">
          <div class="glass" style="padding: 1.5rem; border-radius: 12px; display:flex; align-items:center; gap:1.25rem;">
            <div style="background-color:var(--primary-light); color:var(--primary); width:48px; height:48px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;"><i data-lucide="phone-call"></i></div>
            <div>
              <strong>Emergency hotline:</strong>
              <p style="font-size:0.85rem; color:var(--text-secondary);">+1 (880) 555-9111 (Worldwide toll-free)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};
