const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");

const fields = [
  document.querySelector("#nama"),
  document.querySelector("#email"),
  document.querySelector("#telepon"),
  document.querySelector("#paket"),
  document.querySelector("#pesan"),
  document.querySelector("#setuju"),
];

const topikInputs = document.querySelectorAll('input[name="topik"]');
const topikError = document.querySelector("#topik-error");

// Mendapatkan pesan error
function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) {
    return "Bagian ini wajib diisi.";
  }

  if (validity.typeMismatch) {
    return "Format data belum sesuai.";
  }

  if (validity.tooShort) {
    return `Isi minimal ${field.minLength} karakter.`;
  }

  if (validity.patternMismatch) {
    return "Format nomor WhatsApp harus diawali 08.";
  }

  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);

  field.setCustomValidity(pesan);

  if (pesan) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");

  const pesan = getFieldError(field);
  tampilkanError(field, pesan);

  return pesan === "";
}

function validasiTopik() {
  const topikValid = Array.from(topikInputs).some(
    (input) => input.checked
  );

  topikError.textContent = topikValid
    ? ""
    : "Silakan pilih topik pertanyaan.";

  const topikFieldset = document.querySelector(".topik-pilihan");

  if (topikValid) {
    topikFieldset.removeAttribute("aria-invalid");
  } else {
    topikFieldset.setAttribute("aria-invalid", "true");
  }

  return topikValid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = fields.every((field) =>
    validasiField(field)
  );

  const topikValid = validasiTopik();
  const formValid = form.checkValidity();

  if (!semuaValid || !topikValid || !formValid) {
    formFeedback.textContent =
      "Periksa kembali data yang masih belum sesuai.";

    formFeedback.classList.remove("success");

    form.reportValidity();

    const invalidField = form.querySelector(":invalid");

    if (invalidField) {
      invalidField.focus();
    } else if (!topikValid) {
      topikInputs[0].focus();
    }

    preview.textContent =
      "Preview belum tersedia. Perbaiki data terlebih dahulu.";

    return;
  }

  const data = new FormData(form);

  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Nomor WhatsApp: ${data.get("telepon") || "Tidak diisi"}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Waktu konfirmasi: ${data.get("waktu") || "Tidak dipilih"}`,
    `Pesan: ${data.get("pesan")}`,
    `Persetujuan: ${data.get("setuju") ? "Ya" : "Tidak"}`,
  ].join("\n");

  formFeedback.textContent =
    "Form valid. Preview berhasil dibuat.";

  formFeedback.classList.add("success");
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    fields.forEach((field) => {
      field.setCustomValidity("");
      field.removeAttribute("aria-invalid");

      const error = document.querySelector(
        `#${field.id}-error`
      );

      if (error) {
        error.textContent = "";
      }
    });

    topikError.textContent = "";

    document
      .querySelector(".topik-pilihan")
      .removeAttribute("aria-invalid");

    formFeedback.textContent = "Form telah direset.";
    formFeedback.classList.remove("success");

    preview.textContent =
      "Data form akan muncul setelah form valid.";
  }, 0);
});

topikInputs.forEach((input) => {
  input.addEventListener("change", validasiTopik);
});

console.log("P12 form validation aktif");