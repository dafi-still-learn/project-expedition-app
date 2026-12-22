import { useQuery } from "@tanstack/react-query";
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
  const { token } = useAuth();

  const {
    data: dataLocation = [],
    isLoading: loadingLocation,
    error,
  } = useQuery<dataLocationProps[]>({
    queryKey: ["location", token],
    queryFn: async () => {
      const response = await baseURL.get("/mitra/all_data", {
        headers: { Authorization: `Bearer ${token}` },
      });

      return response.data ?? [];
    },

    enabled: !!token,
  });

  return { dataLocation, loadingLocation, error };
};
