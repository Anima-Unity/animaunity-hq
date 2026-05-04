.PHONY: help setup dev-api dev-mobile test lint clean

help:
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[0;36m%-20s\033[0m %s\n", $$1, $$2}'

setup: ## Setup seluruh project
	cp -n .env.example .env || true
	cd apps/api && composer install && cp -n .env.example .env || true && php artisan key:generate
	cd apps/mobile && npm install

dev-api: ## Jalankan Laravel dev server
	cd apps/api && php artisan serve

dev-mobile: ## Jalankan React Native Metro
	cd apps/mobile && npx react-native start

test: ## Jalankan semua tests
	cd apps/api && php artisan test
	cd apps/mobile && npx jest

lint: ## Lint semua project
	cd apps/api && ./vendor/bin/phpstan analyse
	cd apps/mobile && npx eslint .

db-fresh: ## Reset & seed database
	cd apps/api && php artisan migrate:fresh --seed

clean: ## Bersihkan cache Laravel
	cd apps/api && php artisan cache:clear && php artisan config:clear && php artisan route:clear && php artisan view:clear
