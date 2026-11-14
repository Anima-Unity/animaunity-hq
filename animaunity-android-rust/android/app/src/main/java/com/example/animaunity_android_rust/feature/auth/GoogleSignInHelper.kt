package com.example.animaunity_android_rust.feature.auth

import android.app.Activity
import android.content.Context
import android.content.ContextWrapper
import androidx.credentials.CredentialManager
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.google.android.libraries.identity.googleid.GoogleIdTokenParsingException

sealed interface GoogleSignInOutcome {
    data class Success(val idToken: String) : GoogleSignInOutcome
    data object Cancelled : GoogleSignInOutcome
    data class Failure(val message: String) : GoogleSignInOutcome
}

object GoogleSignInHelper {

    suspend fun requestIdToken(context: Context, webClientId: String): GoogleSignInOutcome {
        val trimmedClientId = webClientId.trim()
        if (trimmedClientId.isEmpty()) {
            return GoogleSignInOutcome.Failure(
                "GOOGLE_CLIENT_ID belum dikonfigurasi pada build aplikasi."
            )
        }

        val activity = context.findActivity()
            ?: return GoogleSignInOutcome.Failure("Activity tidak tersedia untuk Google Sign-In.")

        return try {
            val credentialManager = CredentialManager.create(activity)
            val googleIdOption = GetGoogleIdOption.Builder()
                .setFilterByAuthorizedAccounts(false)
                .setServerClientId(trimmedClientId)
                .setAutoSelectEnabled(false)
                .build()

            val request = GetCredentialRequest.Builder()
                .addCredentialOption(googleIdOption)
                .build()

            val response = credentialManager.getCredential(
                context = activity,
                request = request
            )

            val credential = response.credential
            if (credential is CustomCredential &&
                credential.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL
            ) {
                val googleCredential = GoogleIdTokenCredential.createFrom(credential.data)
                val token = googleCredential.idToken
                if (token.isNotBlank()) {
                    GoogleSignInOutcome.Success(token)
                } else {
                    GoogleSignInOutcome.Failure("Google ID token kosong.")
                }
            } else {
                GoogleSignInOutcome.Failure("Tipe kredensial Google tidak dikenali.")
            }
        } catch (_: GetCredentialCancellationException) {
            GoogleSignInOutcome.Cancelled
        } catch (e: GoogleIdTokenParsingException) {
            GoogleSignInOutcome.Failure("Gagal membaca token Google: ${e.message ?: "format tidak valid"}")
        } catch (e: GetCredentialException) {
            GoogleSignInOutcome.Failure("Google Sign-In gagal: ${e.message ?: e.type}")
        } catch (e: Exception) {
            GoogleSignInOutcome.Failure(e.message ?: "Terjadi kesalahan saat Google Sign-In.")
        }
    }

    private tailrec fun Context.findActivity(): Activity? = when (this) {
        is Activity -> this
        is ContextWrapper -> baseContext.findActivity()
        else -> null
    }
}
