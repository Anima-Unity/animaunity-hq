# ══════════════════════════════════════════════════════════════════════════════
#  ANIMA UNITY HQ — monorepo command line
#
#    make            Interactive menu (plain help when there is no terminal)
#    make help       Full command reference
#    make doctor     Verify the local toolchain
#
#  Display options (environment variables):
#    NO_COLOR=1      Disable colors          FORCE_COLOR=1   Force colors on
#    ASCII=1         ASCII-only symbols
#
#  Commands are documented inline: "target: deps ## description".
#  Section titles use "##@ Title". Both feed `make help` and the menu.
# ══════════════════════════════════════════════════════════════════════════════

MAKEFILE_PATH := $(lastword $(MAKEFILE_LIST))

SHELL := /bin/bash
.SHELLFLAGS := -eu -o pipefail -c
.DEFAULT_GOAL := menu
MAKEFLAGS += --no-print-directory

.PHONY: menu help doctor check-tools _banner _targets _api-ui _android-ui \
        setup setup-api setup-android setup-web \
        infra-up infra-down infra-ps infra-logs \
        dev-api dev-android dev-web \
        build-api build-android build-web \
        test test-api test-android lint lint-android lint-web \
        type-check type-check-web api-docs \
        clean clean-api clean-android clean-web \
        legacy-setup-mobile legacy-dev-mobile legacy-dev-mobile-tunnel

# ── Terminal capabilities ─────────────────────────────────────────────────────
# Colors follow the terminal: on for a TTY, off for pipes, CI and TERM=dumb.
ifneq ($(filter-out 0,$(strip $(FORCE_COLOR))),)
  COLOR := 1
else ifneq ($(strip $(NO_COLOR)),)
  COLOR :=
else ifeq ($(TERM),dumb)
  COLOR :=
else ifneq ($(strip $(CI)),)
  COLOR :=
else
  COLOR := $(strip $(MAKE_TERMOUT))
endif

BOLD :=
RESET :=
RED :=
GREEN :=
YELLOW :=
CYAN :=
GRAY :=
ifneq ($(COLOR),)
  ESC := $(shell printf '\033')
  BOLD := $(ESC)[1m
  RESET := $(ESC)[0m
  RED := $(ESC)[0;31m
  GREEN := $(ESC)[0;32m
  YELLOW := $(ESC)[0;33m
  CYAN := $(ESC)[0;36m
  GRAY := $(ESC)[0;90m
endif

# Unicode symbols when the locale is UTF-8, plain ASCII otherwise (or ASCII=1).
UTF8 := $(shell { printf '%s' "$${LC_ALL:-}$${LC_CTYPE:-}$${LANG:-}"; locale charmap 2>/dev/null || true; } | grep -iE 'utf-?8' >/dev/null && echo 1)
ifneq ($(or $(strip $(ASCII)),$(if $(UTF8),,1)),)
  S_OK := +
  S_FAIL := x
  S_WARN := !
  S_STOP := !
  S_ARROW := >
  S_SEP := >
  S_MID := -
  S_BULLET := *
  S_PROMPT := >
  S_H := -
  S_V := |
  S_TL := +
  S_BL := +
else
  S_OK := ✔
  S_FAIL := ✖
  S_WARN := ▲
  S_STOP := ■
  S_ARROW := ▸
  S_SEP := ›
  S_MID := ·
  S_BULLET := ●
  S_PROMPT := ❯
  S_H := ─
  S_V := │
  S_TL := ╭
  S_BL := ╰
endif

hr = $(shell printf '%*s' $(1) '' | sed 's/ /$(S_H)/g')
RULE := $(call hr,58)
RULE_S := $(call hr,40)
RULE_B := $(call hr,57)

# ── Paths and environment ─────────────────────────────────────────────────────
ROOT := $(abspath $(dir $(MAKEFILE_PATH)))
ANDROID_DIR := $(ROOT)/animaunity-android-rust
BACKEND_DIR := $(ROOT)/animaunity-backend
WEB_DIR := $(ROOT)/animaunity-web
INFRA_DIR := $(ROOT)/animaunity-infrastructure
COMPOSE_FILE := $(INFRA_DIR)/docker/docker-compose.yml
COMPOSE_PROJECT_NAME := docker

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
COMPOSE := docker compose $(COMPOSE_ENV_FILE) --project-name "$(COMPOSE_PROJECT_NAME)" --project-directory "$(INFRA_DIR)" -f "$(COMPOSE_FILE)"

API_URL := http://localhost:$(or $(SERVER_PORT),8080)

# Re-enter this Makefile from anywhere (used by help and the menu).
SELF := $(MAKE) -f "$(abspath $(MAKEFILE_PATH))"

# ── Backend UI ────────────────────────────────────────────────────────────────
# Output Gradle/Spring Boot dialirkan lewat API_LOG_SCRIPT (lihat bagian Embedded scripts).
#   make dev-api LEVEL=WARN    tampilkan WARN ke atas (TRACE DEBUG INFO WARN ERROR)
#   make dev-api RAW=1         output native Gradle/Spring, tanpa formatter
LEVEL ?= DEBUG
API_UI = $(UI_ENV) API_URL='$(API_URL)' LEVEL='$(LEVEL)' bash -c "$$API_LOG_SCRIPT"
ifneq ($(strip $(RAW)),)
  API_ENV :=
  API_FLAGS :=
  API_PIPE :=
else
  API_ENV := SPRING_OUTPUT_ANSI_ENABLED=never SPRING_MAIN_BANNER_MODE=off
  API_FLAGS := --console=plain
  API_PIPE = 2>&1 | $(API_UI)
endif

# ── Android UI ────────────────────────────────────────────────────────────────
# Output anvil, Gradle, cargo dan logcat dialirkan lewat ANDROID_LOG_SCRIPT (lihat Embedded scripts).
#   make dev-android LEVEL=WARN    tampilkan WARN ke atas (TRACE DEBUG INFO WARN ERROR)
#   make dev-android RAW=1         output native anvil/Gradle, tanpa formatter
ANDROID_UI = $(UI_ENV) LEVEL='$(LEVEL)' bash -c "$$ANDROID_LOG_SCRIPT"
ifneq ($(strip $(RAW)),)
  ANDROID_FLAGS :=
  ANDROID_PIPE :=
else
  ANDROID_FLAGS := --console=plain
  ANDROID_PIPE = 2>&1 | $(ANDROID_UI)
endif

# Look and feel handed to embedded scripts.
UI_ENV = UI_COLOR='$(COLOR)' B='$(BOLD)' D='$(GRAY)' R='$(RESET)' RED='$(RED)' GRN='$(GREEN)' YLW='$(YELLOW)' CYN='$(CYAN)' \
         S_OK='$(S_OK)' S_FAIL='$(S_FAIL)' S_WARN='$(S_WARN)' S_ARROW='$(S_ARROW)' S_SEP='$(S_SEP)' S_MID='$(S_MID)' S_PROMPT='$(S_PROMPT)' RULE='$(RULE)'

# ── Task runner ───────────────────────────────────────────────────────────────
# $(call RUN_TASK,<command>,<SECTION>,<description>)
# Prints a header, streams the native output untouched, then reports the result
# with elapsed time. The original exit code is always preserved.
FMT_TIME = fmt() { if [ "$$1" -ge 60 ]; then printf '%dm %02ds' "$$(($$1 / 60))" "$$(($$1 % 60))"; else printf '%ds' "$$1"; fi; }

define RUN_TASK
	@{ \
	  $(FMT_TIME); \
	  printf '\n  $(BOLD)$(CYAN)$(S_ARROW) %s$(RESET) $(GRAY)$(S_SEP)$(RESET) $(BOLD)%s$(RESET)\n' "$(2)" "$(3)"; \
	  printf '  $(GRAY)$(RULE)$(RESET)\n\n'; \
	  trap 'printf "\n  $(YELLOW)$(S_STOP)  STOPPED$(RESET)  %s $(GRAY)$(S_MID) interrupted after %s$(RESET)\n\n" "$(3)" "$$(fmt $$SECONDS)"; exit 130' INT; \
	  if $(1); then \
	    printf '\n  $(GREEN)$(S_OK)  SUCCESS$(RESET)  %s $(GRAY)$(S_MID) %s$(RESET)\n\n' "$(3)" "$$(fmt $$SECONDS)"; \
	  else \
	    status=$$?; \
	    printf '\n  $(RED)$(S_FAIL)  FAILED$(RESET)   %s $(GRAY)$(S_MID) exit %s $(S_MID) %s$(RESET)\n\n' "$(3)" "$$status" "$$(fmt $$SECONDS)"; \
	    exit "$$status"; \
	  fi; \
	}
endef

##@ Start here
menu: ## Open the interactive command menu
	@if [ -t 0 ] && [ -t 1 ]; then \
	  $(UI_ENV) MK_BIN='$(MAKE)' MK_FILE='$(abspath $(MAKEFILE_PATH))' bash -c "$$MENU_SCRIPT"; \
	else \
	  $(SELF) help; \
	fi

help: _banner ## Show every available command
	@$(SELF) -s _targets | awk -F'\t' -v col='$(COLOR)' -v bullet='$(S_BULLET)' ' \
	  BEGIN { \
	    if (col != "") { esc = sprintf("%c", 27); rst = esc "[0m"; bold = esc "[1m"; split("36 33 34 32 35 96 94 90", pal, " ") } \
	  } \
	  { \
	    if ($$1 != last) { \
	      idx++; last = $$1; \
	      clr = (col != "") ? esc "[1;" pal[(idx - 1) % 8 + 1] "m" : ""; \
	      if (idx > 1) printf "\n"; \
	      printf "  %s%s%s %s%s%s\n", clr, bullet, rst, bold, toupper($$1), rst; \
	    } \
	    printf "    %s%-26s%s %s\n", clr, $$2, rst, $$3; \
	  }'
	@printf '\n  $(GRAY)Usage$(RESET)    make $(CYAN)<command>$(RESET)  $(GRAY)$(S_MID)$(RESET)  make $(CYAN)menu$(RESET) for the interactive picker\n'
	@printf '  $(GRAY)Options$(RESET)  NO_COLOR=1  FORCE_COLOR=1  ASCII=1\n\n'

##@ Infrastructure
infra-up: ## Start PostgreSQL, Redis and MailHog
	$(call RUN_TASK,$(COMPOSE) up -d,INFRASTRUCTURE,Start services)

infra-down: ## Stop infrastructure (volumes are kept)
	$(call RUN_TASK,$(COMPOSE) down,INFRASTRUCTURE,Stop services)

infra-ps: ## Show infrastructure status
	$(call RUN_TASK,$(COMPOSE) ps,INFRASTRUCTURE,Show service status)

infra-logs: ## Follow infrastructure logs
	$(call RUN_TASK,$(COMPOSE) logs -f,INFRASTRUCTURE,Stream service logs)

##@ Backend (Spring Boot)
dev-api: ## Run the development server (LEVEL=WARN, RAW=1)
	$(call RUN_TASK,cd "$(BACKEND_DIR)" && $(API_ENV) SPRING_PROFILE=development ./gradlew bootRun $(API_FLAGS) $(API_PIPE),BACKEND,Start Spring Boot)

build-api: ## Build the backend and run tests
	$(call RUN_TASK,cd "$(BACKEND_DIR)" && $(API_ENV) ./gradlew build $(API_FLAGS) $(API_PIPE),BACKEND,Build backend)

test-api: ## Run backend tests
	$(call RUN_TASK,cd "$(BACKEND_DIR)" && $(API_ENV) ./gradlew test $(API_FLAGS) $(API_PIPE),BACKEND,Run backend tests)

api-docs: ## List API endpoints from the running backend
	@command -v jq >/dev/null 2>&1 || { printf '\n  $(RED)$(S_FAIL)  jq is required$(RESET) for this command\n\n' >&2; exit 1; }; \
	spec=$$(curl -fsS --max-time 5 "$(API_URL)/v3/api-docs" 2>/dev/null) || { \
	  printf '\n  $(RED)$(S_FAIL)  Backend not reachable$(RESET) at $(API_URL)\n  $(GRAY)Start it with: make dev-api$(RESET)\n\n' >&2; exit 1; }; \
	printf '\n  $(BOLD)$(CYAN)$(S_ARROW) BACKEND$(RESET) $(GRAY)$(S_SEP)$(RESET) $(BOLD)API endpoints$(RESET)  $(GRAY)$(API_URL)$(RESET)\n\n'; \
	printf '%s' "$$spec" \
	  | jq -r '[.paths | to_entries[] | .key as $$path | (.value | keys[]) as $$method | select(["get","post","put","patch","delete","options","head","trace"] | index($$method)) | {module: (($$path | split("/"))[3] // "system" | ascii_upcase), method: ($$method | ascii_upcase), path: $$path}] | sort_by(.module, .path) | .[] | [.module, .method, .path] | @tsv' \
	  | awk -F '\t' -v col='$(COLOR)' -v rule='$(RULE)' ' \
	    BEGIN { \
	      if (col != "") { esc = sprintf("%c", 27); bold = esc "[1m"; reset = esc "[0m"; gray = esc "[0;90m"; dim = esc "[2m"; \
	        c["GET"] = esc "[0;32m"; c["POST"] = esc "[0;34m"; c["PUT"] = esc "[0;33m"; c["PATCH"] = esc "[0;36m"; c["DELETE"] = esc "[0;31m" } \
	    } \
	    { \
	      module = $$1; method = $$2; path = $$3; \
	      if (module != last) { if (last != "") printf "\n"; printf "  %s%-16s%s\n", bold, module, reset; printf "  %s%s%s\n", gray, rule, reset; last = module } \
	      printf "  %s%-7s%s %s%s%s\n", c[method], method, reset, dim, path, reset; total++ \
	    } \
	    END { printf "\n  %s%s%s\n  %sTOTAL: %d endpoints%s\n\n", gray, rule, reset, bold, total, reset }'

##@ Android (Anvil)
dev-android: ## Build, install, launch the app and stream logs (LEVEL=WARN, RAW=1)
	$(call RUN_TASK,cd "$(ANDROID_DIR)" && anvil dev --project-dir . $(ANDROID_PIPE),ANDROID / ANVIL,Build and launch Android)

build-android: ## Build the Android application
	$(call RUN_TASK,cd "$(ANDROID_DIR)" && anvil build --project-dir . $(ANDROID_PIPE),ANDROID / ANVIL,Build Android)

test-android: ## Run Android unit tests
	$(call RUN_TASK,cd "$(ANDROID_DIR)/android" && ./gradlew app:test $(ANDROID_FLAGS) $(ANDROID_PIPE),ANDROID,Run Android tests)

lint-android: ## Run Android lint
	$(call RUN_TASK,cd "$(ANDROID_DIR)/android" && ./gradlew app:lint $(ANDROID_FLAGS) $(ANDROID_PIPE),ANDROID,Run Android lint)

##@ Web (Next.js)
dev-web: ## Run the development server
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm run dev,WEB,Start Next.js)

build-web: ## Build the Next.js application
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm run build,WEB,Build Next.js)

lint-web: ## Run ESLint
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm run lint,WEB,Run ESLint)

type-check-web: ## Run TypeScript compiler checks
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm exec tsc --noEmit,WEB,Run TypeScript checks)

##@ Quality
test: test-api test-android ## Run backend and Android tests

lint: lint-android lint-web ## Run Android and Web lint

type-check: type-check-web ## Run available Web type checks

##@ Setup
doctor: ## Check required and optional tools
	$(call RUN_TASK,$(UI_ENV) bash -c "$$DOCTOR_SCRIPT",DOCTOR,Toolchain check)

check-tools: doctor

setup: doctor setup-api setup-android setup-web ## Prepare all active projects
	@printf '\n  $(GREEN)$(S_OK)  READY$(RESET)  All active projects are prepared\n\n'

setup-api: ## Verify the backend Gradle wrapper
	$(call RUN_TASK,cd "$(BACKEND_DIR)" && ./gradlew help,BACKEND,Verify Gradle project)

setup-android: ## Verify the Android and Anvil environment
	$(call RUN_TASK,cd "$(ANDROID_DIR)" && anvil doctor,ANDROID / ANVIL,Check Android toolchain)

setup-web: ## Install Web dependencies
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm install,WEB,Install dependencies)

##@ Clean
clean: clean-api clean-android clean-web ## Clean every build artifact

clean-api: ## Clean backend build artifacts
	$(call RUN_TASK,cd "$(BACKEND_DIR)" && ./gradlew clean,BACKEND,Clean backend artifacts)

clean-android: ## Clean Android build artifacts
	$(call RUN_TASK,cd "$(ANDROID_DIR)" && anvil clean --project-dir .,ANDROID / ANVIL,Clean Android artifacts)

clean-web: ## Clean Next.js build output
	$(call RUN_TASK,rm -rf "$(WEB_DIR)/.next",WEB,Clean Next.js output)

##@ Legacy (Expo reference)
legacy-setup-mobile: ## Install dependencies
	$(call RUN_TASK,cd "$(ROOT)/animaunity-mobile" && pnpm install,LEGACY EXPO,Install legacy dependencies)

legacy-dev-mobile: ## Start Expo
	$(call RUN_TASK,cd "$(ROOT)/animaunity-mobile" && pnpm exec expo start -c,LEGACY EXPO,Start legacy Expo)

legacy-dev-mobile-tunnel: ## Start Expo through a tunnel
	$(call RUN_TASK,cd "$(ROOT)/animaunity-mobile" && pnpm exec expo start -c --tunnel,LEGACY EXPO,Start legacy Expo tunnel)

# ── Internal ──────────────────────────────────────────────────────────────────
# Command catalog as TSV (section, target, description), built from the
# "##@" and "##" annotations in this file. Feeds `make help` and the menu.
_targets:
	@awk '/^##@/ { sub(/^##@ */, ""); section = $$0; next } \
	  /^[a-zA-Z0-9][a-zA-Z0-9_-]*:.*## / { t = $$0; sub(/:.*/, "", t); d = $$0; sub(/^[^#]*## */, "", d); printf "%s\t%s\t%s\n", section, t, d }' '$(abspath $(MAKEFILE_PATH))'

_android-ui:
	@$(ANDROID_UI)

_api-ui:
	@$(API_UI)

_banner:
	@branch=$$(git -C "$(ROOT)" rev-parse --abbrev-ref HEAD 2>/dev/null || true); \
	counts=$$(git -C "$(ROOT)" status --porcelain 2>/dev/null | awk '/^\?\?/ { u++; next } { m++ } END { printf "%d %d", m, u }' || true); \
	printf '\n  $(CYAN)$(S_TL)$(S_H)$(RESET) $(BOLD)ANIMA UNITY HQ$(RESET) $(GRAY)$(RULE_S)$(RESET)\n'; \
	printf '  $(CYAN)$(S_V)$(RESET)  $(GRAY)Monorepo CLI $(S_MID) Kotlin $(S_MID) Rust $(S_MID) Spring Boot $(S_MID) Next.js$(RESET)\n'; \
	if [ -n "$$branch" ]; then \
	  set -- $${counts:-0 0}; \
	  if [ "$${1:-0}" -eq 0 ] && [ "$${2:-0}" -eq 0 ]; then \
	    st="$(GREEN)clean$(RESET)"; \
	  else \
	    st="$(YELLOW)$${1:-0} modified$(RESET) $(GRAY)$(S_MID)$(RESET) $(YELLOW)$${2:-0} untracked$(RESET)"; \
	  fi; \
	  printf '  $(CYAN)$(S_V)$(RESET)  $(BOLD)%s$(RESET) $(GRAY)$(S_MID)$(RESET) %s\n' "$$branch" "$$st"; \
	fi; \
	printf '  $(CYAN)$(S_BL)$(RULE_B)$(RESET)\n\n'

# ── Embedded scripts ──────────────────────────────────────────────────────────
# Kept as exported variables so the whole CLI lives in this single file.
# Make rule: every shell "$" is written "$$" here, and no hash characters.
export MENU_SCRIPT DOCTOR_SCRIPT API_LOG_SCRIPT ANDROID_LOG_SCRIPT

define API_LOG_SCRIPT
  trap '' INT
  lvl=$${LEVEL:-DEBUG}
  case "$${lvl^^}" in
    TRACE) min=0 ;;
    INFO)  min=2 ;;
    WARN)  min=3 ;;
    ERROR) min=4 ;;
    *)     min=1 ;;
  esac
  port=$$(printf '%s' "$$API_URL" | sed 's/.*://')
  re_log='^([0-9]{4}-[0-9]{2}-[0-9]{2})[T ]([0-9]{2}:[0-9]{2}:[0-9]{2})[^ ]*[ ]+(TRACE|DEBUG|INFO|WARN|ERROR|FATAL)[ ]+[0-9]+[ ]+---[ ]+(.*)$$'
  re_msg='^(\[[^]]*\][ ]*)*([^ :]+)[ ]*:[ ]?(.*)$$'
  re_last='([^.]+)$$'
  re_up='Started .* in ([0-9.]+) seconds'
  re_port='(started on|initialized with) ports?[: ]+([0-9]+)'
  re_task='^> Task ([^ ]+)[ ]*(.*)$$'
  re_exc='^[A-Za-z_][A-Za-z0-9_.$$]*(Exception|Error)(:|$$)'
  re_frame='^[[:space:]]+at |^[[:space:]]*\.\.\. [0-9]+ (more|common frames omitted)'
  show=1
  tty=0; if [ -t 1 ]; then tty=1; fi
  cols=$$(tput cols 2>/dev/null) || cols=80
  case "$$cols" in ''|*[!0-9]*) cols=80 ;; esac
  if [ "$$S_OK" = '+' ]; then fr=('.  ' '.. ' '...' ' ..'); nfr=4; else fr=(⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏); nfr=10; fi
  i=0; spun=0; ready=0; np=0; nfail=0; buf=''; ph='Preparing Gradle'
  ft() {
    if [ "$$1" -ge 60 ]; then printf -v tm '%dm %02ds' "$$(($$1 / 60))" "$$(($$1 % 60))"; else printf -v tm '%ds' "$$1"; fi
  }
  spin() {
    if [ "$$tty" != 1 ] || [ "$$ready" = 1 ]; then return 0; fi
    i=$$(( (i + 1) % nfr ))
    ft "$$SECONDS"
    body="$$ph $$S_MID $$tm"
    if [ $$((np + nfail)) -gt 0 ]; then body="$$body $$S_MID $$np ok $$S_MID $$nfail fail"; fi
    printf '\r\033[K  %s%s%s %s%s%s' "$$CYN" "$${fr[$$i]}" "$$R" "$$D" "$${body:0:$$((cols - 8))}" "$$R"
    spun=1
  }
  unspin() {
    if [ "$$spun" = 1 ]; then printf '\r\033[K'; spun=0; fi
  }
  next_line() {
    local part rc
    while :; do
      part=''
      IFS= read -r -t 0.4 part; rc=$$?
      if [ "$$rc" -gt 128 ]; then buf=$$buf$$part; spin; continue; fi
      unspin
      line=$$buf$$part; buf=''
      if [ "$$rc" -eq 0 ]; then return 0; fi
      [ -n "$$line" ]; return
    done
  }
  while next_line; do
    if [[ $$line =~ $$re_log ]]; then
      t=$${BASH_REMATCH[2]}; lv=$${BASH_REMATCH[3]}; rest=$${BASH_REMATCH[4]}
      lg='-'; msg=$$rest
      if [[ $$rest =~ $$re_msg ]]; then
        lg=$${BASH_REMATCH[2]}; msg=$${BASH_REMATCH[3]}
        if [[ $$lg =~ $$re_last ]]; then lg=$${BASH_REMATCH[1]}; fi
      fi
      case "$$lv" in
        TRACE) n=0; c=$$D ;;
        DEBUG) n=1; c=$$D ;;
        INFO)  n=2; c=$$GRN ;;
        WARN)  n=3; c=$$YLW ;;
        *)     n=4; c=$$RED ;;
      esac
      mc=''
      if [ "$$n" -ge 3 ]; then mc=$$c; fi
      if [ "$$n" -ge "$$min" ]; then
        show=1
        printf '  %s%s%s  %s%-5s%s  %s%-26.26s%s  %s%s%s\n' "$$D" "$$t" "$$R" "$$c" "$$lv" "$$R" "$$D" "$$lg" "$$R" "$$mc" "$$msg" "$$R"
      else
        show=0
      fi
      if [[ $$msg =~ $$re_port ]]; then port=$${BASH_REMATCH[2]}; fi
      if [[ $$msg =~ $$re_up ]]; then
        secs=$${BASH_REMATCH[1]}; ready=1
        printf '\n  %s%s  READY%s    %shttp://localhost:%s%s  %s%s started in %ss%s\n' "$$GRN" "$$S_OK" "$$R" "$$CYN" "$$port" "$$R" "$$D" "$$S_MID" "$$secs" "$$R"
        printf '  %s            make api-docs %s list endpoints%s\n\n' "$$D" "$$S_MID" "$$R"
      fi
    elif [[ $$line =~ $$re_task ]]; then
      show=1; tk=$${BASH_REMATCH[1]}; st=$${BASH_REMATCH[2]}; tk=$${tk/:/}
      if [ -z "$$st" ]; then
        case "$$tk" in bootRun) ph='Booting Spring Boot' ;; *) ph="Running $$tk" ;; esac
      fi
      case "$$st" in
        '')     printf '  %s%s%s %s\n' "$$CYN" "$$S_ARROW" "$$R" "$$tk" ;;
        FAILED) printf '  %s%s %s FAILED%s\n' "$$RED" "$$S_FAIL" "$$tk" "$$R" ;;
        *)      printf '  %s%s %s %s%s\n' "$$D" "$$S_MID" "$$tk" "$$st" "$$R" ;;
      esac
    elif [[ $$line == '> Configure project'* ]]; then
      ph='Configuring projects'
    elif [[ $$line == BUILD\ SUCCESSFUL* ]]; then
      show=1; printf '\n  %s%s  %s%s\n' "$$GRN" "$$S_OK" "$$line" "$$R"
    elif [[ $$line == BUILD\ FAILED* || $$line == FAILURE:* ]]; then
      show=1; printf '\n  %s%s  %s%s\n' "$$RED" "$$S_FAIL" "$$line" "$$R"
    elif [[ $$line == 'APPLICATION FAILED TO START' ]]; then
      show=1; printf '  %s%s%s%s\n' "$$B" "$$RED" "$$line" "$$R"
    elif [[ $$line == Description:* || $$line == Action:* ]]; then
      show=1; printf '  %s%s%s%s\n' "$$B" "$$YLW" "$$line" "$$R"
    elif [[ $$line == *' FAILED' ]]; then
      show=1; nfail=$$((nfail + 1)); printf '  %s%s %s%s\n' "$$RED" "$$S_FAIL" "$$line" "$$R"
    elif [[ $$line == *' PASSED' ]]; then
      np=$$((np + 1)); printf '  %s%s %s%s\n' "$$GRN" "$$S_OK" "$$line" "$$R"
    elif [ "$$show" = 0 ]; then
      :
    elif [[ $$line =~ $$re_frame ]]; then
      printf '  %s%s%s\n' "$$D" "$$line" "$$R"
    elif [[ $$line == Caused\ by:* ]] || [[ $$line =~ $$re_exc ]]; then
      printf '  %s%s%s\n' "$$RED" "$$line" "$$R"
    else
      printf '  %s\n' "$$line"
    fi
  done
  exit 0
endef


define ANDROID_LOG_SCRIPT
  trap '' INT
  lvl=$${LEVEL:-DEBUG}
  case "$${lvl^^}" in
    TRACE) min=0 ;;
    INFO)  min=2 ;;
    WARN)  min=3 ;;
    ERROR) min=4 ;;
    *)     min=1 ;;
  esac
  re_log='^[0-9]{2}-[0-9]{2}[ ]+([0-9]{2}:[0-9]{2}:[0-9]{2})[.0-9]*[ ]+[0-9]+[ ]+[0-9]+[ ]+([VDIWEFA])[ ]+([^ :]+)[ ]*:[ ]?(.*)$$'
  re_task='^> Task ([^ ]+)[ ]*(.*)$$'
  re_crate='^[ ]*Compiling[ ]+([^ ]+)[ ]+v([^ ]+)(.*)$$'
  re_done='^[ ]*Finished[ ]+(.*)$$'
  re_crash='panicked at|FATAL EXCEPTION|Fatal signal|SIGSEGV'
  re_exc='^[A-Za-z_][A-Za-z0-9_.$$]*(Exception|Error)(:|$$)'
  re_frame='^[[:space:]]+at |^[[:space:]]*\.\.\. [0-9]+ (more|common frames omitted)'
  re_ansi=$$'\033\\[[0-9;?]*[A-Za-z]'
  show=1
  tty=0; if [ -t 1 ]; then tty=1; fi
  cols=$$(tput cols 2>/dev/null) || cols=80
  case "$$cols" in ''|*[^0-9]*) cols=80 ;; esac
  if [ "$$S_OK" = '+' ]; then fr=('.  ' '.. ' '...' ' ..'); nfr=4; else fr=(⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏); nfr=10; fi
  i=0; spun=0; ready=0; np=0; nfail=0; buf=''; ph='Preparing build'
  ft() {
    if [ "$$1" -ge 60 ]; then printf -v tm '%dm %02ds' "$$(($$1 / 60))" "$$(($$1 % 60))"; else printf -v tm '%ds' "$$1"; fi
  }
  spin() {
    if [ "$$tty" != 1 ] || [ "$$ready" = 1 ]; then return 0; fi
    i=$$(( (i + 1) % nfr ))
    ft "$$SECONDS"
    body="$$ph $$S_MID $$tm"
    if [ $$((np + nfail)) -gt 0 ]; then body="$$body $$S_MID $$np ok $$S_MID $$nfail fail"; fi
    printf '\r\033[K  %s%s%s %s%s%s' "$$CYN" "$${fr[$$i]}" "$$R" "$$D" "$${body:0:$$((cols - 8))}" "$$R"
    spun=1
  }
  unspin() {
    if [ "$$spun" = 1 ]; then printf '\r\033[K'; spun=0; fi
  }
  wrap() {
    local clr=$$1 sym=$$2 txt=$$3 w first=1
    w=$$((cols - 6))
    if [ "$$w" -lt 20 ]; then w=20; fi
    while [ -n "$$txt" ]; do
      if [ "$$first" = 1 ]; then
        printf '  %s%s %s%s\n' "$$clr" "$$sym" "$${txt:0:$$w}" "$$R"; first=0
      else
        printf '  %s  %s%s\n' "$$clr" "$${txt:0:$$w}" "$$R"
      fi
      txt=$${txt:$$w}
    done
  }
  next_line() {
    local part rc
    while :; do
      part=''
      IFS= read -r -t 0.4 part; rc=$$?
      if [ "$$rc" -gt 128 ]; then buf=$$buf$$part; spin; continue; fi
      unspin
      line=$$buf$$part; buf=''
      if [ "$$rc" -eq 0 ]; then return 0; fi
      [ -n "$$line" ]; return
    done
  }
  while next_line; do
    if [[ $$line == *$$'\r'* ]]; then
      IFS=$$'\r' read -ra segs <<< "$$line"
      line=''
      for seg in "$${segs[@]}"; do line=$$seg; done
    fi
    if [[ $$line == *$$'\033'* ]]; then
      while [[ $$line =~ $$re_ansi ]]; do line=$${line/"$${BASH_REMATCH[0]}"/}; done
    fi
    if [ -z "$$line" ]; then continue; fi
    if [[ $$line =~ $$re_log ]]; then
      t=$${BASH_REMATCH[1]}; lc=$${BASH_REMATCH[2]}; lg=$${BASH_REMATCH[3]}; msg=$${BASH_REMATCH[4]}
      case "$$lc" in
        V) n=0; lv=TRACE; c=$$D ;;
        D) n=1; lv=DEBUG; c=$$D ;;
        I) n=2; lv=INFO;  c=$$GRN ;;
        W) n=3; lv=WARN;  c=$$YLW ;;
        E) n=4; lv=ERROR; c=$$RED ;;
        *) n=4; lv=FATAL; c=$$RED ;;
      esac
      if [[ $$msg =~ $$re_crash ]]; then n=4; lv=FATAL; c=$$RED; fi
      mc=''
      if [ "$$n" -ge 3 ]; then mc=$$c; fi
      if [ "$$ready" = 0 ]; then
        ready=1
        printf '\n  %s%s  LIVE%s     %slogcat streaming %s Ctrl+C to stop%s\n\n' "$$GRN" "$$S_OK" "$$R" "$$D" "$$S_MID" "$$R"
      fi
      if [ "$$n" -ge "$$min" ]; then
        show=1
        printf '  %s%s%s  %s%-5s%s  %s%-26.26s%s  %s%s%s\n' "$$D" "$$t" "$$R" "$$c" "$$lv" "$$R" "$$D" "$$lg" "$$R" "$$mc" "$$msg" "$$R"
      else
        show=0
      fi
    elif [[ $$line =~ $$re_task ]]; then
      show=1; tk=$${BASH_REMATCH[1]}; st=$${BASH_REMATCH[2]}; tk=$${tk/:/}
      case "$$st" in
        '')     ph="Running $$tk"; printf '  %s%s%s %s\n' "$$CYN" "$$S_ARROW" "$$R" "$$tk" ;;
        FAILED) printf '  %s%s %s FAILED%s\n' "$$RED" "$$S_FAIL" "$$tk" "$$R" ;;
        *)      if [ "$$min" -eq 0 ]; then printf '  %s%s %s %s%s\n' "$$D" "$$S_MID" "$$tk" "$$st" "$$R"; fi ;;
      esac
    elif [[ $$line == '> Configure project'* ]]; then
      ph='Configuring projects'
    elif [[ $$line =~ $$re_crate ]]; then
      cn=$${BASH_REMATCH[1]}; cv=$${BASH_REMATCH[2]}; cr=$${BASH_REMATCH[3]}
      ph="Compiling $$cn"
      if [[ $$cr == *'('* ]] || [ "$$min" -eq 0 ]; then
        show=1; printf '  %s%s%s compile %s%s %s%s\n' "$$CYN" "$$S_ARROW" "$$R" "$$D" "$$cn" "v$$cv" "$$R"
      fi
    elif [[ $$line =~ $$re_done ]]; then
      show=1; printf '  %s%s Finished %s%s\n' "$$GRN" "$$S_OK" "$${BASH_REMATCH[1]}" "$$R"
    elif [[ $$line == BUILD\ SUCCESSFUL* ]]; then
      show=1; printf '\n  %s%s  %s%s\n' "$$GRN" "$$S_OK" "$$line" "$$R"
    elif [[ $$line == BUILD\ FAILED* || $$line == FAILURE:* ]]; then
      show=1; printf '\n  %s%s  %s%s\n' "$$RED" "$$S_FAIL" "$$line" "$$R"
    elif [[ $$line == WARNING:* || $$line == Warning:* ]]; then
      show=1; wrap "$$YLW" "$$S_WARN" "$$line"
    elif [[ $$line == ERROR:* || $$line == Error:* ]]; then
      show=1; wrap "$$RED" "$$S_FAIL" "$$line"
    elif [[ $$line == 'warning:'* || $$line == 'warning['* || $$line == 'w: '* ]]; then
      show=1; printf '  %s%s%s\n' "$$YLW" "$$line" "$$R"
    elif [[ $$line == 'error:'* || $$line == 'error['* || $$line == 'e: '* ]]; then
      show=1; printf '  %s%s%s%s\n' "$$B" "$$RED" "$$line" "$$R"
    elif [[ $$line == [[:space:]]*'--> '* ]]; then
      printf '  %s%s%s\n' "$$CYN" "$$line" "$$R"
    elif [[ $$line == '--------- beginning of'* ]]; then
      printf '  %s%s%s\n' "$$D" "$$line" "$$R"
    elif [[ $$line == *' FAILED' ]]; then
      show=1; nfail=$$((nfail + 1)); printf '  %s%s %s%s\n' "$$RED" "$$S_FAIL" "$$line" "$$R"
    elif [[ $$line == *' PASSED' ]]; then
      np=$$((np + 1)); printf '  %s%s %s%s\n' "$$GRN" "$$S_OK" "$$line" "$$R"
    elif [ "$$show" = 0 ]; then
      :
    elif [[ $$line =~ $$re_frame ]]; then
      printf '  %s%s%s\n' "$$D" "$$line" "$$R"
    elif [[ $$line == Caused\ by:* ]] || [[ $$line =~ $$re_exc ]]; then
      printf '  %s%s%s\n' "$$RED" "$$line" "$$R"
    else
      printf '  %s\n' "$$line"
    fi
  done
  exit 0
endef

define DOCTOR_SCRIPT
  v_java()    { java -version 2>&1 | sed -n '1s/.*"\([^"]*\)".*/\1/p'; }
  v_docker()  { docker --version | sed 's/^Docker version \([^,]*\).*/\1/'; }
  v_compose() { docker compose version --short 2>/dev/null || docker compose version; }
  v_pnpm()    { pnpm --version; }
  v_anvil()   { anvil --version 2>/dev/null; }
  v_node()    { node --version; }
  v_git()     { git --version | sed 's/^git version //'; }
  v_jq()      { jq --version; }
  v_curl()    { curl --version | head -n 1 | cut -d' ' -f2; }
  v_fzf()     { fzf --version | cut -d' ' -f1; }

  probe() {
    case "$$1" in
      compose) docker compose version >/dev/null 2>&1 ;;
      *) command -v "$$1" >/dev/null 2>&1 ;;
    esac
  }

  missing=0
  row() {
    id=$$1; label=$$2; req=$$3; note=$$4
    if probe "$$id"; then
      ver=$$(v_$$id 2>/dev/null | head -n 1)
      printf '  %s%s%s  %-16s %-24s %s%s%s\n' "$$GRN" "$$S_OK" "$$R" "$$label" "$${ver:-installed}" "$$D" "$$note" "$$R"
    elif [ "$$req" = 1 ]; then
      printf '  %s%s%s  %-16s %-24s %s%s%s\n' "$$RED" "$$S_FAIL" "$$R" "$$label" "not found" "$$D" "$$note" "$$R"
      missing=$$((missing + 1))
    else
      printf '  %s%s%s  %-16s %-24s %s%s%s\n' "$$YLW" "$$S_WARN" "$$R" "$$label" "not found" "$$D" "$$note" "$$R"
    fi
  }

  printf '  %sREQUIRED%s\n' "$$B" "$$R"
  row java    'Java'           1 'Backend and Android builds'
  row docker  'Docker'         1 'Infrastructure containers'
  row pnpm    'pnpm'           1 'Web dependencies and scripts'
  row anvil   'Anvil'          1 'Android build and run'
  printf '\n  %sOPTIONAL%s\n' "$$B" "$$R"
  row compose 'Docker Compose' 0 'Needed by infra-* commands'
  row node    'Node.js'        0 'Next.js runtime'
  row git     'Git'            0 'Branch info in the banner'
  row jq      'jq'             0 'Needed by api-docs'
  row curl    'curl'           0 'Needed by api-docs'
  row fzf     'fzf'            0 'Fuzzy-search menu'
  printf '\n'

  if [ "$$missing" -gt 0 ]; then
    printf '  %s%s%s  %d required tool(s) missing\n' "$$RED" "$$S_FAIL" "$$R" "$$missing"
    exit 1
  fi
  printf '  %s%s%s  All required tools are available\n' "$$GRN" "$$S_OK" "$$R"
endef

define MENU_SCRIPT
  trap : INT
  trap 'printf "\n"; exit 0' TERM
  mk() { "$$MK_BIN" -f "$$MK_FILE" "$$@"; }
  tasks() { mk -s _targets; }
  have_fzf() { [ -z "$$NO_FZF" ] && command -v fzf >/dev/null 2>&1; }

  confirm() {
    printf '\n  %s%s%s  %s [y/N] ' "$$YLW" "$$S_WARN" "$$R" "$$1"
    read -r reply || return 1
    case "$$reply" in [Yy]|[Yy][Ee][Ss]) return 0 ;; *) return 1 ;; esac
  }

  pick_fzf() {
    out=$$(tasks | awk -F'\t' -v col="$$UI_COLOR" '
      BEGIN { if (col != "") { esc = sprintf("%c", 27); rst = esc "[0m"; split("36 33 34 32 35 96 94 90", pal, " ") } }
      $$2 != "menu" {
        if ($$1 != last) { idx++; last = $$1 }
        c = (col != "") ? esc "[1;" pal[(idx - 1) % 8 + 1] "m" : ""
        printf "%s\t%s%-24s%s %-26s %s\n", $$2, c, toupper($$1), rst, $$2, $$3
      }' | fzf --ansi --layout=reverse --height=75% --border=rounded \
               --prompt="$$S_PROMPT " --pointer="$$S_ARROW" \
               --header="type to filter $$S_MID enter to run $$S_MID esc to quit" \
               --delimiter='\t' --with-nth=2 \
               --color='pointer:6,prompt:6,header:8,border:8,hl:3,hl+:3')
    rc=$$?
    [ "$$rc" -eq 0 ] || return "$$rc"
    CHOICE=$$(printf '%s' "$$out" | cut -f1)
  }

  pick_plain() {
    n=0; last=''
    while IFS=$$'\t' read -r sec tgt desc; do
      [ "$$tgt" = menu ] && continue
      if [ "$$sec" != "$$last" ]; then
        printf '\n  %s%s%s\n' "$$B" "$$(printf '%s' "$$sec" | tr '[:lower:]' '[:upper:]')" "$$R"
        last=$$sec
      fi
      n=$$((n + 1)); names[$$n]=$$tgt
      printf '   %s%2d%s  %-26s %s\n' "$$CYN" "$$n" "$$R" "$$tgt" "$$desc"
    done < <(tasks)
    printf '\n  %s%s%s number or name %s(q to quit)%s ' "$$CYN" "$$S_PROMPT" "$$R" "$$D" "$$R"
    read -r ans || return 1
    case "$$ans" in ''|q|Q|quit|exit) return 1 ;; esac
    if [ "$$ans" -ge 1 ] 2>/dev/null && [ "$$ans" -le "$$n" ]; then
      CHOICE=$${names[$$ans]}
    else
      CHOICE=$$ans
    fi
    if ! tasks | cut -f2 | grep -qx -- "$$CHOICE"; then
      printf '\n  %s%s%s  Unknown command: %s\n' "$$RED" "$$S_FAIL" "$$R" "$$CHOICE"
      sleep 1
      return 3
    fi
  }

  first=1
  while :; do
    [ "$$first" = 1 ] || printf '\033[H\033[2J'
    first=0
    mk _banner
    CHOICE=''
    if have_fzf; then
      pick_fzf; rc=$$?
      case "$$rc" in
        0) ;;
        1|130) break ;;
        *) NO_FZF=1; continue ;;
      esac
    else
      pick_plain; rc=$$?
      case "$$rc" in
        0) ;;
        1) break ;;
        *) continue ;;
      esac
    fi
    case "$$CHOICE" in
      clean|clean-*|infra-down) confirm "Run $${B}$$CHOICE$${R}?" || continue ;;
    esac
    printf '\n'
    mk "$$CHOICE"
    printf '  %sEnter to return to the menu %s q to quit%s ' "$$D" "$$S_MID" "$$R"
    read -r reply || break
    case "$$reply" in q|Q) break ;; esac
  done
  printf '\n'
endef
