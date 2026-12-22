import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";
import { useQuery } from "@tanstack/react-query";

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
  const { token } = useAuth();

  const {
    data: dataKurir = [],
    isLoading: loadingKurir,
    error,
  } = useQuery<dataKurirProps[]>({
    queryKey: ["kurir", token],
    queryFn: async () => {
      const response = await baseURL.get("/kurir/all_data", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data ?? [];
    },
    enabled: !!token,
  });

  return { dataKurir, loadingKurir, error };
};
