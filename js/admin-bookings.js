// Bookings page: search, filter, status change, delete and live refresh.
document.addEventListener("DOMContentLoaded", function () {
  const body = document.getElementById("booking-rows");
  const empty = document.getElementById("booking-empty");
  const search = document.getElementById("search");
  const filter = document.getElementById("filter-status");
  const count = document.getElementById("booking-count");

  function render() {
    const term = search.value.trim().toLowerCase();
    const status = filter.value;
    const all = LJData.getBookings();

    const rows = all.filter(function (b) {
      const text = (b.name + " " + b.email + " " + b.area).toLowerCase();
      return (!term || text.indexOf(term) !== -1) && (status === "all" || b.status === status);
    });

    if (count) count.textContent = all.length + " total";
    empty.hidden = rows.length !== 0;
    body.innerHTML = rows.map(function (b) {
      return '<tr data-id="' + LJData.escape(b.id) + '">' +
        "<td>" + LJData.escape(b.name) + "</td>" +
        "<td>" + LJData.escape(b.phone) + "</td>" +
        "<td>" + LJData.escape(b.area) + "</td>" +
        "<td>" + LJData.escape(b.time) + "</td>" +
        "<td>" + LJData.escape(b.date) + "</td>" +
        '<td><select class="admin-select status-select" aria-label="Change status">' +
          statusOption("pending", b.status) +
          statusOption("confirmed", b.status) +
          statusOption("completed", b.status) +
        "</select></td>" +
        '<td><button type="button" class="row-action" data-delete>Delete</button></td>' +
        "</tr>";
    }).join("");
  }

  function statusOption(value, current) {
    return '<option value="' + value + '"' + (value === current ? " selected" : "") + ">" + value + "</option>";
  }

  body.addEventListener("change", function (e) {
    if (e.target.classList.contains("status-select")) {
      const id = e.target.closest("tr").getAttribute("data-id");
      LJData.updateStatus("booking", id, e.target.value);
    }
  });

  body.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-delete") && confirm("Delete this booking?")) {
      const id = e.target.closest("tr").getAttribute("data-id");
      LJData.remove("booking", id);
    }
  });

  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  window.addEventListener("lj:data-changed", render);
  render();
});