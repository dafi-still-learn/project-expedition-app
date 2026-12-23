import baseURL from "../api/Axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { toast } from "react-toastify";

type CreateMitraProps = {
  nameWilayah: string;
  alamatMitra: string;
  jumlahKaryawan: string;
  statusMitra: string;
  idWilayah: string;
};

export const usePostDataMitra = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newMitra: CreateMitraProps) => {
      const response = await baseURL.post(
        "/mitra/input_mitra",
        {
          nama_wilayah_mitra: newMitra.nameWilayah,
          alamat_mitra: newMitra.alamatMitra,
          jumlah_karyawan_mitra: parseInt(newMitra.jumlahKaryawan, 10) || 0,
          status_mitra: newMitra.statusMitra,
          id_wilayah_mitra: newMitra.idWilayah,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        },
      );
      return response.data;
    },

    onSuccess: (data) => {
      if (data?.message?.includes(false)) {
        toast.warning("data sudah digunakan");
      } else {
        toast.success("Mitra berhasil ditambahkan");
        queryClient.invalidateQueries({ queryKey: ["mitra"] });
      }
    },

    onError: (err) => {
      toast.error("Gagal: " + err.message);
    },
  });
};
