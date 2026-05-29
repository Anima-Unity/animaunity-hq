# adr-005 — Discord CI Notification Strategy

## Status
**Accepted** - Implemented

## Context
Need CI/CD notification strategy to avoid redundant and confusing notifications.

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

## Workflow
1. Developer creates PR → Notification to #eng-general
2. PR merged → Notification to #eng-general
3. Docs updated → Notification to #api-docs
4. Daily standup → Posted to #standup

## Consequences
- ✅ No redundant notifications
- ✅ Clear distinction between event types
- ✅ Good visual feedback in Discord with color coding
- ✅ Setup via GitHub secrets (DISCORD_WEBHOOK_URL)
- ⚠️ No notifications for push to feature branches

## Related PRs
- #27 - Environment Configuration
- #31 - Documentation Updates

## Date
May 2026

## Last Updated
May 17, 2026 - Updated implementation details