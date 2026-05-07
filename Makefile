.PHONY: help setup dev-api dev-mobile dev-backend-kotlin test lint clean

help:
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[0;36m%-20s\033[0m %s\n", $$1, $$2}'

setup: ## Setup seluruh project
	cp -n .env.example .env || true
	cd apps/api && composer install && cp -n .env.example .env || true && php artisan key:generate
	cd apps/mobile && npm install
	cd apps/backend-kotlin && ./gradlew build -x test || true

dev-api: ## Jalankan Laravel dev server
	cd apps/api && php artisan serve

dev-mobile: ## Jalankan React Native Metro
	cd apps/mobile && npx expo start -c

dev-backend-kotlin: ## Jalankan Kotlin Spring Boot
	cd apps/backend-kotlin && ./gradlew bootRun

dev-backend-kotlin-build: ## Build Kotlin Spring Boot JAR
	cd apps/backend-kotlin && ./gradlew clean build

dev-backend-kotlin-test: ## Run Kotlin tests
	cd apps/backend-kotlin && ./gradlew test

test: ## Jalankan semua tests
	cd apps/api && php artisan test
	cd apps/mobile && npx jest

lint: ## Lint semua project
	cd apps/api && ./vendor/bin/phpstan analyse
	cd apps/mobile && npx eslint .

db-fresh: ## Reset & seed database
	cd apps/api && php artisan migrate:fresh --seed

db-migrate-kotlin: ## Run Kotlin migrations
	cd apps/backend-kotlin && ./gradlew bootRun --args="--spring.jpa.hibernate.ddl-auto=update"

clean: ## Bersihkan cache Laravel
	cd apps/api && php artisan cache:clear && php artisan config:clear && php artisan route:clear && php artisan view:clear

clean-backend: ## Bersihkan build Kotlin
	cd apps/backend-kotlin && ./gradlew clean