package com.animaunity.animaunity.config

import jakarta.persistence.AttributeConverter
import jakarta.persistence.Converter

@Converter
class StringListConverter : AttributeConverter<MutableList<String>, String> {

    override fun convertToDatabaseColumn(attribute: MutableList<String>?): String {
        return attribute?.filter { it.isNotBlank() }?.joinToString(",") ?: ""
    }

    override fun convertToEntityAttribute(dbData: String?): MutableList<String> {
        if (dbData.isNullOrBlank()) {
            return mutableListOf()
        }
        return dbData.split(",")
            .map { it.trim() }
            .filter { it.isNotEmpty() }
            .toMutableList()
    }
}
