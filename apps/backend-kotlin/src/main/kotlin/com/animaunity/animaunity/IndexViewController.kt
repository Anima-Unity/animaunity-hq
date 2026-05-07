package com.animaunity.animaunity

import org.springframework.stereotype.Controller
import org.springframework.web.bind.annotation.GetMapping

@Controller
class IndexViewController {

    @GetMapping("/")
    fun index(): String {
        return "index" // otomatis cari index.html di /templates
    }
}