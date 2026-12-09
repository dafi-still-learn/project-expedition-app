import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { verifyEmailApi } from "../api/AuthApi";

export const verifyEmail = (): React.JSX.Element => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("token verifikasi tidak ditemukan");
      return;
    }

    verifyEmailApi(token)
      .then((res) => {
        setStatus("success");
        setMessage(res.data.message || "Email berhasil diverifikasi!");
      })
      .catch((err) => {
        setStatus("error");
        setMessage(err.response?.data?.detail || "Verifikasi gagal~");
      });
  }, [token]);

  return (
    <>
      <div>
        {status === "loading" && <h2>Memproses verifikasi email...</h2>}
        {status === "success" && (
          <div>
            <h2>{message}</h2>
            <button onClick={() => navigate("/login")}>ke halaman login</button>
          </div>
        )}

        {status === "error" && (
          <div>
            <h2>{message}</h2>
            <button onClick={() => navigate("/login")}>kembali ke login</button>
          </div>
        )}
      </div>
    </>
  );
};
