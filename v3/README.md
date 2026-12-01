# CargaFuego 3.0 — preproducción
El HTML público 2.0 permanece en la raíz. La app 3.0 necesita un servidor; GitHub Pages no ejecuta Django ni protege datos. No publicar la carpeta v3 como sitio estático para uso real.

## Prueba local
Requiere Python 3.12+ y Node 22+ en PATH.
Desde v3: crear un entorno virtual, instalar pip install -r requirements.txt, configurar CF_DEV=1 y CF_SECRET_KEY (generar con python -c "import secrets; print(secrets.token_urlsafe(64))"). No guardar la clave en Git.
Ejecutar python manage.py migrate, python manage.py createsuperuser y python manage.py runserver. Abrir http://127.0.0.1:8000. En /admin/ el superusuario crea usuarios, configura grupo Pro, desactiva cuentas y restablece contraseñas. No conceder is_superuser a usuarios comunes. Compartir contraseñas iniciales por canal seguro y exigir cambio operativo.
La cuenta Básica no necesita grupo. Pro permite ambos tipos. Los informes históricos propios se mantienen accesibles tras bajar el privilegio; no se permiten nuevos Pro. La eliminación de cuentas con informes está protegida; desactivar en lugar de eliminar. No hay registro público.

## Producción
CF_DEV sin definir; CF_SECRET_KEY aleatoria; CF_HOSTS dominio exacto; POSTGRES_HOST, POSTGRES_DB, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_PORT. Usar PostgreSQL privado, backups cifrados, acceso restringido, TLS, proxy que limite solicitudes y tamaño de cuerpo, aplicación en usuario no root, firewall y monitoreo. CF_TRUST_PROXY=1 solo si el proxy confiable sobrescribe X-Forwarded-Proto y bloquea acceso directo a gunicorn.
Ejecutar migrate, collectstatic --noinput y check --deploy; ejecutar gunicorn --bind 127.0.0.1:8000 wsgi:application tras proxy TLS local. No usar runserver en producción. Revisar dependencias y fijar lockfile, MFA de administrador, límites por IP en proxy, pruebas de penetración, recuperación, política de privacidad, retención y eliminación de datos. No se declara certificación ASVS.
Los informes se guardan como instantánea HTML regenerada desde datos validados en el servidor, con folio, cuenta y versión. Guardar PDF desde navegador; no se almacena el binario PDF. No se importan borradores del navegador automáticamente.

## Normativa
Se conserva motor 2.0 de NCh1916, NCh1993, NCh1914 y OGUC; requiere validar fuentes, tablas y resultados con especialista y copias oficiales. DS 43 MINSAL, arts. 2 y 3, inventario de clases/divisiones NCh382:2013, HDS, ONU, kg y ubicación. Catálogo de ejemplos no exhaustivo, sin asignar clase por nombre comercial. Revisar exclusiones, compatibilidad y autorización sanitaria; no se calculan límites ni se certifica cumplimiento. Registrar masa combustible una sola vez en el cálculo NCh1916. No confundir clase de peligro con categoría Dc.
Referencias: https://owasp.org/projects/ASVS ; https://docs.djangoproject.com/en/5.2/howto/deployment/checklist/ ; https://www.bcn.cl/leychile/navegar?idNorma=1088802
