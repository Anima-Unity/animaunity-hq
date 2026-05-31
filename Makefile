# --- ENVIRONMENT INJECTION ---
# Menyedot isi .env secara diam-diam dan meng-exportnya ke shell
-include .env
export
# -----------------------------

.PHONY: help setup dev-api dev-mobile test lint clean

help:
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[0;36m%-20s\033[0m %s\n", $$1, $$2}'

setup: ## Setup seluruh project
	cp -n .env.example .env || true
	cd apps/backend-kotlin && ./gradlew build -x test || true
	cd apps/mobile && npm install
	
infra-up: ## Jalankan Docker Compose
	cd infra/docker && docker-compose up -d

infra-down: ## Matikan Docker Compose
	cd infra/docker && docker-compose down

dev-api: ## Jalankan Kotlin Spring Boot dev server
	cd apps/backend-kotlin && ./gradlew bootRun -t

dev-mobile: ## Jalankan React Native Metro
	cd apps/mobile && npx expo start -c
	
dev-mobile-tunnel: ## Jalankan React Native Metro via Ngrok Tunnel (Bypass Firewall)
	cd apps/mobile && npx expo start -c --tunnel

dev-api-build: ## Build Kotlin Spring Boot JAR
	cd apps/backend-kotlin && ./gradlew clean build -x test

test: ## Jalankan semua tests
	cd apps/backend-kotlin && ./gradlew test
	cd apps/mobile && npx jest

lint: ## Lint semua project
	cd apps/mobile && npx eslint .

db-info: ## Cek status Flyway migration
	cd apps/backend-kotlin && ./gradlew flywayInfo

clean: ## Bersihkan cache & build artifacts
	cd apps/backend-kotlin && ./gradlew clean

clean-mobile: ## Bersihkan cache React Native
	cd apps/mobile && npx expo start -c --clear