# BaqLogistics

Plataforma web SaaS diseñada para la gestión logística, el monitoreo operativo de flotas de transporte y la emisión de alertas tempranas frente a arroyos urbanos en Barranquilla, Colombia.

## Tecnologías utilizadas

* **Frontend:** Next.js, React, TypeScript
* **Infraestructura Cloud (AWS Academy):** Amazon S3, EC2, VPC, Application Load Balancer (ALB), Target Group y Auto Scaling Group (ASG)
* **CI/CD y Control de Versiones:** Git, GitHub y GitHub Actions

## Instrucciones de instalación, ejecución, compilación y despliegue

### 1. Instalación en entorno local
Clona el repositorio e instala las dependencias definidas en `package-lock.json`:

    git clone https://github.com/Jhostin-Brad/baqlogistics.git
    cd baqlogistics
    npm install

### 2. Ejecución en modo desarrollo
Inicia el servidor local de Next.js:

    npm run dev

Abre `http://localhost:3000` en tu navegador para visualizar la aplicación.

### 3. Compilación de producción
Genera los artefactos optimizados de producción en el directorio `.next/`:

    npm run build

### 4. Despliegue continuo (CI/CD)
El proyecto cuenta con un flujo automatizado en `.github/workflows/deploy.yml` que se ejecuta ante cada integración en la rama principal:

1. Instala dependencias de forma determinista mediante `npm ci`.
2. Compila la aplicación con `npm run build`.
3. Se autentica de forma segura en AWS mediante *Repository Secrets* (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` y `AWS_SESSION_TOKEN`).
4. Sincroniza los activos estáticos compilados (`public/` y `.next/static/`) hacia el bucket de Amazon S3 (`S3_BUCKET_NAME`).

> **Nota técnica sobre AWS Academy:** La arquitectura en la nube contempla VPC multi-zona (`us-east-1a` y `us-east-1b`), Application Load Balancer (`baqlogistics-alb`), Target Group (`baqlogistics-tg`) y Launch Template (`baqlogistics-lt`). Debido a las políticas organizacionales (*Service Control Policies*) del laboratorio estudiantil que restringen `autoscaling:StartInstanceRefresh`, el flujo continuo prioriza la sincronización verificable de compilados hacia Amazon S3.

## Recursos de apoyo y enlaces de interés

* **Repositorio oficial en GitHub:** https://github.com/Jhostin-Brad/baqlogistics
* **Documentación oficial de Next.js:** https://nextjs.org/docs
* **Documentación de TypeScript:** https://www.typescriptlang.org/docs/
* **Documentación de GitHub Actions:** https://docs.github.com/en/actions
* **Guía de usuario de Amazon S3 (AWS):** https://docs.aws.amazon.com/s3/
* **Guía de Amazon EC2 y Balanceadores de Carga (AWS):** https://docs.aws.amazon.com/ec2/

## Autores

* **Jhostin Ortiz** — Estudiante de Ingeniería de Sistemas, Universidad de la Costa (CUC).