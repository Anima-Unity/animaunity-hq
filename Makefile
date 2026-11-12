# Anima Unity HQ — independent project orchestrator

SHELL := /bin/bash
.SHELLFLAGS := -eu -o pipefail -c

.PHONY: help check-tools setup setup-api setup-android setup-web \
        infra-up infra-down infra-ps infra-logs \
        dev-api dev-android dev-web \
        build-api build-android build-web \
        test test-api test-android lint lint-android lint-web \
        type-check type-check-web api-docs \
        clean clean-api clean-android clean-web \
        legacy-setup-mobile legacy-dev-mobile legacy-dev-mobile-tunnel

BOLD := $(shell printf '\033[1m')
RESET := $(shell printf '\033[0m')
CYAN := $(shell printf '\033[0;36m')
GREEN := $(shell printf '\033[0;32m')
YELLOW := $(shell printf '\033[0;33m')
BLUE := $(shell printf '\033[0;34m')
MAGENTA := $(shell printf '\033[0;35m')
GRAY := $(shell printf '\033[0;90m')

ROOT := $(abspath $(dir $(lastword $(MAKEFILE_LIST))))
ANDROID_DIR := $(ROOT)/animaunity-android-rust
BACKEND_DIR := $(ROOT)/animaunity-backend
WEB_DIR := $(ROOT)/animaunity-web
INFRA_DIR := $(ROOT)/animaunity-infrastructure
COMPOSE_FILE := $(INFRA_DIR)/docker/docker-compose.yml

# Load root environment, but expose only variables required by active projects.
-include $(ROOT)/.env
unexport
export SERVER_PORT SPRING_PROFILE DB_URL DB_USER DB_PASSWORD
export JWT_SECRET JWT_EXPIRATION JWT_REFRESH_EXPIRATION JWT_MAX_REFRESH_TOKENS
export CRYPTO_KEY RATE_LIMIT_RPM RATE_LIMIT_BURST GOOGLE_CLIENT_ID FRONTEND_URL MAIL_FROM
export S3_ENDPOINT S3_REGION S3_ACCESS_KEY S3_SECRET_KEY S3_BUCKET
export REDIS_HOST REDIS_PORT REDIS_PASSWORD MAIL_HOST MAIL_PORT MAIL_USERNAME MAIL_PASSWORD
export NEXT_PUBLIC_API_URL

# Compose reads the root environment directly through --env-file.
COMPOSE_ENV_FILE := $(if $(wildcard $(ROOT)/.env),--env-file "$(ROOT)/.env",)

help: ## Show available commands
	@echo ""
	@echo "  $(BOLD)ANIMA UNITY HQ — MONOREPO CLI$(RESET)"
	@echo "  Independent projects · Kotlin · Rust · Android · Spring Boot · Next.js"
	@echo ""
	@echo "  $(BOLD)$(YELLOW)INFRASTRUCTURE$(RESET)"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "infra-up" "Start PostgreSQL, Redis and MailHog"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "infra-down" "Stop infrastructure services"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "infra-ps" "Show infrastructure status"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "infra-logs" "Follow infrastructure logs"
	@echo ""
	@echo "  $(BOLD)$(BLUE)BACKEND$(RESET)"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "dev-api" "Run Spring Boot development server"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "build-api" "Build backend and run tests"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "test-api" "Run backend tests"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "api-docs" "List API endpoints from local server"
	@echo ""
	@echo "  $(BOLD)$(GREEN)ANDROID — ANVIL$(RESET)"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "dev-android" "Build, install and launch Android app"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "build-android" "Build Android application"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "test-android" "Run Android unit tests"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "lint-android" "Run Android lint"
	@echo ""
	@echo "  $(BOLD)$(MAGENTA)WEB$(RESET)"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "dev-web" "Run Next.js development server"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "build-web" "Build Next.js application"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "lint-web" "Run ESLint"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "type-check-web" "Run TypeScript compiler checks"
	@echo ""
	@echo "  $(BOLD)QUALITY & MAINTENANCE$(RESET)"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "test" "Run backend and Android tests"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "lint" "Run Android and Web lint"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "type-check" "Run available Web type checks"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "setup" "Prepare active projects"
	@printf "  $(CYAN)%-25s$(RESET) %s\n" "clean" "Clean active project build artifacts"
	@echo ""
	@echo "  $(GRAY)Legacy Expo reference targets: legacy-setup-mobile, legacy-dev-mobile, legacy-dev-mobile-tunnel$(RESET)"
	@echo ""

check-tools: ## Check required local tools
	@command -v java >/dev/null 2>&1 || { echo "ERROR: Java is required."; exit 1; }
	@command -v docker >/dev/null 2>&1 || { echo "ERROR: Docker is required."; exit 1; }
	@command -v pnpm >/dev/null 2>&1 || { echo "ERROR: pnpm is required."; exit 1; }
	@command -v anvil >/dev/null 2>&1 || { echo "ERROR: Anvil is required for Android."; exit 1; }
	@echo "Required tools are available."

setup: check-tools setup-api setup-android setup-web ## Prepare active projects
	@echo "Active project setup completed."

setup-api: ## Verify backend Gradle wrapper and project configuration
	cd "$(BACKEND_DIR)" && ./gradlew help

setup-android: ## Verify Android and Anvil environment
	cd "$(ANDROID_DIR)" && anvil doctor

setup-web: ## Install Web dependencies
	cd "$(WEB_DIR)" && pnpm install

infra-up: ## Start infrastructure services
	docker compose $(COMPOSE_ENV_FILE) --project-directory "$(INFRA_DIR)" -f "$(COMPOSE_FILE)" up -d

infra-down: ## Stop infrastructure services without deleting volumes
	docker compose $(COMPOSE_ENV_FILE) --project-directory "$(INFRA_DIR)" -f "$(COMPOSE_FILE)" down

infra-ps: ## Show infrastructure service status
	docker compose $(COMPOSE_ENV_FILE) --project-directory "$(INFRA_DIR)" -f "$(COMPOSE_FILE)" ps

infra-logs: ## Follow infrastructure logs
	docker compose $(COMPOSE_ENV_FILE) --project-directory "$(INFRA_DIR)" -f "$(COMPOSE_FILE)" logs -f

dev-api: ## Run Spring Boot development server
	cd "$(BACKEND_DIR)" && SPRING_PROFILE=development ./gradlew bootRun

dev-android: ## Build, install, launch Android app and stream logs
	cd "$(ANDROID_DIR)" && anvil dev --project-dir .

dev-web: ## Run Next.js development server
	cd "$(WEB_DIR)" && pnpm run dev

build-api: ## Build backend and run tests
	cd "$(BACKEND_DIR)" && ./gradlew build

build-android: ## Build Android application through Anvil
	cd "$(ANDROID_DIR)" && anvil build --project-dir .

build-web: ## Build Next.js application
	cd "$(WEB_DIR)" && pnpm run build

test: test-api test-android ## Run backend and Android tests

test-api: ## Run backend tests
	cd "$(BACKEND_DIR)" && ./gradlew test

test-android: ## Run Android unit tests
	cd "$(ANDROID_DIR)/android" && ./gradlew app:test

lint: lint-android lint-web ## Run available Android and Web lint checks

lint-android: ## Run Android lint
	cd "$(ANDROID_DIR)/android" && ./gradlew app:lint

lint-web: ## Run ESLint
	cd "$(WEB_DIR)" && pnpm run lint

type-check: type-check-web ## Run available Web type checks

type-check-web: ## Run TypeScript compiler checks
	cd "$(WEB_DIR)" && pnpm exec tsc --noEmit


api-docs: ## List API endpoints from the running backend
	@curl -fsS http://localhost:8080/v3/api-docs | jq -r '[.paths | to_entries[] | .key as $$path | (.value | keys[]) as $$method | select(["get","post","put","patch","delete","options","head","trace"] | index($$method)) | {module: (($$path | split("/"))[3] // "system" | ascii_upcase), method: ($$method | ascii_upcase), path: $$path}] | sort_by(.module, .path) | .[] | [.module, .method, .path] | @tsv' | awk -F '\t' 'BEGIN{c["GET"]="\033[0;32m";c["POST"]="\033[0;34m";c["PUT"]="\033[0;33m";c["PATCH"]="\033[0;36m";c["DELETE"]="\033[0;31m";bold="\033[1m";reset="\033[0m";gray="\033[0;90m";dim="\033[2m"} {module=$$1;method=$$2;path=$$3;if(module!=last){if(last!="")printf "\n";printf "  %s%-16s%s\n",bold,module,reset;printf "  %s────────────────────────────────────────────────────────────%s\n",gray,reset;last=module;}colr=(method in c)?c[method]:"\033[0;37m";printf "  %s%-7s%s %s%s%s\n",colr,method,reset,dim,path,reset;total++;} END{printf "\n  %s──────────────────────────────────────────────────────────────%s\n",gray,reset;printf "  %sTOTAL: %d endpoints%s\n\n",bold,total,reset;}'

clean: clean-api clean-android clean-web ## Clean active project build artifacts

clean-api: ## Clean backend build artifacts
	cd "$(BACKEND_DIR)" && ./gradlew clean

clean-android: ## Clean Android build artifacts through Anvil
	cd "$(ANDROID_DIR)" && anvil clean --project-dir .

clean-web: ## Clean Next.js build output
	rm -rf "$(WEB_DIR)/.next"

legacy-setup-mobile: ## Install dependencies for legacy Expo reference
	cd "$(ROOT)/animaunity-mobile" && pnpm install

legacy-dev-mobile: ## Run legacy Expo reference
	cd "$(ROOT)/animaunity-mobile" && pnpm exec expo start -c

legacy-dev-mobile-tunnel: ## Run legacy Expo reference through tunnel
	cd "$(ROOT)/animaunity-mobile" && pnpm exec expo start -c --tunnel
