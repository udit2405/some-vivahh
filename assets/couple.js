/* One wedding = one data object. Edit this file (or generate it from a form) to make a new invite. */
window.COUPLE = {
  bride: "Kavya",
  groom: "Vivaan",
  initials: "V&K",
  hashtag: "VivaanKiKavya",
  blessing: "Shri Ganesh",
  families: {
    bride: "Mr. & Mrs. Rajesh Mehra",
    groom: "Mr. & Mrs. Anil Sharma"
  },
  invitationLine: "Together with our families, we joyfully invite you to celebrate the wedding of",
  weddingDate: "2027-02-14T19:00:00+05:30",
  song: "",                 // path to an mp3, e.g. "assets/song.mp3" (optional)
  events: [
    { id: "haldi",   name: "Haldi",     date: "12 Feb 2027", time: "11:00 AM", venue: "Mehra Residence, Civil Lines, Jaipur", map: "https://maps.google.com/?q=Civil+Lines+Jaipur", couplet: "Peela rang, khushiyon ka sang.", theme: "haldi" },
    { id: "sangeet", name: "Sangeet",   date: "13 Feb 2027", time: "7:30 PM",  venue: "Rambagh Palace Lawns, Jaipur",        map: "https://maps.google.com/?q=Rambagh+Palace+Jaipur", couplet: "Geet sajein, dil jhoomein.", theme: "sangeet" },
    { id: "pheras",  name: "The Pheras", date: "14 Feb 2027", time: "7:00 PM", venue: "Jai Mahal Palace, Jaipur",            map: "https://maps.google.com/?q=Jai+Mahal+Palace+Jaipur", couplet: "Saat vachan, saat janam.", theme: "wedding" }
  ],
  contacts: [
    { name: "Rajesh Mehra", role: "Bride's father", phone: "+91 98000 00001" },
    { name: "Anil Sharma",  role: "Groom's father", phone: "+91 98000 00002" }
  ],
  thanks: "Your blessings and presence will make our day complete.",
  // Optional: Google Apps Script web-app URL that appends RSVPs to a Sheet. Empty = saved on this device only.
  rsvpEndpoint: ""
};
