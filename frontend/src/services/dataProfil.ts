import baseURL from "../api/Axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { toast } from "react-toastify";

type CreateProfilProps = {
  user_id: number;
  email_user: string;
  nama_user: string;
  nama_panggilan: string;
  tanggal_lahir_user: string;
  nomor_hp_user: string;
  alamat_sekarang: string;
  penempatan: string;
  jabatan_sekarang: string;
};

type EditProfilProps = {
  user_id: number;
  email_user: string;
  nama_user: string;
  nama_panggilan: string;
  tanggal_lahir_user: string;
  nomor_hp_user: string;
  alamat_sekarang: string;
  penempatan: string;
  jabatan_sekarang: string;
};

export const usePostDataProfil = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newProfil: CreateProfilProps) => {
      const response = await baseURL.post(
        "/profil/input_profil",
        {
          user_id: newProfil.user_id,
          email_user: newProfil.email_user,
          nama_user: newProfil.nama_user,
          nama_panggilan: newProfil.nama_panggilan,
          tanggal_lahir_user: newProfil.tanggal_lahir_user,
          nomor_hp_user: newProfil.nomor_hp_user,
          alamat_sekarang: newProfil.alamat_sekarang,
          penempatan: newProfil.penempatan,
          jabatan_sekarang: newProfil.jabatan_sekarang,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        },
      );
      return response.data;
    },

    onSuccess: () => {
      toast.success("Profil berhasil ditambahkan");
      queryClient.invalidateQueries({ queryKey: ["profil"] });
    },
  });
};

export const usePutDataProfil = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (editProfil: EditProfilProps) => {
      const response = await baseURL.put(
        "/profil/edit_profil",
        {
          user_id: editProfil.user_id,
          email_user: editProfil.email_user,
          nama_user: editProfil.nama_user,
          nama_panggilan: editProfil.nama_panggilan,
          tanggal_lahir_user: editProfil.tanggal_lahir_user,
          nomor_hp_user: editProfil.nomor_hp_user,
          alamat_sekarang: editProfil.alamat_sekarang,
          penempatan: editProfil.penempatan,
          jabatan_sekarang: editProfil.jabatan_sekarang,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        },
      );
      return response.data;
    },

    onSuccess: () => {
      toast.success("Profil berhasil diedit");
      queryClient.invalidateQueries({ queryKey: ["edit_profl"] });
    },
  });
};

export const useCheckProfil = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (user_id: number) => {
      const response = await baseURL.post(
        "/profil/check_profil",
        {
          user_id: user_id,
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
        toast.warning("Data profil belum ada");
      } else {
        toast.success("Profil sudah tersedia");
        queryClient.invalidateQueries({ queryKey: ["check_profil"] });
      }
    },
  });
};
