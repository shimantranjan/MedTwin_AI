.PHONY: dev backend frontend train docker-up docker-down

dev:
	@echo "Run backend and frontend in separate terminals: make backend | make frontend"

backend:
	cd backend && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

frontend:
	cd frontend && npm run dev -- --host 0.0.0.0

train:
	cd backend && python scripts/train_model.py

docker-up:
	docker compose up --build

docker-down:
	docker compose down

