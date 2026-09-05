package com.animaunity.animaunity.exception

import com.animaunity.animaunity.dto.ErrorResponse
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.MethodArgumentNotValidException
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.dao.DataIntegrityViolationException
import org.springframework.web.bind.annotation.RestControllerAdvice

@RestControllerAdvice
class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException::class)
    fun handleValidationExceptions(ex: MethodArgumentNotValidException): ResponseEntity<ErrorResponse> {
        // Kumpulin semua error field dari DTO lo
        val errors = ex.bindingResult.fieldErrors
            .groupBy({ it.field }, { it.defaultMessage ?: "Invalid value" })
        
        return ResponseEntity
            .status(HttpStatus.UNPROCESSABLE_ENTITY) // 422
            .body(ErrorResponse(
                message = "Validation failed",
                errors = errors
            ))
    }

    
    @ExceptionHandler(DataIntegrityViolationException::class)
    fun handleDataIntegrityViolation(ex: DataIntegrityViolationException): ResponseEntity<ErrorResponse> {
        val rootMsg = ex.rootCause?.message ?: ex.message ?: ""
        val friendlyMessage = when {
            rootMsg.contains("uq_appointments_doctor_slot", ignoreCase = true) ->
                "Slot waktu dokter pada jam dan tanggal ini sudah terisi. Silakan pilih waktu lain."
            rootMsg.contains("duplicate key", ignoreCase = true) ->
                "Data duplikat telah terdeteksi. Silakan periksa kembali data Anda."
            else -> "Terjadi bentrok integritas data pada sistem."
        }

        return ResponseEntity
            .status(HttpStatus.CONFLICT) // 409
            .body(ErrorResponse(message = friendlyMessage))
    }

    @ExceptionHandler(Exception::class)
    fun handleGeneralExceptions(ex: Exception): ResponseEntity<ErrorResponse> {
        // Tangkap lemparan error dari Result.failure() di AuthService lo
        val status = if (ex.message?.contains("credentials") == true || ex.message?.contains("MFA") == true) {
            HttpStatus.UNAUTHORIZED
        } else {
            HttpStatus.UNPROCESSABLE_ENTITY
        }

        return ResponseEntity
            .status(status)
            .body(ErrorResponse(message = ex.message ?: "An unexpected error occurred"))
    }
}
