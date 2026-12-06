import baseURL from "../api/Axios";

export const postDataKurir = async (
  token: string,
  name: string,
  jalur: string,
  daerah: string,
  status: string,
  nomorHP: string,
  alamat: string,
) => {
  try {
    const response = await baseURL.post(
      "/kurir/input_kurir",
      {
        nama_kurir: name,
        jalur_kurir: jalur,
        daerah_kurir: daerah,
        status_kurir: status,
        nomor_hp_kurir: nomorHP,
        alamat_kurir: alamat,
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
