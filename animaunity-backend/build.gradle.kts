plugins {
	kotlin("jvm") version "1.9.25"
	kotlin("plugin.spring") version "1.9.25"
	kotlin("plugin.jpa") version "1.9.25"
	id("org.springframework.boot") version "3.5.6"
	id("io.spring.dependency-management") version "1.1.7"
}

group = "com.animaunity"
version = "0.0.1-SNAPSHOT"
description = "AnimaUnity Backend API"

java {
	toolchain {
		languageVersion = JavaLanguageVersion.of(21)
	}
}

repositories {
	mavenCentral()
}

dependencies {
	// Spring Boot Starters
	implementation("org.springframework.boot:spring-boot-starter-web")
	implementation("org.springframework.boot:spring-boot-starter-data-jpa")
	implementation("org.springframework.boot:spring-boot-starter-validation")
	implementation("org.springframework.boot:spring-boot-starter-security")
	implementation("org.springframework.boot:spring-boot-starter-mail")
	implementation("org.springframework.boot:spring-boot-starter-websocket") // Tambahan untuk Real-time Audit (Tugas 3)

	// Google API Client for OAuth2 Token Verification
	implementation("com.google.api-client:google-api-client:2.2.0") {
		exclude(group = "commons-logging", module = "commons-logging")
		exclude(group = "org.apache.httpcomponents", module = "httpclient")
	}

	// redis
	implementation("org.springframework.boot:spring-boot-starter-data-redis")
  
	//audit logs
	implementation("org.springframework.data:spring-data-envers")

	// api docs
	implementation("org.springdoc:springdoc-openapi-starter-webmvc-scalar:2.8.17")
	
	// data migration
	implementation("org.flywaydb:flyway-core")
	implementation("org.flywaydb:flyway-database-postgresql")
	
	// Kotlin
	implementation(kotlin("reflect"))
	implementation(kotlin("stdlib-jdk8"))
	
	// Database
	runtimeOnly("org.postgresql:postgresql:42.7.7")
	
	// JWT
	implementation("io.jsonwebtoken:jjwt-api:0.12.6")
	runtimeOnly("io.jsonwebtoken:jjwt-impl:0.12.6")
	runtimeOnly("io.jsonwebtoken:jjwt-jackson:0.12.6")
	
	// TOTP (MFA)
	implementation("dev.samstevens.totp:totp:1.7.1")
	
	// 🛡️ AWS S3 SDK untuk integrasi Object Storage
	implementation("software.amazon.awssdk:s3:2.25.20") {
		exclude(group = "org.apache.httpcomponents", module = "httpclient")
		exclude(group = "software.amazon.awssdk", module = "apache-client")
	}
	implementation("software.amazon.awssdk:url-connection-client:2.25.20")
	
	// OAuth2 Client (for social login)
	implementation("org.springframework.boot:spring-boot-starter-oauth2-client")
	
	// Dev Tools
	//developmentOnly("org.springframework.boot:spring-boot-devtools")
	
	// Testing
	testImplementation("org.springframework.boot:spring-boot-starter-test")
	testImplementation("org.springframework.security:spring-security-test")
	testImplementation("org.jetbrains.kotlin:kotlin-test-junit5")
	testImplementation("io.mockk:mockk:1.13.11")
	testImplementation("org.mockito.kotlin:mockito-kotlin:5.2.1")
}

kotlin {
	compilerOptions {
		freeCompilerArgs.addAll("-Xjsr305=strict")
	}
}

tasks.withType<Test> {
	useJUnitPlatform()
}
