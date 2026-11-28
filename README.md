# BaqLogistics

Plataforma web para la gestión logística, monitoreo de flotas y alertas de arroyos en Barranquilla, desarrollada con **Next.js** y **TypeScript**.

## Tecnologías utilizadas

* **Frontend:** Next.js, React, TypeScript
* **Infraestructura Cloud (AWS):** Amazon S3, EC2, Application Load Balancer (ALB) y Auto Scaling Group (ASG)
* **CI/CD:** GitHub Actions

## Ejecución en entorno local

1. Clona el repositorio y entra a la carpeta:

       git clone https://github.com/Jhostin-Brad/baqlogistics.git
       cd baqlogistics

2. Instala las dependencias y ejecuta el proyecto:

       npm install
       npm run dev

3. Abre `http://localhost:3000` en tu navegador.

## Arquitectura e Integración Continua (CI/CD)

El proyecto cuenta con un pipeline automatizado en `.github/workflows/deploy.yml` que se ejecuta ante cada `push` sobre la rama `main`:

1. **Construcción:** Instala dependencias mediante `npm ci` y genera el compilado de producción con `npm run build`.
2. **Autenticación segura:** Se conecta a AWS mediante credenciales temporales almacenadas en *Repository Secrets* (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` y `AWS_SESSION_TOKEN`).
3. **Despliegue de activos en S3:** Sincroniza automáticamente los recursos estáticos (`public/` y `.next/static/`) hacia el bucket configurado en Amazon S3 (`S3_BUCKET_NAME`).

> **Nota técnica sobre el entorno AWS Academy:** La arquitectura en la nube incluye el diseño de Balanceador de Carga (ALB), Target Group, Launch Template y Auto Scaling Group (ASG). Debido a las políticas de control de servicios (*Service Control Policies*) del laboratorio académico que restringen operaciones como `autoscaling:StartInstanceRefresh`, el flujo continuo prioriza la entrega verificable de artefactos hacia Amazon S3.

## Autor

* **Jhostin Ortiz** — Estudiante de Ingeniería de Sistemas.