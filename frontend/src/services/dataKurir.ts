import baseURL from "../api/Axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { toast } from "react-toastify";

type CreateKurirProps = {
  name: string;
  jalur: string;
  daerah: string;
  status: string;
  nomorHP: string;
  alamat: string;
};

export const usePostDataKurir = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newKurir: CreateKurirProps) => {
      const response = await baseURL.post(
        "/kurir/input_kurir",
        {
          nama_kurir: newKurir.name,
          jalur_kurir: newKurir.jalur,
          daerah_kurir: newKurir.daerah,
          status_kurir: newKurir.status,
          nomor_hp_kurir: newKurir.nomorHP,
          alamat_kurir: newKurir.alamat,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        },
      );
      return response.data;
    },
    onSuccess: (data) => {
      if (data?.message?.includes(true)) {
        toast.warning("data sudah digunakan");
      } else {
        toast.success("Kurir berhasil ditambahkan!");
        queryClient.invalidateQueries({ queryKey: ["kurir"] });
      }
    },

    onError: (err) => {
      toast.error("Gagal: " + err.message);
    },
  });
};
