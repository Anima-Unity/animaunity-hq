package com.animaunity.animaunity.controller

import com.animaunity.animaunity.model.Animal
import com.animaunity.animaunity.service.AnimalService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/animals")
class AnimalController(
    private val service: AnimalService
) {
    @GetMapping
    fun getAll(): List<Animal> = service.findAll()

    @GetMapping("/{id}")
    fun getById(@PathVariable id: Long): ResponseEntity<Animal> =
        service.findById(id)?.let { ResponseEntity.ok(it) }
            ?: ResponseEntity.notFound().build()

    @PostMapping
    fun create(@RequestBody animal: Animal): Animal = service.save(animal)

    @PutMapping("/{id}")
    fun update(@PathVariable id: Long, @RequestBody updated: Animal): ResponseEntity<Animal> {
        val existing = service.findById(id) ?: return ResponseEntity.notFound().build()
        val saved = service.save(
            existing.copy(
                name = updated.name,
                species = updated.species,
                breed = updated.breed,
                age = updated.age,
                adopted = updated.adopted
            )
        )
        return ResponseEntity.ok(saved)
    }

    @DeleteMapping("/{id}")
    fun delete(@PathVariable id: Long): ResponseEntity<Void> {
        service.delete(id)
        return ResponseEntity.noContent().build()
    }
}