// Buğlem Yaylı Yatakları - küçük site ayarları
//
// Telefon metni ve WhatsApp bağlantısı index.html içindeki İletişim bölümünde.

const AYARLAR = {
  eposta: "",    // örnek: "bilgi@siteadi.com"
  whatsappMesaji: "Merhaba, yatak modelleri ve fiyatları hakkında bilgi almak istiyorum.",
};

document.addEventListener("DOMContentLoaded", () => {
  // Menü satır sayısı değiştiğinde bölüm başlıkları menünün altında kalmasın.
  const header = document.querySelector(".header");
  const toggle = header.querySelector(".nav-toggle");
  const mobile = window.matchMedia("(max-width: 760px)");
  const menuOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const closeMenu = () => toggle.setAttribute("aria-expanded", "false");

  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(!menuOpen()));
  });
  document.addEventListener("click", (event) => {
    if (menuOpen() && !toggle.contains(event.target)) closeMenu();
  });
  document.addEventListener("focusin", (event) => {
    if (menuOpen() && !header.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen()) {
      closeMenu();
      toggle.focus();
    }
  });
  mobile.addEventListener("change", closeMenu);
  toggle.hidden = false;

  if (header && "ResizeObserver" in window) {
    new ResizeObserver(() => {
      document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
    }).observe(header);
  }

  // Altbilgideki yılı otomatik güncelle
  const yil = document.getElementById("yil");
  if (yil) {
    yil.textContent = new Date().getFullYear();
  }

  // WhatsApp düğmeleri
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    const url = new URL(el.href);
    const model = el.dataset.whatsapp;
    const mesaj = model
      ? `Merhaba, ${model} hakkında bilgi ve fiyat alabilir miyim?`
      : AYARLAR.whatsappMesaji;
    url.searchParams.set("text", mesaj);
    el.href = url.href;
  });

  // E-posta bağlantıları ve yazıları
  document.querySelectorAll("[data-eposta]").forEach((el) => {
    if (AYARLAR.eposta) {
      el.href = "mailto:" + AYARLAR.eposta;
      if (el.hasAttribute("data-yaz")) {
        el.textContent = AYARLAR.eposta;
      }
    }
  });
});
