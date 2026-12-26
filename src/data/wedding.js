// All invitation content lives here — edit text without touching components.
// Source: the printed invitation card (client_photos/WhatsApp Image 2026-12-24 at 8.43.52 PM.jpeg).
// Colour theme: "red" (red & gold) or "blue" (Krishna-blue & peacock teal).
// Palettes live at the top of src/styles.css.
export const THEME = "red";

const img = (name) => `${import.meta.env.BASE_URL}img/${name}`;

export const wedding = {
  bride: {
    name: "Athira",
    relation: "D/o Mr. Pradeep",
    relation2: "& Mrs. Lisha Pradeep",
    home: "Chanassery House, Vallivattom, Konathukunnu P.O.",
  },
  groom: {
    name: "Deepak",
    relation: "S/o Mr. Muraleedharan K. V.",
    relation2: "& Mrs. Sheena Muraleedharan",
    home: "Kandengattil House, Chenthrappinni East P.O. – 680\u00a0687",
  },

  dateLong: "Sunday, 24 January 2027",
  weekday: "Sunday",
  day: "24",
  monthYear: ["January", "2027"],
  keralaDate: "Makaram 10, 1202 · Malayalam calendar",
  place: "Guruvayur · Thrissur",

  blessing: ["With the blessings of Sree Guruvayurappan", "and our beloved elders"],

  // The card's wording, in English.
  letter: {
    greeting: "Dear friend,",
    announce: "Our daughter Athira is getting married",
    request:
      "We cordially invite you and your family to grace the wedding and the feast that follows, and to bless the couple with your presence.",
  },

  ceremonies: [
    {
      kind: "Thalikettu",
      icon: "temple",
      place: "Sreekrishna Temple",
      addr: "Guruvayur",
      note: "The sacred tying of the thali, in the divine presence of Sree Guruvayurappan.",
      map: "https://www.google.com/maps/search/?api=1&query=Guruvayur+Sree+Krishna+Temple",
    },
    {
      kind: "Wedding Celebration",
      icon: "lamp",
      place: "M. D. Convention Centre",
      addr: "Konathukunnu",
      time: "11:00 AM – 2:00 PM",
      note: "Celebrations and the wedding feast with family and friends.",
      map: "https://www.google.com/maps/search/?api=1&query=M.+D.+Convention+Centre+Konathukunnu",
    },
  ],

  // Countdown + calendar (11:00–14:00 IST = 05:30–08:30 UTC)
  event: {
    title: "Wedding of Athira & Deepak",
    startISO: "2027-01-24T11:00:00+05:30",
    startUTC: "20270124T053000Z",
    endUTC: "20270124T083000Z",
    location: "M. D. Convention Centre, Konathukunnu, Thrissur, Kerala",
    details:
      "Thalikettu at Sreekrishna Temple, Guruvayur.\nWedding celebration & feast at M. D. Convention Centre, Konathukunnu, 11:00 AM – 2:00 PM.",
  },

  // Background music — starts when the guest taps "Open Invitation".
  // The file lives in public/audio/. With no file present the music button stays hidden.
  music: {
    title: "Aha Kalyanam",
    files: ["audio/aha-kalyanam.mp3"],
    youtubeId: "",
    start: 48, // seconds into the track (0:48)
    volume: 70, // 0–100
  },

  heroPhoto: { src: img("hills.jpg"), alt: "Athira and Deepak in the tea hills", width: 900, height: 1200 },
  gallery: [
    { src: img("hills.jpg"), alt: "Athira and Deepak in the tea hills", cls: "print--hills", caption: "Up in the tea hills" },
    { src: img("falls.jpg"), alt: "Athira and Deepak by the waterfall", cls: "print--falls", caption: "Where the falls sing" },
    { src: img("together.jpg"), alt: "Athira and Deepak sharing a dessert", cls: "print--together", caption: "Sweet little moments" },
  ],

  hosts: {
    lead: "With love,",
    names: "Pradeep & Lisha Pradeep",
    home: "Chanassery House, Vallivattom, Konathukunnu P.O., Paingode",
    phones: ["8330896199", "8547216199"],
    compliments: "Akhil Pradeep",
  },

  footer: {
    welcome: "Everyone is welcome",
    quote: "As Radha and Krishna are one melody, may two hearts become one song.",
  },
};

// RSVP section is kept in the code but hidden — set to true to show it.
export const SHOW_RSVP = false;

// Google Apps Script Web App URL — set VITE_RSVP_ENDPOINT in .env (see README).
export const RSVP_ENDPOINT = import.meta.env.VITE_RSVP_ENDPOINT || "";
export const MAX_GUESTS = 15;
