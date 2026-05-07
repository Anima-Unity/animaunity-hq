package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.Animal
import com.animaunity.animaunity.repository.AnimalRepository
import org.springframework.stereotype.Service

@Service
class AnimalService(
    private val repo: AnimalRepository
) {
    fun findAll(): List<Animal> = repo.findAll()
    fun findById(id: Long): Animal? = repo.findById(id).orElse(null)
    fun save(animal: Animal): Animal = repo.save(animal)
    fun delete(id: Long) = repo.deleteById(id)
}