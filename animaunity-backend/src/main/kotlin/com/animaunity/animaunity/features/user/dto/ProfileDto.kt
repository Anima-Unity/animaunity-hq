package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonFormat
import com.fasterxml.jackson.annotation.JsonProperty
import jakarta.validation.constraints.NotNull


// ============ Request DTOs ============

data class UpdateProfileRequest(
    var name: String? = null,
    var bio: String? = null,
    var phone: String? = null,
    @JsonProperty("date_of_birth")
    @JsonFormat(pattern = "yyyy-MM-dd")
    var dateOfBirth: String? = null,
    var gender: String? = null,
    var city: String? = null,
    var country: String? = null,
    @field:NotNull(message = "profile_version wajib diisi")
    @JsonProperty("profile_version")
    var profileVersion: Long? = null
)

data class DeleteAccountRequest(
    val password: String,
    val reason: String? = null
)


// ============ Response DTOs ============

data class ProfileResponse(
    @JsonProperty("data")
    val data: ProfileData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class ProfileData(
    val id: String,
    val name: String,
    val email: String,
    val role: String,
    @JsonProperty("email_verified_at")
    val emailVerifiedAt: String?,
    val bio: String?,
    val phone: String?,
    @JsonProperty("date_of_birth")
    val dateOfBirth: String?,
    val gender: String?,
    val city: String?,
    val country: String?,
    @JsonProperty("avatar_url")
    val avatarUrl: String?,
    @JsonProperty("profile_version")
    val profileVersion: Long,
    @JsonProperty("created_at")
    val createdAt: String,
    @JsonProperty("deleted_at")
    val deletedAt: String?
)

// Public profile (limited fields)
data class PublicProfileResponse(
    @JsonProperty("data")
    val data: PublicProfileData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class PublicProfileData(
    val id: String,
    val name: String,
    @JsonProperty("avatar_url")
    val avatarUrl: String?,
    val city: String?,
    val country: String?
)

// Avatar upload response
data class AvatarUploadResponse(
    @JsonProperty("data")
    val data: AvatarData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class AvatarData(
    @JsonProperty("avatar_url")
    val avatarUrl: String
)

// Account deletion response
data class AccountDeletionResponse(
    @JsonProperty("data")
    val data: AccountDeletionData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class AccountDeletionData(
    @JsonProperty("deleted_at")
    val deletedAt: String,
    val message: String
)