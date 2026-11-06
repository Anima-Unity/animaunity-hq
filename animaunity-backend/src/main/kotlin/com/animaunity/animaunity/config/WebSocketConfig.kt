package com.animaunity.animaunity.config

import org.springframework.context.annotation.Configuration
import org.springframework.web.socket.config.annotation.EnableWebSocket
import org.springframework.web.socket.config.annotation.WebSocketConfigurer
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry

@Configuration
@EnableWebSocket
class WebSocketConfig(
    private val auditWebSocketHandler: AuditWebSocketHandler
) : WebSocketConfigurer {

    override fun registerWebSocketHandlers(registry: WebSocketHandlerRegistry) {
        registry.addHandler(auditWebSocketHandler, "/ws/admin/audit")
            .setAllowedOrigins("*") // Set sesuai domain frontend di produksi (enterprise best practice)
    }
}
