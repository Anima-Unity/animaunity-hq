package com.animaunity.animaunity.config

import java.net.URI
import org.springframework.beans.factory.annotation.Value
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.core.env.Environment
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider
import software.amazon.awssdk.regions.Region
import software.amazon.awssdk.services.s3.S3Client

@Configuration
class S3Config(
    private val environment: Environment
) {
    @Value("\${supabase.s3.endpoint:}")
    lateinit var endpoint: String

    @Value("\${supabase.s3.region:}")
    lateinit var region: String

    @Value("\${supabase.s3.access-key:}")
    lateinit var accessKey: String

    @Value("\${supabase.s3.secret-key:}")
    lateinit var secretKey: String

    private val isDevelopment: Boolean
        get() = environment.activeProfiles.contains("development")

    @Bean
    fun s3Client(): S3Client {
        val resolvedEndpoint = endpoint.takeIf { it.isNotBlank() }
            ?: if (isDevelopment) {
                "https://ounngczsgpoywlqokgit.storage.supabase.co/storage/v1/s3"
            } else {
                throw IllegalStateException(
                    "S3_ENDPOINT must be configured outside development"
                )
            }

        val endpointUri = try {
            URI.create(resolvedEndpoint.trim())
        } catch (exception: IllegalArgumentException) {
            throw IllegalStateException("S3 endpoint is not a valid URI", exception)
        }

        require(
            endpointUri.isAbsolute &&
                endpointUri.scheme in setOf("http", "https") &&
                !endpointUri.host.isNullOrBlank()
        ) {
            "S3 endpoint must be an absolute HTTP(S) URL with a hostname"
        }

        val resolvedRegion = region.takeIf { it.isNotBlank() }
            ?: if (isDevelopment) "us-east-2" else {
                throw IllegalStateException("S3_REGION must be configured")
            }

        val resolvedAccessKey = accessKey.takeIf { it.isNotBlank() }
            ?: if (isDevelopment) "dummy-access-key" else {
                throw IllegalStateException("S3_ACCESS_KEY must be configured")
            }

        val resolvedSecretKey = secretKey.takeIf { it.isNotBlank() }
            ?: if (isDevelopment) "dummy-secret-key" else {
                throw IllegalStateException("S3_SECRET_KEY must be configured")
            }

        val credentials = AwsBasicCredentials.create(
            resolvedAccessKey,
            resolvedSecretKey
        )

        return S3Client.builder()
            .endpointOverride(endpointUri)
            .credentialsProvider(StaticCredentialsProvider.create(credentials))
            .region(Region.of(resolvedRegion))
            .forcePathStyle(true)
            .build()
    }
}
