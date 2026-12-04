// Storage helpers for enquiries and bookings (kept in localStorage on this device).
// Includes a "lj:data-changed" event so admin pages refresh when a form is submitted.
(function () {
  const ENQ_KEY = "lj_enquiries";
  const BOOK_KEY = "lj_bookings";

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
      return [];
    }
  }

  function write(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
    window.dispatchEvent(new Event("lj:data-changed"));
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  const demoEnquiries = [
    { name: "Sara Malik", email: "sara@example.com", phone: "+1 555 010 1010", topic: "Legal consultation", source: "Contact", message: "My landlord is refusing to return my deposit. What are my options?", date: "2025-03-12", status: "new" },
    { name: "David Kim", email: "david@example.com", phone: "+1 555 010 5050", topic: "Partnership / referral", source: "Referral Partners", company: "Kim Accounting", message: "We would like to refer clients with contract questions.", date: "2025-03-10", status: "in-progress" },
    { name: "Amir Tariq", email: "amir@example.com", phone: "+1 555 010 6060", topic: "Growth retainer", source: "Compliance Retainer", company: "Tariq Foods Ltd", message: "Interested in the Growth plan for monthly contract checks.", date: "2025-03-07", status: "closed" }
  ];

  const demoBookings = [
    { name: "Lina Haddad", email: "lina@example.com", phone: "+1 555 010 2020", area: "Family Law", time: "Morning (9am - 12pm)", source: "Book a Consultation", message: "Separation with two children. Need advice on custody.", date: "2025-03-14", status: "pending" },
    { name: "Peter Shaw", email: "peter@example.com", phone: "+1 555 010 3030", area: "Business Law", time: "Afternoon (12pm - 5pm)", source: "Book a Consultation", message: "Forming a company and need a founder agreement.", date: "2025-03-11", status: "confirmed" },
    { name: "Maria Lopez", email: "maria@example.com", phone: "+1 555 010 4040", area: "Employment Law", time: "Evening (5pm - 7pm)", source: "Book a Consultation", message: "Dismissed without notice. Want to understand my options.", date: "2025-03-05", status: "completed" }
  ];

  window.LJData = {
    getEnquiries: function () { return read(ENQ_KEY); },
    getBookings: function () { return read(BOOK_KEY); },

    addEnquiry: function (item) {
      const list = read(ENQ_KEY);
      list.unshift(Object.assign({ id: uid(), date: today(), status: "new", source: "Website" }, item, { id: uid(), date: today(), status: "new" }));
      write(ENQ_KEY, list);
    },

    addBooking: function (item) {
      const list = read(BOOK_KEY);
      list.unshift(Object.assign({ source: "Book a Consultation" }, item, { id: uid(), date: today(), status: "pending" }));
      write(BOOK_KEY, list);
    },

    updateStatus: function (type, id, status) {
      const key = type === "booking" ? BOOK_KEY : ENQ_KEY;
      const list = read(key).map(function (item) {
        return item.id === id ? Object.assign({}, item, { status: status }) : item;
      });
      write(key, list);
    },

    remove: function (type, id) {
      const key = type === "booking" ? BOOK_KEY : ENQ_KEY;
      write(key, read(key).filter(function (item) { return item.id !== id; }));
    },

    loadDemo: function () {
      write(ENQ_KEY, demoEnquiries.map(function (e) { return Object.assign({}, e, { id: uid() }); }));
      write(BOOK_KEY, demoBookings.map(function (b) { return Object.assign({}, b, { id: uid() }); }));
    },

    clearAll: function () {
      localStorage.removeItem(ENQ_KEY);
      localStorage.removeItem(BOOK_KEY);
      window.dispatchEvent(new Event("lj:data-changed"));
    },

    escape: function (text) {
      const div = document.createElement("div");
      div.textContent = text == null ? "" : String(text);
      return div.innerHTML;
    }
  };

  // Keep admin tabs in sync when data changes in another tab.
  window.addEventListener("storage", function (e) {
    if (e.key === ENQ_KEY || e.key === BOOK_KEY) {
      window.dispatchEvent(new Event("lj:data-changed"));
    }
  });
})();