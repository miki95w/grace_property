const rangeImgs = (prefix, start, end) => {
  const out = [];
  for (let i = start; i <= end; i++) {
    out.push(`assets/images/${prefix}/${prefix}_${String(i).padStart(2, '0')}.jpg`);
  }
  return out;
};

const ALL_IMAGES = [
  ...rangeImgs('set1', 1, 6),
  ...rangeImgs('set2', 1, 12),
  ...rangeImgs('set3', 1, 57),
];

const PROPERTIES = [
  {
    id: 'bole-atlas-2br',
    title: 'Warm Modern 2-Bedroom Suite',
    neighborhood: 'Bole',
    areaDetail: 'Bole Atlas · Near Edna Mall',
    bedrooms: 2,
    bathrooms: 2,
    sqm: 128,
    floor: '5th Floor',
    furnished: 'Fully Furnished',
    status: 'Available Now',
    featured: true,
    priceETB: 95000,
    priceUSD: 780,
    images: rangeImgs('set1', 1, 6),
    amenities: ['Backup Generator', 'High-Speed Wi-Fi', '24/7 Security', 'Elevator', 'Parking Space', 'Modern Kitchen', 'Balcony', 'Water Tanker'],
    description: 'Thoughtfully designed open-plan living and dining suite in the heart of Bole. Warm ambient lighting, plush sectional seating, smart TV, and a convenient location minutes from Bole International Airport, cafes, and offices.'
  },
  {
    id: '22-mazoria-1br',
    title: 'Designer 1-Bedroom Kitchen-Island Loft',
    neighborhood: '22',
    areaDetail: '22 Mazoria · Near Golagul',
    bedrooms: 1,
    bathrooms: 1,
    sqm: 82,
    floor: '6th Floor',
    furnished: 'Fully Furnished',
    status: 'Available Now',
    featured: true,
    priceETB: 68000,
    priceUSD: 560,
    images: rangeImgs('set2', 1, 12),
    amenities: ['Breakfast Island', 'Built-in Cabinets', 'Elevator', 'Backup Generator', '24/7 Security', 'High-Speed Wi-Fi', 'Laundry Machine'],
    description: 'Sleek contemporary apartment with custom wood cabinetry, a stone-top breakfast island, recessed ceiling lighting, and bright interiors. Ideal for professionals and expats seeking effortless living near 22.'
  },
  {
    id: 'summit-fiyel-3br',
    title: 'Executive 3-Bedroom Family Residence',
    neighborhood: 'Summit',
    areaDetail: 'Summit · Fiyel Bet Area',
    bedrooms: 3,
    bathrooms: 3,
    sqm: 185,
    floor: '3rd Floor',
    furnished: 'Fully Furnished',
    status: 'Available Now',
    featured: true,
    priceETB: 120000,
    priceUSD: 980,
    images: rangeImgs('set3', 1, 10),
    amenities: ['Master En-Suite', 'Large Wardrobes', 'Dedicated Parking', 'Backup Generator', 'Balcony', 'Water Tanker', '24/7 Guard'],
    description: 'Spacious family-ready 3-bedroom residence in a quiet, secure Summit compound. Features floor-to-ceiling wardrobes, generous natural light, and easy access to the Ring Road and international schools.'
  },
  {
    id: 'gerji-mebrat-2br',
    title: 'Sunlit 2-Bedroom Hardwood-Floor Apartment',
    neighborhood: 'Gerji',
    areaDetail: 'Gerji · Mebrat Hail',
    bedrooms: 2,
    bathrooms: 2,
    sqm: 118,
    floor: '4th Floor',
    furnished: 'Fully Furnished',
    status: 'Available Now',
    featured: false,
    priceETB: 82000,
    priceUSD: 670,
    images: rangeImgs('set3', 11, 20),
    amenities: ['Hardwood Floors', 'Double Balcony', 'Elevator', 'Backup Generator', 'Parking Space', 'Modern Dining Area', 'High-Speed Wi-Fi'],
    description: 'Airy corner apartment in Gerji with warm wood flooring, sheer floor-to-ceiling curtains, and city views. Conveniently located close to supermarkets, banks, and main transit routes.'
  },
  {
    id: 'sarbet-au-3br',
    title: 'Diplomatic 3-Bedroom Corner Suite',
    neighborhood: 'Sarbet',
    areaDetail: 'Sarbet · Near AU Headquarters',
    bedrooms: 3,
    bathrooms: 3,
    sqm: 196,
    floor: '7th Floor',
    furnished: 'Fully Furnished',
    status: 'New Listing',
    featured: true,
    priceETB: 145000,
    priceUSD: 1180,
    images: rangeImgs('set3', 21, 30),
    amenities: ['Diplomatic Zone', '24/7 Security', 'Backup Generator', 'Two Elevators', 'Underground Parking', 'Smart TV', 'Full Kitchen'],
    description: 'Refined corner suite in Sarbet, moments from the African Union and embassies. Styled with warm earth tones, spacious living quarters, and reliable building utilities managed by Grace Property.'
  },
  {
    id: 'bisrategebriel-2br',
    title: 'Bright 2-Bedroom Modern Retreat',
    neighborhood: 'Bisrategebriel',
    areaDetail: 'Bisrategebriel · Near ICS School',
    bedrooms: 2,
    bathrooms: 2,
    sqm: 132,
    floor: '4th Floor',
    furnished: 'Fully Furnished',
    status: 'Available Now',
    featured: false,
    priceETB: 98000,
    priceUSD: 800,
    images: rangeImgs('set3', 31, 40),
    amenities: ['Quiet Neighborhood', 'Backup Generator', 'Elevator', 'Parking Space', 'Balcony', 'High-Speed Wi-Fi', '24/7 Security'],
    description: 'Calm, welcoming two-bedroom residence in the sought-after Bisrategebriel neighborhood. Perfect for families and diplomats looking for comfort, privacy, and quick access to cafes and ICS.'
  },
  {
    id: 'bole-medhanialem-1br',
    title: 'Cozy 1-Bedroom City Studio-Plus',
    neighborhood: 'Bole',
    areaDetail: 'Bole · Medhanialem Area',
    bedrooms: 1,
    bathrooms: 1,
    sqm: 74,
    floor: '3rd Floor',
    furnished: 'Fully Furnished',
    status: 'Available Now',
    featured: false,
    priceETB: 62000,
    priceUSD: 510,
    images: rangeImgs('set3', 41, 46),
    amenities: ['Walkable Location', 'Elevator', 'Backup Generator', 'Wi-Fi Ready', '24/7 Security', 'Fitted Kitchen'],
    description: 'Smartly laid-out one-bedroom apartment just steps from Bole Medhanialem restaurants, gyms, and shopping. Move-in ready with clean modern finishes.'
  },
  {
    id: 'gerji-imperial-1br',
    title: 'Minimalist 1-Bedroom Executive Flat',
    neighborhood: 'Gerji',
    areaDetail: 'Gerji · Imperial / Ring Road',
    bedrooms: 1,
    bathrooms: 1,
    sqm: 78,
    floor: '2nd Floor',
    furnished: 'Semi-Furnished',
    status: 'Available Now',
    featured: false,
    priceETB: 52000,
    priceUSD: 430,
    images: rangeImgs('set3', 47, 51),
    amenities: ['Backup Generator', 'Parking Space', 'Water Tanker', '24/7 Guard', 'Balcony'],
    description: 'Clean, bright executive apartment near the Gerji Imperial intersection. Easy commute to Bole and 22, with peaceful residential surroundings.'
  },
  {
    id: 'summit-safari-2br',
    title: 'Spacious 2-Bedroom Garden-View Flat',
    neighborhood: 'Summit',
    areaDetail: 'Summit · Near Safari / CMC Link',
    bedrooms: 2,
    bathrooms: 2,
    sqm: 124,
    floor: '2nd Floor',
    furnished: 'Fully Furnished',
    status: 'New Listing',
    featured: false,
    priceETB: 78000,
    priceUSD: 640,
    images: rangeImgs('set3', 52, 57),
    amenities: ['Quiet Compound', 'Backup Generator', 'Parking Space', 'Balcony', 'Modern Kitchen', '24/7 Security'],
    description: 'Comfortable two-bedroom apartment offering great value and generous room sizes in a well-managed Summit building with full maintenance support.'
  }
];

const NEIGHBORHOODS = ['All', 'Bole', '22', 'Summit', 'Gerji', 'Sarbet', 'Bisrategebriel'];

const state = {
  currency: 'ETB',
  neighborhood: 'All',
  bedrooms: 'all',
  search: '',
  sort: 'featured',
  showSavedOnly: false,
  saved: new Set(JSON.parse(localStorage.getItem('grace_saved') || '[]')),
  cardSlides: {},
  galleryLimit: 12,
  activeProperty: null,
  activeSlideIndex: 0
};

const formatPrice = (prop) => {
  if (state.currency === 'USD') {
    return `$${prop.priceUSD.toLocaleString()}`;
  }
  return `ETB ${prop.priceETB.toLocaleString()}`;
};

const showToast = (msg) => {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
};

const persistSaved = () => {
  localStorage.setItem('grace_saved', JSON.stringify([...state.saved]));
  document.getElementById('savedCount').textContent = state.saved.size;
};

const getFiltered = () => {
  let list = PROPERTIES.filter((p) => {
    if (state.showSavedOnly && !state.saved.has(p.id)) return false;
    if (state.neighborhood !== 'All' && p.neighborhood !== state.neighborhood) return false;
    if (state.bedrooms !== 'all' && String(p.bedrooms) !== state.bedrooms) return false;
    if (state.search) {
      const q = state.search.toLowerCase();
      const hay = `${p.title} ${p.neighborhood} ${p.areaDetail} ${p.furnished} ${p.amenities.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.priceETB - b.priceETB);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.priceETB - a.priceETB);
  else if (state.sort === 'size-desc') list.sort((a, b) => b.sqm - a.sqm);
  else list.sort((a, b) => Number(b.featured) - Number(a.featured));

  return list;
};

const renderPills = () => {
  const container = document.getElementById('neighborhoodPills');
  container.innerHTML = NEIGHBORHOODS.map((n) => {
    const count = n === 'All'
      ? PROPERTIES.length
      : PROPERTIES.filter((p) => p.neighborhood === n).length;
    const active = state.neighborhood === n && !state.showSavedOnly ? 'active' : '';
    return `<button class="pill ${active}" data-neighborhood="${n}">${n}<span>(${count})</span></button>`;
  }).join('');

  container.querySelectorAll('.pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.showSavedOnly = false;
      state.neighborhood = btn.dataset.neighborhood;
      document.getElementById('filterNeighborhood').value = state.neighborhood;
      renderAll();
    });
  });
};

const renderListings = () => {
  const grid = document.getElementById('listingsGrid');
  const results = getFiltered();
  document.getElementById('resultsSummary').textContent = state.showSavedOnly
    ? `Showing ${results.length} saved apartment${results.length === 1 ? '' : 's'}`
    : `Showing ${results.length} available apartment${results.length === 1 ? '' : 's'} across Addis Ababa`;

  if (!results.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3 style="font-family:var(--font-display);margin:0 0 0.5rem;">No matching apartments found</h3>
        <p style="color:var(--ink-muted);margin:0 0 1.25rem;">Try clearing one of your filters or browse all Addis Ababa neighborhoods.</p>
        <button class="btn btn-primary" id="resetFiltersBtn">Reset All Filters</button>
      </div>`;
    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
      state.neighborhood = 'All';
      state.bedrooms = 'all';
      state.search = '';
      state.sort = 'featured';
      state.showSavedOnly = false;
      document.getElementById('searchInput').value = '';
      document.getElementById('filterNeighborhood').value = 'All';
      document.getElementById('filterBedrooms').value = 'all';
      document.getElementById('filterSort').value = 'featured';
      renderAll();
    });
    return;
  }

  grid.innerHTML = results.map((p) => {
    const idx = state.cardSlides[p.id] || 0;
    const isSaved = state.saved.has(p.id);
    return `
      <article class="card">
        <div class="card-media" data-open="${p.id}" style="cursor:pointer;">
          <img src="${p.images[idx]}" alt="${p.title}" loading="lazy" />
          <div class="card-badges">
            <span class="badge badge-green">${p.status}</span>
            ${p.featured ? '<span class="badge badge-gold">Featured</span>' : ''}
          </div>
          <button class="save-btn ${isSaved ? 'saved' : ''}" data-save="${p.id}" aria-label="Save property" title="Save property">
            ${isSaved ? '♥' : '♡'}
          </button>
          <button class="slide-nav slide-prev" data-slide="${p.id}" data-dir="-1" aria-label="Previous photo">‹</button>
          <button class="slide-nav slide-next" data-slide="${p.id}" data-dir="1" aria-label="Next photo">›</button>
          <span class="photo-count">${idx + 1} / ${p.images.length}</span>
        </div>
        <div class="card-body">
          <div class="card-loc">${p.areaDetail}</div>
          <h3 class="card-title">${p.title}</h3>
          <div class="card-specs">
            <span>${p.bedrooms} Bed${p.bedrooms > 1 ? 's' : ''}</span>
            <span>·</span>
            <span>${p.bathrooms} Bath${p.bathrooms > 1 ? 's' : ''}</span>
            <span>·</span>
            <span>${p.sqm} m²</span>
            <span>·</span>
            <span>${p.furnished}</span>
          </div>
          <div class="card-footer">
            <div class="price">${formatPrice(p)}<span>per month</span></div>
            <button class="btn btn-secondary" data-open="${p.id}">View Details</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-save]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.save;
      if (state.saved.has(id)) {
        state.saved.delete(id);
        showToast('Removed from saved list');
      } else {
        state.saved.add(id);
        showToast('Saved to your favorites');
      }
      persistSaved();
      renderListings();
    });
  });

  grid.querySelectorAll('[data-slide]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.slide;
      const dir = Number(btn.dataset.dir);
      const prop = PROPERTIES.find((x) => x.id === id);
      const cur = state.cardSlides[id] || 0;
      state.cardSlides[id] = (cur + dir + prop.images.length) % prop.images.length;
      renderListings();
    });
  });

  grid.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', () => openPropertyModal(el.dataset.open));
  });
};

const renderGallery = () => {
  const grid = document.getElementById('galleryGrid');
  const shown = ALL_IMAGES.slice(0, state.galleryLimit);
  grid.innerHTML = shown.map((src, i) => `
    <div class="gallery-item" data-lightbox="${src}">
      <img src="${src}" alt="Grace Property apartment photo ${i + 1}" loading="lazy" />
    </div>
  `).join('');

  grid.querySelectorAll('[data-lightbox]').forEach((item) => {
    item.addEventListener('click', () => {
      document.getElementById('lightboxImg').src = item.dataset.lightbox;
      document.getElementById('lightboxModal').classList.add('open');
    });
  });

  const btn = document.getElementById('loadMoreGalleryBtn');
  if (state.galleryLimit >= ALL_IMAGES.length) {
    btn.style.display = 'none';
  } else {
    btn.style.display = 'inline-flex';
    btn.textContent = `Show More Photos (${ALL_IMAGES.length - state.galleryLimit} remaining)`;
  }
};

const openPropertyModal = (id) => {
  const p = PROPERTIES.find((x) => x.id === id);
  if (!p) return;
  state.activeProperty = p;
  state.activeSlideIndex = 0;

  const updateModalPhoto = () => {
    document.getElementById('modalMainImg').src = p.images[state.activeSlideIndex];
    document.querySelectorAll('#modalThumbs img').forEach((img, i) => {
      img.classList.toggle('active', i === state.activeSlideIndex);
    });
  };

  document.getElementById('modalThumbs').innerHTML = p.images.map((src, i) =>
    `<img src="${src}" alt="Thumbnail ${i + 1}" data-idx="${i}" class="${i === 0 ? 'active' : ''}" />`
  ).join('');

  document.querySelectorAll('#modalThumbs img').forEach((img) => {
    img.addEventListener('click', () => {
      state.activeSlideIndex = Number(img.dataset.idx);
      updateModalPhoto();
    });
  });

  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalLoc').textContent = `${p.areaDetail} · ${p.floor}`;
  document.getElementById('modalPrice').textContent = `${formatPrice(p)} / month`;
  document.getElementById('modalSpecs').textContent = `${p.bedrooms} Bedroom · ${p.bathrooms} Bath · ${p.sqm} m² · ${p.furnished}`;
  document.getElementById('modalDesc').textContent = p.description;
  document.getElementById('modalAmenities').innerHTML = p.amenities.map((a) => `<span class="amenity-tag">✓ ${a}</span>`).join('');
  document.getElementById('modalScheduleBtn').onclick = () => {
    document.getElementById('propertyModal').classList.remove('open');
    openInquiryModal(`${p.title} (${p.neighborhood})`);
  };

  updateModalPhoto();
  document.getElementById('propertyModal').classList.add('open');
};

const openInquiryModal = (propertyLabel = '') => {
  document.getElementById('inquiryProperty').value = propertyLabel;
  document.getElementById('inquiryModal').classList.add('open');
};

const renderAll = () => {
  renderPills();
  renderListings();
};

// Event bindings
document.addEventListener('DOMContentLoaded', () => {
  persistSaved();
  renderAll();
  renderGallery();

  document.getElementById('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.showSavedOnly = false;
    state.search = document.getElementById('searchInput').value.trim();
    state.neighborhood = document.getElementById('filterNeighborhood').value;
    state.bedrooms = document.getElementById('filterBedrooms').value;
    state.sort = document.getElementById('filterSort').value;
    renderAll();
    document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
  });

  ['filterNeighborhood', 'filterBedrooms', 'filterSort'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      state.showSavedOnly = false;
      state.neighborhood = document.getElementById('filterNeighborhood').value;
      state.bedrooms = document.getElementById('filterBedrooms').value;
      state.sort = document.getElementById('filterSort').value;
      renderAll();
    });
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.search = e.target.value.trim();
    renderListings();
  });

  document.querySelectorAll('.currency-toggle button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.currency = btn.dataset.currency;
      document.querySelectorAll('.currency-toggle button').forEach((b) => b.classList.toggle('active', b === btn));
      renderListings();
      if (state.activeProperty && document.getElementById('propertyModal').classList.contains('open')) {
        document.getElementById('modalPrice').textContent = `${formatPrice(state.activeProperty)} / month`;
      }
    });
  });

  document.getElementById('savedNavBtn').addEventListener('click', () => {
    state.showSavedOnly = !state.showSavedOnly;
    renderAll();
    document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    showToast(state.showSavedOnly ? 'Showing saved apartments' : 'Showing all apartments');
  });

  document.getElementById('loadMoreGalleryBtn').addEventListener('click', () => {
    state.galleryLimit = Math.min(state.galleryLimit + 16, ALL_IMAGES.length);
    renderGallery();
  });

  document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => openInquiryModal());
  });

  document.getElementById('inquiryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inquiryName').value.trim();
    document.getElementById('inquiryModal').classList.remove('open');
    e.target.reset();
    showToast(`Thank you, ${name}! Our Grace Property team will contact you shortly.`);
  });

  // Modal close handlers
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.remove('open');
    });
  });
});
