"use strict";

const DATA_URL = "data/products.json";

const produkGrid = document.querySelector("#produk-dinamis");
const produkStatus = document.querySelector("#produk-status");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

console.log("Target grid:", produkGrid);
console.log("Target status:", produkStatus);
console.log("Jumlah tombol filter:", tombolFilter.length);

let daftarProduk = [];

async function loadProducts() {
  try {
    produkStatus.textContent = "Memuat produk...";

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    daftarProduk = await response.json();

    console.log("Data produk berhasil dimuat:", daftarProduk);

    if (daftarProduk.length === 0) {
      renderProducts([]);
      return;
    }

    renderProducts(daftarProduk);

  } catch (error) {
    console.error("Gagal memuat produk:", error);
    produkGrid.replaceChildren();
    produkStatus.textContent = "Gagal memuat data produk.";
    produkRingkasan.textContent = "Data produk tidak dapat ditampilkan.";
    produkUnggulan.textContent = "Informasi produk unggulan belum tersedia.";
  }
}

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(nilai);
}

function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", className: "empty" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.classList.add("js-product-card", "product-card");

  const title = document.createElement("h3");
  title.textContent = produk.nama;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = produk.kategori;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(produk.harga);

  const stock = document.createElement("span");
  const status = statusStok(produk.stok);

  stock.classList.add("stock-badge");

  if (status.className) {
    stock.classList.add(status.className);
  }

  stock.textContent = status.label;

  card.append(title, category, price, stock);

  if (produk.unggulan) {
    const badge = document.createElement("strong");
    badge.textContent = "Produk Unggulan";
    card.append(badge);
  }

  return card;
}

function renderProducts(data) {
  produkGrid.replaceChildren();

  if (data.length === 0) {
    produkGrid.textContent = "Belum ada produk yang tersedia.";
    produkStatus.textContent = "0 produk ditemukan.";
    return;
  }

  data.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });

  produkStatus.textContent = `${data.length} produk ditampilkan.`;
  produkRingkasan.textContent =
    `${data.length} produk ditampilkan dari katalog Kopi Tani Laras.`;

  const unggulan = data.find((produk) => produk.unggulan);

  produkUnggulan.textContent = unggulan
    ? `Produk unggulan: ${unggulan.nama}`
    : "Belum ada produk unggulan.";
}

function filterProduk(kategoriAktif = "Semua") {
  const produkTampil = kategoriAktif === "Semua"
    ? daftarProduk
    : daftarProduk.filter(
        (produk) => produk.kategori === kategoriAktif
      );

  renderProducts(produkTampil);
}

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    const kategori = tombol.dataset.filter;

    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
    });

    tombol.classList.add("is-active");

    filterProduk(kategori);
  });
});

loadProducts();