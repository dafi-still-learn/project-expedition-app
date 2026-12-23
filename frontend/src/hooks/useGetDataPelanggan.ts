import { useQuery } from "@tanstack/react-query";
import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";

export type Pelanggan = {
  id?: number | string;
  nama_pelanggan?: string;
  nomor_hp?: string;
  nama_paket?: string;
  asal_pengiriman?: string;
  tujuan_pengiriman?: string;
  jumlah_paket?: number | string;
  harga_paket?: string;
};
// DIGUNKAN UNTUK MENGAMBIL DATA PELANGGAN DARI BACKEND DAN DITAMPILAKAN DI FRONTEND
export const useGetDataPelanggan = () => {
  const { token } = useAuth();

  const {
    data: dataPelanggan = [],
    isLoading: loadingPelanggan,
    error,
  } = useQuery<Pelanggan[]>({
    queryKey: ["Pelanggan", token],
    queryFn: async () => {
      const response = await baseURL.get("/customers/all", {
        headers: { Authorization: `Bearer ${token}` },
      });

      return response.data ?? [];
    },

    enabled: !!token,
  });

  return { dataPelanggan, loadingPelanggan, error };
};
