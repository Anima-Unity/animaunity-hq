package com.animaunity.animaunity.config

import org.springframework.context.annotation.Configuration
import org.springframework.messaging.simp.config.MessageBrokerRegistry
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker
import org.springframework.web.socket.config.annotation.StompEndpointRegistry
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer

@Configuration
@EnableWebSocketMessageBroker
class StompWebSocketConfig : WebSocketMessageBrokerConfigurer {

    override fun configureMessageBroker(config: MessageBrokerRegistry) {
        // Mengaktifkan in-memory message broker.
        // Frontend akan melakukan 'subscribe' ke channel yang berawalan "/topic"
        config.enableSimpleBroker("/topic")
        
        // Prefix untuk pesan masuk dari frontend (jika frontend ingin mengirim pesan ke controller)
        config.setApplicationDestinationPrefixes("/app")
    }

    override fun registerStompEndpoints(registry: StompEndpointRegistry) {
        // Ini adalah pintu masuk utama (endpoint) tempat React Native terhubung ke server
        registry.addEndpoint("/ws/stomp")
            .setAllowedOriginPatterns("*") // Menggunakan allowedOriginPatterns untuk keamanan spring terbaru
    }
}
