// Enquiries page: search, filter, status change and delete.
document.addEventListener("DOMContentLoaded", function () {
  const body = document.getElementById("enquiry-rows");
  const empty = document.getElementById("enquiry-empty");
  const search = document.getElementById("search");
  const filter = document.getElementById("filter-status");

  function render() {
    const term = search.value.trim().toLowerCase();
    const status = filter.value;

    const rows = LJData.getEnquiries().filter(function (e) {
      const text = (e.name + " " + e.email + " " + e.topic).toLowerCase();
      return (!term || text.indexOf(term) !== -1) && (status === "all" || e.status === status);
    });

    empty.hidden = rows.length !== 0;
    body.innerHTML = rows.map(function (e) {
      return '<tr data-id="' + LJData.escape(e.id) + '">' +
        "<td>" + LJData.escape(e.name) + "</td>" +
        "<td>" + LJData.escape(e.email) + "</td>" +
        "<td>" + LJData.escape(e.topic) + "</td>" +
        '<td class="msg-cell">' + LJData.escape(e.message) + "</td>" +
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
      render();
    }
  });

  body.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-delete") && confirm("Delete this enquiry?")) {
      const id = e.target.closest("tr").getAttribute("data-id");
      LJData.remove("enquiry", id);
      render();
    }
  });

  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  render();
});