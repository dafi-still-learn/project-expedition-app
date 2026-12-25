// import { useState } from "react";

import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { LoginOperator } from "../api/AuthApi";
import { useAuth } from "../auth/AuthContext";
import { useCheckProfil } from "../services/dataProfil";

function Login() {
  const { mutate: checkProfil, isPending } = useCheckProfil();

  const { token, role, login } = useAuth();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();
  const hasNavigate = useRef(false);

  useEffect(() => {
    if (token && role && !hasNavigate.current) {
      hasNavigate.current = true;
      navigate("/dashboard", { replace: true });
    }
  }, [token, role, navigate]);

  const handleLogin = async () => {
    if (username == "" || password == "") {
      console.log("isi dengan benar");
      return;
    }
    try {
      const result = await LoginOperator(username, password);

      console.log("role dari user ", result?.data.role_user);
      console.log("isi dari user id", result?.data.user_id);
      console.log("isi dari token access", result?.data.access_token);

      if (result?.status === 200) {
        // Gunakan role_user langsung dari response backend
        const userRole = result?.data.role_user;
        const userId = result?.data.user_id;
        const accessToken = result?.data.access_token;

        const user_ids = userId !== null ? Number(userId) : null;

        // Set common localStorage values
        localStorage.setItem("username", username);
        localStorage.setItem("userId", userId);
        localStorage.setItem("emailUser", result.data?.email_user);

        // Check profil
        if (user_ids !== null) {
          checkProfil(user_ids, {
            onSuccess: (data) => {
              if (data?.success === true) {
                localStorage.setItem("email_user", data?.email_user);
                localStorage.setItem("nama_user", data?.nama_user);
                localStorage.setItem("nama_panggilan", data?.nama_panggilan);
                localStorage.setItem(
                  "tanggal_lahir_user",
                  data?.tanggal_lahir_user,
                );
                localStorage.setItem("nomor_hp_user", data?.nomor_hp_user);
                localStorage.setItem("alamat_sekarang", data?.alamat_sekarang);
                localStorage.setItem("penempatan", data?.penempatan);
                localStorage.setItem(
                  "jabatan_sekarang",
                  data?.jabatan_sekarang,
                );
                console.log("user sudah memiliki profil");
              } else {
                // Profil belum lengkap
                localStorage.setItem("profilComplete", "true");
              }

              // Update context dengan token DAN role langsung (sinkron)
              // agar ProtectedRoute/RoleRoute tidak redirect balik ke /login
              login(accessToken, userRole);

              // Navigate ke dashboard - context akan ter-update di background
              navigate("/dashboard", { replace: true });
            },
          });
        }

        // Save profil data if exists
      }
    } catch (err) {
      console.log("terjadi error", err);
    }
  };

  function handleRegister() {
    navigate("/register");
  }
  function handleForget() {
    navigate("/lupa_password");
  }

  return (
    <>
      <div id="Container-login" className="w-screen h-screen">
        <form
          action=""
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="bg-amber-400 p-20 grid place-content-center grid-cols-1 gap-5 rounded-4xl"
          id="Form-login"
        >
          <h1>Selamat Datang,nikmati berbagai fitur</h1>
          <label htmlFor="username_user" className="flex flex-col">
            Username
            <input
              type="username"
              name="username_user"
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label htmlFor="password_user" className="flex flex-col">
            Password
            <input
              type="password"
              name="password_user"
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button type="submit">masuk</button>
          <div className="flex place-content-center gap-20">
            <button onClick={handleRegister}>daftar</button>
            <button onClick={handleForget}>lupa password</button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;
