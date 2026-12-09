from pydantic import BaseModel, EmailStr, Field


class requestForgotPassword(BaseModel):
    email: EmailStr


class requestResetPassword(BaseModel):
    token: str
    new_password: str = Field(min_length=8, max_length=128)
