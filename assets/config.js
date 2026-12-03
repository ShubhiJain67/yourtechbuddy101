// Site configuration. Leave apiBase empty to run without logins (courses.js + browser-only progress).
window.YTB_CONFIG = {
  // Your Cloudflare Worker URL, e.g. 'https://yourtechbuddy-api.<your-subdomain>.workers.dev'
  apiBase: 'https://yourtechbuddy-api.yourtechbuddy.workers.dev',
  // Google OAuth Web Client ID (same value as GOOGLE_CLIENT_ID in api/wrangler.toml)
  googleClientId: '191165526401-dd71tv54d0f1pn45ud2jtg22i2b35fvn.apps.googleusercontent.com',
  // Umami visitor stats (cloud.umami.is → your website → Website ID). Leave empty to turn stats off.
  umamiId: 'aea484f7-77fb-41c6-9d61-a5642e0a31c3',

  // 1:1 sessions, booked on Topmate. Prices show on the site: change them here when you change them on Topmate.
  topmate: 'https://topmate.io/shubhijain',
  sessions: [
    { key: 'mock-lld', title: 'Mock interview: Low level design', mins: 60, price: 1099 },
    { key: 'mock-dsa', title: 'Mock interview: DSA', mins: 60, price: 1099 },
    { key: 'resume-live', title: 'Live resume review', mins: 30, price: 699 },
    { key: 'career', title: 'Career guidance', mins: 30, price: 699 },
    { key: 'resume-dm', title: 'Resume review by message', reply: '2-day reply', price: 99 },
    { key: 'question', title: 'Ask a question', reply: '2-day reply', price: 49 },
  ],
  // Who's teaching. photo: path to a square photo, e.g. 'assets/me.jpg' (falls back to the logo).
  about: {
    name: 'Shubhi Jain',
    role: 'Senior SDE · 5+ years · Zomato / Blinkit',
    line: 'I run YourTechBuddy and take 1:1 mock interviews and resume reviews myself.',
    // shown near the top of the home page so learners know who is teaching them
    teaches: 'Backend engineer for 5+ years. At Blinkit I built the Ratings & Reviews system from scratch and worked on search, catalogue and post-checkout systems at scale. What you learn here is what I used at work and what interviewers asked me.',
    photo: '',
  },
  // Real quotes from people you've helped, e.g. { text: '…', name: 'Aman', role: 'SDE 2 at …' }. Shown only when present.
  testimonials: [],
};
