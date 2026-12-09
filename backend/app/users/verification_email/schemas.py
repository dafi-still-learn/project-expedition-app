from pydantic import BaseModel, EmailStr


class requestVerifyEmail(BaseModel):
    token: str


class requestResendVerification(BaseModel):
    email: EmailStr
