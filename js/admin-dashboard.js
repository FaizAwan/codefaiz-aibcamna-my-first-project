// Dashboard: stats and recent lists. Refreshes live when new inquiries arrive.
document.addEventListener("DOMContentLoaded", function () {
  function render() {
    const enquiries = LJData.getEnquiries();
    const bookings = LJData.getBookings();

    document.getElementById("stat-enquiries").textContent = enquiries.length;
    document.getElementById("stat-new").textContent = enquiries.filter(function (e) { return e.status === "new"; }).length;
    document.getElementById("stat-bookings").textContent = bookings.length;
    document.getElementById("stat-pending").textContent = bookings.filter(function (b) { return b.status === "pending"; }).length;

    const enqBody = document.getElementById("recent-enquiries");
    if (enquiries.length === 0) {
      enqBody.innerHTML = '<tr><td colspan="6" class="admin-empty">No enquiries yet.</td></tr>';
    } else {
      enqBody.innerHTML = enquiries.slice(0, 5).map(function (e) {
        return "<tr>" +
          "<td>" + LJData.escape(e.name) + "</td>" +
          "<td>" + LJData.escape(e.email) + "</td>" +
          "<td>" + LJData.escape(e.source || "Website") + "</td>" +
          "<td>" + LJData.escape(e.topic) + "</td>" +
          "<td>" + LJData.escape(e.date) + "</td>" +
          '<td><span class="badge badge-' + LJData.escape(e.status) + '">' + LJData.escape(e.status) + "</span></td>" +
          "</tr>";
      }).join("");
    }

    const bookBody = document.getElementById("recent-bookings");
    if (bookings.length === 0) {
      bookBody.innerHTML = '<tr><td colspan="5" class="admin-empty">No bookings yet.</td></tr>';
    } else {
      bookBody.innerHTML = bookings.slice(0, 5).map(function (b) {
        return "<tr>" +
          "<td>" + LJData.escape(b.name) + "</td>" +
          "<td>" + LJData.escape(b.area) + "</td>" +
          "<td>" + LJData.escape(b.time) + "</td>" +
          "<td>" + LJData.escape(b.date) + "</td>" +
          '<td><span class="badge badge-' + LJData.escape(b.status) + '">' + LJData.escape(b.status) + "</span></td>" +
          "</tr>";
      }).join("");
    }
  }

  window.addEventListener("lj:data-changed", render);
  render();
});