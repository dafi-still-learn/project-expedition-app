import { useQuery } from "@tanstack/react-query";
import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";

type dataPaketProps = {
  id: number;
  nama_paket: string;
  nama_pengirim: string;
  jenis_paket: string;
  jumlah_paket: number;
  asal_paket: string;
  tujuan_paket: string;
  berat_paket: number;
  jalur_pengiriman: string;
  jarak_paket: number;
  nomor_hp_pengirim: string;
  nomor_hp_penerima: string;
  tanggal_pengiriman: Date;
  tanggal_sampai: Date;
  harga_pengiriman: string;
};

export const useGetDataPaket = () => {
  const { token } = useAuth();

  const {
    data: dataPaket = [],
    isLoading: loadingPaket,
    error,
  } = useQuery<dataPaketProps[]>({
    queryKey: ["Paket", token],
    queryFn: async () => {
      const response = await baseURL.get("/packet/all", {
        headers: { Authorization: `Bearer ${token}` },
      });

      return response.data ?? [];
    },
    enabled: !!token,
  });

  console.log("isi dari data pkat", dataPaket);
  return { dataPaket, loadingPaket, error };
};
