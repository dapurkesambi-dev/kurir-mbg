/**
 * Layanan unggah Log Driver MBG → Google Drive
 * Deploy: Terapkan > Penerapan baru > Aplikasi web
 *   Jalankan sebagai : Pengguna yang mengakses aplikasi web
 *   Yang memiliki akses : Siapa saja yang memiliki Akun Google
 * Petugas wajib masuk Google, dan hanya akun yang punya akses EDIT ke folder yang bisa mengunggah.
 */
function doPost(e) {
  var p = e.parameter || {};
  try {
    if (!p.folder || !p.data || !p.name) throw new Error('Data tidak lengkap');
    var name = String(p.name).replace(/[^\w.\- ]/g, '_');
    if (!/\.pdf$/i.test(name)) throw new Error('Hanya file PDF');
    var folder = DriveApp.getFolderById(p.folder);
    var file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(p.data), 'application/pdf', name));
    return page('Berhasil diunggah', '<b>' + esc(name) + '</b><br>ke folder <b>' + esc(folder.getName()) + '</b><br>oleh ' + esc(Session.getActiveUser().getEmail()) +
      '<br><br><a href="' + file.getUrl() + '" target="_blank">Buka file</a><br><br>Tab ini boleh ditutup.', true);
  } catch (err) {
    return page('Gagal mengunggah', esc(err.message) + '<br><br>Pastikan akun Google Anda punya akses <b>edit</b> ke folder Drive tersebut.', false);
  }
}
function doGet() { return page('Layanan unggah Log Driver MBG', 'Aktif. Unggah dilakukan dari aplikasi.', true); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function page(t, body, ok) {
  return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width,initial-scale=1"><div style="font:16px Calibri,sans-serif;padding:24px;max-width:520px;margin:auto"><h2 style="color:' +
    (ok ? '#2e7d4f' : '#b3261e') + '">' + (ok ? '✓ ' : '✕ ') + t + '</h2><p>' + body + '</p></div>').setTitle(t);
}
