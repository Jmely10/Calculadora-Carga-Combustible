import os
from pathlib import Path
from django.core.exceptions import ImproperlyConfigured
BASE_DIR=Path(__file__).resolve().parent
DEBUG=os.getenv("CF_DEV")=="1"
SECRET_KEY=os.environ.get("CF_SECRET_KEY","")
if len(SECRET_KEY)<50:
    raise ImproperlyConfigured("Define CF_SECRET_KEY con al menos 50 caracteres aleatorios.")
ALLOWED_HOSTS=os.getenv("CF_HOSTS","localhost,127.0.0.1").split(",")
ROOT_URLCONF="core.views"
WSGI_APPLICATION="wsgi.application"
INSTALLED_APPS=["django.contrib.admin","django.contrib.auth","django.contrib.contenttypes","django.contrib.sessions","django.contrib.messages","django.contrib.staticfiles","axes","core"]
MIDDLEWARE=["django.middleware.security.SecurityMiddleware","whitenoise.middleware.WhiteNoiseMiddleware","django.contrib.sessions.middleware.SessionMiddleware","django.middleware.common.CommonMiddleware","django.middleware.csrf.CsrfViewMiddleware","django.contrib.auth.middleware.AuthenticationMiddleware","django.contrib.messages.middleware.MessageMiddleware","django.middleware.clickjacking.XFrameOptionsMiddleware","core.views.SecurityHeaders","axes.middleware.AxesMiddleware"]
TEMPLATES=[{"BACKEND":"django.template.backends.django.DjangoTemplates","APP_DIRS":True,"DIRS":[BASE_DIR/"templates"],"OPTIONS":{"context_processors":["django.template.context_processors.request","django.contrib.auth.context_processors.auth","django.contrib.messages.context_processors.messages"]}}]
if os.getenv("POSTGRES_HOST"):
    DATABASES={"default":{"ENGINE":"django.db.backends.postgresql","NAME":os.environ["POSTGRES_DB"],"USER":os.environ["POSTGRES_USER"],"PASSWORD":os.environ["POSTGRES_PASSWORD"],"HOST":os.environ["POSTGRES_HOST"],"PORT":os.getenv("POSTGRES_PORT","5432")}}
elif DEBUG:
    DATABASES={"default":{"ENGINE":"django.db.backends.sqlite3","NAME":BASE_DIR/"db.sqlite3"}}
else:
    raise ImproperlyConfigured("Producción requiere PostgreSQL.")
AUTHENTICATION_BACKENDS=["axes.backends.AxesStandaloneBackend","django.contrib.auth.backends.ModelBackend"]
AXES_FAILURE_LIMIT=5
AXES_COOLOFF_TIME=1
AXES_LOCKOUT_PARAMETERS=["username"]
AXES_RESET_ON_SUCCESS=True
AUTH_PASSWORD_VALIDATORS=[{"NAME":"django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},{"NAME":"django.contrib.auth.password_validation.MinimumLengthValidator","OPTIONS":{"min_length":12}},{"NAME":"django.contrib.auth.password_validation.CommonPasswordValidator"},{"NAME":"django.contrib.auth.password_validation.NumericPasswordValidator"}]
PASSWORD_HASHERS=["django.contrib.auth.hashers.Argon2PasswordHasher","django.contrib.auth.hashers.PBKDF2PasswordHasher"]
LANGUAGE_CODE="es-cl"
TIME_ZONE="America/Santiago"
USE_TZ=True
STATIC_URL="/static/"
STATIC_ROOT=BASE_DIR/"staticfiles"
DEFAULT_AUTO_FIELD="django.db.models.BigAutoField"
LOGIN_URL="/login/"
LOGIN_REDIRECT_URL="/"
LOGOUT_REDIRECT_URL="/login/"
SESSION_COOKIE_HTTPONLY=True
SESSION_COOKIE_SECURE=not DEBUG
CSRF_COOKIE_SECURE=not DEBUG
CSRF_COOKIE_HTTPONLY=True
SESSION_COOKIE_SAMESITE="Lax"
CSRF_COOKIE_SAMESITE="Lax"
SESSION_COOKIE_AGE=3600
SESSION_SAVE_EVERY_REQUEST=True
SESSION_EXPIRE_AT_BROWSER_CLOSE=True
SECURE_SSL_REDIRECT=not DEBUG
SECURE_HSTS_SECONDS=0 if DEBUG else 31536000
SECURE_CONTENT_TYPE_NOSNIFF=True
SECURE_REFERRER_POLICY="same-origin"
X_FRAME_OPTIONS="DENY"
DATA_UPLOAD_MAX_MEMORY_SIZE=1000000
FILE_UPLOAD_MAX_MEMORY_SIZE=1000000
if os.getenv("CF_TRUST_PROXY")=="1":
    SECURE_PROXY_SSL_HEADER=("HTTP_X_FORWARDED_PROTO","https")
