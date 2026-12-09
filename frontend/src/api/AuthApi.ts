import baseURL from "./Axios";

// MERESPON DATA DARI BACKEND UNTUK LOGIN DAN REGISTER
export const LoginOperator = async (username: string, password: string) => {
  try {
    const response = await baseURL.post(
      "/auth/login",
      {
        username: username,
        password: password,
      },
      {
        withCredentials: true,
      },
    );
    return response;
  } catch (err) {
    console.log("terjadi eror", err);
  }
};

export const RegisterOperator = async (
  email: string,
  username: string,
  password: string,
) => {
  try {
    const response = await baseURL.post(
      "/auth/register",
      {
        email: email,
        username: username,
        password: password,
        role: "OPERATOR",
      },
      {
        withCredentials: true,
      },
    );
    return response;
  } catch (err) {
    console.log("terjadi error pada", err);
  }
};

export const validateRole = async (token: string) => {
  try {
    const response = await baseURL.post(
      "/auth/verify_role",
      {
        token,
      },
      {
        withCredentials: true,
      },
    );

    return response;
  } catch (err) {
    console.log("terjadi error pada pengiriman axios validateRole", err);
  }
};

export const getAccessTokenRefresh = async () => {
  // INI SUDAH AMAN DAN SUDAH MENGEMBALIKAN TOKEN SEBENARNYA

  try {
    const response = await baseURL.post("/auth/refresh_token", {
      withCredentials: true,
    });

    console.log(
      "ini isi dari response get access token refresh",
      response.data.access_token,
    );

    return response.data.access_token;
  } catch (err) {
    console.log(
      "terjadi error pada saat refresh halaman dan backend tidak dapat menyampaikan data ke frontend",
      err,
    );
  }
};

export const verifyEmailApi = async (token: string) => {
  return await baseURL.post("/auth/verify-email", { token });
};

export const forgotPasswordApi = async (email: string) => {
  return await baseURL.post("/auth/forgot-password", { email });
};

export const resetPasswordApi = async (token: string, newPassword: string) => {
  return await baseURL.post("/auth/reset-password", {
    token: token,
    new_password: newPassword,
  });
};
