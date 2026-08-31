import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft, ArrowRight, Camera, ChevronLeft, ChevronRight, Download,
  Heart, Image as ImageIcon, Info, Maximize2, Search, X
} from "lucide-react";
import "./styles.css";

const photos = [
  { id: 1, title: "Golden Horizon", category: "Nature", location: "Northern Peaks", image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85" },
  { id: 2, title: "Ocean Escape", category: "Travel", location: "Pacific Coast", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85" },
  { id: 3, title: "City Lights", category: "City", location: "Downtown", image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=85" },
  { id: 4, title: "Forest Whisper", category: "Nature", location: "Evergreen Valley", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85" },
  { id: 5, title: "Wanderlust", category: "Travel", location: "Alpine Road", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85" },
  { id: 6, title: "Neon Nights", category: "City", location: "Urban District", image: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=crop&w=1400&q=85" },
  { id: 7, title: "Misty Mountains", category: "Nature", location: "Blue Ridge", image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1400&q=85" },
  { id: 8, title: "Coastal Road", category: "Travel", location: "Amalfi Coast", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85" },
  { id: 9, title: "Architecture", category: "City", location: "Modern Quarter", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1400&q=85" },
  { id: 10, title: "Wild Meadow", category: "Nature", location: "Spring Fields", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1400&q=85" },
  { id: 11, title: "Desert Journey", category: "Travel", location: "Golden Dunes", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1400&q=85" },
  { id: 12, title: "Street Stories", category: "City", location: "Old Town", image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1400&q=85" }
];

const categories = ["All", "Nature", "Travel", "City"];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return photos.filter(p =>
      (category === "All" || p.category === category) &&
      (!query || `${p.title} ${p.category} ${p.location}`.toLowerCase().includes(query))
    );
  }, [category, search]);

  const toggleFavorite = (id, e) => {
    e?.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const openAt = (photo) => setSelected(photo);

  const move = (direction) => {
    if (!selected) return;
    const index = filtered.findIndex(p => p.id === selected.id);
    const nextIndex = (index + direction + filtered.length) % filtered.length;
    setSelected(filtered[nextIndex]);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (!selected) return;
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, filtered]);

  return (
    <div className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="nav container">
        <a className="brand" href="#">
          <span className="brand-icon"><Camera size={19}/></span>
          <span>Aurora<span className="brand-dot">.</span></span>
        </a>
        <div className="nav-meta">
          <span className="live-dot"></span>
          <span>Curated visual stories</span>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <span className="eyebrow"><ImageIcon size={15}/> CODEALPHA · TASK 01</span>
            <h1>Moments worth<br/><em>remembering.</em></h1>
            <p>A colorful, responsive image gallery designed with smooth interactions, category filters and an immersive lightbox experience.</p>
            <div className="hero-stats">
              <div><strong>{photos.length}</strong><span>Stories</span></div>
              <div><strong>3</strong><span>Categories</span></div>
              <div><strong>{favorites.length}</strong><span>Favorites</span></div>
            </div>
          </div>

          <div className="hero-card">
            <img src={photos[0].image} alt={photos[0].title} />
            <div className="hero-overlay">
              <span>FEATURED FRAME</span>
              <strong>{photos[0].title}</strong>
              <small>{photos[0].location}</small>
            </div>
            <button className="hero-open" onClick={() => openAt(photos[0])}><Maximize2 size={17}/></button>
          </div>
        </section>

        <section className="gallery-section container">
          <div className="toolbar">
            <div>
              <span className="section-label">EXPLORE COLLECTION</span>
              <h2>Visual diary</h2>
            </div>
            <div className="search-box">
              <Search size={18}/>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gallery..." />
            </div>
          </div>

          <div className="filter-row">
            <div className="filters">
              {categories.map(c => (
                <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
            <span className="result-count">{filtered.length} {filtered.length === 1 ? "image" : "images"}</span>
          </div>

          <div className="gallery-grid">
            {filtered.map((photo, index) => (
              <article className={`photo-card card-${index % 5}`} key={photo.id} onClick={() => openAt(photo)}>
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  onLoad={() => setLoaded(true)}
                  className={loaded ? "loaded" : ""}
                />
                <div className="card-shade" />
                <div className="card-top">
                  <span className="tag">{photo.category}</span>
                  <button className={`heart ${favorites.includes(photo.id) ? "liked" : ""}`} onClick={(e) => toggleFavorite(photo.id, e)}>
                    <Heart size={17} fill={favorites.includes(photo.id) ? "currentColor" : "none"}/>
                  </button>
                </div>
                <div className="card-info">
                  <div>
                    <h3>{photo.title}</h3>
                    <p>{photo.location}</p>
                  </div>
                  <span className="view-icon"><Maximize2 size={16}/></span>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty">
              <Search size={30}/>
              <h3>No moments found</h3>
              <p>Try another search or choose a different category.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="footer container">
        <span>© 2026 Aurora Gallery</span>
        <span>Built with React + JavaScript</span>
        <span>Responsive · Accessible · Interactive</span>
      </footer>

      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setSelected(null)}>
          <div className="lightbox-panel" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelected(null)} aria-label="Close"><X/></button>
            <button className="nav-btn left" onClick={() => move(-1)} aria-label="Previous"><ChevronLeft/></button>
            <img src={selected.image} alt={selected.title}/>
            <button className="nav-btn right" onClick={() => move(1)} aria-label="Next"><ChevronRight/></button>
            <div className="lightbox-info">
              <div>
                <span className="tag">{selected.category}</span>
                <h2>{selected.title}</h2>
                <p>{selected.location}</p>
              </div>
              <div className="lightbox-actions">
                <button className={`action-btn ${favorites.includes(selected.id) ? "liked" : ""}`} onClick={(e) => toggleFavorite(selected.id, e)}>
                  <Heart size={18} fill={favorites.includes(selected.id) ? "currentColor" : "none"}/> {favorites.includes(selected.id) ? "Saved" : "Save"}
                </button>
                <a className="action-btn" href={selected.image} target="_blank" rel="noreferrer"><Download size={18}/> Open image</a>
              </div>
            </div>
            <div className="keyboard-hint"><ArrowLeft size={13}/> <span>Use arrow keys to navigate</span> <ArrowRight size={13}/> · ESC to close</div>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);