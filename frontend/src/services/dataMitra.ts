import baseURL from "../api/Axios";

export const postDataMitra = async (
  token: string,
  nameWilayah: string,
  alamatMitra: string,
  jumlahKaryawan: string,
  jumlahKendaraan: string,
  statusMitra: string,
  idWilayah: string,
) => {
  try {
    const response = await baseURL.post(
      "/packet/input_packet",
      {
        nama_wilayah_mitra: nameWilayah,
        alamat_mitra: alamatMitra,
        jumlah_karyawan_mitra: jumlahKaryawan,
        jumlah_kendarann_mitra: jumlahKendaraan,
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

    console.log("INI ISI RESPONSE DARI PENGIRIMNA PAKET", response);
    return response;
  } catch (err) {
    console.log("TERJADI ERROR KETIKA MENGIRIM DATA PAKET KE BACKEND", err);
  }
};
