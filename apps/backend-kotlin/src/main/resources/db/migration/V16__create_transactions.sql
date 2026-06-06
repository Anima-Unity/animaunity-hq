-- =============================================================================
-- V16__create_transactions.sql
-- Description: Enterprise-grade financial ledger for all payment flows.
--
-- Architecture decision:
--   transactions  = immutable financial ledger (append-only, audit trail)
--                   polymorphic: can serve donations, adoption fees, vet bills, etc.
--   donations     = domain business record (campaign context, mutable status)
--
-- Flow:
--   1. User initiates payment → INSERT INTO transactions (PENDING) + INSERT INTO donations (PENDING)
--   2. Midtrans callback    → UPDATE transactions (SETTLEMENT) → UPDATE donations via app service
--
-- This mirrors the Stripe/Midtrans dual-record pattern used in fintech:
--   - transactions is the source of truth for money movement
--   - domain tables (donations) hold business context and are synced from transactions
-- =============================================================================

CREATE TABLE IF NOT EXISTS transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- -------------------------------------------------------------------------
    -- Polymorphic reference: which domain entity this payment is for.
    -- e.g. transactionable_type = 'DONATION_CAMPAIGN', transactionable_id = <campaign_uuid>
    --      transactionable_type = 'ADOPTION',          transactionable_id = <adoption_request_uuid>
    --      transactionable_type = 'APPOINTMENT',        transactionable_id = <appointment_uuid>
    -- -------------------------------------------------------------------------
    transactionable_type VARCHAR(100) NOT NULL,
    transactionable_id UUID NOT NULL,

    -- Payer (nullable = anonymous/guest)
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,

    -- Donor/payer identity (important for guest payments)
    donor_name VARCHAR(255),
    donor_email VARCHAR(255),

    -- Optional message from payer (crowdfunding UX best practice)
    message TEXT,

    -- -------------------------------------------------------------------------
    -- Payment gateway fields (Midtrans)
    -- -------------------------------------------------------------------------
    external_id VARCHAR(255) NOT NULL,       -- Order ID sent to Midtrans (must be unique)
    snap_token VARCHAR(500),                 -- Midtrans Snap token for frontend redirect
    payment_type VARCHAR(100),               -- gopay, bank_transfer, credit_card, etc.

    -- -------------------------------------------------------------------------
    -- Financial data
    -- High-precision NUMERIC to avoid floating point errors on currency
    -- -------------------------------------------------------------------------
    amount NUMERIC(20, 4) NOT NULL,
    currency CHAR(3) NOT NULL DEFAULT 'IDR',

    -- -------------------------------------------------------------------------
    -- Status lifecycle (mirrors Midtrans transaction status)
    -- PENDING → SETTLEMENT (success) | EXPIRE | CANCEL | DENY | FAILURE
    -- -------------------------------------------------------------------------
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    settlement_time TIMESTAMP WITH TIME ZONE,

    -- -------------------------------------------------------------------------
    -- Raw audit trail — store full Midtrans webhook payload for debugging/compliance
    -- JSONB for efficient querying on PostgreSQL
    -- -------------------------------------------------------------------------
    payload_raw JSONB,

    -- -------------------------------------------------------------------------
    -- Ledger integrity: transactions are NEVER deleted (financial audit requirement)
    -- No deleted_at column intentionally — use status = CANCEL/EXPIRE instead.
    -- -------------------------------------------------------------------------
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),

    CONSTRAINT uq_transactions_external_id UNIQUE (external_id)
);

-- Polymorphic lookup
CREATE INDEX idx_transactions_transactionable
    ON transactions(transactionable_type, transactionable_id);

-- User transaction history
CREATE INDEX idx_transactions_user_id ON transactions(user_id);

-- Status filtering (dashboard, reconciliation)
CREATE INDEX idx_transactions_status ON transactions(status);

-- Settlement time range queries (financial reporting)
CREATE INDEX idx_transactions_settlement_time ON transactions(settlement_time)
    WHERE settlement_time IS NOT NULL;

-- Midtrans callback lookup by external_id
CREATE INDEX idx_transactions_external_id ON transactions(external_id);

-- Composite: all SETTLEMENT transactions for a specific entity (e.g. total raised for a campaign)
CREATE INDEX idx_transactions_entity_status
    ON transactions(transactionable_type, transactionable_id, status);
