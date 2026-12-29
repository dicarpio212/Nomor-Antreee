const tambahKasir = document.querySelector(
  "#beranda #info .kasir .tombol .tambah",
);
const kurangKasir = document.querySelector(
  "#beranda #info .kasir .tombol .kurang",
);
const tambahPenaksir = document.querySelector(
  "#beranda #info .penaksir .tombol .tambah",
);
const kurangPenaksir = document.querySelector(
  "#beranda #info .penaksir .tombol .kurang",
);
const reset = document.querySelector("#beranda .reset");

const infoKasir = document.querySelector("#beranda #info .kasir h1");
const infoPenaksir = document.querySelector("#beranda #info .penaksir h1");

// tampilkan data awal

const linkURL = "https://zjlbzmtcvxmzribjwyfa.supabase.co";
const KEY = "sb_publishable_ly5tE21Mnf921fO0Y4e4bw_nq87kaVg";

const db = supabase.createClient(linkURL, KEY);

async function ambilNomor() {
  const { data, error } = await db
    .from("nomor_antrian")
    .select("kasir, penaksir")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  infoKasir.textContent = data.kasir;
  infoPenaksir.textContent = data.penaksir;
}

ambilNomor();

setInterval(() => {
  ambilNomor();
}, 1000);

tambahKasir.addEventListener("click", async function () {
  // Ambil nomor sekarang
  const { data, error } = await db
    .from("nomor_antrian")
    .select("kasir")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  // Tambahkan 1
  const nomorBaru = data.kasir + 1;

  // Simpan ke database
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ kasir: nomorBaru })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  // Perbarui tampilan
  infoKasir.textContent = nomorBaru;

  ambilNomor();

  setInterval(() => {
    ambilNomor();
  }, 1000);
});

tambahPenaksir.addEventListener("click", async function () {
  // Ambil nomor sekarang
  const { data, error } = await db
    .from("nomor_antrian")
    .select("penaksir")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  // Tambahkan 1
  const nomorBaru = data.penaksir + 1;

  // Simpan ke database
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ penaksir: nomorBaru })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  // Perbarui tampilan
  infoPenaksir.textContent = nomorBaru;

  ambilNomor();

  setInterval(() => {
    ambilNomor();
  }, 1000);
});

kurangPenaksir.addEventListener("click", async function () {
  // Ambil nomor sekarang
  const { data, error } = await db
    .from("nomor_antrian")
    .select("penaksir")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  // Tambahkan 1
  let nomorBaru = data.penaksir;

  if (nomorBaru <= 0) {
    nomorBaru = 0;
  } else {
    nomorBaru--;
  }

  // Simpan ke database
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ penaksir: nomorBaru })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  // Perbarui tampilan
  infoPenaksir.textContent = nomorBaru;

  ambilNomor();

  setInterval(() => {
    ambilNomor();
  }, 1000);
});

kurangKasir.addEventListener("click", async function () {
  // Ambil nomor sekarang
  const { data, error } = await db
    .from("nomor_antrian")
    .select("kasir")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  // Tambahkan 1
  let nomorBaru = data.kasir;

  if (nomorBaru <= 0) {
    nomorBaru = 0;
  } else {
    nomorBaru--;
  }

  // Simpan ke database
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ kasir: nomorBaru })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  // Perbarui tampilan
  infoKasir.textContent = nomorBaru;

  ambilNomor();

  setInterval(() => {
    ambilNomor();
  }, 1000);
});

reset.addEventListener("click", async function () {
  const { data, error } = await db
    .from("nomor_antrian")
    .select("kasir, penaksir")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  // Tambahkan 1
  const nomorBaru = 0;

  // Simpan ke database
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ kasir: nomorBaru, penaksir: nomorBaru })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  infoKasir.textContent = nomorBaru;
  infoPenaksir.textContent = nomorBaru;

  ambilNomor();

  setInterval(() => {
    ambilNomor();
  }, 1000);
});

const admin = document.querySelector("#beranda #pw input");
const buttonAdmin = document.querySelector("#beranda #pw");
const buttonAdminReal = document.querySelector("#beranda #pw button");

admin.style.opacity = "0";
buttonAdminReal.style.opacity = "0";

admin.addEventListener("focus", function () {
  admin.style.opacity = "1";
  buttonAdminReal.style.opacity = "1";
});

admin.addEventListener("blur", function () {
  admin.style.opacity = "0";
  buttonAdminReal.style.opacity = "0";
});

buttonAdmin.addEventListener("submit", function (e) {
  e.preventDefault();

  let konfirmasi = admin.value;

  if (konfirmasi === "548293") {
    reset.style.display = "block";
    tambahKasir.style.display = "block";
    kurangKasir.style.display = "block";
    tambahPenaksir.style.display = "block";
    kurangPenaksir.style.display = "block";
    buttonAdmin.style.display = "none";
  } else {
    reset.style.display = "none";
    tambahKasir.style.display = "none";
    kurangKasir.style.display = "none";
    tambahPenaksir.style.display = "none";
    kurangPenaksir.style.display = "none";
    buttonAdmin.style.display = "block";
  }

  ambilNomor();

  setInterval(() => {
    ambilNomor();
  }, 1000);
});
