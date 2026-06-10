package com.animaunity.animaunity.config

import jakarta.persistence.AttributeConverter
import jakarta.persistence.Converter

@Converter(autoApply = false)
class PdpAttributeConverter(private val cryptoUtils: CryptoUtils) : AttributeConverter<String, String> {
    
    override fun convertToDatabaseColumn(attribute: String?): String? {
        return cryptoUtils.encrypt(attribute)
    }

    override fun convertToEntityAttribute(dbData: String?): String? {
        return cryptoUtils.decrypt(dbData)
    }
}
