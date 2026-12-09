import os
import smtplib
from email.mime.text import MIMEText


def _send_via_resend(to: str, subject: str, html: str) -> bool:
    api_key = os.getenv("RESEND_API_KEY")
    if not api_key:
        return False

    try:
        import resend

        resend.api_key = api_key
        resend.Emails.send(
            {
                "from": os.getenv("EMAIL_FROM", "onboarding@resend.dev"),
                "to": [to],
                "subject": subject,
                "html": html,
            }
        )
        print(f"[email] Terkirim via Resend ke {to}")
        return True
    except Exception as e:
        print(f"[email] Resend gagal: {e}")
        return False


def _send_via_gmail(to: str, subject: str, html: str) -> bool:
    gmail_user = os.getenv("GMAIL_USER")
    gmail_app_password = os.getenv("GMAIL_APP_PASSWORD")

    if not gmail_user or not gmail_app_password:
        return False

    try:
        msg = MIMEText(html, "html")
        msg["Subject"] = subject
        msg["From"] = gmail_user
        msg["To"] = to

        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(gmail_user, gmail_app_password)
            server.send_message(msg)

        print(f"[email] Terkirim via Gmail SMTP ke {to}")
        return True
    except Exception as e:
        print(f"[email] Gmail SMTP gagal: {e}")
        return False


def send_email(to: str, subject: str, html: str) -> bool:
    """
    Urutan pengiriman:
    1. Resend (jika RESEND_API_KEY tersedia)
    2. Gmail SMTP (jika GMAIL_USER & GMAIL_APP_PASSWORD tersedia)
    """
    if _send_via_resend(to, subject, html):
        return True

    if _send_via_gmail(to, subject, html):
        return True

    print(
        "[email] Gagal mengirim email. "
        "Set RESEND_API_KEY atau GMAIL_USER + GMAIL_APP_PASSWORD di .env"
    )
    return False


def send_verification_email(email: str, token: str) -> bool:
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
    verify_url = f"{frontend_url}/verify-email?token={token}"

    html = f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Verifikasi Akun Anda</h2>
      <p>Terima kasih telah mendaftar di Expedition App.</p>
      <p>Klik tombol di bawah ini untuk memverifikasi akun Anda:</p>
      <p>
        <a href="{verify_url}"
           style="background:#2563eb;color:#fff;padding:12px 24px;
                  text-decoration:none;border-radius:6px;display:inline-block;">
          Verifikasi Email
        </a>
      </p>
      <p>Atau buka link berikut:</p>
      <p><a href="{verify_url}">{verify_url}</a></p>
      <p>Link ini berlaku selama 24 jam.</p>
      <p>Jika Anda tidak merasa mendaftar, abaikan email ini.</p>
    </div>
    """

    return send_email(email, "Verifikasi Akun Expedition App", html)


def send_password_reset_email(email: str, token: str) -> bool:
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
    reset_url = f"{frontend_url}/reset-password?token={token}"

    html = f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Reset Password</h2>
      <p>Kami menerima permintaan untuk mereset password akun Anda.</p>
      <p>Klik tombol di bawah ini untuk membuat password baru:</p>
      <p>
        <a href="{reset_url}"
           style="background:#dc2626;color:#fff;padding:12px 24px;
                  text-decoration:none;border-radius:6px;display:inline-block;">
          Reset Password
        </a>
      </p>
      <p>Atau buka link berikut:</p>
      <p><a href="{reset_url}">{reset_url}</a></p>
      <p>Link ini berlaku selama 30 menit dan hanya bisa digunakan sekali.</p>
      <p>Jika Anda tidak meminta reset password, abaikan email ini.</p>
    </div>
    """

    return send_email(email, "Reset Password Expedition App", html)
