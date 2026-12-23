import baseURL from "../api/Axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { toast } from "react-toastify";

type CreatePaketProps = {
  name: string;
  pengirim: string;
  jenis: string;
  jumlah: number;
  asal: string;
  tujuan: string;
  berat: number;
  jalur: string;
  jarak: number;
  nomorHpPengiriman: string;
  nomorHpPenerima: string;
  tanggalPengirimanD: string;
  tanggalSampaiD: string;
  hargaPengirimanD: string;
};

export const usePostDataPaket = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newPaket: CreatePaketProps) => {
      const response = await baseURL.post(
        "/packet/input_packet",
        {
          nama_paket: newPaket.name,
          nama_pengirim: newPaket.pengirim,
          jenis_paket: newPaket.jenis,
          jumlah_paket: newPaket.jumlah,
          asal_paket: newPaket.asal,
          tujuan_paket: newPaket.tujuan,
          berat_paket: newPaket.berat,
          jalur_pengiriman: newPaket.jalur,
          jarak_paket: newPaket.jarak,
          nomor_hp_pengirim: newPaket.nomorHpPengiriman,
          nomor_hp_penerima: newPaket.nomorHpPenerima,
          tanggal_pengiriman: newPaket.tanggalPengirimanD ?? "",
          tanggal_sampai: newPaket.tanggalSampaiD ?? "",
          harga_pengiriman: newPaket.hargaPengirimanD ?? "",
          status: "diproses",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        },
      );
      return response.data;
    },

    onSuccess: (data) => {
      // Backend mengembalikan 200 tapi flag success false (mis. duplikat)
      if (data?.success === false) {
        const msg = data?.message || "Gagal menambahkan paket";
        if (msg.toLowerCase().includes("sudah digunakan")) {
          toast.warning("⚠️ " + msg);
        } else {
          toast.error("❌ " + msg);
        }
        return;
      }

      toast.success("✅ Paket berhasil ditambahkan!");
      queryClient.invalidateQueries({ queryKey: ["paket"] });
    },

    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ??
        err.message ??
        "Gagal menambahkan paket";
      toast.error("❌ " + msg);
    },
  });
};
