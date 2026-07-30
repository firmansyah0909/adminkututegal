import { loadPenduduk, loadFotoKK } from "../imports/spreadsheet";

export interface Resident {
  id: string;
  nama: string;
  nik: string;
  nomorKK: string;
  rt: string;
  rw: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  generasi: string;
  pendidikan: string;
  statusKeluarga: string;
  mobilitas: string;
  disabilitas: string;
  statusRumah: string;
  tempatLahir: string;
  tanggalLahir: string;
  kelahiran: string;
  kematian: string;
  agama: string;
  pekerjaan: string;
  statusPerkawinan: string;
  fotoKK?: string;
}

export async function getResidents(): Promise<Resident[]> {
  const penduduk = await loadPenduduk();
  const foto = await loadFotoKK();
console.log("Foto pertama:", foto[0]);
console.log("Keys:", Object.keys(foto[0]));
  // Mapping No KK -> Link Foto
  const fotoMap = new Map<string, string>();

  foto.forEach((item: any) => {
    const noKK = String(item["No KK"] || "").trim();
    const fotoKK = String(item["Foto KK"] || "").trim();

    if (noKK) {
      fotoMap.set(noKK, fotoKK);
    }
  });

  const daftarKK = penduduk.map((item: any) =>
  String(item["No KK"] || "").trim()
);

console.log("Total baris:", daftarKK.length);
console.log("KK unik:", new Set(daftarKK).size);
  return penduduk.map((item: any, index: number) => {
    const kelahiran = String(item["Kelahiran"] || "").trim();

    let tempatLahir = "";
    let tanggalLahir = "";

    if (kelahiran.includes(",")) {
      const [tempat, tanggal] = kelahiran.split(",");

      tempatLahir = tempat.trim();
      tanggalLahir = tanggal.trim();
    } else {
      tempatLahir = kelahiran;
    }

const nomorKK = String(item["No KK"] || "").trim();

console.log(
  "No KK:",
  nomorKK,
  "Panjang:",
  nomorKK.length,
  "Asli:",
  JSON.stringify(nomorKK)
);

    return {
      id: String(index + 1),

      nama: String(item["Nama"] || "").trim(),

      nik: String(item["NIK"] || "").trim(),

      nomorKK,

      rt: String(item["RT"] || "").padStart(2, "0"),

      rw: String(item["Rw"] || "").padStart(2, "0"),

      jenisKelamin:
        String(item["Jenis Kelamin"] || "")
          .toLowerCase()
          .includes("perempuan")
          ? "Perempuan"
          : "Laki-laki",

      generasi: String(item["Generasi"] || "").trim(),

      statusKeluarga: String(item["Status Keluarga"] || "").trim(),

      pendidikan: String(item["Pendidikan"] || "").trim(),

      mobilitas: String(item["Mobilitas"] || "").trim(),

      disabilitas: String(item["Disabilitas"] || "").trim(),

      statusRumah: String(item["Status Rumah"] || "").trim(),

      tempatLahir,

      tanggalLahir,

      kelahiran,

      kematian: String(item["Kematian"] || "").trim(),

      agama: String(item["Agama"] || "").trim(),

      pekerjaan: String(item["Pekerjaan"] || "").trim(),

      statusPerkawinan: String(item["Status Perkawinan"] || "").trim(),

      // Ambil link foto dari sheet FOTO_KK
      fotoKK: fotoMap.get(nomorKK) || "",
    };
  });
}