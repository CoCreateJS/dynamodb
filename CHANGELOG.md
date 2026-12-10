## [3.0.2](https://github.com/CoCreateJS/dynamodb/compare/v3.0.1...v3.0.2) (2026-12-10)


### Bug Fixes

* update CoCreate dependency ranges ([fa56fdd](https://github.com/CoCreateJS/dynamodb/commit/fa56fdd4028dd355d0181c392ca7b9cb3da25efa))

## [3.0.1](https://github.com/CoCreateJS/dynamodb/compare/v3.0.0...v3.0.1) (2026-12-10)


### Bug Fixes

* update dependencies and release automation ([8a416a2](https://github.com/CoCreateJS/dynamodb/commit/8a416a2b9fdda7b3de15404df5c9fcf7239cffe7))

# [3.0.0](https://github.com/CoCreateJS/dynamodb/compare/v2.0.2...v3.0.0) (2026-12-04)


* feat!: use camelCase identity fields ([adfb224](https://github.com/CoCreateJS/dynamodb/commit/adfb22481f82e33a7a9c7855c6d4da2436c461ac))


### Bug Fixes

* standardize execute database payloads ([ed3c7d6](https://github.com/CoCreateJS/dynamodb/commit/ed3c7d6f41d19ee2407b36f91ae93f3519b8cc8b))
* update server dependencies and database behavior ([ab0f025](https://github.com/CoCreateJS/dynamodb/commit/ab0f025f18a102477c662754db00208a4c756772))


### BREAKING CHANGES

* Replace organization_id and user_id contracts with organizationId and userId.

## [2.0.2](https://github.com/CoCreateJS/dynamodb/compare/v2.0.1...v2.0.2) (2026-11-07)


### Bug Fixes

* bump CoCreate dependency versions ([0592203](https://github.com/CoCreateJS/dynamodb/commit/05922035312f68c2db753d32199e70db61b09e0c))

## [2.0.1](https://github.com/CoCreateJS/dynamodb/compare/v2.0.0...v2.0.1) (2026-11-05)


### Bug Fixes

* upgrade CoCreate dependencies to v2 ([8e49719](https://github.com/CoCreateJS/dynamodb/commit/8e49719bc095d0deb563619d351ad47c987e84cb))

# [2.0.0](https://github.com/CoCreateJS/dynamodb/compare/v1.1.1...v2.0.0) (2026-11-02)


### Bug Fixes

* add Deno specific entries to .gitignore ([c273719](https://github.com/CoCreateJS/dynamodb/commit/c273719ef218501529058f04bc3e3baf4485509a))
* bump [@cocreate](https://github.com/cocreate) dependencies ([4f60fcc](https://github.com/CoCreateJS/dynamodb/commit/4f60fcc8dfa5b5359b31e551cdda1357a405bc06))
* bump versions ([3fa2f97](https://github.com/CoCreateJS/dynamodb/commit/3fa2f9762271af62373b3840fd19ab3fe2c9ad8f))
* bump versions ([ecbf965](https://github.com/CoCreateJS/dynamodb/commit/ecbf96592d26d2bc97120ea9f5621044ca99bc4c))
* bumped dependencies ([b2995dd](https://github.com/CoCreateJS/dynamodb/commit/b2995dd7115cab68101f3391edda31ea9c2b4802))
* remove trailing slash from node_modules entry in .gitignore ([95a8cb6](https://github.com/CoCreateJS/dynamodb/commit/95a8cb650c9b3cdc6915adaf41fa3e92fe4d8b90))
* replace legacy $filter field with filter ([b90802d](https://github.com/CoCreateJS/dynamodb/commit/b90802d423fef775f766d18c4eab515ceb754a3f))
* update exports path for dist in package.json ([f67870a](https://github.com/CoCreateJS/dynamodb/commit/f67870a04d455e722c39ac2d84d2bea8f04a3cf1))
* update git url ([6c9ae4e](https://github.com/CoCreateJS/dynamodb/commit/6c9ae4ed265141e969981610850e7885232fd68a))
* update GitHub Actions to use latest versions and sync package.json description ([1b5e3b3](https://github.com/CoCreateJS/dynamodb/commit/1b5e3b3df2e17c5de201fec04647eeb364e62834))


### chore

* record package identity migration as breaking ([030b6be](https://github.com/CoCreateJS/dynamodb/commit/030b6be255d1a57ba6ad45afe2da7fab7790970e))


### Features

* add array, database, and object operations for AWS DynamoDB integration ([ad3355d](https://github.com/CoCreateJS/dynamodb/commit/ad3355d8b77ac4b9f647c8c50d1661b9beaff488))
* aded dist ([d4f2a7f](https://github.com/CoCreateJS/dynamodb/commit/d4f2a7f25159623926e0fdfe28d19d51cfc764c9))
* bump all dependencies ([229bc9e](https://github.com/CoCreateJS/dynamodb/commit/229bc9e1475f956af6ab4ee17502f784f987c7c3))
* bumped all dependency versions ([8d94511](https://github.com/CoCreateJS/dynamodb/commit/8d945116bfa76c23f77d29908d34c9a8c7c21265))
* dist build ([e4ac418](https://github.com/CoCreateJS/dynamodb/commit/e4ac418659e32805ad45f154be724a890fc4bfc9))
* enhance package exports and add self-cleaning bundle plugin ([5206334](https://github.com/CoCreateJS/dynamodb/commit/52063344908881a77a72a767c231d0038318edd0))
* integrate SelfCleaningBundlePlugin into webpack configuration and remove installer config ([5a1a065](https://github.com/CoCreateJS/dynamodb/commit/5a1a065aa033e375b5f80062798914a0dffd7244))
* migrate to ES module syntax for imports and exports ([ab26d39](https://github.com/CoCreateJS/dynamodb/commit/ab26d399cf71c33cfc78090fd97c88d0ae467d48))
* update index.js for worker thread support and add webpack configuration ([c59b24a](https://github.com/CoCreateJS/dynamodb/commit/c59b24a80fa9679b37821a30d84f7f72cc03d91f))


### BREAKING CHANGES

* Consumers must install @cocreate/dynamodb and use the CoCreateJS repository identity; previous package and repository identities are no longer supported.

## [1.1.1](https://github.com/CoCreateJS/CoCreate-dynamodb/compare/v1.1.0...v1.1.1) (2026-07-19)


### Bug Fixes

* set default branch to main ([9dabbaa](https://github.com/CoCreateJS/CoCreate-dynamodb/commit/9dabbaaf696d1212ea62bc2cbc1a71df05a19826))

# [1.1.0](https://github.com/CoCreateJS/CoCreate-dynamodb/compare/v1.0.1...v1.1.0) (2026-07-19)


### Features

* Update README.md to reflect CoCreate-dynamodb functionality and documentation ([5464f55](https://github.com/CoCreateJS/CoCreate-dynamodb/commit/5464f555af2c411e25bdeb8c9b37fca5166a8152))

## [1.0.1](https://github.com/CoCreateJS/CoCreate-dynamodb/compare/v1.0.0...v1.0.1) (2026-07-18)


### Bug Fixes

* CHANGELOG.md ([02889c9](https://github.com/CoCreateJS/CoCreate-dynamodb/commit/02889c9a241390576e6d1ad46a68e722e6b1f094))

# 1.0.0 (2026-07-18)


### Features

* Inital Release ([7fc4651](https://github.com/CoCreateJS/CoCreate-dynamodb/commit/7fc4651d9b3facd39d134add4044e74fc316c69d))
