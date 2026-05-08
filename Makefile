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
	cd apps/backend-kotlin && ./gradlew bootRun

dev-mobile: ## Jalankan React Native Metro
	cd apps/mobile && npx expo start -c

dev-api-build: ## Build Kotlin Spring Boot JAR
	cd apps/backend-kotlin && ./gradlew clean build

test: ## Jalankan semua tests
	cd apps/backend-kotlin && ./gradlew test
	cd apps/mobile && npx jest

lint: ## Lint semua project
	cd apps/mobile && npx eslint .

db-migrate: ## Run Kotlin migrations
	cd apps/backend-kotlin && ./gradlew bootRun --args="--spring.jpa.hibernate.ddl-auto=update"

clean: ## Bersihkan cache & build artifacts
	cd apps/backend-kotlin && ./gradlew clean

clean-mobile: ## Bersihkan cache React Native
	cd apps/mobile && npx expo start -c --clear