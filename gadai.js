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
const tambahGaleri = document.querySelector(
  "#beranda #info .galeri .tombol .tambah",
);
const kurangGaleri = document.querySelector(
  "#beranda #info .galeri .tombol .kurang",
);
const reset = document.querySelector("#beranda .reset");

const infoKasir = document.querySelector("#beranda #info .kasir h1");
const infoPenaksir = document.querySelector("#beranda #info .penaksir h1");
const infoGaleri = document.querySelector("#beranda #info .galeri h1");

const resetModal = document.querySelector("#modalKonfirmasi");
const resetyes = resetModal.querySelector("#yesReset");
const resetno = resetModal.querySelector("#noReset");

// tampilkan data awal

const linkURL = "https://zjlbzmtcvxmzribjwyfa.supabase.co";
const KEY = "sb_publishable_ly5tE21Mnf921fO0Y4e4bw_nq87kaVg";

const db = supabase.createClient(linkURL, KEY);

async function ambilNomor() {
  const { data, error } = await db
    .from("nomor_antrian")
    .select("kasir, penaksir, galeri")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  infoKasir.textContent = data.kasir;
  infoPenaksir.textContent = data.penaksir;
  infoGaleri.textContent = data.galeri;
}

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

  berhentiInterval();
  mulaiInterval();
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

  berhentiInterval();
  mulaiInterval();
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

  berhentiInterval();
  mulaiInterval();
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

  berhentiInterval();
  mulaiInterval();
});

tambahGaleri.addEventListener("click", async function () {
  // Ambil nomor sekarang
  const { data, error } = await db
    .from("nomor_antrian")
    .select("galeri")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  // Tambahkan 1
  const nomorBaru = data.galeri + 1;

  // Simpan ke database
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ galeri: nomorBaru })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  // Perbarui tampilan
  infoGaleri.textContent = nomorBaru;

  berhentiInterval();
  mulaiInterval();
});

kurangGaleri.addEventListener("click", async function () {
  // Ambil nomor sekarang
  const { data, error } = await db
    .from("nomor_antrian")
    .select("galeri")
    .eq("id", 1)
    .single();

  if (error) {
    console.log(error);
    return;
  }

  // Tambahkan 1
  let nomorBaru = data.galeri;

  if (nomorBaru <= 0) {
    nomorBaru = 0;
  } else {
    nomorBaru--;
  }

  // Simpan ke database
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ galeri: nomorBaru })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  // Perbarui tampilan
  infoGaleri.textContent = nomorBaru;

  berhentiInterval();
  mulaiInterval();
});

reset.addEventListener("click", function () {
  resetModal.style.display = "flex";
});

resetyes.addEventListener("click", async function () {
  const { error: errorUpdate } = await db
    .from("nomor_antrian")
    .update({ kasir: 0, penaksir: 0, galeri: 0 })
    .eq("id", 1);

  if (errorUpdate) {
    console.log(errorUpdate);
    return;
  }

  infoKasir.textContent = 0;
  infoPenaksir.textContent = 0;
  infoGaleri.textContent = 0;

  resetModal.style.display = "none";

  berhentiInterval();
  mulaiInterval();
});

resetno.addEventListener("click", function () {
  resetModal.style.display = "none";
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
    tambahGaleri.style.display = "block";
    kurangGaleri.style.display = "block";
    buttonAdmin.style.display = "none";
  } else {
    reset.style.display = "none";
    tambahKasir.style.display = "none";
    kurangKasir.style.display = "none";
    tambahPenaksir.style.display = "none";
    kurangPenaksir.style.display = "none";
    tambahGaleri.style.display = "none";
    kurangGaleri.style.display = "none";
    buttonAdmin.style.display = "block";
  }

  berhentiInterval();
  mulaiInterval();
});

let intervalNomor;

function mulaiInterval() {
  if (intervalNomor) return;

  ambilNomor();
  intervalNomor = setInterval(() => {
    ambilNomor();
  }, 1000);
}

function berhentiInterval() {
  clearInterval(intervalNomor);
  intervalNomor = null;
}

mulaiInterval();
