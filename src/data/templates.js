export const templates = [
  {
    id: 'blank',
    name: 'Blank',
    icon: '📄',
    description: 'Start from scratch',
    html: '',
    css: '',
  },
  {
    id: 'hero-section',
    name: 'Hero Section',
    icon: '🚀',
    description: 'Modern landing page hero',
    html: `<section class="hero">
  <div class="hero-content">
    <span class="badge">✨ Welcome to the Future</span>
    <h1>Build Something <span class="highlight">Amazing</span></h1>
    <p>Create stunning websites with clean code and modern design principles. Start your journey today.</p>
    <div class="buttons">
      <a href="#" class="btn btn-primary">Get Started</a>
      <a href="#" class="btn btn-secondary">Learn More →</a>
    </div>
  </div>
  <div class="hero-visual">
    <div class="floating-card card-1">
      <div class="dot"></div>
      <div class="line"></div>
      <div class="line short"></div>
    </div>
    <div class="floating-card card-2">
      <div class="dot green"></div>
      <div class="line"></div>
      <div class="line short"></div>
    </div>
  </div>
</section>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #0a0a1a;
  color: #e0e0ec;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero {
  display: flex;
  align-items: center;
  gap: 4rem;
  max-width: 1000px;
  padding: 3rem;
}

.badge {
  display: inline-block;
  background: rgba(99, 102, 241, 0.15);
  color: #818cf8;
  padding: 0.4rem 1rem;
  border-radius: 99px;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1rem;
}

.highlight {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  color: #9494b0;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 460px;
}

.buttons {
  display: flex;
  gap: 1rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.95rem;
  transition: all 0.2s;
}

.btn-primary {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 30px rgba(99, 102, 241, 0.4);
}

.btn-secondary {
  background: rgba(255,255,255,0.05);
  color: #c0c0d4;
  border: 1px solid rgba(255,255,255,0.1);
}

.btn-secondary:hover {
  background: rgba(255,255,255,0.1);
}

.hero-visual {
  position: relative;
  width: 280px;
  height: 280px;
}

.floating-card {
  position: absolute;
  background: rgba(26, 26, 36, 0.8);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 12px;
  padding: 1.2rem;
  backdrop-filter: blur(10px);
  animation: float 3s ease-in-out infinite;
}

.card-1 {
  top: 20px; left: 20px;
  width: 200px;
}

.card-2 {
  bottom: 20px; right: 0;
  width: 180px;
  animation-delay: 1.5s;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #6366f1;
  margin-bottom: 0.8rem;
}

.dot.green {
  background: #22c55e;
}

.line {
  height: 8px;
  background: rgba(255,255,255,0.06);
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.line.short {
  width: 60%;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}`,
  },
  {
    id: 'card-component',
    name: 'Card Component',
    icon: '🃏',
    description: 'Glassmorphism card with hover effects',
    html: `<div class="container">
  <div class="card">
    <div class="card-icon">🎨</div>
    <h2>Design System</h2>
    <p>Create beautiful, consistent interfaces with a modern design token approach.</p>
    <div class="tags">
      <span class="tag">UI/UX</span>
      <span class="tag">Design</span>
      <span class="tag">Tokens</span>
    </div>
    <button class="card-btn">Explore →</button>
  </div>

  <div class="card">
    <div class="card-icon">⚡</div>
    <h2>Performance</h2>
    <p>Optimized components that load fast and deliver smooth user experiences.</p>
    <div class="tags">
      <span class="tag">Speed</span>
      <span class="tag">Core Vitals</span>
    </div>
    <button class="card-btn">Explore →</button>
  </div>

  <div class="card">
    <div class="card-icon">🔒</div>
    <h2>Security First</h2>
    <p>Built with enterprise-grade security protocols and best practices in mind.</p>
    <div class="tags">
      <span class="tag">Auth</span>
      <span class="tag">Encryption</span>
    </div>
    <button class="card-btn">Explore →</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #0a0a1a;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
  max-width: 900px;
  width: 100%;
}

.card {
  background: rgba(26, 26, 36, 0.6);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(99, 102, 241, 0.12);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.card:hover {
  transform: translateY(-6px);
  border-color: rgba(99, 102, 241, 0.3);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3),
              0 0 30px rgba(99, 102, 241, 0.1);
}

.card-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

h2 {
  color: #e0e0ec;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

p {
  color: #9494b0;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.tag {
  background: rgba(99, 102, 241, 0.1);
  color: #818cf8;
  padding: 0.25rem 0.75rem;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 500;
}

.card-btn {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;
}

.card-btn:hover {
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
  transform: translateY(-1px);
}`,
  },
  {
    id: 'contact-form',
    name: 'Contact Form',
    icon: '📬',
    description: 'Sleek dark form with validation styles',
    html: `<div class="form-wrapper">
  <form class="form" onsubmit="return false">
    <h2>Get in Touch</h2>
    <p class="subtitle">We'd love to hear from you. Send us a message.</p>

    <div class="form-group">
      <label for="name">Full Name</label>
      <input type="text" id="name" placeholder="John Doe" />
    </div>

    <div class="form-group">
      <label for="email">Email Address</label>
      <input type="email" id="email" placeholder="john@example.com" />
    </div>

    <div class="form-group">
      <label for="message">Message</label>
      <textarea id="message" rows="4" placeholder="Tell us what you need..."></textarea>
    </div>

    <button type="submit" class="submit-btn">
      Send Message
      <span class="arrow">→</span>
    </button>
  </form>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #0a0a1a;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.form-wrapper {
  width: 100%;
  max-width: 440px;
}

.form {
  background: rgba(26, 26, 36, 0.7);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(99, 102, 241, 0.12);
  border-radius: 20px;
  padding: 2.5rem;
}

h2 {
  color: #e0e0ec;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.subtitle {
  color: #6b6b8a;
  font-size: 0.9rem;
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

label {
  display: block;
  color: #9494b0;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

input, textarea {
  width: 100%;
  background: rgba(17, 17, 24, 0.8);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 10px;
  padding: 0.75rem 1rem;
  color: #e0e0ec;
  font-size: 0.9rem;
  font-family: inherit;
  outline: none;
  transition: all 0.2s;
}

input:focus, textarea:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

input::placeholder, textarea::placeholder {
  color: #4a4a6a;
}

textarea {
  resize: vertical;
  min-height: 100px;
}

.submit-btn {
  width: 100%;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  border: none;
  padding: 0.85rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;
  margin-top: 0.5rem;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.3);
}

.arrow {
  transition: transform 0.2s;
}

.submit-btn:hover .arrow {
  transform: translateX(4px);
}`,
  },
  {
    id: 'css-animation',
    name: 'CSS Animation',
    icon: '🎭',
    description: 'Animated loading spinner with keyframes',
    html: `<div class="scene">
  <div class="loader">
    <div class="ring"></div>
    <div class="ring"></div>
    <div class="ring"></div>
    <span class="loading-text">Loading</span>
  </div>

  <div class="dots">
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>

  <div class="pulse-container">
    <div class="pulse"></div>
    <div class="pulse"></div>
    <div class="pulse"></div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #0a0a1a;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.scene {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rem;
}

/* Spinning rings */
.loader {
  position: relative;
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring {
  position: absolute;
  border: 3px solid transparent;
  border-radius: 50%;
  animation: spin 2s linear infinite;
}

.ring:nth-child(1) {
  width: 100px; height: 100px;
  border-top-color: #6366f1;
  animation-duration: 2s;
}

.ring:nth-child(2) {
  width: 75px; height: 75px;
  border-right-color: #a855f7;
  animation-duration: 1.5s;
  animation-direction: reverse;
}

.ring:nth-child(3) {
  width: 50px; height: 50px;
  border-bottom-color: #22c55e;
  animation-duration: 1s;
}

.loading-text {
  color: #6b6b8a;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 2px;
}

/* Bouncing dots */
.dots {
  display: flex;
  gap: 0.6rem;
}

.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #6366f1;
  animation: bounce 1.2s ease-in-out infinite;
}

.dot:nth-child(2) {
  animation-delay: 0.2s;
  background: #a855f7;
}

.dot:nth-child(3) {
  animation-delay: 0.4s;
  background: #22c55e;
}

/* Pulse rings */
.pulse-container {
  position: relative;
  width: 60px;
  height: 60px;
}

.pulse {
  position: absolute;
  inset: 0;
  border: 2px solid #6366f1;
  border-radius: 50%;
  animation: pulse 2s ease-out infinite;
}

.pulse:nth-child(2) { animation-delay: 0.6s; }
.pulse:nth-child(3) { animation-delay: 1.2s; }

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-20px); }
}

@keyframes pulse {
  0% { transform: scale(0.5); opacity: 1; }
  100% { transform: scale(2); opacity: 0; }
}`,
  },
  {
    id: 'grid-layout',
    name: 'Dashboard Grid',
    icon: '📊',
    description: 'Responsive dashboard layout with CSS grid',
    html: `<div class="dashboard">
  <header class="header">
    <h1>Dashboard</h1>
    <div class="header-actions">
      <span class="status">● Live</span>
      <button class="header-btn">Settings</button>
    </div>
  </header>

  <div class="stats">
    <div class="stat-card">
      <span class="stat-label">Total Users</span>
      <span class="stat-value">24,589</span>
      <span class="stat-change positive">↑ 12.5%</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Revenue</span>
      <span class="stat-value">$85,420</span>
      <span class="stat-change positive">↑ 8.2%</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Bounce Rate</span>
      <span class="stat-value">32.4%</span>
      <span class="stat-change negative">↓ 2.1%</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Avg Session</span>
      <span class="stat-value">4m 32s</span>
      <span class="stat-change positive">↑ 18.7%</span>
    </div>
  </div>

  <div class="bottom">
    <div class="chart-container">
      <h3>Activity Overview</h3>
      <div class="bars">
        <div class="bar" style="--h: 60%"></div>
        <div class="bar" style="--h: 80%"></div>
        <div class="bar" style="--h: 45%"></div>
        <div class="bar" style="--h: 90%"></div>
        <div class="bar" style="--h: 70%"></div>
        <div class="bar" style="--h: 55%"></div>
        <div class="bar" style="--h: 85%"></div>
      </div>
      <div class="bar-labels">
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
      </div>
    </div>

    <div class="recent">
      <h3>Recent Activity</h3>
      <div class="activity-list">
        <div class="activity-item">
          <div class="activity-dot blue"></div>
          <div>
            <p class="activity-title">New signup</p>
            <p class="activity-time">2 min ago</p>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-dot green"></div>
          <div>
            <p class="activity-title">Payment received</p>
            <p class="activity-time">15 min ago</p>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-dot purple"></div>
          <div>
            <p class="activity-title">Feature deployed</p>
            <p class="activity-time">1 hour ago</p>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-dot blue"></div>
          <div>
            <p class="activity-title">Team member joined</p>
            <p class="activity-time">3 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #0a0a1a;
  color: #e0e0ec;
  padding: 1.5rem;
  min-height: 100vh;
}

.dashboard {
  max-width: 900px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 1.5rem;
  font-weight: 700;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.status {
  color: #22c55e;
  font-size: 0.8rem;
  font-weight: 500;
}

.header-btn {
  background: rgba(99, 102, 241, 0.1);
  color: #818cf8;
  border: 1px solid rgba(99, 102, 241, 0.2);
  padding: 0.4rem 1rem;
  border-radius: 8px;
  font-size: 0.8rem;
  cursor: pointer;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.stat-card {
  background: rgba(26, 26, 36, 0.6);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 14px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.stat-label {
  color: #6b6b8a;
  font-size: 0.8rem;
  font-weight: 500;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
}

.stat-change {
  font-size: 0.75rem;
  font-weight: 600;
}

.positive { color: #22c55e; }
.negative { color: #ef4444; }

.bottom {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 1rem;
}

.chart-container, .recent {
  background: rgba(26, 26, 36, 0.6);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 14px;
  padding: 1.5rem;
}

h3 {
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
}

.bars {
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
  height: 140px;
}

.bar {
  flex: 1;
  height: var(--h);
  background: linear-gradient(to top, #6366f1, #a855f7);
  border-radius: 6px 6px 0 0;
  transition: opacity 0.2s;
}

.bar:hover { opacity: 0.7; }

.bar-labels {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.bar-labels span {
  flex: 1;
  text-align: center;
  color: #6b6b8a;
  font-size: 0.7rem;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.activity-dot.blue { background: #6366f1; }
.activity-dot.green { background: #22c55e; }
.activity-dot.purple { background: #a855f7; }

.activity-title {
  font-size: 0.85rem;
  font-weight: 500;
}

.activity-time {
  font-size: 0.7rem;
  color: #6b6b8a;
}

@media (max-width: 640px) {
  .bottom {
    grid-template-columns: 1fr;
  }
}`,
  },
];

export const defaultTemplate = templates[1]; // Hero Section as default
