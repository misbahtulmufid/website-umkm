const STORAGE_KEY = "kopi-tani-laras-preferensi-kontak";

const selectPaket = document.querySelector("#preferensi-paket");
const channelInputs = document.querySelectorAll('input[name="channel"]');
const statusPreferensi = document.querySelector("#preferensi-status");

const tombolSimpan = document.querySelector("#simpan-preferensi");
const tombolHapus = document.querySelector("#hapus-preferensi");

function simpanPreferensi() {
  const channels = Array.from(channelInputs)
    .filter((input) => input.checked)
    .map((input) => input.value);

  const preferensi = {
    paket: selectPaket.value,
    channels: channels,
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(preferensi)
    );

    statusPreferensi.textContent =
      "Preferensi berhasil disimpan.";

    console.log("Preferensi tersimpan:", preferensi);
  } catch (error) {
    statusPreferensi.textContent =
      "Preferensi gagal disimpan.";

    console.error("Gagal menyimpan preferensi:", error);
  }
}

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);

    if (!tersimpan) {
      statusPreferensi.textContent =
        "Belum ada preferensi tersimpan.";

      return;
    }

    const preferensi = JSON.parse(tersimpan);

    selectPaket.value = preferensi.paket || "";

    channelInputs.forEach((input) => {
      input.checked = Array.isArray(preferensi.channels)
        ? preferensi.channels.includes(input.value)
        : false;
    });

    statusPreferensi.textContent =
      "Preferensi berhasil dimuat.";

    console.log("Preferensi dimuat:", preferensi);
  } catch (error) {
    console.warn("Data preferensi rusak.", error);

    statusPreferensi.textContent =
      "Data preferensi rusak dan telah direset.";

    localStorage.removeItem(STORAGE_KEY);
  }
}

function hapusPreferensi() {
  localStorage.removeItem(STORAGE_KEY);

  selectPaket.value = "";

  channelInputs.forEach((input) => {
    input.checked = false;
  });

  statusPreferensi.textContent =
    "Preferensi berhasil dihapus.";

  console.log("Preferensi telah dihapus.");
}

tombolSimpan.addEventListener("click", simpanPreferensi);
tombolHapus.addEventListener("click", hapusPreferensi);

muatPreferensi();

console.log("P12 localStorage aktif");