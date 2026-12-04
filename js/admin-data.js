// Storage helpers for enquiries and bookings (kept in localStorage on this device).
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
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  const demoEnquiries = [
    { id: uid(), name: "Sara Malik", email: "sara@example.com", topic: "Legal consultation", message: "My landlord is refusing to return my deposit. What are my options?", date: "2025-03-12", status: "new" },
    { id: uid(), name: "David Kim", email: "david@example.com", topic: "Document review", message: "Could you review a supplier contract before I sign it this week?", date: "2025-03-10", status: "in-progress" },
    { id: uid(), name: "Amir Tariq", email: "amir@example.com", topic: "General enquiry", message: "Do you offer payment plans for family law matters?", date: "2025-03-07", status: "closed" }
  ];

  const demoBookings = [
    { id: uid(), name: "Lina Haddad", email: "lina@example.com", phone: "+1 555 010 2020", area: "Family Law", time: "Morning (9am - 12pm)", message: "Separation with two children. Need advice on custody.", date: "2025-03-14", status: "pending" },
    { id: uid(), name: "Peter Shaw", email: "peter@example.com", phone: "+1 555 010 3030", area: "Business Law", time: "Afternoon (12pm - 5pm)", message: "Forming a company and need a founder agreement.", date: "2025-03-11", status: "confirmed" },
    { id: uid(), name: "Maria Lopez", email: "maria@example.com", phone: "+1 555 010 4040", area: "Employment Law", time: "Evening (5pm - 7pm)", message: "Dismissed without notice. Want to understand my options.", date: "2025-03-05", status: "completed" }
  ];

  window.LJData = {
    getEnquiries: function () { return read(ENQ_KEY); },
    getBookings: function () { return read(BOOK_KEY); },

    addEnquiry: function (item) {
      const list = read(ENQ_KEY);
      list.unshift(Object.assign({ id: uid(), date: new Date().toISOString().slice(0, 10), status: "new" }, item));
      write(ENQ_KEY, list);
    },

    addBooking: function (item) {
      const list = read(BOOK_KEY);
      list.unshift(Object.assign({ id: uid(), date: new Date().toISOString().slice(0, 10), status: "pending" }, item));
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
    },

    escape: function (text) {
      const div = document.createElement("div");
      div.textContent = text == null ? "" : String(text);
      return div.innerHTML;
    }
  };
})();