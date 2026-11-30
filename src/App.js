
import React, { useState } from "react";
import "./App.css";

const destinations = [
  { name: "Nafakhum Waterfall", district: "Bandarban", type: "Waterfalls", budget: "High", time: "6+ hours", image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600" },
  { name: "Sitapahar", district: "Rangamati", type: "Hills", budget: "Medium", time: "3-6 hours", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600" },
  { name: "Kaptai Lake", district: "Rangamati", type: "Rivers", budget: "Low", time: "1-2 hours", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600" },
  { name: "Rangamati", district: "Rangamati", type: "Hills", budget: "Medium", time: "3-6 hours", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600" },
  { name: "Jaflong", district: "Sylhet", type: "Historical Sites", budget: "Low", time: "3-6 hours", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600" },
  { name: "Tanguar Haor", district: "Sunamganj", type: "Rivers", budget: "Medium", time: "6+ hours", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600" }
];

function App() {
  const [page, setPage] = useState("Home");
  const [selected, setSelected] = useState(destinations[0]);
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("All Districts");
  const [type, setType] = useState("All Types");
  const [budget, setBudget] = useState("All");
  const [posts, setPosts] = useState([
    { name: "Travel Explorer", text: "Exploring the beautiful hills of Bangladesh!", likes: 556, comments: 123 }
  ]);
  const [newPost, setNewPost] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [people, setPeople] = useState(1);
  const [transport, setTransport] = useState(1500);
  const [food, setFood] = useState(600);
  const [accommodation, setAccommodation] = useState(1000);
  const [other, setOther] = useState(500);
  const [total, setTotal] = useState(null);

  const filtered = destinations.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) &&
    (district === "All Districts" || d.district === district) &&
    (type === "All Types" || d.type === type) &&
    (budget === "All" || d.budget === budget)
  );

  const go = (name) => {
    setPage(name);
    window.scrollTo(0, 0);
  };

  const addPost = () => {
    if (!newPost.trim()) return;
    setPosts([{ name: "You", text: newPost, likes: 0, comments: 0 }, ...posts]);
    setNewPost("");
  };

  const calculate = () => {
    setTotal((Number(transport) + Number(food) +
      Number(accommodation) + Number(other)) * Number(people));
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo" onClick={() => go("Home")}>
          HiddenHorizon
        </div>

        <nav>
          {["Home", "Explore", "Community", "Map", "About"].map(item => (
            <button key={item} onClick={() => go(item === "Map" ? "Explore" : item === "About" ? "Home" : item)}>
              {item}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="signin" onClick={() => go("Login")}>Sign in</button>
          <button className="profile" onClick={() => go("Login")}>👤</button>
        </div>
      </header>

      {/* HOME PAGE */}
      {page === "Home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="bangla">বাংলাদেশের অজানা সৌন্দর্য আবিষ্কার করুন</p>
              <h1>Discover the Unknown.</h1>
              <h2>Explore Beyond the Horizon.</h2>
              <p>Find hidden gems, share your journey and become part of a community that loves Bangladesh.</p>

              <div className="search-box">
                <input
                  placeholder="Search hidden destinations..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                <button onClick={() => go("Explore")}>Search</button>
              </div>
            </div>
          </section>

          <section className="quick-links">
            {["Hidden Destinations", "Travel Stories", "Travel Planner", "Tourist Map"].map((item, i) => (
              <button key={item} onClick={() => go(["Explore", "Community", "Planner", "Explore"][i])}>
                {item}
              </button>
            ))}
          </section>

          <section className="section">
            <div className="section-heading">
              <h2>Featured Destinations</h2>
              <p>বাংলাদেশের অজানা সৌন্দর্য আবিষ্কার করুন</p>
            </div>

            <div className="destination-grid">
              {destinations.slice(0, 4).map(d => (
                <div className="destination-card" key={d.name} onClick={() => {
                  setSelected(d);
                  go("Destination");
                }}>
                  <img src={d.image} alt={d.name} />
                  <h3>{d.name}</h3>
                  <p>{d.district}, Bangladesh</p>
                </div>
              ))}
            </div>
          </section>

          <CommunityBanner go={go} />
        </>
      )}

      {/* EXPLORE PAGE */}
      {page === "Explore" && (
        <section className="section explore-page">
          <h1>Explore Destinations</h1>
          <p>Discover hidden places, untouched beauty, and local stories.</p>

          <div className="filter-bar">
            <input placeholder="Search destination..." value={search}
              onChange={e => setSearch(e.target.value)} />

            <select value={district} onChange={e => setDistrict(e.target.value)}>
              <option>All Districts</option>
              <option>Bandarban</option>
              <option>Rangamati</option>
              <option>Sylhet</option>
              <option>Sunamganj</option>
            </select>

            <select value={type} onChange={e => setType(e.target.value)}>
              <option>All Types</option>
              <option>Waterfalls</option>
              <option>Hills</option>
              <option>Rivers</option>
              <option>Historical Sites</option>
            </select>

            <select value={budget} onChange={e => setBudget(e.target.value)}>
              <option value="All">All Budgets</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div className="destination-grid">
            {filtered.map(d => (
              <div className="destination-card" key={d.name} onClick={() => {
                setSelected(d);
                go("Destination");
              }}>
                <img src={d.image} alt={d.name} />
                <h3>{d.name}</h3>
                <p>{d.district} · {d.type}</p>
                <button className="small-btn">Explore More →</button>
              </div>
            ))}
          </div>

          {filtered.length === 0 && <p>No destinations found.</p>}
        </section>
      )}

      {/* DESTINATION DETAILS */}
      {page === "Destination" && (
        <section className="section detail-page">
          <button onClick={() => go("Explore")} className="back-btn">← Back to Explore</button>

          <div className="detail-layout">
            <div>
              <img className="detail-image" src={selected.image} alt={selected.name} />
              <div className="detail-info">
                <h2>{selected.name}</h2>
                <p>📍 {selected.district}, Bangladesh</p>
                <p>⭐ Rating: 4.8 / 5</p>
                <p>🕒 Travel Time: {selected.time}</p>
                <p>💰 Budget: {selected.budget}</p>
                <p>Discover the natural beauty and unique experience of this destination.</p>
              </div>
            </div>

            <aside className="detail-side">
              <h3>Travel Information</h3>
              <p>Transport Options</p>
              <p>Food & Accommodation</p>
              <p>Nearby Attractions</p>
              <button onClick={() => go("Planner")}>Plan Your Trip</button>
              <button onClick={() => go("Explore")}>View More Destinations</button>
            </aside>
          </div>

          <h2>Related Destinations</h2>
          <div className="destination-grid">
            {destinations.filter(d => d.name !== selected.name).slice(0, 3).map(d => (
              <div className="destination-card" key={d.name} onClick={() => setSelected(d)}>
                <img src={d.image} alt={d.name} />
                <h3>{d.name}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* COMMUNITY PAGE */}
      {page === "Community" && (
        <section className="section community-page">
          <h1>Travel Community</h1>
          <p>Connect, share and inspire other travelers.</p>

          <div className="community-layout">
            <aside className="community-menu">
              <p>📁 All Posts</p>
              <p>🖼 My Posts</p>
              <p>♡ Saved</p>
              <p>⚑ Feelings</p>
            </aside>

            <div className="post-area">
              <div className="post-create">
                <h3>Share Your Travel Story</h3>
                <textarea value={newPost} onChange={e => setNewPost(e.target.value)}
                  placeholder="Share your experience with travelers..." />
                <button onClick={addPost}>Create Post</button>
              </div>

              {posts.map((post, i) => (
                <article className="post-card" key={i}>
                  <h3>👤 {post.name}</h3>
                  <p>{post.text}</p>
                  <div className="post-actions">
                    <span>♡ {post.likes}</span>
                    <span>▢ {post.comments}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LOGIN PAGE */}
      {page === "Login" && (
        <section className="login-page">
          <div className="login-image">
            <h1>Welcome Back</h1>
            <p>Explore more, discover new places, and be a part of our travel community.</p>
          </div>

          <div className="login-form">
            <h1>HiddenHorizon</h1>
            <h2>Login to Your Account</h2>

            <input type="email" placeholder="Email or Username"
              value={email} onChange={e => setEmail(e.target.value)} />

            <input type="password" placeholder="Password"
              value={password} onChange={e => setPassword(e.target.value)} />

            <button onClick={() => {
              if (!email.includes("@") || password.length < 6) {
                alert("Enter a valid email and password (at least 6 characters).");
              } else {
                alert("Frontend demo only. Authentication will be connected later.");
              }
            }}>Login</button>

            <p>Don't have an account? <span onClick={() => alert("Registration form will be added next.")}>Sign Up</span></p>
            <button className="back-btn" onClick={() => go("Home")}>← Home</button>
          </div>
        </section>
      )}

      {/* TRAVEL PLANNER */}
      {page === "Planner" && (
        <section className="section planner-page">
          <h1>Travel Planner</h1>
          <p>Plan your trip & estimate your cost.</p>

          <div className="planner-layout">
            <div className="planner-form">
              <h3>Plan Your Journey</h3>

              <label>Destination</label>
              <select onChange={e => setSelected(destinations.find(d => d.name === e.target.value) || destinations[0])}>
                {destinations.map(d => <option key={d.name}>{d.name}</option>)}
              </select>

              <label>Travel Date</label>
              <input type="date" />

              <label>Return Date</label>
              <input type="date" />

              <label>Number of People</label>
              <input type="number" min="1" value={people}
                onChange={e => setPeople(Math.max(1, Number(e.target.value)))} />

              <label>Transport Cost (per person)</label>
              <input type="number" value={transport} onChange={e => setTransport(e.target.value)} />

              <label>Food Cost (per person)</label>
              <input type="number" value={food} onChange={e => setFood(e.target.value)} />

              <label>Accommodation Cost (per person)</label>
              <input type="number" value={accommodation} onChange={e => setAccommodation(e.target.value)} />

              <label>Other Cost (per person)</label>
              <input type="number" value={other} onChange={e => setOther(e.target.value)} />

              <button onClick={calculate}>Calculate Cost</button>
            </div>

            <div className="cost-card">
              <h3>Estimated Cost Breakdown</h3>
              <p>Transport <strong>৳{transport}</strong></p>
              <p>Food <strong>৳{food}</strong></p>
              <p>Accommodation <strong>৳{accommodation}</strong></p>
              <p>Other <strong>৳{other}</strong></p>
              <hr />
              <h2>Total: ৳{total === null ? "0" : total.toLocaleString("en-BD")}</h2>
              <p>For {people} person(s)</p>
              <p>Plan Smart, Travel Happy!</p>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <Footer go={go} />

    </div>
  );
}

function CommunityBanner({ go }) {
  return (
    <section className="community-banner">
      <h2>Share Your Travel Story</h2>
      <p>Connect, share & inspire other travelers.</p>
      <button onClick={() => go("Community")}>Join Community</button>
    </section>
  );
}

function Footer({ go }) {
  return (
    <footer className="footer">
      <h2>HiddenHorizon</h2>
      <p>Discover the Unknown. Explore Beyond the Horizon.</p>
      <div>
        <button onClick={() => go("Home")}>About Us</button>
        <button onClick={() => go("Home")}>Contact</button>
        <button onClick={() => go("Home")}>Privacy</button>
        <button onClick={() => go("Home")}>Terms</button>
      </div>
      <p>Facebook · Instagram · GitHub</p>
      <small>© 2026 HiddenHorizon. All rights reserved.</small>
    </footer>
  );
}

export default App;
