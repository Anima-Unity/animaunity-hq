# 1.0.0 (2026-05-13)


### Bug Fixes

* **api:** resolve verification route conflicts & add POST endpoints ([#2](https://github.com/Anima-Unity/animaunity-hq/issues/2)) ([11bbf30](https://github.com/Anima-Unity/animaunity-hq/commit/11bbf30f98bf972540c277fb7755b9da2e68ce49))
* **auth:** add @JsonProperty for snake_case support and disable httpBasic/formLogin ([#23](https://github.com/Anima-Unity/animaunity-hq/issues/23)) ([92ad5a2](https://github.com/Anima-Unity/animaunity-hq/commit/92ad5a230aca6cdca737e21d7d818a0835262a8c))
* **backend-kotlin:** add HealthController for /api/v1/health endpoint ([8eadc5a](https://github.com/Anima-Unity/animaunity-hq/commit/8eadc5acc6321ef84fdf66f28715ad1b4c126abd))
* **ci:** add fake vite manifest to bypass build step in tests ([a47c7d4](https://github.com/Anima-Unity/animaunity-hq/commit/a47c7d42e743afaf01eafecd9e17b2b18a8401d9))
* **ci:** add GitHub profile photo to Discord embed ([#6](https://github.com/Anima-Unity/animaunity-hq/issues/6)) ([50f0557](https://github.com/Anima-Unity/animaunity-hq/commit/50f05579344703eb3bb112c89613c9e2815ad94d))
* **ci:** fix shell command execution error ([#9](https://github.com/Anima-Unity/animaunity-hq/issues/9)) ([c1ec1b7](https://github.com/Anima-Unity/animaunity-hq/commit/c1ec1b765b299702c6f41a6651ad2de1164ba14f))
* **ci:** improve Discord notification workflow ([#4](https://github.com/Anima-Unity/animaunity-hq/issues/4)) ([48ad45a](https://github.com/Anima-Unity/animaunity-hq/commit/48ad45a2f678027b09ebc913777c315ba20a8889))
* **ci:** restore GitHub profile photo ([#5](https://github.com/Anima-Unity/animaunity-hq/issues/5)) ([7fc6fa5](https://github.com/Anima-Unity/animaunity-hq/commit/7fc6fa5bb725efb9da92654af7379a29b9c8b9ec))
* **ci:** switch to PostgreSQL service for tests ([80989e1](https://github.com/Anima-Unity/animaunity-hq/commit/80989e17ebb092280c06b4deb9fccc6374179caa))
* **ci:** upgrade PHP to 8.3 to match project requirements ([7c327af](https://github.com/Anima-Unity/animaunity-hq/commit/7c327afd8093fa71211daf8860503bc8f205e680))
* **ci:** use sqlite in-memory for tests, add composer cache ([070597e](https://github.com/Anima-Unity/animaunity-hq/commit/070597efe9dc06fb6a75e5e1854c9ea30f6a5417))
* **mobile:** use environment-configurable API URL ([#10](https://github.com/Anima-Unity/animaunity-hq/issues/10)) ([f227210](https://github.com/Anima-Unity/animaunity-hq/commit/f2272105331b15dc729eef50989bf3a6aa8dee7d))
* **test:** add App\Models\User proxy class for test compatibility ([f59d1e9](https://github.com/Anima-Unity/animaunity-hq/commit/f59d1e98837b54e4bb00fc99f8afc0b36eb7d8d9))
* **test:** add User model alias and dashboard route for test compatibility ([6f821ae](https://github.com/Anima-Unity/animaunity-hq/commit/6f821ae3133208e31d6d8416739f808ebae2e0a8))
* update .env.example to use PostgreSQL ([b8d28d4](https://github.com/Anima-Unity/animaunity-hq/commit/b8d28d492fde64a85368433b31dcdd8b000c41f1))


### Features

* **api:** add email verification endpoints ([#1](https://github.com/Anima-Unity/animaunity-hq/issues/1)) ([8c5fead](https://github.com/Anima-Unity/animaunity-hq/commit/8c5fead4cb390235d64283a06f9c83222ba98de8))
* **auth:** implement Kotlin Spring Boot Auth API ([#22](https://github.com/Anima-Unity/animaunity-hq/issues/22)) ([32365bc](https://github.com/Anima-Unity/animaunity-hq/commit/32365bcdffc866efbe41ee91fb91affade67b335))
* **backend-kotlin:** complete Kotlin Spring Boot backend setup ([9e440f7](https://github.com/Anima-Unity/animaunity-hq/commit/9e440f7e2351e901435e1cb80b2f2287e8cb7850))
* **backend-kotlin:** implement complete auth API - 1:1 with Laravel ([5131ccf](https://github.com/Anima-Unity/animaunity-hq/commit/5131ccf84709a1a632fd84f1e05155255e612e52))
* **backend:** initial Kotlin Spring Boot setup ([e87cd22](https://github.com/Anima-Unity/animaunity-hq/commit/e87cd2288a0effd335fdc0d88cbe5c0897a3fd13))
* **config:** add environment-specific property files ([#27](https://github.com/Anima-Unity/animaunity-hq/issues/27)) ([a3b9c3e](https://github.com/Anima-Unity/animaunity-hq/commit/a3b9c3ebcddcec294c224ceb7cdee0f700aa4b75))
* **health:** add public health check endpoint with PostgreSQL status ([#24](https://github.com/Anima-Unity/animaunity-hq/issues/24)) ([20263d3](https://github.com/Anima-Unity/animaunity-hq/commit/20263d3a20de645b91047ed15723da98663b037f))
