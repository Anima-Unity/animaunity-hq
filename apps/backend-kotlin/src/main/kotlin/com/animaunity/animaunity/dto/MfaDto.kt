package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty

// Request DTOs
// SetupMfaRequest is empty - MFA setup uses current authenticated user
class SetupMfaRequest

data class VerifyMfaRequest(
    @JsonProperty("code")
    val code: String
)

data class DisableMfaRequest(
    @JsonProperty("code")
    val code: String
)

// Response DTOs
data class MfaSetupResponse(
    @JsonProperty("data")
    val data: MfaSetupData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class MfaSetupData(
    @JsonProperty("secret")
    val secret: String,
    
    @JsonProperty("qr_code_url")
    val qrCodeUrl: String,
    
    @JsonProperty("enabled")
    val enabled: Boolean = false
)

data class MfaVerifyResponse(
    @JsonProperty("data")
    val data: MfaVerifyData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class MfaVerifyData(
    @JsonProperty("enabled")
    val enabled: Boolean,
    
    @JsonProperty("verified_at")
    val verifiedAt: String?
)

data class MfaStatusResponse(
    @JsonProperty("data")
    val data: MfaStatusData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class MfaStatusData(
    @JsonProperty("enabled")
    val enabled: Boolean,
    
    @JsonProperty("verified")
    val verified: Boolean
)