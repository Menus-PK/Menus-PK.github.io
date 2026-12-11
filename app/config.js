// PREVIEW ONLY. Real restaurants use their own folder's config.js (e.g. /shahi-dastarkhwan/config.js).
// When the "New restaurant" form (/new.html) opens a preview, it saves the draft in this phone/browser
// and the pages in this folder show that draft. Nothing is saved to any Google Sheet in preview.
(function () {
  var d = null;
  try { d = JSON.parse(localStorage.getItem("builder:preview") || "null"); } catch (e) {}
  if (!d) {
    document.write('<p style="font-family:sans-serif;padding:40px;text-align:center">Nothing to preview. ' +
      'Open <a href="/new.html">the new restaurant form</a> and tap Preview.</p>');
    throw new Error("no preview");
  }
  d.id = "preview-" + (d.id || "x");
  if (d.rewards) d.rewards.sheetUrl = "";   // demo mode: don't touch the real sheet
  window.RESTAURANT = d;
})();
