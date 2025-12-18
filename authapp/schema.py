import strawberry
from google.oauth2 import id_token
from google.auth.transport import requests
from .models import SessionToken
from django.utils import timezone
from datetime import timedelta
import secrets

GOOGLE_CLIENT_ID = "631726846118-vhkn8nqemlkbg3v0s2op572f8aaqp2mo.apps.googleusercontent.com"


@strawberry.type
class LoginResponse:
    token: str
    user_id: str
    expires_at: str


@strawberry.type
class AuthMutation:
    @strawberry.mutation
    def login_with_google(self, id_token_str: str) -> LoginResponse:
        try:
            info = id_token.verify_oauth2_token(
                id_token_str,
                requests.Request(),
                GOOGLE_CLIENT_ID
            )

            google_user_id = info["sub"]

            # create session token
            token = secrets.token_hex(32)
            expires_at = timezone.now() + timedelta(hours=24)

            session = SessionToken.objects.create(
                user_id=google_user_id,
                token=token,
                expires_at=expires_at,
            )

            return LoginResponse(
                token=session.token,
                user_id=session.user_id,
                expires_at=session.expires_at.isoformat()
            )

        except Exception as e:
            print("GOOGLE TOKEN ERROR:", e)
            raise Exception("invalid google token")
