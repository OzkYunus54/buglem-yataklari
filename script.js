// Buğlem Yaylı Yatakları - küçük site ayarları
//
// Telefon, WhatsApp ve e-posta bilgilerini SADECE bu bölüme yazman yeterli.
// Boş bıraktığın alanlarda ilgili düğme sayfadaki İletişim bölümüne gider.

const AYARLAR = {
  telefon: "+905367312392",
  whatsapp: "",  // örnek: "905551112233"   (başında + olmadan, boşluksuz)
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
    if (AYARLAR.whatsapp) {
      const mesaj = encodeURIComponent(AYARLAR.whatsappMesaji);
      el.href = "https://wa.me/" + AYARLAR.whatsapp + "?text=" + mesaj;
      el.target = "_blank";
      el.rel = "noopener";
    }
  });

  // Telefon bağlantıları ve yazıları
  document.querySelectorAll("[data-telefon]").forEach((el) => {
    if (AYARLAR.telefon) {
      el.href = "tel:" + AYARLAR.telefon;
      if (el.hasAttribute("data-yaz")) {
        el.textContent = AYARLAR.telefon.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "0$1 $2 $3 $4");
      }
    }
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
