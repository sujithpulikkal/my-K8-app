# My 3-Tier Kubernetes App

A simple **3-tier application** deployed on Kubernetes, consisting of:

- **Frontend**: React app served via Nginx
- **Backend**: Node.js + Express API
- **Database**: PostgreSQL

---

## 🚀 Features
- Submit messages via frontend UI
- Backend API stores messages in PostgreSQL
- Messages are displayed dynamically in the frontend
- Kubernetes manifests for frontend, backend, and database
- Dockerized images pushed to Docker Hub

---

## 🏗️ Architecture
Frontend (React + Nginx) → Backend (Node.js/Express) → Database (Postgres)

Code

- Frontend calls `/api/messages`
- Nginx proxies `/api` requests to backend service
- Backend inserts/fetches messages from Postgres

---

## 📦 Setup

### 1. Build and push images
```bash
# Frontend
docker build -t <dockerhub-username>/kubeapp-frontend .
docker push <dockerhub-username>/kubeapp-frontend

# Backend
docker build -t <dockerhub-username>/kubeapp-backend .
docker push <dockerhub-username>/kubeapp-backend
2. Deploy to Kubernetes
bash
kubectl apply -f k8s/db-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
3. Access the app
bash
minikube service frontend-service
📂 Project Structure
Code
frontend/
  ├── src/App.js
  ├── Dockerfile
  ├── nginx.conf
backend/
  ├── server.js
  ├── Dockerfile
db/
  ├── init.sql
k8s/
  ├── db-deployment.yaml
  ├── backend-deployment.yaml
  ├── frontend-deployment.yaml
📝 Notes
Ensure nginx.conf is copied into the frontend image for proxying /api.

Backend connects to Postgres via db-service:5432.

Database initialized with messages table.

🎯 Demo
Open the frontend in browser

Type a message and submit

Message is stored in DB and displayed in UI

Code

---


---

👉 This README is recruiter‑friendly: it explains the architecture, setup, and demo clearly.  

Would you like me to also generate the **Kubernetes YAMLs for frontend, backend, and DB** in a clean `k8s/` folder so you can commit them alongside the code? That way your repo is fully reproducible.