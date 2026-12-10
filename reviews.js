// =====================================================
//  REVIEWS DATA — used by index.html and feedback.html
//  !! SAMPLE REVIEWS (placeholders). Before launch, replace
//  these with real customer messages (from WhatsApp/feedback).
//  Fields: n = name, c = city, r = stars (1-5), t = text
//  Avoid double quotes inside the text.
// =====================================================

// ===== HOME PAGE REVIEWS =====
const HOME_REVIEWS = [
  {
    n: "Muhammad Asif",
    c: "Bhalwal",
    r: 5,
    t: "Fiber door ki quality bohat zabardast hai. Bathroom mein paani ke baad bhi bilkul theek hai. Fitting time par ho gayi.",
  },
  {
    n: "Rizwan Ahmed",
    c: "Sargodha",
    r: 5,
    t: "Turkish door liye hain bedrooms ke liye. Finish bohat premium hai aur rate bhi theek laga.",
  },
  {
    n: "Kamran Ali",
    c: "Lahore",
    r: 5,
    t: "Iron gate bilkul mazboot bana. Kaam saaf suthra tha aur delivery waqt par mili.",
  },
  {
    n: "Imran Shah",
    c: "Dubai, UAE",
    r: 4,
    t: "Ordered doors for our family house in Bhalwal through WhatsApp. Clear communication and good build quality.",
  },
  {
    n: "Haji Abdul Rehman",
    c: "Bhalwal",
    r: 5,
    t: "Tees saal purani dukaan hai aur kaam mein imaandari nazar aati hai. Polish ke baad purane doors naye lag rahe hain.",
  },
  {
    n: "Tahir Mehmood",
    c: "Faisalabad",
    r: 5,
    t: "Melamine aur PVC dono doors liye. Sab kuch WhatsApp par aasani se ho gaya.",
  },
];

// ===== FEEDBACK PAGE REVIEWS (different set) =====
const FEEDBACK_REVIEWS = [
  {
    n: "Naveed Akhtar",
    c: "Bhalwal",
    r: 5,
    t: "Doors time par mil gaye aur fitting ka kaam bohat saaf tha. Dobara order yahin se karun ga.",
  },
  {
    n: "Sana Fatima",
    c: "Gujranwala",
    r: 5,
    t: "Kitchen ke liye fiber door liya hai. Paani ka koi asar nahi, bilkul perfect.",
  },
  {
    n: "Adeel Hussain",
    c: "Birmingham, UK",
    r: 4,
    t: "Good range of designs and a fair price. Delivery to Pakistan was on schedule.",
  },
  {
    n: "Shahid Iqbal",
    c: "Sillanwali",
    r: 5,
    t: "Malaysian door ki finish bohat achi hai. Staff bhi cooperative hai.",
  },
  {
    n: "Waqas Butt",
    c: "Sargodha",
    r: 5,
    t: "Fiber door par lifetime guarantee ka sun kar tasalli hui. Recommend karta hun.",
  },
  {
    n: "Rabia Noor",
    c: "Mandi Bahauddin",
    r: 4,
    t: "Door ka polish shandar hai. Delivery mein thora time laga lekin result kamaal ka tha.",
  },
];

// ===== REVIEW CARD TEMPLATE (x = one review, i = position) =====
const RC = (x, i) => `
  <div class="cd rc rv" style="--d:${i * 0.1}s">
    <i class="fa-solid fa-quote-right q"></i>
    <div class="s">${'<i class="fa-solid fa-star"></i>'.repeat(x.r)}${'<i class="fa-regular fa-star"></i>'.repeat(5 - x.r)}</div>
    <p>${x.t}</p>
    <div class="u">
      <span>${x.n[0]}</span>
      <div><b>${x.n}</b><small>${x.c}</small></div>
    </div>
  </div>`;
