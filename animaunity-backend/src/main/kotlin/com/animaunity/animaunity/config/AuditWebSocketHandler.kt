package com.animaunity.animaunity.config

import com.fasterxml.jackson.databind.ObjectMapper
import org.slf4j.LoggerFactory
import org.springframework.data.redis.connection.Message
import org.springframework.data.redis.connection.MessageListener
import org.springframework.data.redis.listener.ChannelTopic
import org.springframework.data.redis.listener.RedisMessageListenerContainer
import org.springframework.stereotype.Component
import org.springframework.web.socket.CloseStatus
import org.springframework.web.socket.TextMessage
import org.springframework.web.socket.WebSocketSession
import org.springframework.web.socket.handler.TextWebSocketHandler
import java.util.concurrent.CopyOnWriteArraySet

@Component
class AuditWebSocketHandler(
    private val redisContainer: RedisMessageListenerContainer,
    private val auditTopic: ChannelTopic,
    private val objectMapper: ObjectMapper
) : TextWebSocketHandler(), MessageListener {

    private val log = LoggerFactory.getLogger(AuditWebSocketHandler::class.java)
    
    // Gunakan Thread-Safe Set untuk menyimpan semua sesi Admin yang aktif
    private val sessions = CopyOnWriteArraySet<WebSocketSession>()

    init {
        // Daftarkan handler ini ke Redis Container saat bean diinisialisasi
        redisContainer.addMessageListener(this, auditTopic)
    }

    // ==========================================
    // MANAGEMENT WEBSOCKET SESSIONS
    // ==========================================

    override fun afterConnectionEstablished(session: WebSocketSession) {
        // Enterprise Note: Di level produksi, di sini dipasang pengecekan role ADMIN 
        // dari Spring Security Context / JWT Token sebelum menyimpan sesi.
        sessions.add(session)
        log.info("Admin WebSocket connection established. Session ID: ${session.id}. Total active admins: ${sessions.size}")
    }

    override fun afterConnectionClosed(session: WebSocketSession, status: CloseStatus) {
        sessions.remove(session)
        log.info("Admin WebSocket connection closed. Session ID: ${session.id}. Total active admins: ${sessions.size}")
    }

    // ==========================================
    // REDIS PUB/SUB EVENT LISTENER
    // ==========================================

    override fun onMessage(message: Message, pattern: ByteArray?) {
        try {
            // Ambil data biner mentah dari Redis, ubah ke String JSON
            val rawBody = String(message.body)
            
            log.info("Received audit event from Redis broker, broadcasting to ${sessions.size} active admin(s)")

            // Kirim data secara paralel ke semua Admin yang sedang online
            val textMessage = TextMessage(rawBody)
            sessions.forEach { session ->
                if (session.isOpen) {
                    synchronized(session) {
                        session.sendMessage(textMessage)
                    }
                }
            }
        } catch (e: Exception) {
            log.error("Error error processing/broadcasting Redis message to WebSocket", e)
        }
    }
}
