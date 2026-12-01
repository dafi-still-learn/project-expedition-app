import React, { useState } from "react";
import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";
import { C } from "@boxicons/react";

// BAGIAN UNTUK BERTUGAS UNTUK AUTHENTICATION, VERIFICATION EMAIL, AKUN, PASSWORD
export const PrivacySecurity = (): React.JSX.Element => {
  const [email, setEmail] = useState<string>("");
  const { token } = useAuth();

  const handleVerifikasiEmail = async () => {
    const reponse = await baseURL.get(
      `/settings/privacy&security/email?email=${email}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    console.log(reponse);
  };

  const changePassword = async () => {
    const response = await baseURL.get(
      `/privacy&security/change_password?email=${email}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    console.log(response);
  };

  return (
    <>
      <div className="w-full h-full row-span-9 grid gap-3">
        <div>
          <h1>verifikasi akun</h1>
          <h1>masukkan email sekarang: </h1>
          <form action="" onSubmit={handleVerifikasiEmail}>
            <input type="text" onChange={(e) => setEmail(e.target.value)} />
            <button type="submit">kirim</button>
          </form>
        </div>

        <div>
          <h1>ganti password</h1>
          <h1>masukkan email sekarang: </h1>
          <form action="" onSubmit={changePassword}>
            <input type="text" />
            <button type="submit">kirim</button>
          </form>
        </div>
      </div>
    </>
  );
};
