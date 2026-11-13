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

# Load root environment, but expose only non-empty variables required by active projects.
-include $(ROOT)/.env
unexport
EXPORT_VARS := SERVER_PORT SPRING_PROFILE DB_URL DB_USER DB_PASSWORD \
  JWT_SECRET JWT_EXPIRATION JWT_REFRESH_EXPIRATION JWT_MAX_REFRESH_TOKENS \
  CRYPTO_KEY RATE_LIMIT_RPM RATE_LIMIT_BURST GOOGLE_CLIENT_ID FRONTEND_URL MAIL_FROM \
  S3_ENDPOINT S3_REGION S3_ACCESS_KEY S3_SECRET_KEY S3_BUCKET \
  REDIS_HOST REDIS_PORT REDIS_PASSWORD MAIL_HOST MAIL_PORT MAIL_USERNAME MAIL_PASSWORD \
  NEXT_PUBLIC_API_URL
$(foreach v,$(EXPORT_VARS),$(if $(strip $($(v))),$(eval export $(v))))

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

# ── Tree + extra UI wiring ────────────────────────────────────────────────────
# Tree glyphs for path output (Unicode, or ASCII when ASCII=1 / non-UTF-8 locale).
ifneq ($(or $(strip $(ASCII)),$(if $(UTF8),,1)),)
  S_BR := +-
  S_LF := +-
  S_PI := |
else
  S_BR := ├─
  S_LF := └─
  S_PI := │
endif

# Extra context handed to every embedded script (tree rendering, doctor).
UI_ENV += S_BULLET='$(S_BULLET)' S_BR='$(S_BR)' S_LF='$(S_LF)' S_PI='$(S_PI)' \
          UI_ROOT='$(ROOT)' UI_COMPOSE='$(COMPOSE_PROJECT_NAME)' UI_COMPOSE_FILE='$(COMPOSE_FILE)' \
          UI_BACKEND='$(BACKEND_DIR)' UI_ANDROID='$(ANDROID_DIR)' UI_WEB='$(WEB_DIR)' \
          UI_INFRA='$(INFRA_DIR)' UI_MOBILE='$(ROOT)/animaunity-mobile'

# ── Web / Infra UI ────────────────────────────────────────────────────────────
# Output pnpm, Next.js, ESLint, tsc dan docker compose dialirkan lewat
# WEB_LOG_SCRIPT / INFRA_LOG_SCRIPT (lihat Embedded scripts).
#   make dev-web RAW=1      output native, tanpa formatter
WEB_UI = $(UI_ENV) bash -c "$$WEB_LOG_SCRIPT"
INFRA_UI = $(UI_ENV) bash -c "$$INFRA_LOG_SCRIPT"
ifneq ($(strip $(RAW)),)
  WEB_PIPE :=
  INFRA_PIPE :=
else
  WEB_PIPE = 2>&1 | $(WEB_UI)
  INFRA_PIPE = 2>&1 | $(INFRA_UI)
endif

# Linear path tree: monorepo root, then every folder below it.
#   tree_path /abs/path/to/animaunity-hq/animaunity-web
TREE_FN = tree_path() { p="$$1"; [ -n "$$p" ] || return 0; p="$${p%/}"; root='$(ROOT)'; \
  case "$$p" in \
    "$$root") rel='' ;; \
    "$$root"/*) rel="$${p/"$$root"\//}" ;; \
    *) printf '  $(GRAY)$(S_BULLET)$(RESET) $(BOLD)%s$(RESET)\n' "$${p/"$$HOME"/\~}"; return 0 ;; \
  esac; \
  printf '  $(GRAY)$(S_BULLET)$(RESET) $(BOLD)%s$(RESET)\n' "$$(basename "$$root")"; \
  [ -n "$$rel" ] || return 0; \
  IFS=/ read -ra segs <<< "$$rel"; n=0; for s in "$${segs[@]}"; do n=$$((n + 1)); done; \
  i=0; pad='  '; \
  for s in "$${segs[@]}"; do \
    i=$$((i + 1)); \
    if [ "$$i" -eq "$$n" ]; then clr='$(BOLD)$(CYAN)'; else clr='$(GRAY)'; fi; \
    printf '%s$(GRAY)$(S_LF)$(RESET) %s%s$(RESET)\n' "$$pad" "$$clr" "$$s"; \
    pad="$$pad   "; \
  done; }

# ── Task runner ───────────────────────────────────────────────────────────────
# $(call RUN_TASK,<command>,<SECTION>,<description>)
# Prints a header, streams the native output untouched, then reports the result
# with elapsed time. The original exit code is always preserved.
FMT_TIME = fmt() { if [ "$$1" -ge 60 ]; then printf '%dm %02ds' "$$(($$1 / 60))" "$$(($$1 % 60))"; else printf '%ds' "$$1"; fi; }

define RUN_TASK
  @{ \
    $(FMT_TIME); \
    $(TREE_FN); \
    printf '\n  $(BOLD)$(CYAN)$(S_ARROW) %s$(RESET) $(GRAY)$(S_SEP)$(RESET) $(BOLD)%s$(RESET)\n' "$(2)" "$(3)"; \
    printf '  $(GRAY)$(RULE)$(RESET)\n'; \
    tree_path '$(or $(4),$(if $(filter cd,$(word 1,$(1))),$(patsubst "%",%,$(word 2,$(1)))))'; \
    printf '\n'; \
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
	$(call RUN_TASK,$(COMPOSE) up -d $(INFRA_PIPE),INFRASTRUCTURE,Start services,$(COMPOSE_FILE))

infra-down: ## Stop infrastructure (volumes are kept)
	$(call RUN_TASK,$(COMPOSE) down $(INFRA_PIPE),INFRASTRUCTURE,Stop services,$(COMPOSE_FILE))

infra-ps: ## Show infrastructure status
	$(call RUN_TASK,$(COMPOSE) ps $(INFRA_PIPE),INFRASTRUCTURE,Show service status,$(COMPOSE_FILE))

infra-logs: ## Follow infrastructure logs
	$(call RUN_TASK,$(COMPOSE) logs -f $(INFRA_PIPE),INFRASTRUCTURE,Stream service logs,$(COMPOSE_FILE))

##@ Backend (Spring Boot)
dev-api: ## Run the development server (LEVEL=WARN, RAW=1)
	$(call RUN_TASK,cd "$(BACKEND_DIR)" && env $(foreach v,$(EXPORT_VARS),$(if $(strip $($(v))),,-u $(v))) $(API_ENV) SPRING_PROFILE=development ./gradlew bootRun $(API_FLAGS) $(API_PIPE),BACKEND,Start Spring Boot)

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
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm run dev $(WEB_PIPE),WEB,Start Next.js)

build-web: ## Build the Next.js application
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm run build $(WEB_PIPE),WEB,Build Next.js)

lint-web: ## Run ESLint
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm run lint $(WEB_PIPE),WEB,Run ESLint)

type-check-web: ## Run TypeScript compiler checks
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm exec tsc --noEmit $(WEB_PIPE),WEB,Run TypeScript checks)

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
	$(call RUN_TASK,cd "$(WEB_DIR)" && pnpm install $(WEB_PIPE),WEB,Install dependencies)

##@ Clean
clean: clean-api clean-android clean-web ## Clean every build artifact

clean-api: ## Clean backend build artifacts
	$(call RUN_TASK,cd "$(BACKEND_DIR)" && ./gradlew clean,BACKEND,Clean backend artifacts)

clean-android: ## Clean Android build artifacts
	$(call RUN_TASK,cd "$(ANDROID_DIR)" && anvil clean --project-dir .,ANDROID / ANVIL,Clean Android artifacts)

clean-web: ## Clean Next.js build output
	$(call RUN_TASK,rm -rf "$(WEB_DIR)/.next",WEB,Clean Next.js output,$(WEB_DIR)/.next)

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
export MENU_SCRIPT DOCTOR_SCRIPT API_LOG_SCRIPT ANDROID_LOG_SCRIPT WEB_LOG_SCRIPT INFRA_LOG_SCRIPT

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

define WEB_LOG_SCRIPT
  trap '' INT
  re_ansi=$$'\033\\[[0-9;?]*[A-Za-z]'
  re_next='Next\.js[[:space:]]+([0-9][^[:space:]]*)(.*)$$'
  re_url='(Local|Network):[[:space:]]+(http[^[:space:]]+)'
  re_ready='[Rr]eady[[:space:]]+in[[:space:]]+([0-9.]+[[:space:]]*(ms|s))'
  re_req='^[[:space:]]*(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)[[:space:]]+([^[:space:]]+)[[:space:]]+([0-9]{3})[[:space:]]+in[[:space:]]+(.*)$$'
  re_mark='^[[:space:]]*(✓|✔|⚠|⨯|✖|○)[[:space:]]+(.*)$$'
  re_route='^[[:space:]]*(┌|├|└)[[:space:]]'
  re_head='^>[[:space:]]+([^[:space:]]+)[[:space:]]+([^[:space:]]+)[[:space:]]+/[^[:space:]]*$$'
  re_prog='^Progress:[[:space:]]+resolved[[:space:]]+([0-9]+)'
  re_pkg='^[[:space:]]*\+[[:space:]]+([@A-Za-z0-9._/-]+)[[:space:]]+([0-9][^[:space:]]*)'
  re_perr='^[[:space:]]*(ERR_PNPM_[A-Z_]+|ELIFECYCLE|ERROR)([[:space:]].*)?$$'
  re_pwarn='^[[:space:]]*WARN[[:space:]]+(.*)$$'
  re_file='^(/|\./)[^[:space:]]*\.[A-Za-z0-9]+$$'
  re_diag='^[[:space:]]+([0-9]+:[0-9]+)[[:space:]]+(error|warning|Error:|Warning:)[[:space:]]+(.*)$$'
  re_tsc='^(.+)\(([0-9]+),([0-9]+)\):[[:space:]]+(error|warning)[[:space:]]+(TS[0-9]+):[[:space:]]+(.*)$$'
  re_rule='^(.*[^[:space:]])[[:space:]]{2,}([^[:space:]]+)$$'
  rootp=$${UI_ROOT:-$$PWD}
  rb=$$(basename "$$rootp")
  tty=0; if [ -t 1 ]; then tty=1; fi
  cols=$$(tput cols 2>/dev/null) || cols=80
  case "$$cols" in ''|*[^0-9]*) cols=80 ;; esac
  if [ "$$S_OK" = '+' ]; then fr=('.  ' '.. ' '...' ' ..'); nfr=4; else fr=(⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏); nfr=10; fi
  i=0; spun=0; ready=0; buf=''; ph='Preparing'; blank=0
  u_local=''; u_net=''; cur=''; mode=''; tn=0; tf_path=(); tf_diag=(); isl=()
  ft() {
    if [ "$$1" -ge 60 ]; then printf -v tm '%dm %02ds' "$$(($$1 / 60))" "$$(($$1 % 60))"; else printf -v tm '%ds' "$$1"; fi
  }
  spin() {
    if [ "$$tty" = 0 ] || [ "$$ready" = 1 ]; then return 0; fi
    i=$$(( (i + 1) % nfr ))
    ft "$$SECONDS"
    body="$$ph $$S_MID $$tm"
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
  rel_of() {
    local a=$$1
    case "$$a" in
      ./*) a=$$PWD/$${a:2} ;;
      /*) ;;
      *) a=$$PWD/$$a ;;
    esac
    case "$$a" in
      "$$rootp"/*) REL=$${a/"$$rootp"\//} ;;
      *) REL=$${a/\//} ;;
    esac
  }
  fmt_diag() {
    local lc lvl=$$2 msg=$$3 rule=''
    case "$$lvl" in error|Error:) lc=$$RED; lvl=error ;; *) lc=$$YLW; lvl=warn ;; esac
    if [[ $$msg =~ $$re_rule ]]; then msg=$${BASH_REMATCH[1]}; rule=$${BASH_REMATCH[2]}; fi
    if [ -n "$$rule" ]; then rule="  $$D$$rule$$R"; fi
    printf -v DIAG '%s%-8s%s %s%-5s%s %s%s' "$$D" "$$1" "$$R" "$$lc" "$$lvl" "$$R" "$$msg" "$$rule"
  }
  add_diag() {
    if [ "$$tn" -gt 0 ] && [ "$${tf_path[$$((tn - 1))]}" = "$$1" ]; then
      tf_diag[$$((tn - 1))]+=$$'\n'"$$2"
    else
      tf_path[$$tn]=$$1; tf_diag[$$tn]=$$2; tn=$$((tn + 1))
    fi
  }
  cp_len() {
    local x y j=0
    IFS=/ read -ra x <<< "$$1"; IFS=/ read -ra y <<< "$$2"
    while [ -n "$${x[$$j]+s}" ] && [ -n "$${y[$$j]+s}" ] && [ "$${x[$$j]}" = "$${y[$$j]}" ]; do j=$$((j + 1)); done
    CP=$$j
  }
  flush_tree() {
    [ "$$tn" -gt 0 ] || return 0
    local k=0 j d m c e pre dl g nm
    local -a CUR
    printf '  %s%s%s %s%s%s\n' "$$D" "$$S_BULLET" "$$R" "$$B" "$$rb" "$$R"
    while [ "$$k" -lt "$$tn" ]; do
      IFS=/ read -ra CUR <<< "$${tf_path[$$k]}"
      m=0; while [ -n "$${CUR[$$((m + 1))]+s}" ]; do m=$$((m + 1)); done
      d=0
      while [ "$$d" -le "$$m" ]; do
        isl[$$d]=1; j=$$((k + 1))
        while [ "$$j" -lt "$$tn" ]; do
          cp_len "$${tf_path[$$k]}" "$${tf_path[$$j]}"
          if [ "$$CP" -gt "$$d" ]; then j=$$((j + 1)); continue; fi
          if [ "$$CP" -eq "$$d" ]; then isl[$$d]=0; fi
          break
        done
        d=$$((d + 1))
      done
      c=0; if [ "$$k" -gt 0 ]; then cp_len "$${tf_path[$$((k - 1))]}" "$${tf_path[$$k]}"; c=$$CP; fi
      if [ "$$c" -gt "$$m" ]; then c=$$m; fi
      d=$$c
      while [ "$$d" -le "$$m" ]; do
        pre='  '; e=0
        while [ "$$e" -lt "$$d" ]; do
          if [ "$${isl[$$e]}" = 1 ]; then pre=$$pre'   '; else pre=$$pre$$D$$S_PI$$R'  '; fi
          e=$$((e + 1))
        done
        if [ "$${isl[$$d]}" = 1 ]; then g=$$S_LF; else g=$$S_BR; fi
        if [ "$$d" -eq "$$m" ]; then nm=$$B$${CUR[$$d]}$$R; else nm=$$CYN$${CUR[$$d]}$$R; fi
        printf '%s%s%s%s %s\n' "$$pre" "$$D" "$$g" "$$R" "$$nm"
        d=$$((d + 1))
      done
      pre='  '; e=0
      while [ "$$e" -le "$$m" ]; do
        if [ "$${isl[$$e]}" = 1 ]; then pre=$$pre'   '; else pre=$$pre$$D$$S_PI$$R'  '; fi
        e=$$((e + 1))
      done
      while IFS= read -r dl; do printf '%s%s\n' "$$pre" "$$dl"; done <<< "$${tf_diag[$$k]}"
      k=$$((k + 1))
    done
    tf_path=(); tf_diag=(); tn=0
    printf '\n'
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
    if [ -z "$$line" ]; then
      if [ "$$tn" -eq 0 ] && [ "$$blank" = 0 ]; then printf '\n'; blank=1; fi
      continue
    fi
    blank=0
    if [[ $$line =~ $$re_file ]]; then
      rel_of "$$line"; cur=$$REL; continue
    fi
    if [ -n "$$cur" ] && [[ $$line =~ $$re_diag ]]; then
      fmt_diag "$${BASH_REMATCH[1]}" "$${BASH_REMATCH[2]}" "$${BASH_REMATCH[3]}"; add_diag "$$cur" "$$DIAG"; continue
    fi
    if [[ $$line =~ $$re_tsc ]]; then
      rel_of "$$PWD/$${BASH_REMATCH[1]}"; tp=$$REL
      fmt_diag "$${BASH_REMATCH[2]}:$${BASH_REMATCH[3]}" "$${BASH_REMATCH[4]}" "$${BASH_REMATCH[5]} $${BASH_REMATCH[6]}"
      add_diag "$$tp" "$$DIAG"; mode=tsc; continue
    fi
    if [ "$$mode" = tsc ] && [ "$$tn" -gt 0 ] && [[ $$line == '  '* ]]; then
      read -r tl <<< "$$line"
      tf_diag[$$((tn - 1))]+=$$'\n'"    $$D$$tl$$R"
      continue
    fi
    if [ "$$tn" -gt 0 ]; then flush_tree; fi
    cur=''; mode=''
    if [[ $$line =~ $$re_next ]]; then
      ver=$${BASH_REMATCH[1]}; rest=$${BASH_REMATCH[2]}; read -r rest <<< "$$rest"
      printf '\n  %s%s%s %sNext.js %s%s  %s%s%s\n' "$$CYN" "$$S_ARROW" "$$R" "$$B" "$$ver" "$$R" "$$D" "$$rest" "$$R"
    elif [[ $$line =~ $$re_url ]]; then
      if [ "$${BASH_REMATCH[1]}" = Local ]; then u_local=$${BASH_REMATCH[2]}; else u_net=$${BASH_REMATCH[2]}; fi
    elif [[ $$line =~ $$re_ready ]]; then
      ready=1; rt=$${BASH_REMATCH[1]}
      printf '\n  %s%s  READY%s    %s%s%s  %s%s ready in %s%s\n' "$$GRN" "$$S_OK" "$$R" "$$CYN" "$${u_local:-http://localhost:3000}" "$$R" "$$D" "$$S_MID" "$$rt" "$$R"
      if [ -n "$$u_net" ]; then printf '  %s            network %s%s\n' "$$D" "$$u_net" "$$R"; fi
      printf '\n'
    elif [[ $$line =~ $$re_req ]]; then
      rm=$${BASH_REMATCH[1]}; rp=$${BASH_REMATCH[2]}; rs=$${BASH_REMATCH[3]}; rd=$${BASH_REMATCH[4]}
      case "$$rm" in GET) mc=$$GRN ;; POST) mc=$$CYN ;; PUT|PATCH) mc=$$YLW ;; DELETE) mc=$$RED ;; *) mc=$$D ;; esac
      case "$${rs:0:1}" in 2) sc=$$GRN ;; 3) sc=$$CYN ;; 4) sc=$$YLW ;; *) sc=$$RED ;; esac
      printf '  %s%-7s%s %s%s%s  %s%s%s  %s%s%s\n' "$$mc" "$$rm" "$$R" "$$sc" "$$rs" "$$R" "$$D" "$$rp" "$$R" "$$D" "$$rd" "$$R"
    elif [[ $$line =~ $$re_mark ]]; then
      mk=$${BASH_REMATCH[1]}; msg=$${BASH_REMATCH[2]}; ph=$$msg
      case "$$mk" in
        ✓|✔)
          case "$$msg" in
            Compiled*|Starting*) printf '  %s%s %s%s\n' "$$D" "$$S_OK" "$$msg" "$$R" ;;
            *) printf '  %s%s%s %s\n' "$$GRN" "$$S_OK" "$$R" "$$msg" ;;
          esac ;;
        ⚠) printf '  %s%s %s%s\n' "$$YLW" "$$S_WARN" "$$msg" "$$R" ;;
        ⨯|✖) printf '  %s%s %s%s\n' "$$RED" "$$S_FAIL" "$$msg" "$$R" ;;
        *) printf '  %s%s %s%s\n' "$$D" "$$S_MID" "$$msg" "$$R" ;;
      esac
    elif [[ $$line =~ $$re_route ]]; then
      printf '  %s%s%s\n' "$$D" "$$line" "$$R"
    elif [[ $$line == Route\ * ]]; then
      printf '  %s%s%s\n' "$$B" "$$line" "$$R"
    elif [[ $$line =~ $$re_pkg ]]; then
      printf '  %s+%s %s %s%s%s\n' "$$GRN" "$$R" "$${BASH_REMATCH[1]}" "$$D" "$${BASH_REMATCH[2]}" "$$R"
    elif [[ $$line =~ $$re_head ]]; then
      ph="Running $${BASH_REMATCH[2]}"
      printf '  %s%s%s %s%s%s %s%s%s\n' "$$CYN" "$$S_ARROW" "$$R" "$$B" "$${BASH_REMATCH[2]}" "$$R" "$$D" "$${BASH_REMATCH[1]}" "$$R"
    elif [[ $$line =~ $$re_prog ]]; then
      ph="Installing dependencies $$S_MID $${BASH_REMATCH[1]} resolved"
    elif [[ $$line =~ $$re_perr ]]; then
      printf '  %s%s %s%s\n' "$$RED" "$$S_FAIL" "$$line" "$$R"
    elif [[ $$line =~ $$re_pwarn ]]; then
      printf '  %s%s %s%s\n' "$$YLW" "$$S_WARN" "$${BASH_REMATCH[1]}" "$$R"
    elif [[ $$line == Done\ in\ * ]]; then
      printf '  %s%s %s%s\n' "$$GRN" "$$S_OK" "$$line" "$$R"
    elif [[ $$line == 'Failed to compile'* || $$line == 'Type error'* || $$line == *'Module not found'* ]]; then
      printf '  %s%s%s%s\n' "$$B" "$$RED" "$$line" "$$R"
    elif [[ $$line == '> '* ]]; then
      printf '  %s%s%s\n' "$$D" "$$line" "$$R"
    else
      printf '  %s\n' "$$line"
    fi
  done
  if [ "$$tn" -gt 0 ]; then flush_tree; fi
  exit 0
endef

define INFRA_LOG_SCRIPT
  trap '' INT
  re_ansi=$$'\033\\[[0-9;?]*[A-Za-z]'
  re_res='^[[:space:]]*[^[:alnum:][:space:]]*[[:space:]]*(Container|Network|Volume|Image)[[:space:]]+([^[:space:]]+)[[:space:]]+(.+)$$'
  re_svc='^([A-Za-z0-9][A-Za-z0-9_.-]*)[[:space:]]+\|[[:space:]]?(.*)$$'
  proj=$${UI_COMPOSE:-}
  if [ -n "$$UI_COLOR" ]; then
    e=$$'\033'; pal=("$$e[0;36m" "$$e[0;35m" "$$e[0;34m" "$$e[0;33m" "$$e[0;32m")
  else
    pal=('' '' '' '' '')
  fi
  declare -A seen
  npal=0
  short_name() {
    local n=$$1
    if [ -n "$$proj" ]; then
      case "$$n" in "$$proj"-*) n=$${n/"$$proj"-/} ;; "$$proj"_*) n=$${n/"$$proj"_/} ;; esac
    fi
    if [[ $$n =~ ^(.+)-[0-9]+$$ ]]; then n=$${BASH_REMATCH[1]}; fi
    SVC=$$n
  }
  state_style() {
    case "$$1" in
      Recreated*|Started*|Running*|Healthy*|Created*|Stopped*|Removed*|Exited*|Pulled*|Built*|Done*) SYM=$$S_OK; CLR=$$GRN ;;
      Error*|Unhealthy*|Failed*) SYM=$$S_FAIL; CLR=$$RED ;;
      Waiting*|Starting*|Creating*|Stopping*|Removing*|Restarting*|Recreate*|Pulling*|Building*|Killing*|Killed*) SYM=$$S_ARROW; CLR=$$CYN ;;
      *) SYM=$$S_MID; CLR=$$D ;;
    esac
  }
  while IFS= read -r line || [ -n "$$line" ]; do
    if [[ $$line == *$$'\r'* ]]; then
      IFS=$$'\r' read -ra segs <<< "$$line"
      line=''
      for seg in "$${segs[@]}"; do line=$$seg; done
    fi
    if [[ $$line == *$$'\033'* ]]; then
      while [[ $$line =~ $$re_ansi ]]; do line=$${line/"$${BASH_REMATCH[0]}"/}; done
    fi
    if [ -z "$$line" ]; then continue; fi
    if [[ $$line =~ $$re_res ]]; then
      kind=$${BASH_REMATCH[1]}; nm=$${BASH_REMATCH[2]}; st=$${BASH_REMATCH[3]}
      read -r st <<< "$$st"
      short_name "$$nm"; state_style "$$st"
      printf '  %s%s%s %-10s %-24.24s %s%s%s\n' "$$CLR" "$$SYM" "$$R" "$${kind,,}" "$$SVC" "$$CLR" "$$st" "$$R"
    elif [[ $$line =~ $$re_svc ]]; then
      nm=$${BASH_REMATCH[1]}; msg=$${BASH_REMATCH[2]}
      short_name "$$nm"
      if [ -z "$${seen[$$SVC]+s}" ]; then seen[$$SVC]=$$npal; npal=$$((npal + 1)); fi
      c=$${pal[$$(( $${seen[$$SVC]} % 5 ))]}
      case "$$msg" in
        *ERROR*|*FATAL*|*PANIC*|*panic*) mc=$$RED ;;
        *WARN*|*warning*) mc=$$YLW ;;
        *) mc='' ;;
      esac
      printf '  %s%-10.10s%s %s%s%s %s%s%s\n' "$$c" "$$SVC" "$$R" "$$D" "$$S_PI" "$$R" "$$mc" "$$msg" "$$R"
    elif [[ $$line == NAME\ * || $$line == SERVICE\ * ]]; then
      printf '  %s%s%s\n' "$$D" "$$line" "$$R"
    elif [[ $$line == *'level=error'* || $$line == Error* || $$line == error* || $$line == Cannot* || $$line == Failed* ]]; then
      printf '  %s%s %s%s\n' "$$RED" "$$S_FAIL" "$$line" "$$R"
    elif [[ $$line == *'level=warning'* || $$line == WARN* ]]; then
      printf '  %s%s %s%s\n' "$$YLW" "$$S_WARN" "$$line" "$$R"
    elif [[ $$line == *' Up '* || $$line == *'(healthy)'* || $$line == *' Exited '* || $$line == *'(unhealthy)'* ]]; then
      l=$${line//'(unhealthy)'/$${RED}(unhealthy)$${R}}
      l=$${l//'(healthy)'/$${GRN}(healthy)$${R}}
      l=$${l// Up / $${GRN}Up$${R} }
      l=$${l// Exited / $${RED}Exited$${R} }
      printf '  %s\n' "$$l"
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
  short() { printf '%s' "$${1/"$$HOME"/\~}"; }

  missing=0
  row() {
    id=$$1; label=$$2; req=$$3; note=$$4; end=$$5
    if [ "$$end" = 1 ]; then br=$$S_LF; gd='   '; else br=$$S_BR; gd="$$S_PI  "; fi
    bin=$$id; if [ "$$id" = compose ]; then bin=docker; fi
    if probe "$$id"; then
      ver=$$(v_$$id 2>/dev/null | head -n 1)
      printf '  %s%s%s %s%s%s %-15s %-20s %s%s%s\n' "$$D" "$$br" "$$R" "$$GRN" "$$S_OK" "$$R" "$$label" "$${ver:-installed}" "$$D" "$$note" "$$R"
      printf '  %s%s  %s%s\n' "$$D" "$$gd" "$$(short "$$(command -v "$$bin")")" "$$R"
    elif [ "$$req" = 1 ]; then
      printf '  %s%s%s %s%s%s %-15s %-20s %s%s%s\n' "$$D" "$$br" "$$R" "$$RED" "$$S_FAIL" "$$R" "$$label" "not found" "$$D" "$$note" "$$R"
      missing=$$((missing + 1))
    else
      printf '  %s%s%s %s%s%s %-15s %-20s %s%s%s\n' "$$D" "$$br" "$$R" "$$YLW" "$$S_WARN" "$$R" "$$label" "not found" "$$D" "$$note" "$$R"
    fi
  }

  printf '  %sREQUIRED%s\n' "$$B" "$$R"
  row java    'Java'           1 'Backend and Android builds' 0
  row docker  'Docker'         1 'Infrastructure containers' 0
  row pnpm    'pnpm'           1 'Web dependencies and scripts' 0
  row anvil   'Anvil'          1 'Android build and run' 1
  printf '\n  %sOPTIONAL%s\n' "$$B" "$$R"
  row compose 'Docker Compose' 0 'Needed by infra-* commands' 0
  row node    'Node.js'        0 'Next.js runtime' 0
  row git     'Git'            0 'Branch info in the banner' 0
  row jq      'jq'             0 'Needed by api-docs' 0
  row curl    'curl'           0 'Needed by api-docs' 0
  row fzf     'fzf'            0 'Fuzzy-search menu' 1

  proj_row() {
    p=$$1; req=$$2; mark=$$3; note=$$4; child=$$5; end=$$6
    name=$$(basename "$$p")
    if [ "$$end" = 1 ]; then br=$$S_LF; gd='   '; else br=$$S_BR; gd="$$S_PI  "; fi
    if [ -d "$$p" ]; then
      sym=$$S_OK; clr=$$GRN
      if [ -n "$$mark" ]; then
        if [ -e "$$p/$$mark" ]; then :; else sym=$$S_WARN; clr=$$YLW; note="$$mark missing"; fi
      fi
    elif [ "$$req" = 1 ]; then
      sym=$$S_FAIL; clr=$$RED; note='folder not found'; missing=$$((missing + 1))
    else
      sym=$$S_WARN; clr=$$YLW; note='folder not found'
    fi
    printf '  %s%s%s %s%s%s %-26s %s%s%s\n' "$$D" "$$br" "$$R" "$$clr" "$$sym" "$$R" "$$name" "$$D" "$$note" "$$R"
    if [ -n "$$child" ]; then
      if [ -e "$$p/$$child" ]; then csym=$$S_OK; cclr=$$GRN; else csym=$$S_FAIL; cclr=$$RED; missing=$$((missing + 1)); fi
      printf '  %s%s%s%s %s%s%s %s\n' "$$D" "$$gd" "$$S_LF" "$$R" "$$cclr" "$$csym" "$$R" "$$child"
    fi
  }

  root=$${UI_ROOT:-$$PWD}
  printf '\n  %sPROJECTS%s\n' "$$B" "$$R"
  printf '  %s%s%s %s%s%s  %s%s%s\n' "$$D" "$$S_BULLET" "$$R" "$$B" "$$(basename "$$root")" "$$R" "$$D" "$$(short "$$root")" "$$R"
  proj_row "$$UI_BACKEND" 1 gradlew '' '' 0
  proj_row "$$UI_ANDROID" 1 '' '' '' 0
  proj_row "$$UI_WEB" 1 package.json '' '' 0
  proj_row "$$UI_INFRA" 1 '' '' "$${UI_COMPOSE_FILE/"$$UI_INFRA"\//}" 0
  proj_row "$$UI_MOBILE" 0 '' 'legacy (optional)' '' 0
  if [ -e "$$root/.env" ]; then
    printf '  %s%s%s %s%s%s %s\n' "$$D" "$$S_LF" "$$R" "$$GRN" "$$S_OK" "$$R" '.env'
  else
    printf '  %s%s%s %s%s%s %-26s %s%s%s\n' "$$D" "$$S_LF" "$$R" "$$YLW" "$$S_WARN" "$$R" '.env' "$$D" 'not found' "$$R"
  fi
  printf '\n'

  if [ "$$missing" -gt 0 ]; then
    printf '  %s%s%s  %d required item(s) missing\n' "$$RED" "$$S_FAIL" "$$R" "$$missing"
    exit 1
  fi
  printf '  %s%s%s  All required tools and projects are available\n' "$$GRN" "$$S_OK" "$$R"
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
