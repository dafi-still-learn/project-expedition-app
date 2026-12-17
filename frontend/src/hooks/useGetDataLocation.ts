import { useEffect, useState } from "react";
import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";

type dataLocationProps = {
  id: number;
  nama_wilayah_mitra: string;
  alamat_mitra: string;
  tanggal_buat_mitra: Date;
  latitude_mitra: number;
  longitude_mitra: number;
  jumlah_karyawan_mitra: string;
  status_mitra: string;
};

export const useGetDataLocation = () => {
  const [dataLocation, setDataLocation] = useState<dataLocationProps[]>([]);
  const [loadingLocation, setLoadingLocation] = useState<boolean>(true);
  const { token } = useAuth();

  useEffect(() => {
    if (!token) {
      setLoadingLocation(false);

      return;
    }

    const fetchData = async () => {
      try {
        if (!token) return;

        const response = await baseURL.get("/mitra/all_data", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setDataLocation(response.data ?? []);
      } catch (_err) {
        console.log("terjadi error pada saat mengambil data location");
        setDataLocation([]);
      } finally {
        setLoadingLocation(false);
      }
    };

    fetchData();
  }, [token]);

  return {
    dataLocation,
    loadingLocation,
  };
};
