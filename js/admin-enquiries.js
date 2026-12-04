// Enquiries page: search, filter, status change, delete and live refresh.
document.addEventListener("DOMContentLoaded", function () {
  const body = document.getElementById("enquiry-rows");
  const empty = document.getElementById("enquiry-empty");
  const search = document.getElementById("search");
  const filter = document.getElementById("filter-status");
  const count = document.getElementById("enquiry-count");

  function render() {
    const term = search.value.trim().toLowerCase();
    const status = filter.value;
    const all = LJData.getEnquiries();

    const rows = all.filter(function (e) {
      const text = (e.name + " " + e.email + " " + e.topic + " " + (e.source || "") + " " + (e.company || "")).toLowerCase();
      return (!term || text.indexOf(term) !== -1) && (status === "all" || e.status === status);
    });

    if (count) count.textContent = all.length + " total";
    empty.hidden = rows.length !== 0;
    body.innerHTML = rows.map(function (e) {
      return '<tr data-id="' + LJData.escape(e.id) + '">' +
        "<td>" + LJData.escape(e.name) + "</td>" +
        "<td>" + LJData.escape(e.email) + (e.phone ? "<br><small>" + LJData.escape(e.phone) + "</small>" : "") + "</td>" +
        "<td>" + LJData.escape(e.source || "Website") + "</td>" +
        "<td>" + LJData.escape(e.topic) + "</td>" +
        '<td class="msg-cell">' + LJData.escape(e.message).replace(/\n/g, "<br>") + "</td>" +
        "<td>" + LJData.escape(e.date) + "</td>" +
        '<td><select class="admin-select status-select" aria-label="Change status">' +
          statusOption("new", e.status) +
          statusOption("in-progress", e.status) +
          statusOption("closed", e.status) +
        "</select></td>" +
        '<td><button type="button" class="row-action" data-delete>Delete</button></td>' +
        "</tr>";
    }).join("");
  }

  function statusOption(value, current) {
    const label = value.replace("-", " ");
    return '<option value="' + value + '"' + (value === current ? " selected" : "") + ">" + label + "</option>";
  }

  body.addEventListener("change", function (e) {
    if (e.target.classList.contains("status-select")) {
      const id = e.target.closest("tr").getAttribute("data-id");
      LJData.updateStatus("enquiry", id, e.target.value);
    }
  });

  body.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-delete") && confirm("Delete this enquiry?")) {
      const id = e.target.closest("tr").getAttribute("data-id");
      LJData.remove("enquiry", id);
    }
  });

  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  window.addEventListener("lj:data-changed", render);
  render();
});