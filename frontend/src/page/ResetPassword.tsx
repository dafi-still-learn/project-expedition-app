import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPasswordApi } from "../api/AuthApi";

function LupaPassword() {
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await forgotPasswordApi(email);
      setMessage({
        type: "success",
        text: "Jika email terdaftar, link reset password telah dikirim ke email Anda.",
      });
    } catch (err: any) {
      setMessage({
        type: "error",
        text: "Gagal mengirim email. Silakan coba lagi nanti.",
      });
    } finally {
      setLoading(false);
    }
  };

  function handleLogin() {
    navigate("/login");
  }

  return (
    <>
      <div
        id="Container-login"
        className="w-screen h-screen flex items-center justify-center"
      >
        <form
          action=""
          onSubmit={handleSubmit}
          className="bg-amber-400 p-20 grid place-content-center grid-cols-1 gap-5 rounded-4xl"
          id="Form-login"
        >
          <h1>Lupa Password</h1>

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

          <label htmlFor="email_user" className="flex flex-col">
            Email
            <input
              type="email"
              name="email_user"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Mengirim..." : "kirim"}
          </button>
          <div className="flex place-content-center gap-20">
            <button type="button" onClick={handleLogin}>
              sudah punya akun
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default LupaPassword;
