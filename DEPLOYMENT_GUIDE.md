# Deployment Guide for MindCare AI

This guide explains how to deploy MindCare AI to production using Docker and Cloud Providers (AWS/GCP/DigitalOcean).

## 1. Prerequisites
- A cloud VPS (e.g., EC2 Instance, DigitalOcean Droplet) with Ubuntu 22.04.
- Docker and Docker Compose installed on the server.
- A domain name pointing to the server's IP address.

## 2. Environment Variables
You must replace `.env.example` values with production secrets.
- `JWT_SECRET`: Generate a strong random 256-bit string.
- `DATABASE_URL`: If using a managed database (like AWS RDS), update this string. Otherwise, leave it for the Dockerized Postgres.
- `MONGO_URI`: Same as above, for MongoDB Atlas or local Docker.

## 3. Production Build
MindCare AI is fully containerized. To deploy:

1. Clone the repository on your server.
2. Build the production images:
   ```bash
   # Add production-specific Dockerfiles if needed, or simply run:
   docker-compose up -d --build
   ```

## 4. Reverse Proxy (Nginx)
Set up Nginx to act as a reverse proxy for your containers, terminating SSL.
1. Install Nginx and Certbot.
2. Route `api.mindcare.com` to `localhost:5000` (Node.js API).
3. Route `mindcare.com` to `localhost:3000` (Next.js App).
4. Run `certbot --nginx` to automatically provision free Let's Encrypt SSL certificates.

## 5. CI/CD Integration (GitHub Actions)
A standard deployment pipeline should:
1. Run Unit Tests (`npm test`).
2. Build Docker images.
3. Push images to a registry (Docker Hub / ECR).
4. SSH into the production server and run `docker-compose pull && docker-compose up -d`.
