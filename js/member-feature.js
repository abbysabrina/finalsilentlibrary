/* ============================================================
   Silent Library, member only feature note
   Used by the "Add to my list" button on Book Details pages.
   This site has no real login system, so instead of an actual
   account check, clicking the button reveals a short note
   explaining that saving books is a members only feature, with
   a link through to the Become A Member page.
   ============================================================ */

(function () {
  var button = document.getElementById("addToListBtn");
  var note = document.getElementById("addToListNote");
  if (!button || !note) {
    return;
  }
  button.addEventListener("click", function () {
    note.classList.remove("d-none");
    note.focus();
  });
})();
