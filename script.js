function downloadVideo() {
  const url = document.getElementById('link').value.trim();
  const formatSelect = document.getElementById('format').value;
  const isVideo = formatSelect.includes('MP4');

  if (!url) {
    alert("Link mana king? Paste dulu dong 😹");
    return;
  }

  if (!url.includes("youtube.com") && !url.includes("youtu.be")) {
    alert("Ini link YouTube apa bro? Bukan YT nih 🗿");
    return;
  }

  // ENCODE BENER DI SINI
  const encodedUrl = encodeURIComponent(url);

  // Debug log (liat di console preview Acode atau alert)
  console.log("Link asli dari input:", url);
  console.log("Encoded yang dikirim:", encodedUrl);

  const apiUrl = "http://localhost:3000/download?url=" + encodedUrl + "&format=" + (isVideo ? "video" : "audio");

  alert("Proses download dimulai king! Cek Termux buat log detail 🔥");

  window.location.href = apiUrl;
}
