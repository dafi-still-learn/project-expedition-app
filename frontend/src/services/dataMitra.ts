import baseURL from "../api/Axios";

export const postDataMitra = async (
  token: string,
  nameWilayah: string,
  alamatMitra: string,
  jumlahKaryawan: string,
  statusMitra: string,
  idWilayah: string,
) => {
  try {
    const response = await baseURL.post(
      "/mitra/input_mitra",
      {
        nama_wilayah_mitra: nameWilayah,
        alamat_mitra: alamatMitra,
        jumlah_karyawan_mitra: parseInt(jumlahKaryawan, 10) || 0,
        status_mitra: statusMitra,
        id_wilayah_mitra: idWilayah,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      },
    );

    console.log("INI ISI RESPONSE DARI PENGIRIMAN MITRA", response);
    return response;
  } catch (err) {
    console.log("TERJADI ERROR KETIKA MENGIRIM DATA MITRA KE BACKEND", err);
    throw err;
  }
};
