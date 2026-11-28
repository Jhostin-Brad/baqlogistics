# Arquitectura del Sistema - BaqLogistics

- **Frontend:** Next.js, React y TypeScript.
- **Almacenamiento de activos:** Amazon S3 (`_next/static` y `public`).
- **Red y balanceo:** VPC en `us-east-1`, Application Load Balancer (ALB), Target Group y Auto Scaling Group (ASG).
- **Despliegue continuo (CI/CD):** GitHub Actions automatizado en `main`.
