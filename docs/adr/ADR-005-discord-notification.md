# ADR-005 — Discord CI Notification Strategy

## Status
**Accepted** - Implemented

## Context
Need to determine CI/CD notification strategy to Discord to avoid redundant and confusing notifications.

## Decision
Use event-based Discord webhook with specific triggers: PR opened/merged/closed and push to main/staging.

## Implementation
- ✅ Event-based Discord webhook
- ✅ Trigger on: PR opened/merged/closed, push to main/staging
- ✅ Color coding for different event types
- ✅ Notifications to #eng-general and #api-docs

## Discord Channels
- `#eng-general` - Development updates, PR notifications
- `#api-docs` - API documentation updates
- `#standup` - Daily standup posts
- `#tech-debt` - Tech debt reviews

## Consequences
- ✅ No redundant notifications
- ✅ Clear distinction between event types
- ✅ Good visual feedback in Discord with color coding
- ✅ Setup via GitHub secrets (DISCORD_WEBHOOK_URL)
- ⚠️ No notifications for push to feature branches

## Related PRs
- #27 - Environment Configuration
- #31 - Documentation Updates
- Various feature PRs

## Date
May 2026

## Last Updated
May 16, 2026 - Updated implementation details