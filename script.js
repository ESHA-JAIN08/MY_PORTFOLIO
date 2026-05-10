/* =============================================
   ESHA PRAVIN CHANDORIYA — PORTFOLIO JS
   ============================================= */

/* ===================================================
   CERTIFICATE DATA
   Replace placeholder images with your real URLs!
   Format: 'certN': { img: 'YOUR_URL', title: '...', issuer: '...' }
   =================================================== */
const certData = {
  cert1:  {
    // REPLACE: put your Kali Linux certificate image URL below
    img: 'https://i.postimg.cc/dtzd0jLr/6.jpg',
    title: 'Introduction to Kali Linux Basics',
    issuer: 'Independent'
  },
  cert2:  {
    // REPLACE: put your Career Management certificate image URL below
    img: 'https://i.postimg.cc/GpN10tXx/3.jpg',
    title: 'Career Management Essentials',
    issuer: 'IBM SkillsBuild'
  },
  cert3:  {
    // REPLACE: put your Python Essentials 2 certificate image URL below
    img: 'https://i.postimg.cc/0rgQ9ZZT/Python-Essentials-2-certificate-eshachandoriya08-gmail-com-c259d009-3534-4fc2-8502-5419081f6423-(1).png',
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy'
  },
  cert4:  {
    // REPLACE: put your Python Essentials 1 certificate image URL below
    img: 'https://i.postimg.cc/02JMhKZX/Python-Essentials-1-certificate-eshachandoriya08-gmail-com-856d860e-b641-4f7a-85b9-555e219f7474.png',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy'
  },
  cert5:  {
    // REPLACE: put your AI Fluency for Nonprofits certificate image URL below
    img: 'https://i.postimg.cc/wTb2QN3q/4.jpg',
    title: 'AI Fluency for Nonprofits',
    issuer: 'Anthropic'
  },
  cert6:  {
    // REPLACE: put your JavaScript certificate image URL below
    img: 'https://placehold.co/650x450/2a1f14/c9a96e?text=JavaScript+%2830+hrs%29',
    title: 'JavaScript (30 hrs)',
    issuer: 'Codecademy'
  },
  cert7:  {
    // REPLACE: put your AI Fluency for Students certificate image URL below
    img: 'https://i.postimg.cc/Jz2NjC6C/1.jpg',
    title: 'AI Fluency for Students',
    issuer: 'Anthropic'
  },
  cert8:  {
    // REPLACE: put your AI Fluency Framework certificate image URL below
    img: 'https://i.postimg.cc/dVy2RSzL/5.jpg',
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic'
  },
  cert9:  {
    // REPLACE: put your Claude 101 certificate image URL below
    img: 'https://i.postimg.cc/7YywYCws/2.jpg',
    title: 'Claude 101',
    issuer: 'Anthropic'
  },
  cert10: {
    // REPLACE: put your throw ball achievement image URL below
    img: 'https://i.postimg.cc/J0mvm8mg/throwball-certificate.jpg',
    title: '🥈 Throw Ball Achievement',
    issuer: 'College Sports — Silver Medal'
  },
  cert11: {
    // REPLACE: अपनी IYMC certificate की image URL यहाँ डालो
    img: 'https://i.postimg.cc/VkyNbYnJ/iymc.png',
    title: 'IYMC Participation Certificate',
    issuer: 'International Youth Math Challenge'
  },
  
};

/* ===================================================
   SHAYARI LIST
   =================================================== */
const shayariList = [
  'Sapne wo nahi jo sote waqt aate hain,<br/>sapne wo hain jo sone nahi dete.',
  'Mehnat itni khamoshi se karo,<br/>ki safalta shor macha de.',
  'Khud par bharosa rakhna seekh lo,<br/>sahara kitna bhi saccha ho ek din saath chhod deta hai.',
  'Zindagi me risk lene se kabhi mat daro,<br/>ya to jeet milegi ya seekh.',
  'Raste kabhi khatam nahi hote,<br/>log himmat haar jaate hain.'
];

/* ===================================================
   1. LOADING SCREEN
   =================================================== */
window.addEventListener('load', () => {
  // Wait 1.6s then hide loader
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      // Trigger reveal for hero elements immediately after loader
      triggerHeroReveal();
    }
  }, 1600);
});

function triggerHeroReveal() {
  // Make hero elements visible with a short delay
  const heroElements = document.querySelectorAll('#hero .reveal-fade, #hero .reveal-up');
  heroElements.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
      // Trigger skill bar fill if in view
      if (el.classList.contains('skill-card')) {
        el.classList.add('visible');
      }
    }, i * 150);
  });
}

/* ===================================================
   2. NAVBAR: scroll effect + hamburger
   =================================================== */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

// Scroll → add .scrolled class
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked (mobile)
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Close nav when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

/* ===================================================
   3. DYNAMIC SHAYARI CHANGER
   =================================================== */
let currentShayari = 0;
const shayariEl = document.getElementById('shayari-text');

function changeShayari() {
  if (!shayariEl) return;

  // Fade out
  shayariEl.classList.add('fading');

  setTimeout(() => {
    // Advance index
    currentShayari = (currentShayari + 1) % shayariList.length;
    shayariEl.innerHTML = shayariList[currentShayari];

    // Fade in
    shayariEl.classList.remove('fading');
  }, 500); // match CSS transition duration
}

// Change shayari every 5 seconds
setInterval(changeShayari, 5000);

/* ===================================================
   4. SCROLL REVEAL (Intersection Observer)
   =================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // For skill cards, also trigger the fill bar
      if (entry.target.classList.contains('skill-card')) {
        entry.target.classList.add('visible');
      }
      // Unobserve after reveal (one-time animation)
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

// Observe all reveal elements
document.querySelectorAll('.reveal-fade, .reveal-up').forEach(el => {
  revealObserver.observe(el);
});

/* ===================================================
   5. MODAL / LIGHTBOX
   =================================================== */
const modalOverlay = document.getElementById('modal-overlay');
const modalImg     = document.getElementById('modal-img');
const modalTitle   = document.getElementById('modal-title');
const modalIssuer  = document.getElementById('modal-issuer');

/**
 * Opens the certificate modal.
 * @param {string} certId - Key in certData (e.g. 'cert1')
 */
function openModal(certId) {
  const data = certData[certId];
  if (!data) return;

  // Populate modal content
  modalImg.src    = data.img;
  modalImg.alt    = data.title;
  modalTitle.textContent  = data.title;
  modalIssuer.textContent = data.issuer;

  // Show overlay
  modalOverlay.classList.add('active');

  // Prevent background scroll
  document.body.style.overflow = 'hidden';
}

/**
 * Closes the certificate modal.
 */
function closeModal() {
  modalOverlay.classList.remove('active');

  // Re-enable background scroll
  document.body.style.overflow = '';

  // Reset image after animation ends
  setTimeout(() => {
    modalImg.src = '';
  }, 400);
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Expose functions globally (called from onclick in HTML)
window.openModal  = openModal;
window.closeModal = closeModal;

/* ===================================================
   6. SMOOTH SCROLLING (native CSS handles most,
      this handles offset for fixed navbar)
   =================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    const navbarHeight = navbar.offsetHeight;
    const targetTop    = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

/* ===================================================
   7. SKILL BARS: Animate when section enters view
   =================================================== */
// Skill bars are handled via CSS with transition-delay,
// triggered by the .visible class added by the IntersectionObserver above.
// The --fill CSS custom property on each .skill-fill controls the target width.

/* ===================================================
   8. ACTIVE NAV LINK ON SCROLL
   =================================================== */
const sections = document.querySelectorAll('section[id]');

const navHighlightObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Remove active from all
      document.querySelectorAll('.nav-link').forEach(l => l.removeAttribute('data-active'));

      // Add active to matching link
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.setAttribute('data-active', 'true');
    }
  });
}, {
  threshold: 0.4
});

sections.forEach(sec => navHighlightObserver.observe(sec));

/* ===================================================
   9. MARQUEE: pause on hover
   =================================================== */
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}

/* ===================================================
   10. CURSOR TRAIL (subtle premium effect)
   =================================================== */
// Create a subtle cursor dot follower
(function initCursorTrail() {
  // Only on desktop
  if (window.innerWidth < 768) return;

  const dot = document.createElement('div');
  dot.style.cssText = `
    position: fixed;
    width: 6px;
    height: 6px;
    background: rgba(201, 169, 110, 0.55);
    border-radius: 50%;
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%, -50%);
    transition: left 0.12s ease, top 0.12s ease, opacity 0.3s ease;
    mix-blend-mode: multiply;
  `;
  document.body.appendChild(dot);

  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
    dot.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; });
})();

/* ===================================================
   11. PAGE TRANSITION (elegant load-in)
   =================================================== */
// Add a brief page-load body opacity fade
document.documentElement.style.opacity = '0';
document.documentElement.style.transition = 'opacity 0.5s ease';
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.documentElement.style.opacity = '1';
  });
})();
/* ===================================================
   ASK ESHA — AI CHATBOT
   =================================================== */
(function initChatbot() {

  const ESHA_SYSTEM_PROMPT = `You are "Ask Esha" — a friendly, warm AI assistant on Esha Pravin Chandoriya's portfolio. Only answer questions about Esha using the info below. If asked anything else, politely redirect.

NAME: Esha Pravin Chandoriya
ROLE: Student | Developer | Creative Thinker | Learner

ABOUT: Passionate student exploring web development and technology. Loves building creative projects and turning ideas into interactive experiences.

SKILLS: HTML, CSS, Python, Manim, C Language, Git, GitHub

PROJECTS:
- Brainies (live at https://brainies-pi.vercel.app/)
- Doubt Desk — student doubt platform
- My Portfolio — this website
- Linux Buddy — beginner Linux assistant
- Manim Capstone — Stickman, Inverse Ocean, Fourier Series, PageRank animations
- Python Mini Projects — automation scripts

GOALS: Build a creative business combining art and strategy. Turn design skills into a powerful brand. Lead as a founder in art + innovation.

CERTIFICATES:
1. Kali Linux Basics — Independent
2. Career Management Essentials — IBM SkillsBuild
3. Python Essentials 2 — Cisco Networking Academy
4. Python Essentials 1 — Cisco Networking Academy
5. AI Fluency for Nonprofits — Anthropic
6. JavaScript 30hrs — Codecademy
7. AI Fluency for Students — Anthropic
8. AI Fluency Framework & Foundations — Anthropic
9. Claude 101 — Anthropic
10. IYMC Participation — International Youth Math Challenge
11. Silver Medal — College Girls Throw Ball Team (2nd position)

CONTACT: Via the Contact section of this portfolio.

Tone: warm, elegant, encouraging. Use occasional emojis. Keep answers concise.`;

  const conversationHistory = [];
  let isLoading = false;

  const fab        = document.getElementById('chatbot-fab');
  const win        = document.getElementById('chatbot-window');
  const minimize   = document.getElementById('chatbot-minimize');
  const messagesEl = document.getElementById('chatbot-messages');
  const inputEl    = document.getElementById('chatbot-input');
  const sendBtn    = document.getElementById('chatbot-send');
  const chipsEl    = document.getElementById('chatbot-chips');

  if (!fab || !win) return;

  function openChat() {
    win.classList.add('open');
    win.setAttribute('aria-hidden', 'false');
    fab.classList.add('chat-open');
    fab.querySelector('.fab-icon-open').style.display = 'none';
    fab.querySelector('.fab-icon-close').style.display = 'flex';
    inputEl.focus();
    if (messagesEl.children.length === 0) {
      addMessage('bot', "Hi! 👋 I'm Ask Esha — I know everything about Esha Pravin Chandoriya.\n\nAsk me about her skills, projects, certificates, goals, or how to contact her!");
    }
  }

  function closeChat() {
    win.classList.remove('open');
    win.setAttribute('aria-hidden', 'true');
    fab.classList.remove('chat-open');
    fab.querySelector('.fab-icon-open').style.display = 'flex';
    fab.querySelector('.fab-icon-close').style.display = 'none';
  }

  fab.addEventListener('click', () => win.classList.contains('open') ? closeChat() : openChat());
  minimize.addEventListener('click', closeChat);

  function addMessage(role, text) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('msg', role);
    const bubble = document.createElement('div');
    bubble.classList.add('msg-bubble');
    bubble.innerHTML = text.replace(/\n/g, '<br/>');
    const time = document.createElement('div');
    time.classList.add('msg-time');
    time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    wrapper.appendChild(bubble);
    wrapper.appendChild(time);
    messagesEl.appendChild(wrapper);
    setTimeout(() => { messagesEl.scrollTop = messagesEl.scrollHeight; }, 50);
  }

  function showTyping() {
    const wrapper = document.createElement('div');
    wrapper.classList.add('msg', 'bot', 'typing-indicator');
    wrapper.id = 'typing-indicator';
    const bubble = document.createElement('div');
    bubble.classList.add('msg-bubble');
    bubble.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    wrapper.appendChild(bubble);
    messagesEl.appendChild(wrapper);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function removeTyping() {
    const el = document.getElementById('typing-indicator');
    if (el) el.remove();
  }

  async function sendToClaudeAPI(userMessage) {
    conversationHistory.push({ role: 'user', content: userMessage });
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: ESHA_SYSTEM_PROMPT,
          messages: conversationHistory
        })
      });
      if (!response.ok) throw new Error('API error');
      const data = await response.json();
      const reply = data.content.filter(b => b.type === 'text').map(b => b.text).join('\n');
      conversationHistory.push({ role: 'assistant', content: reply });
      return reply;
    } catch (err) {
      return "Hmm, I'm having trouble connecting right now. Please try again! 🙏";
    }
  }

  async function handleSend(messageText) {
    const text = (messageText || inputEl.value).trim();
    if (!text || isLoading) return;
    inputEl.value = '';
    if (chipsEl) chipsEl.style.display = 'none';
    addMessage('user', text);
    isLoading = true;
    sendBtn.disabled = true;
    showTyping();
    const reply = await sendToClaudeAPI(text);
    removeTyping();
    addMessage('bot', reply);
    isLoading = false;
    sendBtn.disabled = false;
    inputEl.focus();
  }

  window.sendChip = function(chipEl) {
    const text = chipEl.textContent.replace(/^[^\w]+/, '').trim();
    handleSend(text);
  };

  sendBtn.addEventListener('click', () => handleSend());
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && win.classList.contains('open')) closeChat();
  });

})();