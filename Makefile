# --- ENVIRONMENT INJECTION ---
-include .env
export
# -----------------------------

.PHONY: help setup dev-api dev-mobile dev-web test lint type-check clean api-docs db-info

BOLD   := \033[1m
RESET  := \033[0m
CYAN   := \033[0;36m
GREEN  := \033[0;32m
YELLOW := \033[0;33m
BLUE   := \033[0;34m
MAGENTA := \033[0;35m
DIM    := \033[2m
GRAY   := \033[0;90m

help: ## Tampilkan menu ini
	@echo ""
	@echo "  $(BOLD)╔═══════════════════════════════════════════╗$(RESET)"
	@echo "  $(BOLD)║   🌀  ANIMA UNITY HQ — MONOREPO CLI       ║$(RESET)"
	@echo "  $(BOLD)║   $(DIM)Kotlin · React Native · Docker · AI Agents$(RESET)$(BOLD)  ║$(RESET)"
	@echo "  $(BOLD)╚═══════════════════════════════════════════╝$(RESET)"
	@echo ""
	@echo "  $(BOLD)$(YELLOW)⚡ INFRASTRUCTURE$(RESET)  $(DIM)(Docker Compose)$(RESET)"
	@echo "  $(GRAY)─────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "infra-up"   "Jalankan Docker Compose"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "infra-down" "Matikan Docker Compose"
	@echo ""
	@echo "  $(BOLD)$(BLUE)🔷 BACKEND$(RESET)  $(DIM)(Kotlin Spring Boot)$(RESET)"
	@echo "  $(GRAY)─────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-api"       "Jalankan dev server"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-api-build" "Build JAR (skip test)"
	@echo ""
	@echo "  $(BOLD)$(GREEN)🟢 MOBILE$(RESET)  $(DIM)(React Native / Expo)$(RESET)"
	@echo "  $(GRAY)─────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-mobile"        "Jalankan Metro"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-mobile-tunnel" "Metro via Ngrok (Bypass Firewall)"
	@echo ""
	@echo "  $(BOLD)$(MAGENTA)🧪 QUALITY$(RESET)  $(DIM)(Test & Lint)$(RESET)"
	@echo "  $(GRAY)─────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "test"     "Jalankan semua tests (Backend + Mobile)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "lint"     "Lint semua project (Turbo)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "type-check" "Type-check semua project (Turbo)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "db-info"  "Cek status Flyway migration"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "api-docs" "Lihat semua endpoint tersedia"
	@echo ""
	@echo "  $(BOLD)$(YELLOW)🧹 MAINTENANCE$(RESET)"
	@echo "  $(GRAY)─────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "setup"        "Setup seluruh project"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "clean"        "Bersihkan build artifacts (Backend)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "clean-mobile" "Bersihkan cache (Mobile)"
	@echo ""
	@echo "  $(DIM)Usage: make <command>$(RESET)"
	@echo ""

setup: ## Setup seluruh project
	@echo "🔍 Checking dependencies..."
	@command -v jq >/dev/null 2>&1 || { echo "❌ Error: 'jq' is not installed. Please install it first."; exit 1; }
	@command -v docker >/dev/null 2>&1 || { echo "❌ Error: 'docker' is not installed. Please install it first."; exit 1; }
	cp -n .env.example .env || true
	@echo "🏗️  Building backend..."
	cd apps/backend-kotlin && ./gradlew build -x test || { echo "⚠️  Backend build failed, please check apps/backend-kotlin"; exit 1; }
	@echo "📦 Installing JS/TS dependencies..."
	pnpm install

infra-up: ## Jalankan Docker Compose
	docker compose --env-file .env -f infra/docker/docker-compose.yml up -d

infra-down: ## Matikan Docker Compose
	docker compose --env-file .env -f infra/docker/docker-compose.yml down

dev-api: ## Jalankan Kotlin Spring Boot dev server
	cd apps/backend-kotlin && ./gradlew bootRun

dev-mobile: ## Jalankan React Native Metro
	cd apps/mobile && npx expo start -c
	
dev-web:
	cd apps/web-portal && pnpm dev --webpack

dev-mobile-tunnel: ## Jalankan React Native Metro via Ngrok Tunnel (Bypass Firewall)
	cd apps/mobile && npx expo start -c --tunnel

dev-api-build: ## Build Kotlin Spring Boot JAR
	cd apps/backend-kotlin && ./gradlew clean build -x test

test: ## Jalankan semua tests
	cd apps/backend-kotlin && ./gradlew test
	pnpm run test

lint: ## Lint semua project (JS/TS via Turbo: mobile + web-portal + packages)
	pnpm run lint

type-check: ## Type-check semua project JS/TS via Turbo
	pnpm run type-check

db-info: ## Cek status Flyway migration
	cd apps/backend-kotlin && ./gradlew flywayInfo

api-docs: ## Lihat semua endpoint tersedia
	@echo "📦 MODULE        │ 🔗 ENDPOINT"
	@echo "─────────────────┼──────────────────────────────────────────────────────────────"
	@curl -s http://localhost:8080/v3/api-docs | jq -r '.paths | keys[] | "\((split("/") | .[3] // "system") | ascii_upcase) \(.)"' | awk '{printf "%-16s │ %s\n", $$1, $$2; count++} END {print "─────────────────┼──────────────────────────────────────────────────────────────\n📊 GRAND TOTAL   │ " count " endpoints\n─────────────────┴──────────────────────────────────────────────────────────────"}'

clean: ## Bersihkan cache & build artifacts
	cd apps/backend-kotlin && ./gradlew clean

clean-mobile: ## Bersihkan cache React Native
	cd apps/mobile && npx expo start -c --clear
