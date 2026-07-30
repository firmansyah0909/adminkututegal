import Papa from "papaparse";

const PENDUDUK_CSV =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRiOk_7w7pokMVckFvb-TbqvV4-KWAAjAUbfmRoUXi36miDsmYXxg-6ctI9KHoRgjZOcwsu_ByOrbac/pub?gid=0&single=true&output=csv";

const FOTO_KK_CSV =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRiOk_7w7pokMVckFvb-TbqvV4-KWAAjAUbfmRoUXi36miDsmYXxg-6ctI9KHoRgjZOcwsu_ByOrbac/pub?gid=64718768&single=true&output=csv";

function readCSV(url: string): Promise<any[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(url, {
      download: true,
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) =>
        header.replace(/^\uFEFF/, "").trim(),
      complete: (results) => {
        resolve(results.data as any[]);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
}

export async function loadPenduduk(): Promise<any[]> {
  return await readCSV(PENDUDUK_CSV);
}

export async function loadFotoKK(): Promise<any[]> {
  return await readCSV(FOTO_KK_CSV);
}