import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { resetPasswordApi } from "../api/AuthApi";

function ResetPasswordToken() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [tokenValid, setTokenValid] = useState<boolean>(true);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const navigate = useNavigate();

  // useEffect(() => {
  //   if (!token) {
  //     return;
  //   }
  // }, [token]);

  if (!token) {
    setTokenValid(false);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "Password tidak cocok." });
      return;
    }

    if (newPassword.length < 8) {
      setMessage({ type: "error", text: "Password minimal 8 karakter." });
      return;
    }

    setLoading(true);
    try {
      await resetPasswordApi(token || "", newPassword);
      setMessage({
        type: "success",
        text: "Password berhasil diubah! Silakan login dengan password baru Anda.",
      });
      setTimeout(() => navigate("/login"), 2000);
    } catch (err: any) {
      setMessage({
        type: "error",
        text:
          err.response?.data?.detail ||
          "Gagal mereset password. Token mungkin sudah kedaluwarsa.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!tokenValid) {
    return (
      <>
        <div
          id="Container-login"
          className="w-screen h-screen flex items-center justify-center"
        >
          <div
            className="bg-amber-400 p-20 grid place-content-center grid-cols-1 gap-5 rounded-4xl text-center"
            id="Form-login"
          >
            <h2>Token tidak valid</h2>
            <p>Link reset password tidak ditemukan atau sudah kedaluwarsa.</p>
            <button onClick={() => navigate("/lupa_password")}>
              Minta Link Baru
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div
        id="Container-login"
        className="w-screen h-screen flex items-center justify-center"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-amber-400 p-20 grid place-content-center grid-cols-1 gap-5 rounded-4xl"
          id="Form-login"
        >
          <h1>Reset Password</h1>

          {message && (
            <div
              style={{
                padding: "12px 16px",
                borderRadius: "6px",
                backgroundColor:
                  message.type === "success" ? "#dcfce7" : "#fee2e2",
                color: message.type === "success" ? "#166534" : "#991b1b",
                border: `1px solid ${
                  message.type === "success" ? "#bbf7d0" : "#fecaca"
                }`,
              }}
            >
              {message.text}
            </div>
          )}

          <label htmlFor="new_password" className="flex flex-col">
            Password Baru
            <input
              id="new_password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </label>

          <label htmlFor="confirm_password" className="flex flex-col">
            Konfirmasi Password
            <input
              id="confirm_password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Memproses..." : "Ubah Password"}
          </button>

          <div className="flex place-content-center gap-20">
            <button type="button" onClick={() => navigate("/login")}>
              kembali ke login
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default ResetPasswordToken;
