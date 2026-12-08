import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Menu,
  Send,
  Search,
  X,
} from "lucide-react";

const products = [
  {
    id: "sora-lamp",
    name: "Sora Table Lamp",
    category: "Lighting",
    price: 168,
    tag: "New arrival",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description:
      "A gentle pool of light for the slower parts of your day. Sora pairs a softly curved silhouette with a warm, textured finish.",
    material: "Powder-coated steel · Linen shade",
    dimensions: "H 46 × W 28 cm",
    color: "Warm chalk",
  },
  {
    id: "arc-chair",
    name: "Arc Lounge Chair",
    category: "Furniture",
    price: 540,
    tag: "Small batch",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    description:
      "An easy, sculptural seat with a little room to settle in. Made for morning coffee, long reads, and everything in between.",
    material: "Solid ash · Natural linen",
    dimensions: "H 77 × W 68 × D 72 cm",
    color: "Oat",
  },
  {
    id: "dune-vase",
    name: "Dune Vessel",
    category: "Objects",
    price: 74,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80",
    description:
      "A quietly expressive form, shaped by hand and finished in a soft, sandy glaze. Lovely with a stem, or just as it is.",
    material: "Hand-thrown stoneware",
    dimensions: "H 22 × Ø 14 cm",
    color: "Sand",
  },
  {
    id: "still-pendant",
    name: "Still Pendant",
    category: "Lighting",
    price: 285,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description:
      "A softly diffused pendant that brings a calm, considered glow to the table. Designed to feel at home for years.",
    material: "Hand-finished brass · Opal glass",
    dimensions: "H 25 × Ø 32 cm",
    color: "Brushed brass",
  },
  {
    id: "field-tray",
    name: "Field Catchall",
    category: "Tabletop",
    price: 48,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=900&q=80",
    description:
      "A small landing place for keys, rings, and the things you want close by. Each one carries its own subtle variations.",
    material: "Solid walnut",
    dimensions: "W 20 × D 14 cm",
    color: "Natural walnut",
  },
  {
    id: "morrow-stool",
    name: "Morrow Side Stool",
    category: "Furniture",
    price: 220,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=900&q=80",
    description:
      "A useful little perch that moves easily from room to room. Rounded edges and a simple profile make it feel just right.",
    material: "FSC-certified oak",
    dimensions: "H 45 × Ø 34 cm",
    color: "Natural oak",
  },
  {
    id: "cloud-bowl",
    name: "Cloud Breakfast Bowl",
    category: "Tabletop",
    price: 36,
    tag: "Set of 2",
    image:
      "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=80",
    description:
      "A generous everyday bowl with an easy-to-hold shape and a quiet, milky glaze. Made for breakfast and second helpings.",
    material: "Glazed stoneware",
    dimensions: "Ø 16 cm",
    color: "Milk",
  },
  {
    id: "petal-sconce",
    name: "Petal Wall Light",
    category: "Lighting",
    price: 198,
    tag: "New arrival",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80",
    description:
      "A sculptural wall light with a softly folded shade that casts a warm, welcoming glow.",
    material: "Powder-coated steel",
    dimensions: "H 24 × W 18 cm",
    color: "Soft olive",
  },
];

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    alt: "Sunlit living room with thoughtful, natural furnishings",
    caption: "The Sunday Edit",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    alt: "Bright contemporary living room with natural materials",
    caption: "A little more light",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
    alt: "Calm sitting room with soft neutral furnishings",
    caption: "A place to settle",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    alt: "Warm, thoughtfully furnished modern living room",
    caption: "Room to breathe",
  },
];

const categories = [
  { id: "All", label: "All pieces", count: "08" },
  { id: "Lighting", label: "Lighting" },
  { id: "Furniture", label: "Furniture" },
  { id: "Tabletop", label: "Tabletop" },
  { id: "Objects", label: "Objects" },
];

const money = (amount) => `$${amount.toLocaleString("en-US")}`;

function ProductCard({ product, index, onDetails, onAdd, reduceMotion }) {
  return (
    <motion.article
      layout
      className="product-card"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, delay: (index % 4) * 0.035 }}
    >
      <div className="product-image-wrap">
        <button
          className="product-image-button"
          type="button"
          aria-label={`View ${product.name} details`}
          onClick={() => onDetails(product)}
        >
          <img
            className="product-image"
            src={product.image}
            alt=""
            loading={index < 4 ? "eager" : "lazy"}
          />
        </button>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className="quick-add"
          type="button"
          aria-label={`Add ${product.name} to bag`}
          onClick={(event) => {
            event.stopPropagation();
            onAdd(product);
          }}
        >
          +
        </button>
      </div>
      <div className="product-info">
        <div>
          <div className="product-name">{product.name}</div>
          <div className="product-meta">{product.category}</div>
        </div>
        <span className="product-price">{money(product.price)}</span>
      </div>
    </motion.article>
  );
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const transcriptRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const transcript = transcriptRef.current;
    transcript?.scrollTo({
      top: transcript.scrollHeight,
      behavior: "smooth",
    });
  }, [error, loading, messages, open]);

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content || loading) return;

    const conversation = [...messages, { role: "user", content }];
    setMessages(conversation);
    setDraft("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation.slice(-12) }),
      });

      let payload;
      try {
        payload = await response.json();
      } catch {
        throw new Error("The chat service returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(
          typeof payload.error === "string"
            ? payload.error
            : `Gemini request failed (${response.status}).`,
        );
      }
      if (typeof payload.reply !== "string" || !payload.reply.trim()) {
        throw new Error("Gemini did not return a reply. Please try again.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: payload.reply },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The assistant is unavailable. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-widget">
      <AnimatePresence>
        {open && (
          <motion.section
            className="chat-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="chat-title"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <header className="chat-header">
              <div className="chat-avatar" aria-hidden="true">
                <MessageCircle size={17} />
              </div>
              <div className="chat-heading">
                <h2 id="chat-title">A little help from morrow</h2>
                <p>Ask us about the collection</p>
              </div>
              <button
                className="chat-close"
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
              >
                <X size={19} aria-hidden="true" />
              </button>
            </header>

            <div className="chat-messages" ref={transcriptRef} aria-live="polite">
              {messages.length === 0 && (
                <p className="chat-message assistant-message">
                  Hello there. I can help with our pieces, materials, and
                  finding something that feels right for your home.
                </p>
              )}
              {messages.map((message, index) => (
                <p
                  className={`chat-message ${
                    message.role === "user" ? "user-message" : "assistant-message"
                  }`}
                  key={`${message.role}-${index}`}
                >
                  {message.content}
                </p>
              ))}
              {loading && (
                <p className="chat-message assistant-message" role="status">
                  One moment, please…
                </p>
              )}
              {error && (
                <p className="chat-error" role="alert">
                  {error}
                </p>
              )}
            </div>

            <form className="chat-form" onSubmit={sendMessage}>
              <label className="sr-only" htmlFor="morrowChatMessage">
                Message the morrow assistant
              </label>
              <input
                id="morrowChatMessage"
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Write a message…"
                maxLength={2000}
                disabled={loading}
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!draft.trim() || loading}
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        className="chat-trigger"
        type="button"
        aria-label={open ? "Close morrow chat" : "Chat with morrow"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? (
          <X size={19} aria-hidden="true" />
        ) : (
          <MessageCircle size={19} aria-hidden="true" />
        )}
        <span>{open ? "Close" : "Ask morrow"}</span>
      </button>
    </div>
  );
}

function App() {
  const reduceMotion = useReducedMotion();
  const slidePointerStart = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState(
    "A thoughtful note, every so often. No noise.",
  );

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = `${product.name} ${product.category} ${product.material}`
        .toLowerCase()
        .includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sort === "price-low") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-high") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sort === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [activeCategory, search, sort]);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const panelOpen = cartOpen || Boolean(selectedProduct);
  const currentSlide = heroSlides[activeSlide];

  const changeSlide = (direction) => {
    setActiveSlide(
      (current) => (current + direction + heroSlides.length) % heroSlides.length,
    );
  };

  const handleSlidePointerDown = (event) => {
    if (event.target instanceof Element && event.target.closest("button")) return;
    slidePointerStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleSlidePointerUp = (event) => {
    const start = slidePointerStart.current;
    slidePointerStart.current = null;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    changeSlide(deltaX < 0 ? 1 : -1);
  };

  useEffect(() => {
    document.body.classList.toggle("panel-open", panelOpen);
    return () => document.body.classList.remove("panel-open");
  }, [panelOpen]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2300);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setSelectedProduct(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setToast(`${product.name} added to your bag`);
  };

  const changeQuantity = (productId, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const closePanels = () => {
    setCartOpen(false);
    setSelectedProduct(null);
  };

  const chooseCategory = (category) => {
    setActiveCategory(category);
    setMenuOpen(false);
  };

  const focusSearch = () => {
    document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => document.querySelector("#productSearch")?.focus(), 350);
  };

  const submitNewsletter = (event) => {
    event.preventDefault();
    setNewsletterMessage(
      "Thanks for being here. Keep an eye on your inbox.",
    );
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen">
      <div className="announcement">
        A little more room to breathe — complimentary shipping over $150
      </div>

      <header className="site-header">
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <a className="wordmark" href="#" aria-label="morrow home">
          morrow<span>.</span>
        </a>
        <nav
          className={`main-nav${menuOpen ? " open" : ""}`}
          id="mainNav"
          aria-label="Main navigation"
        >
          <a href="#shop" onClick={() => chooseCategory("All")}>
            Shop all
          </a>
          <a href="#shop" onClick={() => chooseCategory("Lighting")}>
            Lighting
          </a>
          <a href="#shop" onClick={() => chooseCategory("Furniture")}>
            Furniture
          </a>
          <a href="#story" onClick={() => setMenuOpen(false)}>
            Our approach
          </a>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button search-toggle"
            type="button"
            aria-label="Focus search"
            onClick={focusSearch}
          >
            <Search aria-hidden="true" />
          </button>
          <button
            className="bag-button"
            type="button"
            aria-label={`Open shopping bag, ${itemCount} items`}
            onClick={() => setCartOpen(true)}
          >
            <span>Bag</span>
            <span className="bag-count" aria-live="polite">
              {itemCount}
            </span>
          </button>
        </div>
      </header>

      <main>
        <section
          className="hero"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow">A softer kind of everyday</p>
            <h1 id="hero-title">
              Make space
              <br />
              for <em>the good</em>
              <br />
              things.
            </h1>
            <p className="hero-description">
              Considered objects, honest materials, and little rituals that
              make a place feel like yours.
            </p>
            <a className="button button-dark" href="#shop">
              Explore the collection <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <div className="hero-note">
              <span className="note-mark" aria-hidden="true">
                ✳
              </span>
              <span>
                Made to be kept.
                <br />
                Designed to be lived in.
              </span>
            </div>
          </div>
          <div
            className="hero-image-wrap"
            id="hero-slider"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured interiors"
            onPointerDown={handleSlidePointerDown}
            onPointerUp={handleSlidePointerUp}
            onPointerCancel={() => {
              slidePointerStart.current = null;
            }}
          >
            <motion.img
              key={activeSlide}
              className="hero-image"
              src={currentSlide.image}
              alt={currentSlide.alt}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.28 }}
              draggable={false}
            />
            <div className="hero-caption" aria-live="polite">
              <span>
                {String(activeSlide + 1).padStart(2, "0")} /{" "}
                {String(heroSlides.length).padStart(2, "0")}
              </span>
              <span>{currentSlide.caption}</span>
            </div>
            <div className="hero-sticker">
              Live
              <br />
              lightly
            </div>
            <button
              className="hero-control hero-control-previous"
              type="button"
              aria-label="Previous featured photo"
              aria-controls="hero-slider"
              onClick={() => changeSlide(-1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              className="hero-control hero-control-next"
              type="button"
              aria-label="Next featured photo"
              aria-controls="hero-slider"
              onClick={() => changeSlide(1)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="shop-section" id="shop" aria-labelledby="shop-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Find your feeling</p>
              <h2 id="shop-title">
                Objects with <em>intention.</em>
              </h2>
            </div>
            <p className="section-intro">
              The pieces you reach for every day,
              <br />
              made a little more special.
            </p>
          </div>

          <div className="shop-toolbar">
            <div className="category-tabs" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  className={`category-tab${
                    activeCategory === category.id ? " active" : ""
                  }`}
                  type="button"
                  key={category.id}
                  aria-pressed={activeCategory === category.id}
                  aria-label={
                    category.count
                      ? `${category.label} ${category.count}`
                      : category.label
                  }
                  onClick={() => chooseCategory(category.id)}
                >
                  {category.label}
                  {category.count && <span>{category.count}</span>}
                </button>
              ))}
            </div>
            <div className="shop-tools">
              <label className="search-field">
                <Search aria-hidden="true" />
                <span className="sr-only">Search products</span>
                <input
                  id="productSearch"
                  type="search"
                  placeholder="Search pieces"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <label className="sort-select-wrap">
                <span>Sort:</span>
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="name">Name</option>
                </select>
              </label>
            </div>
          </div>

          <div className="results-line" aria-live="polite">
            <span>
              {String(visibleProducts.length).padStart(2, "0")}{" "}
              {visibleProducts.length === 1 ? "piece" : "pieces"}
            </span>
            <span>Thoughtful design, always.</span>
          </div>

          {visibleProducts.length > 0 ? (
            <motion.div layout className="product-grid">
              <AnimatePresence mode="popLayout">
                {visibleProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onDetails={setSelectedProduct}
                    onAdd={addToCart}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="empty-state" role="status">
              Nothing here just yet. Try another search.
            </div>
          )}

          <div className="shop-bottom">
            <span>Showing our current collection</span>
            <a href="#shop">Back to the top ↑</a>
          </div>
        </section>

        <section
          className="story-section"
          id="story"
          aria-labelledby="story-title"
        >
          <motion.div
            className="story-image"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
              alt="Quiet, tactile interior in warm neutral tones"
              loading="lazy"
            />
            <span className="image-label">A home, still becoming.</span>
          </motion.div>
          <div className="story-copy">
            <p className="eyebrow">Less, but closer</p>
            <h2 id="story-title">
              Good things
              <br />
              grow <em>with you.</em>
            </h2>
            <p>
              We believe the best objects are the ones that find their way into
              your everyday. Made in small batches with makers who care about
              what goes into each piece.
            </p>
            <a className="text-link" href="#shop">
              A little about morrow <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <span className="story-sparkle" aria-hidden="true">
              ✳
            </span>
          </div>
        </section>

        <section className="newsletter" aria-labelledby="newsletter-title">
          <p className="eyebrow">Notes from morrow</p>
          <h2 id="newsletter-title">
            A slower inbox.
            <br />
            <em>A brighter home.</em>
          </h2>
          <form className="newsletter-form" onSubmit={submitNewsletter}>
            <label className="sr-only" htmlFor="newsletterEmail">
              Your email address
            </label>
            <input
              id="newsletterEmail"
              name="email"
              type="email"
              placeholder="Your email address"
              required
            />
            <button type="submit">
              Join us <ArrowRight size={14} aria-hidden="true" />
            </button>
          </form>
          <p className="newsletter-note" aria-live="polite">
            {newsletterMessage}
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#">
          morrow<span>.</span>
        </a>
        <p>Objects for living, wherever you call home.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="https://www.instagram.com/">Instagram</a>
          <a href="#story">Contact</a>
          <a href="#story">Shipping &amp; returns</a>
        </nav>
        <span className="copyright">© 2025 morrow studio</span>
      </footer>

      <AnimatePresence>
        {panelOpen && (
          <>
            <motion.div
              className="overlay visible"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closePanels}
              aria-hidden="true"
            />
            {cartOpen ? (
              <motion.aside
                className="cart-drawer open"
                role="dialog"
                aria-modal="true"
                aria-labelledby="cart-title"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="panel-heading">
                  <div>
                    <p className="eyebrow">Your edit</p>
                    <h2 id="cart-title">
                      Your bag <span>({itemCount})</span>
                    </h2>
                  </div>
                  <button
                    className="close-button"
                    type="button"
                    aria-label="Close shopping bag"
                    onClick={() => setCartOpen(false)}
                  >
                    <X size={25} aria-hidden="true" />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="cart-empty">
                    <div className="empty-sparkle" aria-hidden="true">
                      ✳
                    </div>
                    <p>Your bag is taking a breather.</p>
                    <a href="#shop" onClick={() => setCartOpen(false)}>
                      Find something lovely
                    </a>
                  </div>
                ) : (
                  <>
                    <div className="cart-items">
                      {cart.map((item) => (
                        <div className="cart-line" key={item.id}>
                          <img src={item.image} alt="" />
                          <div>
                            <div className="cart-line-name">{item.name}</div>
                            <div className="cart-line-price">
                              {money(item.price)}
                            </div>
                            <div className="quantity-control">
                              <button
                                type="button"
                                aria-label={`Remove one ${item.name}`}
                                onClick={() => changeQuantity(item.id, -1)}
                              >
                                −
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                type="button"
                                aria-label={`Add one ${item.name}`}
                                onClick={() => changeQuantity(item.id, 1)}
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <button
                            className="remove-item"
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() =>
                              setCart((current) =>
                                current.filter((entry) => entry.id !== item.id),
                              )
                            }
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="cart-footer">
                      <div className="subtotal-row">
                        <span>Subtotal</span>
                        <strong>{money(subtotal)}</strong>
                      </div>
                      <p>Shipping and taxes calculated at checkout.</p>
                      <button
                        className="button button-dark checkout-button"
                        type="button"
                        onClick={() => setToast("Checkout is coming soon.")}
                      >
                        Continue to checkout <ArrowRight size={14} />
                      </button>
                    </div>
                  </>
                )}
              </motion.aside>
            ) : (
              <motion.section
                className="detail-modal open"
                role="dialog"
                aria-modal="true"
                aria-labelledby="detail-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  className="close-button modal-close"
                  type="button"
                  aria-label="Close product details"
                  onClick={() => setSelectedProduct(null)}
                >
                  <X size={24} aria-hidden="true" />
                </button>
                <div className="detail-image">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                  />
                </div>
                <div className="detail-copy">
                  <p className="eyebrow">
                    {selectedProduct.category} · Made for the everyday
                  </p>
                  <h2 id="detail-title">{selectedProduct.name}</h2>
                  <p className="detail-price">{money(selectedProduct.price)}</p>
                  <p className="detail-description">
                    {selectedProduct.description}
                  </p>
                  <div className="detail-specs">
                    {selectedProduct.material}
                    <br />
                    {selectedProduct.dimensions}
                    <br />
                    {selectedProduct.color}
                  </div>
                  <button
                    className="button button-dark"
                    type="button"
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                      setCartOpen(true);
                    }}
                  >
                    Add to bag{" "}
                    <span>
                      {money(selectedProduct.price)} &nbsp; +
                    </span>
                  </button>
                </div>
              </motion.section>
            )}
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast show"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <ChatWidget />
    </div>
  );
}

export default App;
