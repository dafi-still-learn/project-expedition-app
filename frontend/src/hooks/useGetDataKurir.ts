import { useEffect, useState } from "react";
import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";

type dataKurirProps = {
  id: number;
  nama_kurir: string;
  jalur_kurir: string;
  daerah_kurir: string;
  status_kurir: string;
  nomor_hp_kurir: string;
  rating_kurir: string;
  alamat_kurir: string;
  waktu_registrasi_kurir: string;
};

export const useGetDataKurir = () => {
  const [dataKurir, setDataKurir] = useState<dataKurirProps[]>([]);
  const [loadingKurir, setLoadingKurir] = useState<boolean>(true);
  const { token } = useAuth();

  useEffect(() => {
    if (!token) {
      setLoadingKurir(false);

      return;
    }

    const fetchData = async () => {
      try {
        if (!token) return;

        const response = await baseURL.get("/kurir/all_data", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setDataKurir(response.data ?? []);
      } catch (_err) {
        console.log("terjadi error pada saat mengambil data location");
        setDataKurir([]);
      } finally {
        setLoadingKurir(false);
      }
    };

    fetchData();
  }, [token]);

  return {
    dataKurir,
    loadingKurir,
  };
};
