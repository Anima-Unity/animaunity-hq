# --- ENVIRONMENT INJECTION ---
-include .env
export
# -----------------------------

.PHONY: help setup dev-api dev-mobile dev-web test lint type-check clean api-docs db-info

BOLD    := \033[1m
RESET   := \033[0m
CYAN    := \033[0;36m
GREEN   := \033[0;32m
YELLOW  := \033[0;33m
BLUE    := \033[0;34m
MAGENTA := \033[0;35m
RED     := \033[0;31m
DIM     := \033[2m
GRAY    := \033[0;90m

help: ## Tampilkan menu ini
	@echo ""
	@echo "  $(BOLD)╔═══════════════════════════════════════════╗$(RESET)"
	@echo "  $(BOLD)║   🌀  ANIMA UNITY HQ — MONOREPO CLI       ║$(RESET)"
	@echo "  $(BOLD)║   $(DIM)Kotlin · React Native · Docker · AI Agents$(RESET)$(BOLD)  ║$(RESET)"
	@echo "  $(BOLD)╚═══════════════════════════════════════════╝$(RESET)"
	@echo ""
	@echo "  $(BOLD)$(YELLOW)⚡ INFRASTRUCTURE$(RESET)  $(DIM)(Docker Compose)$(RESET)"
	@echo "  $(GRAY)───────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "infra-up"   "Jalankan Docker Compose"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "infra-down" "Matikan Docker Compose"
	@echo ""
	@echo "  $(BOLD)$(BLUE)🔷 BACKEND$(RESET)  $(DIM)(Kotlin Spring Boot)$(RESET)"
	@echo "  $(GRAY)───────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-api"       "Jalankan dev server"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-api-build" "Build JAR (skip test)"
	@echo ""
	@echo "  $(BOLD)$(GREEN)🟢 MOBILE$(RESET)  $(DIM)(React Native / Expo)$(RESET)"
	@echo "  $(GRAY)───────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-mobile"        "Jalankan Metro"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "dev-mobile-tunnel" "Metro via Ngrok (Bypass Firewall)"
	@echo ""
	@echo "  $(BOLD)$(MAGENTA)🧪 QUALITY$(RESET)  $(DIM)(Test & Lint)$(RESET)"
	@echo "  $(GRAY)───────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "test"       "Jalankan semua tests (Backend + Mobile)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "lint"       "Lint semua project (mobile + web)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "type-check" "Type-check semua project (mobile + web)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "db-info"    "Cek status Flyway migration"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "api-docs"   "Lihat semua endpoint tersedia"
	@echo ""
	@echo "  $(BOLD)$(YELLOW)🧹 MAINTENANCE$(RESET)"
	@echo "  $(GRAY)───────────────────────────────────────────────$(RESET)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "setup"        "Setup seluruh project"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "clean"        "Bersihkan build artifacts (Backend)"
	@printf "  $(CYAN)%-24s$(RESET) $(GRAY)→$(RESET)  %s\n" "clean-mobile" "Bersihkan cache (Mobile)"
	@echo ""
	@echo "  $(DIM)Usage: make <command>$(RESET)"
	@echo ""

setup: ## Setup seluruh project
	@echo "$(BOLD)$(YELLOW)🔍 Checking dependencies...$(RESET)"
	@command -v jq >/dev/null 2>&1 || { echo "$(RED)❌ Error: 'jq' is not installed. Please install it first.$(RESET)"; exit 1; }
	@command -v docker >/dev/null 2>&1 || { echo "$(RED)❌ Error: 'docker' is not installed. Please install it first.$(RESET)"; exit 1; }
	cp -n .env.example .env || true
	@echo "$(BOLD)$(BLUE)🏗️  Building backend...$(RESET)"
	cd animaunity-backend && ./gradlew build -x test || { echo "$(YELLOW)⚠️  Backend build failed, please check animaunity-backend$(RESET)"; exit 1; }
	@echo "$(BOLD)$(GREEN)📦 Installing JS/TS dependencies...$(RESET)"
	cd animaunity-mobile && pnpm install && cd ../animaunity-web && pnpm install

infra-up: ## Jalankan Docker Compose
	docker compose --env-file .env -f infra/docker/docker-compose.yml up -d

infra-down: ## Matikan Docker Compose
	docker compose --env-file .env -f infra/docker/docker-compose.yml down

dev-api: ## Jalankan Kotlin Spring Boot dev server
	cd animaunity-backend && ./gradlew bootRun

dev-mobile: ## Jalankan React Native Metro
	cd animaunity-mobile && CHOKIDAR_USEPOLLING=true WATCHMAN_DISABLE_WATCH=1 npx expo start -c

dev-web: ## Jalankan Next.js web dev server
	cd animaunity-web && pnpm run dev

dev-mobile-tunnel: ## Jalankan React Native Metro via Ngrok Tunnel (Bypass Firewall)
	cd animaunity-mobile && npx expo start -c --tunnel

dev-api-build: ## Build Kotlin Spring Boot JAR
	cd animaunity-backend && ./gradlew clean build -x test

test: ## Jalankan unit test backend
	cd animaunity-backend && ./gradlew test

lint: ## Lint semua project JS/TS (mobile + web)
	cd animaunity-mobile && pnpm run lint
	cd animaunity-web && pnpm run lint

type-check: ## Type-check semua project JS/TS (mobile + web)
	cd animaunity-mobile && pnpm run type-check
	cd animaunity-web && pnpm exec tsc --noEmit

db-info: ## Cek status Flyway migration
	cd animaunity-backend && ./gradlew flywayInfo

api-docs: ## Lihat semua endpoint tersedia (lengkap dengan HTTP method)
	@echo ""
	@echo "  $(BOLD)╔══════════════════════════════════════════════════════════════════╗$(RESET)"
	@echo "  $(BOLD)║   📚  ANIMA UNITY — API REFERENCE                                 ║$(RESET)"
	@echo "  $(BOLD)╚══════════════════════════════════════════════════════════════════╝$(RESET)"
	@curl -s http://localhost:8080/v3/api-docs | jq -r '[.paths | to_entries[] | .key as $$path | (.value | keys[]) as $$method | {module: (($$path | split("/"))[3] // "system" | ascii_upcase), method: ($$method | ascii_upcase), path: $$path}] | sort_by(.module, .path) | .[] | [.module, .method, .path] | @tsv' | awk -F'\t' 'BEGIN{c["GET"]="\033[0;32m";c["POST"]="\033[0;34m";c["PUT"]="\033[0;33m";c["PATCH"]="\033[0;36m";c["DELETE"]="\033[0;31m";bold="\033[1m";reset="\033[0m";gray="\033[0;90m";dim="\033[2m"} {module=$$1;method=$$2;path=$$3; if(module!=last){if(last!="")printf "\n"; printf "  %s%-16s%s\n",bold,module,reset; printf "  %s────────────────────────────────────────────────────────────%s\n",gray,reset; last=module;} colr=(method in c)?c[method]:"\033[0;37m"; printf "  %s%-7s%s %s%s%s\n",colr,method,reset,dim,path,reset; total++;} END{printf "\n  %s──────────────────────────────────────────────────────────────%s\n",gray,reset; printf "  %s📊 TOTAL: %d endpoints%s\n\n",bold,total,reset;}'

clean: ## Bersihkan cache & build artifacts
	cd animaunity-backend && ./gradlew clean

clean-mobile: ## Bersihkan cache React Native
	cd animaunity-mobile && npx expo start -c --clear
