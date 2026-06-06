package com.animaunity.animaunity

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication
import org.springframework.data.jpa.repository.config.EnableJpaAuditing

@EnableJpaAuditing(auditorAwareRef = "auditorProvider")
@SpringBootApplication
class AnimaunityApplication

fun main(args: Array<String>) {
    runApplication<AnimaunityApplication>(*args)
}