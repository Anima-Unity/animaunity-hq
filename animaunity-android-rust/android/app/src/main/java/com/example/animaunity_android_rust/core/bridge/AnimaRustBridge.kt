package com.example.animaunity_android_rust.core.bridge

import com.example.animaunity_android_rust.AuthGenericResult
import com.example.animaunity_android_rust.AvatarUploadResult
import com.example.animaunity_android_rust.CommunityGenericResult
import com.example.animaunity_android_rust.CommunityPostDetailResult
import com.example.animaunity_android_rust.CommunityPostListResult
import com.example.animaunity_android_rust.CommunityReplyDetailResult
import com.example.animaunity_android_rust.CommunityReplyListResult
import com.example.animaunity_android_rust.CommunityToggleResult
import com.example.animaunity_android_rust.EmailCheckResult
import com.example.animaunity_android_rust.LoginResult
import com.example.animaunity_android_rust.MfaSetupResult
import com.example.animaunity_android_rust.MfaStatusResult
import com.example.animaunity_android_rust.PetDetailResult
import com.example.animaunity_android_rust.PetGenericResult
import com.example.animaunity_android_rust.PetListResult
import com.example.animaunity_android_rust.PetMedicalListResult
import com.example.animaunity_android_rust.ProfileResult
import com.example.animaunity_android_rust.ProfileUpdateRequest
import com.example.animaunity_android_rust.SessionCheckResult
import com.example.animaunity_android_rust.SessionListResult
import com.example.animaunity_android_rust.VetAppointmentDetailResult
import com.example.animaunity_android_rust.VetAppointmentListResult
import com.example.animaunity_android_rust.VetClinicListResult
import com.example.animaunity_android_rust.VetDoctorListResult
import com.example.animaunity_android_rust.VetGenericResult
import com.example.animaunity_android_rust.VetReviewListResult
import com.example.animaunity_android_rust.authCheckEmail as uniffiAuthCheckEmail
import com.example.animaunity_android_rust.authCheckSession as uniffiAuthCheckSession
import com.example.animaunity_android_rust.authForgotPassword as uniffiAuthForgotPassword
import com.example.animaunity_android_rust.authGetEmailStatus as uniffiAuthGetEmailStatus
import com.example.animaunity_android_rust.authGetMe as uniffiAuthGetMe
import com.example.animaunity_android_rust.authGetSessions as uniffiAuthGetSessions
import com.example.animaunity_android_rust.authLogin as uniffiAuthLogin
import com.example.animaunity_android_rust.authLogout as uniffiAuthLogout
import com.example.animaunity_android_rust.authMfaDisable as uniffiAuthMfaDisable
import com.example.animaunity_android_rust.authMfaResetRequest as uniffiAuthMfaResetRequest
import com.example.animaunity_android_rust.authMfaResetVerify as uniffiAuthMfaResetVerify
import com.example.animaunity_android_rust.authMfaSetup as uniffiAuthMfaSetup
import com.example.animaunity_android_rust.authMfaStatus as uniffiAuthMfaStatus
import com.example.animaunity_android_rust.authMfaVerify as uniffiAuthMfaVerify
import com.example.animaunity_android_rust.authOauth2 as uniffiAuthOauth2
import com.example.animaunity_android_rust.authRefreshToken as uniffiAuthRefreshToken
import com.example.animaunity_android_rust.authRegister as uniffiAuthRegister
import com.example.animaunity_android_rust.authResendEmailVerification as uniffiAuthResendEmailVerification
import com.example.animaunity_android_rust.authResetPassword as uniffiAuthResetPassword
import com.example.animaunity_android_rust.authRevokeAllSessions as uniffiAuthRevokeAllSessions
import com.example.animaunity_android_rust.authRevokeOtherSessions as uniffiAuthRevokeOtherSessions
import com.example.animaunity_android_rust.authRevokeSession as uniffiAuthRevokeSession
import com.example.animaunity_android_rust.authRevokeToken as uniffiAuthRevokeToken
import com.example.animaunity_android_rust.authUploadAvatar as uniffiAuthUploadAvatar
import com.example.animaunity_android_rust.authVerifyEmail as uniffiAuthVerifyEmail
import com.example.animaunity_android_rust.authVerifyEmailLink as uniffiAuthVerifyEmailLink
import com.example.animaunity_android_rust.authVerifyPasswordResetToken as uniffiAuthVerifyPasswordResetToken
import com.example.animaunity_android_rust.communityCreatePost as uniffiCommunityCreatePost
import com.example.animaunity_android_rust.communityCreateReply as uniffiCommunityCreateReply
import com.example.animaunity_android_rust.communityDeletePost as uniffiCommunityDeletePost
import com.example.animaunity_android_rust.communityDeleteReply as uniffiCommunityDeleteReply
import com.example.animaunity_android_rust.communityGetPostDetail as uniffiCommunityGetPostDetail
import com.example.animaunity_android_rust.communityGetPosts as uniffiCommunityGetPosts
import com.example.animaunity_android_rust.communityGetReplies as uniffiCommunityGetReplies
import com.example.animaunity_android_rust.communityToggleBookmark as uniffiCommunityToggleBookmark
import com.example.animaunity_android_rust.communityToggleUpvote as uniffiCommunityToggleUpvote
import com.example.animaunity_android_rust.greet as uniffiGreet
import com.example.animaunity_android_rust.petsCreate as uniffiPetsCreate
import com.example.animaunity_android_rust.petsCreateMedicalRecord as uniffiPetsCreateMedicalRecord
import com.example.animaunity_android_rust.petsDelete as uniffiPetsDelete
import com.example.animaunity_android_rust.petsDeletePhoto as uniffiPetsDeletePhoto
import com.example.animaunity_android_rust.petsGetById as uniffiPetsGetById
import com.example.animaunity_android_rust.petsGetCatalog as uniffiPetsGetCatalog
import com.example.animaunity_android_rust.petsGetMedicalRecords as uniffiPetsGetMedicalRecords
import com.example.animaunity_android_rust.petsGetMyPets as uniffiPetsGetMyPets
import com.example.animaunity_android_rust.petsUpdate as uniffiPetsUpdate
import com.example.animaunity_android_rust.petsUploadPhoto as uniffiPetsUploadPhoto
import com.example.animaunity_android_rust.uniffiEnsureInitialized
import com.example.animaunity_android_rust.userGetProfile as uniffiUserGetProfile
import com.example.animaunity_android_rust.userUpdateProfile as uniffiUserUpdateProfile
import com.example.animaunity_android_rust.vetCreateAppointment as uniffiVetCreateAppointment
import com.example.animaunity_android_rust.vetCreateReview as uniffiVetCreateReview
import com.example.animaunity_android_rust.vetGetClinicDoctors as uniffiVetGetClinicDoctors
import com.example.animaunity_android_rust.vetGetClinicReviews as uniffiVetGetClinicReviews
import com.example.animaunity_android_rust.vetGetClinics as uniffiVetGetClinics
import com.example.animaunity_android_rust.vetGetMyAppointments as uniffiVetGetMyAppointments
import com.example.animaunity_android_rust.vetUpdateAppointmentStatus as uniffiVetUpdateAppointmentStatus

/**
 * Type-safe Kotlin gateway over the UniFFI Rust core bindings.
 * Encapsulates runtime environment parameters so UI and orchestration layers
 * do not pass storage paths, base URLs, or master keys on every call.
 */
class AnimaRustBridge(
    private val storageDir: String,
    private val apiBaseUrl: String = DEFAULT_API_BASE_URL,
    private val masterKeyHex: String = DEFAULT_MASTER_KEY_HEX
) {
    suspend fun authCheckEmail(email: String): EmailCheckResult =
        uniffiAuthCheckEmail(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authCheckSession(): SessionCheckResult =
        uniffiAuthCheckSession(storageDir = storageDir, masterKeyHex = masterKeyHex)

    suspend fun authForgotPassword(email: String): AuthGenericResult =
        uniffiAuthForgotPassword(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authGetEmailStatus(email: String): AuthGenericResult =
        uniffiAuthGetEmailStatus(
            apiBaseUrl = apiBaseUrl,
            email = email,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authGetMe(): ProfileResult =
        uniffiAuthGetMe(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authGetSessions(): SessionListResult =
        uniffiAuthGetSessions(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authLogin(
        email: String,
        password: String,
        mfaCode: String? = null
    ): LoginResult =
        uniffiAuthLogin(
            apiBaseUrl = apiBaseUrl,
            email = email,
            password = password,
            mfaCode = mfaCode,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authLogout(): AuthGenericResult =
        uniffiAuthLogout(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaDisable(code: String): MfaStatusResult =
        uniffiAuthMfaDisable(
            apiBaseUrl = apiBaseUrl,
            code = code,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaResetRequest(email: String): AuthGenericResult =
        uniffiAuthMfaResetRequest(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authMfaResetVerify(email: String, otpCode: String): AuthGenericResult =
        uniffiAuthMfaResetVerify(
            apiBaseUrl = apiBaseUrl,
            email = email,
            otpCode = otpCode
        )

    suspend fun authMfaSetup(): MfaSetupResult =
        uniffiAuthMfaSetup(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaStatus(): MfaStatusResult =
        uniffiAuthMfaStatus(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaVerify(code: String): MfaStatusResult =
        uniffiAuthMfaVerify(
            apiBaseUrl = apiBaseUrl,
            code = code,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authOauth2(
        provider: String,
        idToken: String,
        mfaCode: String? = null
    ): LoginResult =
        uniffiAuthOauth2(
            apiBaseUrl = apiBaseUrl,
            provider = provider,
            idToken = idToken,
            mfaCode = mfaCode,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRefreshToken(): LoginResult =
        uniffiAuthRefreshToken(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRegister(
        name: String,
        email: String,
        password: String,
        passwordConfirmation: String
    ): AuthGenericResult =
        uniffiAuthRegister(
            apiBaseUrl = apiBaseUrl,
            name = name,
            email = email,
            password = password,
            passwordConfirmation = passwordConfirmation
        )

    suspend fun authResendEmailVerification(email: String): AuthGenericResult =
        uniffiAuthResendEmailVerification(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authResetPassword(
        token: String,
        newPassword: String,
        newPasswordConfirmation: String
    ): AuthGenericResult =
        uniffiAuthResetPassword(
            apiBaseUrl = apiBaseUrl,
            token = token,
            newPassword = newPassword,
            newPasswordConfirmation = newPasswordConfirmation
        )

    suspend fun authRevokeAllSessions(): AuthGenericResult =
        uniffiAuthRevokeAllSessions(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRevokeOtherSessions(): AuthGenericResult =
        uniffiAuthRevokeOtherSessions(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRevokeSession(sessionId: String): AuthGenericResult =
        uniffiAuthRevokeSession(
            apiBaseUrl = apiBaseUrl,
            sessionId = sessionId,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRevokeToken(refreshToken: String?): AuthGenericResult =
        uniffiAuthRevokeToken(
            apiBaseUrl = apiBaseUrl,
            refreshToken = refreshToken,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authUploadAvatar(filePath: String): AvatarUploadResult =
        uniffiAuthUploadAvatar(
            apiBaseUrl = apiBaseUrl,
            filePath = filePath,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authVerifyEmail(token: String): AuthGenericResult =
        uniffiAuthVerifyEmail(apiBaseUrl = apiBaseUrl, token = token)

    suspend fun authVerifyEmailLink(token: String): AuthGenericResult =
        uniffiAuthVerifyEmailLink(apiBaseUrl = apiBaseUrl, token = token)

    suspend fun authVerifyPasswordResetToken(token: String): AuthGenericResult =
        uniffiAuthVerifyPasswordResetToken(apiBaseUrl = apiBaseUrl, token = token)

    suspend fun userGetProfile(): ProfileResult =
        uniffiUserGetProfile(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun userUpdateProfile(request: ProfileUpdateRequest): ProfileResult =
        uniffiUserUpdateProfile(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            request = request
        )

    // --- Pets Domain ---

    suspend fun petsGetCatalog(
        status: String? = "AVAILABLE",
        species: String? = null,
        search: String? = null,
        page: UInt = 0u,
        size: UInt = 20u
    ): PetListResult =
        uniffiPetsGetCatalog(
            apiBaseUrl = apiBaseUrl,
            status = status,
            species = species,
            search = search,
            page = page,
            size = size
        )

    suspend fun petsGetMyPets(
        status: String? = null,
        search: String? = null,
        page: UInt = 0u,
        size: UInt = 50u
    ): PetListResult =
        uniffiPetsGetMyPets(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            status = status,
            search = search,
            page = page,
            size = size
        )

    suspend fun petsGetById(petId: String): PetDetailResult =
        uniffiPetsGetById(
            apiBaseUrl = apiBaseUrl,
            petId = petId
        )

    suspend fun petsCreate(
        name: String,
        species: String? = null,
        breed: String? = null,
        color: String? = null,
        dateOfBirth: String? = null,
        ageMonths: Int? = null,
        gender: String? = null,
        size: String? = null,
        distinctiveFeatures: String? = null,
        microchipId: String? = null,
        description: String? = null
    ): PetDetailResult =
        uniffiPetsCreate(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            name = name,
            species = species,
            breed = breed,
            color = color,
            dateOfBirth = dateOfBirth,
            ageMonths = ageMonths,
            gender = gender,
            size = size,
            distinctiveFeatures = distinctiveFeatures,
            microchipId = microchipId,
            description = description
        )

    suspend fun petsUpdate(
        petId: String,
        name: String? = null,
        species: String? = null,
        breed: String? = null,
        color: String? = null,
        dateOfBirth: String? = null,
        ageMonths: Int? = null,
        gender: String? = null,
        size: String? = null,
        distinctiveFeatures: String? = null,
        status: String? = null,
        description: String? = null
    ): PetDetailResult =
        uniffiPetsUpdate(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            petId = petId,
            name = name,
            species = species,
            breed = breed,
            color = color,
            dateOfBirth = dateOfBirth,
            ageMonths = ageMonths,
            gender = gender,
            size = size,
            distinctiveFeatures = distinctiveFeatures,
            status = status,
            description = description
        )

    suspend fun petsDelete(petId: String): PetGenericResult =
        uniffiPetsDelete(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            petId = petId
        )

    suspend fun petsUploadPhoto(petId: String, filePath: String): PetDetailResult =
        uniffiPetsUploadPhoto(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            petId = petId,
            filePath = filePath
        )

    suspend fun petsDeletePhoto(petId: String, photoId: String): PetDetailResult =
        uniffiPetsDeletePhoto(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            petId = petId,
            photoId = photoId
        )

    suspend fun petsGetMedicalRecords(petId: String): PetMedicalListResult =
        uniffiPetsGetMedicalRecords(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            petId = petId
        )

    suspend fun petsCreateMedicalRecord(
        petId: String,
        recordType: String,
        title: String,
        recordDate: String,
        diagnosis: String? = null,
        prescription: String? = null,
        clinicName: String? = null,
        vetName: String? = null,
        notes: String? = null,
        weightKg: Double? = null,
        nextDueDate: String? = null
    ): PetGenericResult =
        uniffiPetsCreateMedicalRecord(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            petId = petId,
            recordType = recordType,
            title = title,
            recordDate = recordDate,
            diagnosis = diagnosis,
            prescription = prescription,
            clinicName = clinicName,
            vetName = vetName,
            notes = notes,
            weightKg = weightKg,
            nextDueDate = nextDueDate
        )

    // --- Community Domain ---

    suspend fun communityGetPosts(
        category: String? = null,
        page: UInt = 0u,
        size: UInt = 20u
    ): CommunityPostListResult =
        uniffiCommunityGetPosts(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            category = category,
            page = page,
            size = size
        )

    suspend fun communityGetPostDetail(
        postId: String,
        countView: Boolean = true
    ): CommunityPostDetailResult =
        uniffiCommunityGetPostDetail(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            postId = postId,
            countView = countView
        )

    suspend fun communityCreatePost(
        title: String,
        body: String,
        category: String
    ): CommunityPostDetailResult =
        uniffiCommunityCreatePost(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            title = title,
            bodyText = body,
            category = category
        )

    suspend fun communityToggleUpvote(postId: String): CommunityToggleResult =
        uniffiCommunityToggleUpvote(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            postId = postId
        )

    suspend fun communityToggleBookmark(postId: String): CommunityToggleResult =
        uniffiCommunityToggleBookmark(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            postId = postId
        )

    suspend fun communityGetReplies(postId: String): CommunityReplyListResult =
        uniffiCommunityGetReplies(
            apiBaseUrl = apiBaseUrl,
            postId = postId
        )

    suspend fun communityCreateReply(
        postId: String,
        body: String,
        parentId: String? = null
    ): CommunityReplyDetailResult =
        uniffiCommunityCreateReply(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            postId = postId,
            bodyText = body,
            parentId = parentId
        )

    suspend fun communityDeletePost(postId: String): CommunityGenericResult =
        uniffiCommunityDeletePost(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            postId = postId
        )

    suspend fun communityDeleteReply(replyId: String): CommunityGenericResult =
        uniffiCommunityDeleteReply(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            replyId = replyId
        )

    // --- VetCare Domain ---

    suspend fun vetGetClinics(
        lat: Double? = null,
        lon: Double? = null,
        search: String? = null,
        city: String? = null
    ): VetClinicListResult =
        uniffiVetGetClinics(
            apiBaseUrl = apiBaseUrl,
            lat = lat,
            lon = lon,
            search = search,
            city = city
        )

    suspend fun vetGetClinicDoctors(clinicId: String): VetDoctorListResult =
        uniffiVetGetClinicDoctors(
            apiBaseUrl = apiBaseUrl,
            clinicId = clinicId
        )

    suspend fun vetGetMyAppointments(): VetAppointmentListResult =
        uniffiVetGetMyAppointments(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun vetCreateAppointment(
        doctorProfileId: String,
        petId: String,
        appointmentDate: String,
        startTime: String,
        endTime: String,
        notes: String? = null
    ): VetAppointmentDetailResult =
        uniffiVetCreateAppointment(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            doctorProfileId = doctorProfileId,
            petId = petId,
            appointmentDate = appointmentDate,
            startTime = startTime,
            endTime = endTime,
            notes = notes
        )

    suspend fun vetUpdateAppointmentStatus(
        appointmentId: String,
        status: String
    ): VetAppointmentDetailResult =
        uniffiVetUpdateAppointmentStatus(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            appointmentId = appointmentId,
            status = status
        )

    suspend fun vetGetClinicReviews(clinicId: String): VetReviewListResult =
        uniffiVetGetClinicReviews(
            apiBaseUrl = apiBaseUrl,
            clinicId = clinicId
        )

    suspend fun vetCreateReview(
        appointmentId: String,
        rating: Int,
        comment: String? = null
    ): VetGenericResult =
        uniffiVetCreateReview(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex,
            appointmentId = appointmentId,
            rating = rating,
            comment = comment
        )

    companion object {
        const val DEFAULT_API_BASE_URL = "http://127.0.0.1:8080"

        // SECURITY FINDING: Hardcoded MVP master key preserved for parity; migrate to Android Keystore.
        const val DEFAULT_MASTER_KEY_HEX =
            "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"

        fun ensureInitialized() {
            uniffiEnsureInitialized()
        }

        fun greet(name: String): String = uniffiGreet(name)
    }
}
