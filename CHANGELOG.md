# @pagopa/io-backend

## 21.2.3

### Patch Changes

- 7794a4b: Fix attachment_ur ownership check for SEND

## 21.2.2

### Patch Changes

- 86c9655: Revert the remote content attachment ownership check.

## 21.2.1

### Patch Changes

- d1275d0: Verify attachment_url ownership

## 21.2.0

### Minor Changes

- c8466a8: remove all code and references to io-sign

## 21.1.0

### Minor Changes

- 887ffa9: Remove REDIS and unused configurations

## 21.0.0

### Major Changes

- c853746: Remove Legacy API pre IO Proxy

## 20.1.2

### Patch Changes

- 2fc7ce4: remove gcm platform enum from notification api

## 20.1.1

### Patch Changes

- 61e8567: Upgrade platform OpenAPI specs

## 20.1.0

### Minor Changes

- 8ac8b3d: Pass SPID level to io-sign createSignature endpoint

## 20.0.0

### Major Changes

- 3c2a31c: Removed TEST_CGN_FISCAL_CODES

## 19.0.0

### Major Changes

- bc73447: Bump Node version to 22.22.0, Typescript to ^5.9

## 18.8.0

### Minor Changes

- f51c3c0: Update functions-commons ref in openapi v3

## 18.7.0

### Minor Changes

- e1d4764: Update Services App Backend Client

## 18.6.1

### Patch Changes

- 10a0f03: Removed wallet routes

## 18.6.0

### Minor Changes

- 98816d6: Duplicated IO-FIMS endpoints with new base path

## 18.5.0

### Minor Changes

- 30746a4: Duplicate IO-COM endpoints

## 18.4.0

### Minor Changes

- 0a471cd: Added new routes for B&P domain endpoints

## 18.3.0

### Minor Changes

- 10d28c5: Duplicate IO-Sign endpoints

## 18.2.0

### Minor Changes

- bbd0273: Duplicate A&I endpoints

## 18.1.0

### Minor Changes

- 3c6d331: Implemented x-user middleware (later to be used)

## 18.0.6

### Patch Changes

- afce08b: Remove Trial System endpoints

## 18.0.5

### Patch Changes

- 1a3bce7: Remove bonus vacanze endpoints
- 3d58dbf: Remove unused `getVisibleServices` endpoint
- 78a5a0e: Remove unused pagopa-proxy endpoints

## 18.0.4

### Patch Changes

- 7dd132f: Remove unused `api-profile` endpoint

## 18.0.3

### Patch Changes

- 31e490c: Remove unused `sessions` endpoint

## 18.0.2

### Patch Changes

- ee49c4d: Remove unused myportal endpoint

## 18.0.1

### Patch Changes

- b09a287: Remove unused `user-metadata` endpoints

## 18.0.0

### Major Changes

- 267a94c: Removed /token wallet endpoint

### Patch Changes

- c708c71: Remove unused `user-identity` endpoint

## 17.5.3

### Patch Changes

- be0822d: updated outdated specs

## 17.5.2

### Patch Changes

- 0c94bba: fixed status code

## 17.5.1

### Patch Changes

- ac31b7b: fix send activation response statuses

## 17.5.0

### Minor Changes

- 9e0406c: add optional sessionId parameter to institution and service api requests to prevent duplicates

## 17.4.0

### Minor Changes

- 0a27f46: new cdc api

## 17.3.1

### Patch Changes

- a1cf651: [#IOPID-3330] fn-profile: migrate from SDK to generated client

## 17.3.0

### Minor Changes

- 291c062: [#IOPID-3336] Setup lollipop middleware without Redis interaction

## 17.2.0

### Minor Changes

- 3370aaa: Add wallet health check endpoint

## 17.1.0

### Minor Changes

- d8d25b6: Added wallet uat routes

## 17.0.1

### Patch Changes

- 9fea3d2: Remove push notification rollout temporary logic

## 17.0.0

### Major Changes

- 0735084: Removed backend internal related config and endpoints

## 16.18.0

### Minor Changes

- dd957f6: Added /wallet-attestations endpoint

## 16.17.0

### Minor Changes

- 298a510: Removed EUCovidCert

## 16.16.0

### Minor Changes

- d75e740: new payment info api

## 16.15.1

### Patch Changes

- 9d6cd33: Switch to new push-notifications queue.

## 16.15.0

### Minor Changes

- 072fff2: Added /wallet-attestation wallet endpoint

## 16.14.0

### Minor Changes

- 7a544ee: Added GET /whitelisted-fiscal-code/{fiscalCode} IO Wallet endpoint to check if the fiscal code is whitelisted

## 16.13.0

### Minor Changes

- cf5da80: Add support for x-user token in bearerSessionTokenStrategy

## 16.12.1

### Patch Changes

- 1ab5efa: Update app_backend getServiceById openapi spec

## 16.12.0

### Minor Changes

- fff3b7c: Added new ping endpoint

## 16.11.0

### Minor Changes

- 7ead61f: Added getCurrentWalletInstanceStatus endpoint

## 16.10.4

### Patch Changes

- da05ca1: Fix CHANGELOG file format for changeset

## v16.10.3

### Patch Changes

- Fix changeset release pipeline removing pre and post version hooks [`#1190`](https://github.com/pagopa/io-backend/pull/1190)
- [#IOPLT-1006] Release Pipeline with Changeset [`#1189`](https://github.com/pagopa/io-backend/pull/1189)

## v16.10.2-RELEASE

### Patch Changes

> 5 March 2025

- [#PE-991] feat: updated openapi specs with new optional response value [`#1188`](https://github.com/pagopa/io-backend/pull/1188)
- [#IOPLT-950] Add rg permission for CD pipeline and refactor inputs [`#1187`](https://github.com/pagopa/io-backend/pull/1187)
- [IOPLT-950] Update deploy pipeline [`#1186`](https://github.com/pagopa/io-backend/pull/1186)
- [#IOPLT-950] Add new GA pipeline for code review [`#1183`](https://github.com/pagopa/io-backend/pull/1183)

## v16.10.1

### Patch Changes

> 24 February 2025

## v16.10.1-RELEASE

### Patch Changes

> 24 February 2025

- [#IOPLT-958] Fix base path [`#1185`](https://github.com/pagopa/io-backend/pull/1185)
- Bump version to 16.10.1 [skip ci] [`12858d3`](https://github.com/pagopa/io-backend/commit/12858d3382460b7d677857241f70abeed829c198)

## v16.10.0

### Minor Changes

> 24 February 2025

## v16.10.0-RELEASE

### Minor Changes

> 24 February 2025

- [#IOPLT-958] Mocked API for IO microservices status [`#1184`](https://github.com/pagopa/io-backend/pull/1184)
- Bump version to 16.10.0 [skip ci] [`5a5fe4f`](https://github.com/pagopa/io-backend/commit/5a5fe4f226329b6f371c4290631384fcca0fe2ca)

## v16.9.1

### Patch Changes

> 13 February 2025

## v16.9.1-RELEASE

### Patch Changes

> 13 February 2025

- [IOPLT-945] Update redis client with appinsights tracing [`#1182`](https://github.com/pagopa/io-backend/pull/1182)
- Bump version to 16.9.1 [skip ci] [`417e4e2`](https://github.com/pagopa/io-backend/commit/417e4e20bbcced93aa6558dd31a28490e1a56cac)

## v16.9.0

### Minor Changes

> 13 February 2025

## v16.9.0-RELEASE

### Minor Changes

> 13 February 2025

- [IOPLT-945] AppInsights - Replace instrumentation key with connection string [`#1180`](https://github.com/pagopa/io-backend/pull/1180)
- Bump version to 16.9.0 [skip ci] [`8ca666c`](https://github.com/pagopa/io-backend/commit/8ca666cd549dcf2b209bb90f02fa7722c7bc0dc4)

## v16.8.0

### Minor Changes

> 3 February 2025

## v16.8.0-RELEASE

### Minor Changes

> 3 February 2025

- [IOPLT-932] Upgrade to node version 20.17.0 [`#1178`](https://github.com/pagopa/io-backend/pull/1178)
- Bump version to 16.8.0 [skip ci] [`d6b4402`](https://github.com/pagopa/io-backend/commit/d6b4402a41c301db450186c84faf4407e8fb2370)

## v16.7.4

### Patch Changes

> 23 January 2025

## v16.7.4-RELEASE

### Patch Changes

> 23 January 2025

- updated cgn search-func openapi specs [`#1177`](https://github.com/pagopa/io-backend/pull/1177)
- removed backendl3 from deploy [`#1176`](https://github.com/pagopa/io-backend/pull/1176)
- Bump version to 16.7.4 [skip ci] [`aba0237`](https://github.com/pagopa/io-backend/commit/aba0237358f01f77cc2e80b8a9f09f2b5e93be3f)

## v16.7.3

### Patch Changes

> 23 December 2024

## v16.7.3-RELEASE

### Patch Changes

> 23 December 2024

- updated cgn search-func version [`#1175`](https://github.com/pagopa/io-backend/pull/1175)
- Bump version to 16.7.3 [skip ci] [`5f46cad`](https://github.com/pagopa/io-backend/commit/5f46cadb53b08e6cf7ab01122b712489e0395b26)

## v16.7.2

### Patch Changes

> 6 December 2024

## v16.7.2-RELEASE

### Patch Changes

> 6 December 2024

- Bump version to 16.7.2 [skip ci] [`d9c722d`](https://github.com/pagopa/io-backend/commit/d9c722d652c3b101f9c029bd321e3a93231bca89)

## v16.7.1

### Patch Changes

> 5 December 2024

## v16.7.1-RELEASE

### Patch Changes

> 5 December 2024

- [#PE-864] Updated cgn search func specs [`#1174`](https://github.com/pagopa/io-backend/pull/1174)
- [IOCOM-1996] Add api_io_fims OPEX dashboard [`#1173`](https://github.com/pagopa/io-backend/pull/1173)
- Bump version to 16.7.1 [skip ci] [`e56d819`](https://github.com/pagopa/io-backend/commit/e56d819db16aa2b5c41a74329b00221d64cbe4e4)

## v16.7.0

### Minor Changes

> 19 November 2024

## v16.7.0-RELEASE

### Minor Changes

> 19 November 2024

- chore: added trial system FF [`bb0d1f7`](https://github.com/pagopa/io-backend/commit/bb0d1f70f3e320069cbfde2a53611ab4d7df1d53)
- Bump version to 16.7.0 [skip ci] [`f690ce5`](https://github.com/pagopa/io-backend/commit/f690ce5e400e04cc81a75e3043275a309dd4ced6)

## v16.6.0

### Minor Changes

> 19 November 2024

## v16.6.0-RELEASE

### Minor Changes

> 19 November 2024

- [IOPLT-773] Update descriptions of Trial System API operations and schemas [`#1169`](https://github.com/pagopa/io-backend/pull/1169)
- feat: added getWalletInstanceStatus and setWalletInstanceStatus endpoint [`3cbd2ad`](https://github.com/pagopa/io-backend/commit/3cbd2addbfeebed9af3546b14200846ea2a51417)
- Bump version to 16.6.0 [skip ci] [`a1e5fc4`](https://github.com/pagopa/io-backend/commit/a1e5fc4384f3ce6e43ca61a73becd2ab4ef6853e)

## v16.5.0

### Minor Changes

> 14 November 2024

## v16.5.0-RELEASE

### Minor Changes

> 14 November 2024

- feat: added wallet endpoint [`709a57f`](https://github.com/pagopa/io-backend/commit/709a57ff204427ab469c66eb50ab1a1fbdf436fa)
- Bump version to 16.5.0 [skip ci] [`fbf73f5`](https://github.com/pagopa/io-backend/commit/fbf73f55af115465869c534260880502c9daa2fc)

## v16.4.0

### Minor Changes

> 13 November 2024

## v16.4.0-RELEASE

### Minor Changes

> 13 November 2024

- feat: add FIMS endpoints [`ac1afd7`](https://github.com/pagopa/io-backend/commit/ac1afd723f7b2bf1e4c0578732f5f963175f9a46)
- Bump version to 16.4.0 [skip ci] [`6ffd4f3`](https://github.com/pagopa/io-backend/commit/6ffd4f3c206094a65fbd49c54bc671890d3988af)

## v16.3.0

### Minor Changes

> 11 November 2024

## v16.3.0-RELEASE

### Minor Changes

> 11 November 2024

- [#IOPID-2480] Redirect on root [`#1168`](https://github.com/pagopa/io-backend/pull/1168)
- removed getVisibleService Api call [`#1165`](https://github.com/pagopa/io-backend/pull/1165)
- Bump version to 16.3.0 [skip ci] [`4369c11`](https://github.com/pagopa/io-backend/commit/4369c11a3f594ec96ccd649a62912611f6a0d4cc)

## v16.2.0

### Minor Changes

> 4 November 2024

## v16.2.0-RELEASE

### Minor Changes

> 4 November 2024

- [#PE-756] Updated CGN search api and added a new /count endpoint [`#1164`](https://github.com/pagopa/io-backend/pull/1164)
- Bump version to 16.2.0 [skip ci] [`057a2e0`](https://github.com/pagopa/io-backend/commit/057a2e069eaa697a820b4effc5ef0aa1cb509b98)

## v16.1.0

### Minor Changes

> 29 October 2024

## v16.1.0-RELEASE

### Minor Changes

> 29 October 2024

- [#PE-632] Added Search function to cgn operator search api [`#1161`](https://github.com/pagopa/io-backend/pull/1161)
- Bump version to 16.1.0 [skip ci] [`d70b2a1`](https://github.com/pagopa/io-backend/commit/d70b2a1a7efae95f1011db845a5f3f756daee53b)

## v16.0.0

### Major Changes

> 29 October 2024

## v16.0.0-RELEASE

### Major Changes

> 29 October 2024

- fix: remove openapi definition [`#1162`](https://github.com/pagopa/io-backend/pull/1162)
- [#IOPID-1713] Library `jsonwebtoken` removal [`#1160`](https://github.com/pagopa/io-backend/pull/1160)
- [#IOPID-2429] API Token Support removal [`#1159`](https://github.com/pagopa/io-backend/pull/1159)
- Bump version to 16.0.0 [skip ci] [`8ac8ba5`](https://github.com/pagopa/io-backend/commit/8ac8ba59e40b2f105b77f04ac1aba76bb2d04fe6)

## v15.0.0

### Major Changes

> 24 October 2024

## v15.0.0-RELEASE

### Major Changes

> 24 October 2024

- [#IOPID-2365] API Token MIT Voucher removal [`#1158`](https://github.com/pagopa/io-backend/pull/1158)
- Bump version to 15.0.0 [skip ci] [`631d4c4`](https://github.com/pagopa/io-backend/commit/631d4c4b374ad98e461aa2f96245f0b70a211466)

## v14.3.6

### Patch Changes

> 8 October 2024

## v14.3.6-RELEASE

### Patch Changes

> 8 October 2024

- Bump version to 14.3.6 [skip ci] [`ad9f8e9`](https://github.com/pagopa/io-backend/commit/ad9f8e98047f537cd283d7283fcabd0ea71e0a7c)

## v14.3.5

### Patch Changes

> 8 October 2024

## v14.3.5-RELEASE

### Patch Changes

> 8 October 2024

- stub GetVisibleServices API [`#1155`](https://github.com/pagopa/io-backend/pull/1155)
- Bump version to 14.3.5 [skip ci] [`9727249`](https://github.com/pagopa/io-backend/commit/97272491d5250863c91e438aa47f696c5419dc7a)

## v14.3.4

### Patch Changes

> 4 October 2024

## v14.3.4-RELEASE

### Patch Changes

> 4 October 2024

- Bump version to 14.3.4 [skip ci] [`cbd30d3`](https://github.com/pagopa/io-backend/commit/cbd30d3b4d180b3c3ebb41915be2f0b4ecf9ba91)
- fix: Fix io-wallet import [`63ab687`](https://github.com/pagopa/io-backend/commit/63ab6870e3fa574b3bb7376b4101d42245650173)

## v14.3.3

### Patch Changes

> 4 October 2024

## v14.3.3-RELEASE

### Patch Changes

> 4 October 2024

- feat: add appbackend l3 in deployment workflow [`#1152`](https://github.com/pagopa/io-backend/pull/1152)
- feat: added wallet instance revoke endpoint [`7bdec5c`](https://github.com/pagopa/io-backend/commit/7bdec5caa3843a5fd27507ebee8024a836bbb8f1)
- chore: removed PDV user id [`5cc5289`](https://github.com/pagopa/io-backend/commit/5cc52897490c21df83512c231c55f453326a2ad5)
- Bump version to 14.3.3 [skip ci] [`9e05dec`](https://github.com/pagopa/io-backend/commit/9e05decc95c91173c3b334a5b5c66956f220b75f)

## v14.3.2

### Patch Changes

> 1 October 2024

## v14.3.2-RELEASE

### Patch Changes

> 1 October 2024

- Bump version to 14.3.2 [skip ci] [`db2a14b`](https://github.com/pagopa/io-backend/commit/db2a14b15364d9e4da7dd822897d0ef574204dee)

## v14.3.1

### Patch Changes

> 1 October 2024

## v14.3.1-RELEASE

### Patch Changes

> 1 October 2024

- [IOPLT-699] Update API_KEY var name and OpenAPI url to generate trial system client [`#1150`](https://github.com/pagopa/io-backend/pull/1150)
- Revert "[IOCOM-1702] chore: add new action group for io_com_monitor (#1147)" [`#1151`](https://github.com/pagopa/io-backend/pull/1151)
- [IOCOM-1702] chore: add new action group for io_com_monitor [`#1147`](https://github.com/pagopa/io-backend/pull/1147)
- Bump version to 14.3.1 [skip ci] [`dcc8ad7`](https://github.com/pagopa/io-backend/commit/dcc8ad7de61687ac6356b79880c363718a6c10f0)

## v14.3.0

### Minor Changes

> 5 August 2024

## v14.3.0-RELEASE

### Minor Changes

> 5 August 2024

- Bump version to 14.3.0 [skip ci] [`1800fb9`](https://github.com/pagopa/io-backend/commit/1800fb9b774033c716b901795b571e6b15827bbe)

## v14.2.0

### Minor Changes

> 5 August 2024

## v14.2.0-RELEASE

### Minor Changes

> 5 August 2024

- Bump version to 14.2.0 [skip ci] [`ca77ad0`](https://github.com/pagopa/io-backend/commit/ca77ad0b63398c558b81587dc8685ad3bee0b5a6)

## v14.1.0

### Minor Changes

> 5 August 2024

## v14.1.0-RELEASE

### Minor Changes

> 5 August 2024

- [SIW-1446] return integrity check error [`#1145`](https://github.com/pagopa/io-backend/pull/1145)
- Bump version to 14.1.0 [skip ci] [`d767276`](https://github.com/pagopa/io-backend/commit/d7672762a63ed15e5a22e6a0a5ccc158fb601961)

## v14.0.0

### Major Changes

> 31 July 2024

## v14.0.0-RELEASE

### Major Changes

> 31 July 2024

- [#IOPID-1771] Remove all the APIs migrated to the Session Manager [`#1141`](https://github.com/pagopa/io-backend/pull/1141)
- [IOPLT-641] Add opex alarms for trial-system [`#1143`](https://github.com/pagopa/io-backend/pull/1143)
- Bump version to 14.0.0 [skip ci] [`35124e6`](https://github.com/pagopa/io-backend/commit/35124e66cb9f8eedd67c8794703880f04732faa9)

## v13.39.6

### Patch Changes

> 25 July 2024

## v13.39.6-RELEASE

### Patch Changes

> 25 July 2024

- Bump version to 13.39.6 [skip ci] [`c6d36b9`](https://github.com/pagopa/io-backend/commit/c6d36b9f6c1477115386ae9ca93d939f76a8bbf4)

## v13.39.5

### Patch Changes

> 25 July 2024

## v13.39.5-RELEASE

### Patch Changes

> 25 July 2024

- [SIW-1387] updated createWalletAttestation content-type [`#1144`](https://github.com/pagopa/io-backend/pull/1144)
- Update basePath of api_trial_system [`#1142`](https://github.com/pagopa/io-backend/pull/1142)
- Bump version to 13.39.5 [skip ci] [`5df5ab4`](https://github.com/pagopa/io-backend/commit/5df5ab4a9aa09b1a2e5082ee149a8bbd4943e40e)

## v13.39.4

### Patch Changes

> 24 July 2024

## v13.39.4-RELEASE

### Patch Changes

> 24 July 2024

- Bump version to 13.39.4 [skip ci] [`dcb371d`](https://github.com/pagopa/io-backend/commit/dcb371d3582402cca343ecc0e8ad7619b54b6034)

## v13.39.3

### Patch Changes

> 16 July 2024

## v13.39.3-RELEASE

### Patch Changes

> 16 July 2024

- fix: [SIW-1345] fixed createWalletAttestation returned object [`#1140`](https://github.com/pagopa/io-backend/pull/1140)
- Bump version to 13.39.3 [skip ci] [`a59015f`](https://github.com/pagopa/io-backend/commit/a59015f3ac91a8594a709dfa676abe9ace8da38a)

## v13.39.2

### Patch Changes

> 12 July 2024

## v13.39.2-RELEASE

### Patch Changes

> 12 July 2024

- feat: [SIW-1330] added wallet trial system check [`#1139`](https://github.com/pagopa/io-backend/pull/1139)
- deploy to new backendl3 [`#1138`](https://github.com/pagopa/io-backend/pull/1138)
- Update config.yaml [`#1137`](https://github.com/pagopa/io-backend/pull/1137)
- update openapi specs [`#1136`](https://github.com/pagopa/io-backend/pull/1136)
- upddate io-services-app-be dashboard [`#1135`](https://github.com/pagopa/io-backend/pull/1135)
- Bump version to 13.39.2 [skip ci] [`0676a95`](https://github.com/pagopa/io-backend/commit/0676a95124e0d18f49c24d431ca10c4407711f4b)

## v13.39.1

### Patch Changes

> 7 June 2024

## v13.39.1-RELEASE

### Patch Changes

> 7 June 2024

- Bump version to 13.39.1 [skip ci] [`8c872c6`](https://github.com/pagopa/io-backend/commit/8c872c62c1fcbdf6268b0c46d54648155e8dfc46)
- fix: fix IoWalletAPIClient [`ee4d411`](https://github.com/pagopa/io-backend/commit/ee4d411e9545a89121f20add8ecd5309e4ea01d7)

## v13.39.0

### Minor Changes

> 6 June 2024

## v13.39.0-RELEASE

### Minor Changes

> 6 June 2024

- Update values-prod01.yaml [`#1132`](https://github.com/pagopa/io-backend/pull/1132)
- feat: [SIW-1112-1113-1114] Added getNonce, createWalletInstance, createWalletAttestation endpoints [`72a48b1`](https://github.com/pagopa/io-backend/commit/72a48b1869e40013cbfe7b34b246259b435b344e)
- [#IOPLT-410] Upgrade appinsights sdk [`0278444`](https://github.com/pagopa/io-backend/commit/027844431f37ca2ac32e5869a58e4af6c8260357)
- revert appinsights upgrade [`45f3f51`](https://github.com/pagopa/io-backend/commit/45f3f5171d2cc336579dea63e79b48206edb2a0f)

## v13.38.0

### Minor Changes

> 27 May 2024

## v13.38.0-RELEASE

### Minor Changes

> 27 May 2024

- [IOCOM-1462] feat(GetMessage): Add organization fiscal code when a single message is returned with public_message=true [`#1129`](https://github.com/pagopa/io-backend/pull/1129)
- chore: added IoWalletAPIClient and IoWalletService [`ffc6656`](https://github.com/pagopa/io-backend/commit/ffc66564db0c565815fc7f34858776f587f9c416)
- Bump version to 13.38.0 [skip ci] [`38fb721`](https://github.com/pagopa/io-backend/commit/38fb72115317f36ee0e52edc4b45caa531d514ee)

## v13.37.3

### Patch Changes

> 24 May 2024

## v13.37.3-RELEASE

### Patch Changes

> 24 May 2024

- hotfix: mount getTrialSubscription on express app [`#1128`](https://github.com/pagopa/io-backend/pull/1128)
- Bump version to 13.37.3 [skip ci] [`5cbe54b`](https://github.com/pagopa/io-backend/commit/5cbe54b097d352cff1f0efcec4efbca7f91735b9)

## v13.37.2

### Patch Changes

> 24 May 2024

## v13.37.2-RELEASE

### Patch Changes

> 24 May 2024

- [#IOPLT-442] Add Trial getSubscription endpoint handler [`#1124`](https://github.com/pagopa/io-backend/pull/1124)
- Bump version to 13.37.2 [skip ci] [`482894d`](https://github.com/pagopa/io-backend/commit/482894d1643ece6a549826a43f8623b36cf58e89)

## v13.37.1

### Patch Changes

> 23 May 2024

## v13.37.1-RELEASE

### Patch Changes

> 23 May 2024

- fix: use resolution for applicationinsights dependency [`#1127`](https://github.com/pagopa/io-backend/pull/1127)
- Bump version to 13.37.1 [skip ci] [`be349f8`](https://github.com/pagopa/io-backend/commit/be349f8eaede0a9ee5f8b45fbd42a3bf40f52a22)

## v13.37.0

### Minor Changes

> 23 May 2024

## v13.37.0-RELEASE

### Minor Changes

> 23 May 2024

- feat(get messages): Add organization_fiscal_code in the response payload [`#1126`](https://github.com/pagopa/io-backend/pull/1126)
- Bump version to 13.37.0 [skip ci] [`8d52f7b`](https://github.com/pagopa/io-backend/commit/8d52f7bf40b054e3f62f89701a459a763d46a7c7)

## v13.36.0

### Minor Changes

> 23 May 2024

## v13.36.0-RELEASE

### Minor Changes

> 23 May 2024

- [#IOPLT-526] Add createSubscription handler [`#1123`](https://github.com/pagopa/io-backend/pull/1123)
- [IOPLT-441, IOPLT-439] Add trial service openapi [`#1119`](https://github.com/pagopa/io-backend/pull/1119)
- opex dashboard for services app backend [`#1122`](https://github.com/pagopa/io-backend/pull/1122)
- Bump version to 13.36.0 [skip ci] [`1a68a20`](https://github.com/pagopa/io-backend/commit/1a68a20e113c4acb7a88bb5b47fb908709f1f09b)

## v13.35.0

### Minor Changes

> 15 May 2024

## v13.35.0-RELEASE

### Minor Changes

> 15 May 2024

- [#IOPAE-1086] add services app backend apis [`#1121`](https://github.com/pagopa/io-backend/pull/1121)
- add new featured institutions and services api specs [`#1120`](https://github.com/pagopa/io-backend/pull/1120)
- [IOPAE-1096] Organization and metadata are now mandatory on Service Details [`#1118`](https://github.com/pagopa/io-backend/pull/1118)
- fix FeaturedService openapi schema [`#1117`](https://github.com/pagopa/io-backend/pull/1117)
- add organization_name to featured service [`#1116`](https://github.com/pagopa/io-backend/pull/1116)
- [#IOPAE-1096] Services App Backend OpenApi Enhancements [`#1115`](https://github.com/pagopa/io-backend/pull/1115)
- [#IOPAE-1096]Add openapi definition for new services APIs [`#1109`](https://github.com/pagopa/io-backend/pull/1109)
- Bump version to 13.35.0 [skip ci] [`31233af`](https://github.com/pagopa/io-backend/commit/31233af73cd598b99eccab2d8feeadd2d75a3f4c)

## v13.34.3

### Patch Changes

> 15 April 2024

## v13.34.3-RELEASE

### Patch Changes

> 15 April 2024

- [#IOPID-1737] updated spid-commons library [`#1108`](https://github.com/pagopa/io-backend/pull/1108)
- Bump version to 13.34.3 [skip ci] [`0759de6`](https://github.com/pagopa/io-backend/commit/0759de69842d99308fab4d4137636e252072da8d)

## v13.34.2

### Patch Changes

> 11 March 2024

## v13.34.2-RELEASE

### Patch Changes

> 11 March 2024

- [#IOPID-1645] Fix ReDOS vulnerability on SignatureInput params [`#1107`](https://github.com/pagopa/io-backend/pull/1107)
- Bump version to 13.34.2 [skip ci] [`35ca31d`](https://github.com/pagopa/io-backend/commit/35ca31d388db38a2f8e0a192a134dc0f95ebc8ab)

## v13.34.1

### Patch Changes

> 29 February 2024

## v13.34.1-RELEASE

### Patch Changes

> 29 February 2024

- [#IOPID-1603] added missing title [`#1106`](https://github.com/pagopa/io-backend/pull/1106)
- Bump version to 13.34.1 [skip ci] [`bb1dbaa`](https://github.com/pagopa/io-backend/commit/bb1dbaac0ad0aca5732cfb2ffb945b41f6dab8fb)

## v13.34.0

### Minor Changes

> 28 February 2024

## v13.34.0-RELEASE

### Minor Changes

> 28 February 2024

- [#IOPID-1603] added new HTML static page [`#1105`](https://github.com/pagopa/io-backend/pull/1105)
- Bump version to 13.34.0 [skip ci] [`827949e`](https://github.com/pagopa/io-backend/commit/827949ea87f0b6330d4c8274d4ae92aea3815710)

## v13.33.1

### Patch Changes

> 22 February 2024

## v13.33.1-RELEASE

### Patch Changes

> 22 February 2024

- [#IOCOM-1031] refactor for remote content configuration [`#1103`](https://github.com/pagopa/io-backend/pull/1103)
- Bump version to 13.33.1 [skip ci] [`b7c8855`](https://github.com/pagopa/io-backend/commit/b7c88553074a778cb16d7cd2b82882a91a799fca)

## v13.33.0

### Minor Changes

> 19 February 2024

## v13.33.0-RELEASE

### Minor Changes

> 19 February 2024

- [#IOPID-1446] profile name inside updateProfile and validationProcess [`#1102`](https://github.com/pagopa/io-backend/pull/1102)
- [IOPID-1399] Add opex dashboard for "api_backend" [`#1095`](https://github.com/pagopa/io-backend/pull/1095)
- Bump version to 13.33.0 [skip ci] [`c004220`](https://github.com/pagopa/io-backend/commit/c004220462579b8d9912dcf38db8dd81dc53fa83)

## v13.32.3

### Patch Changes

> 1 February 2024

## v13.32.3-RELEASE

### Patch Changes

> 1 February 2024

- [#IOPID-1469] introduce validation job on root api specs [`#1099`](https://github.com/pagopa/io-backend/pull/1099)
- Bump version to 13.32.3 [skip ci] [`94af279`](https://github.com/pagopa/io-backend/commit/94af27911a56f9fdacd170a22c347b183815ed18)

## v13.32.2

### Patch Changes

> 1 February 2024

## v13.32.2-RELEASE

### Patch Changes

> 1 February 2024

- [#IOPID-1453] add event for zendesk jwt errors [`#1101`](https://github.com/pagopa/io-backend/pull/1101)
- Bump version to 13.32.2 [skip ci] [`f8bd547`](https://github.com/pagopa/io-backend/commit/f8bd54776b4eafbd65f531530de513c93aa6605f)

## v13.32.1

### Patch Changes

> 31 January 2024

## v13.32.1-RELEASE

### Patch Changes

> 31 January 2024

- fix openapi schema, 401 returns a string [`#1100`](https://github.com/pagopa/io-backend/pull/1100)
- Bump version to 13.32.1 [skip ci] [`224cba9`](https://github.com/pagopa/io-backend/commit/224cba9667fb2f6b9a99feacfbf88de793a9118e)

## v13.32.0

### Minor Changes

> 29 January 2024

## v13.32.0-RELEASE

### Minor Changes

> 29 January 2024

- [#IOPID-1433] EMAIL_ALREADY_TAKEN error to email_verification page [`#1098`](https://github.com/pagopa/io-backend/pull/1098)
- Bump version to 13.32.0 [skip ci] [`33f7bce`](https://github.com/pagopa/io-backend/commit/33f7bcec511ded42489ffa180fa5e6f15d799291)

## v13.31.0

### Minor Changes

> 26 January 2024

## v13.31.0-RELEASE

### Minor Changes

> 26 January 2024

- [#IOPID-1332] edit email_verification page [`#1097`](https://github.com/pagopa/io-backend/pull/1097)
- Bump version to 13.31.0 [skip ci] [`fb080a8`](https://github.com/pagopa/io-backend/commit/fb080a87e9115aa91254d1720f566d59e7377f59)

## v13.30.0

### Minor Changes

> 24 January 2024

## v13.30.0-RELEASE

### Minor Changes

> 24 January 2024

- [#IOPID-1407] avoid storing Spid email on first onboarding, based on IS_SPID_EMAIL_PERSISTENCE_ENABLED [`#1096`](https://github.com/pagopa/io-backend/pull/1096)
- Bump version to 13.30.0 [skip ci] [`3f63a34`](https://github.com/pagopa/io-backend/commit/3f63a34ba1b9a1fefa1296bf9fd22c612b79860b)

## v13.29.4

### Patch Changes

> 17 January 2024

## v13.29.4-RELEASE

### Patch Changes

> 17 January 2024

- Bump version to 13.29.4 [skip ci] [`f71a59c`](https://github.com/pagopa/io-backend/commit/f71a59cfe6069f88b1df8f16bcc60e19fc13ef3b)
- fix(io-sign): [SFEQS-2089] refine "is Headers" type guard [`641614b`](https://github.com/pagopa/io-backend/commit/641614b6e0e5283c5ca0c44bd9460bb8b87f829b)

## v13.29.3

### Patch Changes

> 16 January 2024

## v13.29.3-RELEASE

### Patch Changes

> 16 January 2024

- [#IOPID-1314] Add OPEX for `api_fast_login` [`#1092`](https://github.com/pagopa/io-backend/pull/1092)
- [EC-57] 'PR - Opex Dashboard api_public' GH action definition [`#1088`](https://github.com/pagopa/io-backend/pull/1088)
- Bump version to 13.29.3 [skip ci] [`69fe541`](https://github.com/pagopa/io-backend/commit/69fe541bf0a70b9ba67c8355a6a818ac09852d3d)
- fix(io-sign): [SFEQS-2089] Fix x-io-sign-environment header decode [`14ea2db`](https://github.com/pagopa/io-backend/commit/14ea2db7d80a651a908f2b841784be8b350649f6)

## v13.29.2

### Patch Changes

> 9 January 2024

## v13.29.2-RELEASE

### Patch Changes

> 9 January 2024

- [#PE-516] Added 401 to operator search apis whenever login is expired [`#1091`](https://github.com/pagopa/io-backend/pull/1091)
- Bump version to 13.29.2 [skip ci] [`a68c6b8`](https://github.com/pagopa/io-backend/commit/a68c6b818f06749401f35c257dbed35baff2cb11)

## v13.29.1

### Patch Changes

> 20 December 2023

## v13.29.1-RELEASE

### Patch Changes

> 20 December 2023

- [#IOPID-1264] Handle new InternalServerError response from GetProfile [`#1090`](https://github.com/pagopa/io-backend/pull/1090)
- Bump version to 13.29.1 [skip ci] [`24c3bf8`](https://github.com/pagopa/io-backend/commit/24c3bf82d9b6f25f0e7277dee6fa17c488df1422)

## v13.29.0

### Minor Changes

> 19 December 2023

## v13.29.0-RELEASE

### Minor Changes

> 19 December 2023

- [#IOPID-1236] added optional is_email_validated field to notifyLogin during acs [`#1081`](https://github.com/pagopa/io-backend/pull/1081)
- Bump version to 13.29.0 [skip ci] [`d7314b0`](https://github.com/pagopa/io-backend/commit/d7314b0de3ec4437fda335046fd8e8e0f26bfa50)

## v13.28.1

### Patch Changes

> 19 December 2023

## v13.28.1-RELEASE

### Patch Changes

> 19 December 2023

- [#IOPID-1269] return error type from fn-app [`#1089`](https://github.com/pagopa/io-backend/pull/1089)
- Bump version to 13.28.1 [skip ci] [`4e412f7`](https://github.com/pagopa/io-backend/commit/4e412f766745905514db2566dfde5c87144e6f61)

## v13.28.0

### Minor Changes

> 19 December 2023

## v13.28.0-RELEASE

### Minor Changes

> 19 December 2023

- [IOPID-1052] Align backend to UpdateProfile (Return 412 error on email already taken) [`#1083`](https://github.com/pagopa/io-backend/pull/1083)
- [EC-57] Add 'PR - Opex Dashboard api_public' action to GitHub [`#1087`](https://github.com/pagopa/io-backend/pull/1087)
- Bump version to 13.28.0 [skip ci] [`7ecb0f7`](https://github.com/pagopa/io-backend/commit/7ecb0f77afc9beaa702a13651681178df6f006b3)

## v13.27.1

### Patch Changes

> 18 December 2023

## v13.27.1-RELEASE

### Patch Changes

> 18 December 2023

- [#IOPID-1047] added property to toInitializedProfile utility method [`#1086`](https://github.com/pagopa/io-backend/pull/1086)
- [EC-45] Setup managed identities + general upgrades [`#1085`](https://github.com/pagopa/io-backend/pull/1085)
- Bump version to 13.27.1 [skip ci] [`08a9c0e`](https://github.com/pagopa/io-backend/commit/08a9c0e088905f65220dc882c955fea184d2c0a9)

## v13.27.0

### Minor Changes

> 18 December 2023

## v13.27.0-RELEASE

### Minor Changes

> 18 December 2023

- [#IOPID-1047] updated fn-app-sdk dependency [`#1084`](https://github.com/pagopa/io-backend/pull/1084)
- [#IOPID-1262] Fix OPEX dashboard pipeline [`#1082`](https://github.com/pagopa/io-backend/pull/1082)
- [#IOPID-1262] Add opex dashboard for api_public.yaml [`#1044`](https://github.com/pagopa/io-backend/pull/1044)
- Bump version to 13.27.0 [skip ci] [`85aa320`](https://github.com/pagopa/io-backend/commit/85aa3204673f0891688eacf3e2d8460bb1fe86b0)

## v13.26.0

### Minor Changes

> 15 December 2023

## v13.26.0-RELEASE

### Minor Changes

> 15 December 2023

- [#IOPID-1042] Add FF_UNIQUE_EMAIL_ENFORCEMENT [`caa8a51`](https://github.com/pagopa/io-backend/commit/caa8a51ef431c425c5e6434a966eea90d58ad881)
- Bump version to 13.26.0 [skip ci] [`9af1a7c`](https://github.com/pagopa/io-backend/commit/9af1a7c3df76301ad32e2b9f4c8c5752024ed47a)

## v13.25.1

### Patch Changes

> 14 December 2023

## v13.25.1-RELEASE

### Patch Changes

> 14 December 2023

- [#ICOM-706] third party message validation [`#1079`](https://github.com/pagopa/io-backend/pull/1079)
- Bump version to 13.25.1 [skip ci] [`6497443`](https://github.com/pagopa/io-backend/commit/6497443273872ecee00118f0ef45c6eabc238cc2)

## v13.25.0

### Minor Changes

> 12 December 2023

## v13.25.0-RELEASE

### Minor Changes

> 12 December 2023

- [#IOPID-1201] Disable notifications when the user locks the session from ioapp.it [`#1080`](https://github.com/pagopa/io-backend/pull/1080)
- Bump version to 13.25.0 [skip ci] [`17fe5e9`](https://github.com/pagopa/io-backend/commit/17fe5e9c811311865439a20e5c66ad465e702bd2)

## v13.24.1

### Patch Changes

> 7 December 2023

## v13.24.1-RELEASE

### Patch Changes

> 7 December 2023

- [#IOCOM-207] Remove get all bonus activation implementation [`#1017`](https://github.com/pagopa/io-backend/pull/1017)
- Bump version to 13.24.1 [skip ci] [`c004ee8`](https://github.com/pagopa/io-backend/commit/c004ee88f04e332b558941fdaf596e66e8bbe441)

## v13.24.0

### Minor Changes

> 1 December 2023

## v13.24.0-RELEASE

### Minor Changes

> 1 December 2023

- [#IOPID-1148] Add login type opt-in to audit log data [`#1078`](https://github.com/pagopa/io-backend/pull/1078)
- Bump version to 13.24.0 [skip ci] [`0b5cedf`](https://github.com/pagopa/io-backend/commit/0b5cedfd90fab580d83cd1cc832333ebaa3e1d73)

## v13.23.0

### Minor Changes

> 28 November 2023

## v13.23.0-RELEASE

### Minor Changes

> 28 November 2023

- [IOCOM-702] Add remote content api [`#1077`](https://github.com/pagopa/io-backend/pull/1077)
- Bump version to 13.23.0 [skip ci] [`5bcccf6`](https://github.com/pagopa/io-backend/commit/5bcccf666d0d027517577b0bf71e786444e19d55)

## v13.22.3

### Patch Changes

> 23 November 2023

## v13.22.3-RELEASE

### Patch Changes

> 23 November 2023

- [#IOPID-1145] Add configuration for Clock Skew logs events [`#1076`](https://github.com/pagopa/io-backend/pull/1076)
- Bump version to 13.22.3 [skip ci] [`74fd5fb`](https://github.com/pagopa/io-backend/commit/74fd5fb7ff06ab0c102951814042fb08e272c612)

## v13.22.2

### Patch Changes

> 22 November 2023

## v13.22.2-RELEASE

### Patch Changes

> 22 November 2023

- [#IOCOM-682] Included eventual query params in attachment url [`#1075`](https://github.com/pagopa/io-backend/pull/1075)
- Bump version to 13.22.2 [skip ci] [`78a8dee`](https://github.com/pagopa/io-backend/commit/78a8dee6ced5b86afb41507fd598669ce02ee70a)

## v13.22.1

### Patch Changes

> 22 November 2023

## v13.22.1-RELEASE

### Patch Changes

> 22 November 2023

- [#IOCOM-681] fixed query param decode in get third party attachments url [`#1074`](https://github.com/pagopa/io-backend/pull/1074)
- Bump version to 13.22.1 [skip ci] [`a1662f1`](https://github.com/pagopa/io-backend/commit/a1662f13482c3e067f1f03d11516f0a80e90cc8c)

## v13.22.0

### Minor Changes

> 20 November 2023

## v13.22.0-RELEASE

### Minor Changes

> 20 November 2023

- [#IOPID-1045] IOPID-1045 - IOPID-1050 - Update `apid_backend.yaml` openapi [`#1068`](https://github.com/pagopa/io-backend/pull/1068)
- [#IOPID-1108] Update Openapi for test login with lollipop [`#1072`](https://github.com/pagopa/io-backend/pull/1072)
- Bump version to 13.22.0 [skip ci] [`fdf26ab`](https://github.com/pagopa/io-backend/commit/fdf26ab0edd24fc747bbb2475979c87956974388)

## v13.21.0

### Minor Changes

> 13 November 2023

## v13.21.0-RELEASE

### Minor Changes

> 13 November 2023

- [#IOPID-1105] Add Lollipop capabilities on test login [`#1071`](https://github.com/pagopa/io-backend/pull/1071)
- Bump version to 13.21.0 [skip ci] [`e9b495a`](https://github.com/pagopa/io-backend/commit/e9b495a0ef370e7d8227a3e8140ed0928838aeba)

## v13.20.0

### Minor Changes

> 31 October 2023

## v13.20.0-RELEASE

### Minor Changes

> 31 October 2023

- [#IOPID-273] Add `generateNonce` endpoint [`#1070`](https://github.com/pagopa/io-backend/pull/1070)
- [#IOPID-271] add fast-login/generate endpoint to openapi spec [`#1069`](https://github.com/pagopa/io-backend/pull/1069)
- Bump version to 13.20.0 [skip ci] [`24db4bc`](https://github.com/pagopa/io-backend/commit/24db4bc33594486a496e8422b83537bb1d9af60f)

## v13.19.1

### Patch Changes

> 26 October 2023

## v13.19.1-RELEASE

### Patch Changes

> 26 October 2023

- [#IOCOM-584] SEND routing to F24 download and retry management [`#1066`](https://github.com/pagopa/io-backend/pull/1066)
- Bump version to 13.19.1 [skip ci] [`83d4d27`](https://github.com/pagopa/io-backend/commit/83d4d27426fbf4ecb7661d0b0ffffa41e3d8016d)

## v13.19.0

### Minor Changes

> 26 October 2023

## v13.19.0-RELEASE

### Minor Changes

> 26 October 2023

- chore(io-sign): [SFEQS-1889] Add x-io-sign-environment header [`#1054`](https://github.com/pagopa/io-backend/pull/1054)
- Bump version to 13.19.0 [skip ci] [`9fe2970`](https://github.com/pagopa/io-backend/commit/9fe29702dd3a606c6fda337ee1d8a4e7fc905da1)

## v13.18.1

### Patch Changes

> 19 October 2023

## v13.18.1-RELEASE

### Patch Changes

> 19 October 2023

- [#IOPID-974] introduce intesi idp [`#1067`](https://github.com/pagopa/io-backend/pull/1067)
- Bump version to 13.18.1 [skip ci] [`f5b65dd`](https://github.com/pagopa/io-backend/commit/f5b65dd43cc790eb0f8de18b87fdfb7de597c16d)

## v13.18.0

### Minor Changes

> 19 October 2023

## v13.18.0-RELEASE

### Minor Changes

> 19 October 2023

- [#IOCOM-566] added category field in ThirdPartyAttachment specification [`#1064`](https://github.com/pagopa/io-backend/pull/1064)
- Bump version to 13.18.0 [skip ci] [`e58b2eb`](https://github.com/pagopa/io-backend/commit/e58b2eb78a55a8da192e4cc0ef3daea60909f4cb)

## v13.17.0

### Minor Changes

> 18 October 2023

## v13.17.0-RELEASE

### Minor Changes

> 18 October 2023

- [#IOPID-983] Add `releaseAuthLock` to `api_session.yaml` [`#1065`](https://github.com/pagopa/io-backend/pull/1065)
- Bump version to 13.17.0 [skip ci] [`5226a0d`](https://github.com/pagopa/io-backend/commit/5226a0d1c2678bbb78784f01df701f92a18d60f8)

## v13.16.0

### Minor Changes

> 17 October 2023

## v13.16.0-RELEASE

### Minor Changes

> 17 October 2023

- [#IOPID-346] Consistent Redis Client [`#1063`](https://github.com/pagopa/io-backend/pull/1063)
- Bump version to 13.16.0 [skip ci] [`a029e48`](https://github.com/pagopa/io-backend/commit/a029e48a4d343a454d054c274cba0f967ad67506)

## v13.15.0

### Minor Changes

> 12 October 2023

## v13.15.0-RELEASE

### Minor Changes

> 12 October 2023

- [#IOCOM-151] ServiceId modified with PathTraversalSafePathParam type [`#1062`](https://github.com/pagopa/io-backend/pull/1062)
- Bump version to 13.15.0 [skip ci] [`66064d8`](https://github.com/pagopa/io-backend/commit/66064d8da12f861105df816f49e359d4c73627b8)

## v13.14.0

### Minor Changes

> 11 October 2023

## v13.14.0-RELEASE

### Minor Changes

> 11 October 2023

- Restrict message id type to be an Ulid for messages endpoints [`#1061`](https://github.com/pagopa/io-backend/pull/1061)
- Bump version to 13.14.0 [skip ci] [`e01ba9b`](https://github.com/pagopa/io-backend/commit/e01ba9b245aab4c8eb1987bbce7e2c32d33487a2)

## v13.13.0

### Minor Changes

> 9 October 2023

## v13.13.0-RELEASE

### Minor Changes

> 9 October 2023

- [#IOPID-873] LV GetSessionStage for IO-WEB [`#1059`](https://github.com/pagopa/io-backend/pull/1059)
- Bump version to 13.13.0 [skip ci] [`965ccc0`](https://github.com/pagopa/io-backend/commit/965ccc096d35b63120b1ce8b6b91cf2506e0e891)

## v13.12.1

### Patch Changes

> 9 October 2023

## v13.12.1-RELEASE

### Patch Changes

> 9 October 2023

- [#IOPID-858] fix `api_session.yaml` openapi [`#1060`](https://github.com/pagopa/io-backend/pull/1060)
- Bump version to 13.12.1 [skip ci] [`adf8c45`](https://github.com/pagopa/io-backend/commit/adf8c45a83aaf3cd114dff0fd69f6ba0ca6004d4)

## v13.12.0

### Minor Changes

> 6 October 2023

## v13.12.0-RELEASE

### Minor Changes

> 6 October 2023

- [IOPID-858] Add new `lockUserAuthentication` endpoint [`#1056`](https://github.com/pagopa/io-backend/pull/1056)
- Bump version to 13.12.0 [skip ci] [`4da0a82`](https://github.com/pagopa/io-backend/commit/4da0a825f0c111d249780551f6a1ece88ca07150)

## v13.11.0

### Minor Changes

> 4 October 2023

## v13.11.0-RELEASE

### Minor Changes

> 4 October 2023

- [#IOCOM-370] updated io-functions-commons version [`#1058`](https://github.com/pagopa/io-backend/pull/1058)
- Bump version to 13.11.0 [skip ci] [`9995701`](https://github.com/pagopa/io-backend/commit/99957017d50da10d7b3461f593385e08a653250c)

## v13.10.1

### Patch Changes

> 3 October 2023

## v13.10.1-RELEASE

### Patch Changes

> 3 October 2023

- fixed pointer to specs pagopa-proxy [`#1057`](https://github.com/pagopa/io-backend/pull/1057)
- Bump version to 13.10.1 [skip ci] [`60d31af`](https://github.com/pagopa/io-backend/commit/60d31af21c109be5f89f8a81cf2e99d46e2ca6f5)

## v13.10.0

### Minor Changes

> 3 October 2023

## v13.10.0-RELEASE

### Minor Changes

> 3 October 2023

- [#IOCOM-566] updated io functions commons version in api specs [`#1055`](https://github.com/pagopa/io-backend/pull/1055)
- Bump version to 13.10.0 [skip ci] [`8802ec9`](https://github.com/pagopa/io-backend/commit/8802ec9b6bde869ad8e24bac1513a20b44e854b9)

## v13.9.0

### Minor Changes

> 2 October 2023

## v13.9.0-RELEASE

### Minor Changes

> 2 October 2023

- [#IOPID-860] Deny login if user profile is locked [`#1053`](https://github.com/pagopa/io-backend/pull/1053)
- Bump version to 13.9.0 [skip ci] [`feef13a`](https://github.com/pagopa/io-backend/commit/feef13a61eda5c81766165d3d6f68730a86b6fa1)

## v13.8.0

### Minor Changes

> 26 September 2023

## v13.8.0-RELEASE

### Minor Changes

> 26 September 2023

- [#IOPID-756] Internal Logout endpoint for LV [`#1051`](https://github.com/pagopa/io-backend/pull/1051)
- Bump version to 13.8.0 [skip ci] [`b81e838`](https://github.com/pagopa/io-backend/commit/b81e8381f9a066c6d92dcd87403f7000d366b9f3)

## v13.7.0

### Minor Changes

> 26 September 2023

## v13.7.0-RELEASE

### Minor Changes

> 26 September 2023

- [#IOPID-876] fix: Decode Spid Level from SAML Response [`#1052`](https://github.com/pagopa/io-backend/pull/1052)
- Bump version to 13.7.0 [skip ci] [`37ae872`](https://github.com/pagopa/io-backend/commit/37ae872c9aed5fdd60dab35e67175e4bdb28e9e0)

## v13.6.2

### Patch Changes

> 21 September 2023

## v13.6.2-RELEASE

### Patch Changes

> 21 September 2023

- Add ref to the 504 status code, also removed the 504 unused [`#1050`](https://github.com/pagopa/io-backend/pull/1050)
- Bump version to 13.6.2 [skip ci] [`095bb51`](https://github.com/pagopa/io-backend/commit/095bb51fab38adf32d2702021d6c93d579dfcb72)

## v13.6.1

### Patch Changes

> 21 September 2023

## v13.6.1-RELEASE

### Patch Changes

> 21 September 2023

- added new pn fields for cancelled notifications [`#1049`](https://github.com/pagopa/io-backend/pull/1049)
- Bump version to 13.6.1 [skip ci] [`c7927ea`](https://github.com/pagopa/io-backend/commit/c7927ea271746704140fcb7a99f3774e62b16d4b)

## v13.6.0

### Minor Changes

> 20 September 2023

## v13.6.0-RELEASE

### Minor Changes

> 20 September 2023

- [#IOCOM-297] Remove mvl [`#1048`](https://github.com/pagopa/io-backend/pull/1048)
- Bump version to 13.6.0 [skip ci] [`780d248`](https://github.com/pagopa/io-backend/commit/780d248c1b097aff2578b5d4d02d8248192439c3)

## v13.5.0

### Minor Changes

> 13 September 2023

## v13.5.0-RELEASE

### Minor Changes

> 13 September 2023

- Use newer pagopa api in order to get dueDate [`#1047`](https://github.com/pagopa/io-backend/pull/1047)
- Bump version to 13.5.0 [skip ci] [`6096b10`](https://github.com/pagopa/io-backend/commit/6096b104f6eaeeedae22a828a90e0d68f3d97053)

## v13.4.0

### Minor Changes

> 1 September 2023

## v13.4.0-RELEASE

### Minor Changes

> 1 September 2023

- [#IOPID-684] Forward client IP address to fast-login [`#1046`](https://github.com/pagopa/io-backend/pull/1046)
- Bump version to 13.4.0 [skip ci] [`6505236`](https://github.com/pagopa/io-backend/commit/6505236bf9f38c2996ff36e46f3d2402d14b92f9)

## v13.3.0

### Minor Changes

> 31 July 2023

## v13.3.0-RELEASE

### Minor Changes

> 31 July 2023

- [#IOPID-433] update lollipop middleware for firstLollipopSign endpoint [`#1045`](https://github.com/pagopa/io-backend/pull/1045)
- Bump version to 13.3.0 [skip ci] [`5c594ae`](https://github.com/pagopa/io-backend/commit/5c594aeff63db9294ecf9a084655efcd2f5791b3)

## v13.2.1

### Patch Changes

> 24 July 2023

## v13.2.1-RELEASE

### Patch Changes

> 24 July 2023

- [#PE-439, #PE-444] Pointed new specs for operator search api and fixed tests and code [`#1043`](https://github.com/pagopa/io-backend/pull/1043)
- Bump version to 13.2.1 [skip ci] [`f781120`](https://github.com/pagopa/io-backend/commit/f781120073e09a360043e2d78da712497c2d0522)

## v13.2.0

### Minor Changes

> 21 July 2023

## v13.2.0-RELEASE

### Minor Changes

> 21 July 2023

- [#IOCIT-278] added CIE TEST users whitelist [`#967`](https://github.com/pagopa/io-backend/pull/967)
- Bump version to 13.2.0 [skip ci] [`e79b43a`](https://github.com/pagopa/io-backend/commit/e79b43aadb970ffb52354c4baa33ca650ff9acd4)

## v13.1.1

### Patch Changes

> 18 July 2023

## v13.1.1-RELEASE

### Patch Changes

> 18 July 2023

- [#IOPID-347] Use IDP_NAMES conversion for notify login email [`#1042`](https://github.com/pagopa/io-backend/pull/1042)
- Bump version to 13.1.1 [skip ci] [`a7f8631`](https://github.com/pagopa/io-backend/commit/a7f86317641dbe30d296582ca8304c43bac96d4e)

## v13.1.0

### Minor Changes

> 13 July 2023

## v13.1.0-RELEASE

### Minor Changes

> 13 July 2023

- [#IOPID-385] Call notify login endpoint [`#1040`](https://github.com/pagopa/io-backend/pull/1040)
- Bump version to 13.1.0 [skip ci] [`ad358fe`](https://github.com/pagopa/io-backend/commit/ad358fe9aaa594dda14d20537d59f3ea61bcb442)

## v13.0.0

### Major Changes

> 12 July 2023

## v13.0.0-RELEASE

### Major Changes

> 12 July 2023

- [#IOPID-421] fiscalNumber to uppercase [`#1041`](https://github.com/pagopa/io-backend/pull/1041)
- [#IOPID-351] Refactor session verification for LV with Feature Flag [`#1036`](https://github.com/pagopa/io-backend/pull/1036)
- [#IOPID-394] Refactory LolliPoP Middleware with thumbprint instead assertionRef as keyId [`#1039`](https://github.com/pagopa/io-backend/pull/1039)
- Bump version to 13.0.0 [skip ci] [`20dee34`](https://github.com/pagopa/io-backend/commit/20dee347f68104243910bd42ee60c1f97221b552)

## v12.7.4

### Patch Changes

> 7 July 2023

## v12.7.4-RELEASE

### Patch Changes

> 7 July 2023

- fix: user creation utility now uses a decode to manage partial data [`#1038`](https://github.com/pagopa/io-backend/pull/1038)
- Bump version to 12.7.4 [skip ci] [`9c2e8d2`](https://github.com/pagopa/io-backend/commit/9c2e8d2db63ed80ace19854e866a113fbbd5db0a)

## v12.7.3

### Patch Changes

> 6 July 2023

## v12.7.3-RELEASE

### Patch Changes

> 6 July 2023

- [#IOCOM-357] Use legacy lollipop extract on tp [`#1037`](https://github.com/pagopa/io-backend/pull/1037)
- Bump version to 12.7.3 [skip ci] [`1d479c0`](https://github.com/pagopa/io-backend/commit/1d479c041c8dc4808267b8eeb9f5e656d1781633)

## v12.7.2

### Patch Changes

> 5 July 2023

## v12.7.2-RELEASE

### Patch Changes

> 5 July 2023

- [#IOPID-269] fix SpidLevel and Issuer retrieval from samlresponse [`#1034`](https://github.com/pagopa/io-backend/pull/1034)
- Bump version to 12.7.2 [skip ci] [`692e5b9`](https://github.com/pagopa/io-backend/commit/692e5b9755544458c9e248e407061e799958ac95)

## v12.7.1

### Patch Changes

> 5 July 2023

## v12.7.1-RELEASE

### Patch Changes

> 5 July 2023

- [#IOPID-382] Legacy LolliPoP middleware without assertionRef validation [`#1035`](https://github.com/pagopa/io-backend/pull/1035)
- Bump version to 12.7.1 [skip ci] [`104af80`](https://github.com/pagopa/io-backend/commit/104af80736802fd59dde7d74706be2a5cdc6730e)

## v12.7.0

### Minor Changes

> 4 July 2023

## v12.7.0-RELEASE

### Minor Changes

> 4 July 2023

- [#IOPID-269] add fast login endpoint [`#1032`](https://github.com/pagopa/io-backend/pull/1032)
- Bump version to 12.7.0 [skip ci] [`7890911`](https://github.com/pagopa/io-backend/commit/7890911c262ad9e53889088b042d74acc178e0ce)

## v12.6.2

### Patch Changes

> 4 July 2023

## v12.6.2-RELEASE

### Patch Changes

> 4 July 2023

- [#IOPID-376] The LolliPoP middleware can complete without an user session [`#1033`](https://github.com/pagopa/io-backend/pull/1033)
- [IOPLT-25] Fixing io-backend configuration in order to be launched on local env [`#1026`](https://github.com/pagopa/io-backend/pull/1026)
- Bump version to 12.6.2 [skip ci] [`3ce4488`](https://github.com/pagopa/io-backend/commit/3ce4488fb4aec2d857c65d3b21c43456bbdbc7ce)

## v12.6.1

### Patch Changes

> 22 June 2023

## v12.6.1-RELEASE

### Patch Changes

> 22 June 2023

- [#IOPID-264] add fast-login OpenAPI spec [`#1030`](https://github.com/pagopa/io-backend/pull/1030)
- Bump version to 12.6.1 [skip ci] [`4148986`](https://github.com/pagopa/io-backend/commit/41489864376c0e26ea280ef870876d56f12222d1)

## v12.6.0

### Minor Changes

> 21 June 2023

## v12.6.0-RELEASE

### Minor Changes

> 21 June 2023

- [#IOPID-352] set TTL when saving session info [`#1029`](https://github.com/pagopa/io-backend/pull/1029)
- Bump version to 12.6.0 [skip ci] [`700ded7`](https://github.com/pagopa/io-backend/commit/700ded78a23c2191c2d149bd0065e2f40fab0f8a)

## v12.5.0

### Minor Changes

> 20 June 2023

## v12.5.0-RELEASE

### Minor Changes

> 20 June 2023

- fix:[#IOPID-343] Discriminate if is a session creation or update [`#1027`](https://github.com/pagopa/io-backend/pull/1027)
- [#IOPID-344] fix: set lollipop keys to long-lasting ttl [`#1028`](https://github.com/pagopa/io-backend/pull/1028)
- Bump version to 12.5.0 [skip ci] [`e097a09`](https://github.com/pagopa/io-backend/commit/e097a0928ad682f9f1bb919c33eb6ff9ecfbe4a4)

## v12.4.0

### Minor Changes

> 19 June 2023

## v12.4.0-RELEASE

### Minor Changes

> 19 June 2023

- [#IOPID-257] Handle new login type on `acs` callback [`#1023`](https://github.com/pagopa/io-backend/pull/1023)
- Bump version to 12.4.0 [skip ci] [`ae2598c`](https://github.com/pagopa/io-backend/commit/ae2598c10d983c28e7d2abfdae45f99f83941f32)

## v12.3.1

### Patch Changes

> 16 June 2023

## v12.3.1-RELEASE

### Patch Changes

> 16 June 2023

- [#IOCOM-315] fix lollipop locals in third party client [`#1025`](https://github.com/pagopa/io-backend/pull/1025)
- Bump version to 12.3.1 [skip ci] [`29fbb63`](https://github.com/pagopa/io-backend/commit/29fbb63c059cfab608071829318820d0996905f9)

## v12.3.0

### Minor Changes

> 16 June 2023

## v12.3.0-RELEASE

### Minor Changes

> 16 June 2023

- [SFEQS-1575] Added CANCELLED to signature request status [`#1019`](https://github.com/pagopa/io-backend/pull/1019)
- Bump version to 12.3.0 [skip ci] [`21b06ed`](https://github.com/pagopa/io-backend/commit/21b06ede01a400596917086fc92440a55f7ed886)

## v12.2.2

### Patch Changes

> 15 June 2023

## v12.2.2-RELEASE

### Patch Changes

> 15 June 2023

- [#IOCOM-314] Add some lollipop logs [`#1024`](https://github.com/pagopa/io-backend/pull/1024)
- Bump version to 12.2.2 [skip ci] [`53bee83`](https://github.com/pagopa/io-backend/commit/53bee83b65fe67fd63803d57f2646e35f675e2d2)

## v12.2.1

### Patch Changes

> 14 June 2023

## v12.2.1-RELEASE

### Patch Changes

> 14 June 2023

- [#IOCOM-272] Integrated Lollipop with Remote Content [`#1021`](https://github.com/pagopa/io-backend/pull/1021)
- Bump version to 12.2.1 [skip ci] [`52cd552`](https://github.com/pagopa/io-backend/commit/52cd5525d54e448a4c0028bf2802a27c9e43b42a)

## v12.2.0

### Minor Changes

> 31 May 2023

## v12.2.0-RELEASE

### Minor Changes

> 31 May 2023

- [#IOPID-303] Add `SESSION-` prefix for checking active session [`#1020`](https://github.com/pagopa/io-backend/pull/1020)
- Bump version to 12.2.0 [skip ci] [`c7c7e54`](https://github.com/pagopa/io-backend/commit/c7c7e549f184e29b4223f653ae2bda312f0196c1)

## v12.1.1

### Patch Changes

> 22 May 2023

## v12.1.1-RELEASE

### Patch Changes

> 22 May 2023

- fixed accept header in third party precondition PN api [`#1016`](https://github.com/pagopa/io-backend/pull/1016)
- Bump version to 12.1.1 [skip ci] [`e334a75`](https://github.com/pagopa/io-backend/commit/e334a758cb2fcd9baf9cfeb984dc897594106dce)

## v12.1.0

### Minor Changes

> 22 May 2023

## v12.1.0-RELEASE

### Minor Changes

> 22 May 2023

- [#IOPID-204] IOLOGIN FF implementation [`#1012`](https://github.com/pagopa/io-backend/pull/1012)
- Bump version to 12.1.0 [skip ci] [`cb0a6d0`](https://github.com/pagopa/io-backend/commit/cb0a6d0523b1219be75c6168ed61b5e4703446ff)

## v12.0.4

### Patch Changes

> 19 May 2023

## v12.0.4-RELEASE

### Patch Changes

> 19 May 2023

- Fix pn precondition path [`#1015`](https://github.com/pagopa/io-backend/pull/1015)
- Bump version to 12.0.4 [skip ci] [`32ba24d`](https://github.com/pagopa/io-backend/commit/32ba24d4b15f3c03bd19e5e6ac9a493a086a745f)

## v12.0.3

### Patch Changes

> 19 May 2023

## v12.0.3-RELEASE

### Patch Changes

> 19 May 2023

- [#IOCOM-227] fixed using iun instead of messageId for third party precondition api [`#1014`](https://github.com/pagopa/io-backend/pull/1014)
- Bump version to 12.0.3 [skip ci] [`c7a0063`](https://github.com/pagopa/io-backend/commit/c7a00638d07e6076610deed540e0f6cdbdb6bb8d)

## v12.0.2

### Patch Changes

> 18 May 2023

## v12.0.2-RELEASE

### Patch Changes

> 18 May 2023

- [IOCOM-189] Remove precondition mock [`#1010`](https://github.com/pagopa/io-backend/pull/1010)
- Bump version to 12.0.1 [skip ci] [`24e5016`](https://github.com/pagopa/io-backend/commit/24e5016d670af7e5e07ae78f89823955f96c348c)
- Bump version to 12.0.2 [skip ci] [`4e803e2`](https://github.com/pagopa/io-backend/commit/4e803e20a9acd2ad5f6c083a56236b1ac850c046)

## [12.0.1](https://github.com/pagopa/io-backend/compare/v12.0.1-RELEASE...12.0.1)

> 17 May 2023

## v12.0.1-RELEASE

### Patch Changes

> 17 May 2023

- Add Env var for AKS [`#1013`](https://github.com/pagopa/io-backend/pull/1013)

## v12.0.0

### Major Changes

> 15 May 2023

## v12.0.0-RELEASE

### Major Changes

> 15 May 2023

- [#IOCIT-232] Upgrade Redis client for Redis 6 support [`#962`](https://github.com/pagopa/io-backend/pull/962)
- removed user agent from specs [`#994`](https://github.com/pagopa/io-backend/pull/994)
- Bump version to 12.0.0 [skip ci] [`1da2c0d`](https://github.com/pagopa/io-backend/commit/1da2c0db103cf18c72db754cf9b7fb5b65063167)

## v11.1.1

### Patch Changes

> 9 May 2023

## v11.1.1-RELEASE

### Patch Changes

> 9 May 2023

- [#IOPID-190] updated @pagopa/io-spid-commons [`#1011`](https://github.com/pagopa/io-backend/pull/1011)
- Bump version to 11.1.1 [skip ci] [`7088577`](https://github.com/pagopa/io-backend/commit/70885775da3fe36ffc50745b0e9253a0e7d07206)

## v11.1.0

### Minor Changes

> 2 May 2023

## v11.1.0-RELEASE

### Minor Changes

> 2 May 2023

- [#IOPID-143] remove intesaid from login parameter enum [`#1009`](https://github.com/pagopa/io-backend/pull/1009)
- Bump version to 11.1.0 [skip ci] [`e78231d`](https://github.com/pagopa/io-backend/commit/e78231dd20a5c88217d0263262c7ffac2359eeb4)

## v11.0.0

### Major Changes

> 28 April 2023

## v11.0.0-RELEASE

### Major Changes

> 28 April 2023

- [IOMES-64] Migrate node18 [`#1001`](https://github.com/pagopa/io-backend/pull/1001)
- Bump version to 11.0.0 [skip ci] [`b93f1aa`](https://github.com/pagopa/io-backend/commit/b93f1aa30fb97f3bbfffdf0f679f79523aa37a3f)

## v10.13.0

### Minor Changes

> 27 April 2023

## v10.13.0-RELEASE

### Minor Changes

> 27 April 2023

- [#IOCOM-175] new third party message precondition api and updated definitions [`#1007`](https://github.com/pagopa/io-backend/pull/1007)
- Bump version to 10.13.0 [skip ci] [`3516550`](https://github.com/pagopa/io-backend/commit/3516550f3b6132f66c33fbff3a09080ef4ee8499)

## v10.12.0

### Minor Changes

> 21 April 2023

## v10.12.0-RELEASE

### Minor Changes

> 21 April 2023

- [#IOPID-94] Add first LC openapi [`#1006`](https://github.com/pagopa/io-backend/pull/1006)
- Bump version to 10.12.0 [skip ci] [`43b35c2`](https://github.com/pagopa/io-backend/commit/43b35c2d38a80170e5297a8fd067baa6a89565dd)

## v10.11.0

### Minor Changes

> 14 April 2023

## v10.11.0-RELEASE

### Minor Changes

> 14 April 2023

- [#IOCIT-315] Event logger utils for Lollipop sign requests [`#997`](https://github.com/pagopa/io-backend/pull/997)
- Bump version to 10.11.0 [skip ci] [`64fceec`](https://github.com/pagopa/io-backend/commit/64fceec93b4d909e34469a49bcd19061922fd01b)

## v10.10.0

### Minor Changes

> 12 April 2023

## v10.10.0-RELEASE

### Minor Changes

> 12 April 2023

- [#IOCIT-378] Added error event tracking to ACS and Lollipop login middleware [`#996`](https://github.com/pagopa/io-backend/pull/996)
- fix(sign): [SFEQS-1357] 500 response content [`#1005`](https://github.com/pagopa/io-backend/pull/1005)
- Bump version to 10.10.0 [skip ci] [`2c6abbe`](https://github.com/pagopa/io-backend/commit/2c6abbe149fe5786708fa978e68a9633bee1fbed)

## v10.9.0

### Minor Changes

> 6 April 2023

## v10.9.0-RELEASE

### Minor Changes

> 6 April 2023

- [#IOPID-131] Add support for eht and infocamere SPID IdP [`#1002`](https://github.com/pagopa/io-backend/pull/1002)
- Bump version to 10.9.0 [skip ci] [`bab3a8c`](https://github.com/pagopa/io-backend/commit/bab3a8c3515fefa2052838c4c45503de7c95ffc7)

## v10.8.0

### Minor Changes

> 5 April 2023

## v10.8.0-RELEASE

### Minor Changes

> 5 April 2023

- feat: add get signature requests route [`#1000`](https://github.com/pagopa/io-backend/pull/1000)
- Bump version to 10.8.0 [skip ci] [`84fa3c7`](https://github.com/pagopa/io-backend/commit/84fa3c719cce3ab923729465f1b85d6ff57b3aaa)

## v10.7.1

### Patch Changes

> 3 April 2023

## v10.7.1-RELEASE

### Patch Changes

> 3 April 2023

- [#ICC-370] Update PN swagger and attachment path [`#999`](https://github.com/pagopa/io-backend/pull/999)
- Bump version to 10.7.1 [skip ci] [`6c4b681`](https://github.com/pagopa/io-backend/commit/6c4b681162b684668be0895d15f765e6a9f460e7)

## v10.7.0

### Minor Changes

> 31 March 2023

## v10.7.0-RELEASE

### Minor Changes

> 31 March 2023

- feat!: [SFEQS-1315] Add issuer environment parameters to `io-sign` [`#998`](https://github.com/pagopa/io-backend/pull/998)
- Bump version to 10.7.0 [skip ci] [`facbcae`](https://github.com/pagopa/io-backend/commit/facbcaee9776bd70db0817bc7c32cbd6a581d982)

## v10.6.0

### Minor Changes

> 27 March 2023

## v10.6.0-RELEASE

### Minor Changes

> 27 March 2023

- [#IOCIT-375] Added pubkey revoke and assertion deletion from redis to lock session function [`#995`](https://github.com/pagopa/io-backend/pull/995)
- Bump version to 10.6.0 [skip ci] [`cbe0c60`](https://github.com/pagopa/io-backend/commit/cbe0c60eb18eb77376eda062cd19f179368a2689)

## v10.5.0

### Minor Changes

> 20 March 2023

## v10.5.0-RELEASE

### Minor Changes

> 20 March 2023

- [#IOCIT-374] Add lollipop assertionRef in PublicSession [`#993`](https://github.com/pagopa/io-backend/pull/993)
- Bump version to 10.5.0 [skip ci] [`747a4d2`](https://github.com/pagopa/io-backend/commit/747a4d2ac74096c94a688580886f673708b3dbbd)

## v10.4.0

### Minor Changes

> 13 March 2023

## v10.4.0-RELEASE

### Minor Changes

> 13 March 2023

- feat: [SFEQS-1422] Add io-sign metadata endpoint [`#982`](https://github.com/pagopa/io-backend/pull/982)
- feat: [SFEQS-1496] Add lollipop middleware to `io-sign` [`#990`](https://github.com/pagopa/io-backend/pull/990)
- Bump version to 10.4.0 [skip ci] [`c9c0cc9`](https://github.com/pagopa/io-backend/commit/c9c0cc94dcbb33ec42adbc3b1838f5e2a2dfdcfa)

## v10.3.0

### Minor Changes

> 13 March 2023

## v10.3.0-RELEASE

### Minor Changes

> 13 March 2023

- add content-digest [`#992`](https://github.com/pagopa/io-backend/pull/992)
- Bump version to 10.3.0 [skip ci] [`ddcb69d`](https://github.com/pagopa/io-backend/commit/ddcb69d55b1158e9d379d87d6b021c259e7339f4)

## v10.2.6

### Patch Changes

> 10 March 2023

## v10.2.6-RELEASE

### Patch Changes

> 10 March 2023

- Refactor rawBody as Buffer for azure function compatibility [`#991`](https://github.com/pagopa/io-backend/pull/991)
- Bump version to 10.2.6 [skip ci] [`254e109`](https://github.com/pagopa/io-backend/commit/254e109d0f5aef646cb46577bce17352edf7be55)

## v10.2.5

### Patch Changes

> 10 March 2023

## v10.2.5-RELEASE

### Patch Changes

> 10 March 2023

- fix indentation [`#989`](https://github.com/pagopa/io-backend/pull/989)
- Bump version to 10.2.5 [skip ci] [`8a92889`](https://github.com/pagopa/io-backend/commit/8a92889e92d71877e7f4a6d29b77e42899828e93)

## v10.2.4

### Patch Changes

> 9 March 2023

## v10.2.4-RELEASE

### Patch Changes

> 9 March 2023

- fix typo in lollipop consumer endpoint [`#988`](https://github.com/pagopa/io-backend/pull/988)
- Bump version to 10.2.4 [skip ci] [`1f40466`](https://github.com/pagopa/io-backend/commit/1f40466525ab27afeeebbe60408167a1d18002c8)

## v10.2.3

### Patch Changes

> 9 March 2023

## v10.2.3-RELEASE

### Patch Changes

> 9 March 2023

- Fix missing errors in first lollipop consumer spec [`#987`](https://github.com/pagopa/io-backend/pull/987)
- Bump version to 10.2.3 [skip ci] [`c8f3a82`](https://github.com/pagopa/io-backend/commit/c8f3a827c1a1845ac762313308463555af9b3521)

## v10.2.2

### Patch Changes

> 9 March 2023

## v10.2.2-RELEASE

### Patch Changes

> 9 March 2023

- Remove logs with SAML response [`#986`](https://github.com/pagopa/io-backend/pull/986)
- Bump version to 10.2.2 [skip ci] [`bace37c`](https://github.com/pagopa/io-backend/commit/bace37c5fec1624bcac0e2d795bcde65e3d1f1c9)

## v10.2.1

### Patch Changes

> 9 March 2023

## v10.2.1-RELEASE

### Patch Changes

> 9 March 2023

- Fix parse SamlResponse to get InResponseTo value [`#983`](https://github.com/pagopa/io-backend/pull/983)
- Bump version to 10.2.1 [skip ci] [`959af88`](https://github.com/pagopa/io-backend/commit/959af88d62c7b38418c29f25effe0ba7fb5ad748)

## v10.2.0

### Minor Changes

> 9 March 2023

## v10.2.0-RELEASE

### Minor Changes

> 9 March 2023

- [#IOCIT-296] Modified logout to delete lollipop data before destroying session. [`#985`](https://github.com/pagopa/io-backend/pull/985)
- Bump version to 10.2.0 [skip ci] [`ba445c5`](https://github.com/pagopa/io-backend/commit/ba445c5257147d629fbb543bfb24ca153b95f549)

## v10.1.0

### Minor Changes

> 8 March 2023

## v10.1.0-RELEASE

### Minor Changes

> 8 March 2023

- [#IOCIT-311] Lollipop Middleware and types first impl [`#984`](https://github.com/pagopa/io-backend/pull/984)
- chore(Firma con IO): [SFEQS-1407] Update io-sign specs [`#980`](https://github.com/pagopa/io-backend/pull/980)
- Bump version to 10.1.0 [skip ci] [`8d7f92e`](https://github.com/pagopa/io-backend/commit/8d7f92e87e9aee5501eccacc7fac03d1ba058dd1)

## v10.0.0

### Major Changes

> 28 February 2023

## v10.0.0-RELEASE

### Major Changes

> 28 February 2023

- [#IOCIT-347] Activate Lollipop for a User in /acs [`#981`](https://github.com/pagopa/io-backend/pull/981)
- [#IOCIT-320] RedisSessionStorage can manage CF-assertionRef link for lollipop [`#979`](https://github.com/pagopa/io-backend/pull/979)
- Bump version to 10.0.0 [skip ci] [`d10e6aa`](https://github.com/pagopa/io-backend/commit/d10e6aaf1f3b5bcc2061c1f41daa9231e2b280f7)

## v9.14.0

### Minor Changes

> 21 February 2023

## v9.14.0-RELEASE

### Minor Changes

> 21 February 2023

- [#IOCIT-323] Add support for pubKey reservation [`#978`](https://github.com/pagopa/io-backend/pull/978)
- [#IOCIT-355] Add LolliPoP Consumer openapi sample [`#977`](https://github.com/pagopa/io-backend/pull/977)
- [#IOCIT-324] generate lollipop client [`#976`](https://github.com/pagopa/io-backend/pull/976)
- [#ICC-296] Add LolliPoP header definitions [`#973`](https://github.com/pagopa/io-backend/pull/973)
- Bump version to 9.14.0 [skip ci] [`95d2ced`](https://github.com/pagopa/io-backend/commit/95d2ced04e68f8b5ae7118133367dc9fa4a51826)

## v9.13.1

### Patch Changes

> 7 February 2023

## v9.13.1-RELEASE

### Patch Changes

> 7 February 2023

- [#IOCIT-285] Offuscate Tokens in Custom events payload [`#972`](https://github.com/pagopa/io-backend/pull/972)
- Bump version to 9.13.1 [skip ci] [`1736d7f`](https://github.com/pagopa/io-backend/commit/1736d7fb67678a8ce52e7340601708da61fbed65)

## v9.13.0

### Minor Changes

> 3 February 2023

## v9.13.0-RELEASE

### Minor Changes

> 3 February 2023

- [#ICC-266] Update PN client [`#974`](https://github.com/pagopa/io-backend/pull/974)
- Add Support for Backend on AKS [`#971`](https://github.com/pagopa/io-backend/pull/971)
- [#IOCIT-280] fix invalid glob patterns inside jest configuration [`#968`](https://github.com/pagopa/io-backend/pull/968)
- Bump version to 9.13.0 [skip ci] [`bd0c6be`](https://github.com/pagopa/io-backend/commit/bd0c6be016f0a4b875ba2e114aea1d57b73f428e)

## v9.12.0

### Minor Changes

> 1 February 2023

## v9.12.0-RELEASE

### Minor Changes

> 1 February 2023

- [#IOCIT-283] Track custom events for redis events [`#969`](https://github.com/pagopa/io-backend/pull/969)
- Bump version to 9.12.0 [skip ci] [`9dc3e49`](https://github.com/pagopa/io-backend/commit/9dc3e49d99fe39276ba26a898ed28e57fa8e7758)

## v9.11.0

### Minor Changes

> 25 January 2023

## v9.11.0-RELEASE

### Minor Changes

> 25 January 2023

- [#ICC-310] Return 415 in `getThirdPartyMessageAttachment` endpoint [`#964`](https://github.com/pagopa/io-backend/pull/964)
- Remove danger [`#965`](https://github.com/pagopa/io-backend/pull/965)
- Bump version to 9.11.0 [skip ci] [`d7dc36b`](https://github.com/pagopa/io-backend/commit/d7dc36b6a81c6c1cd1e0da51e8df09a2cdd741b0)

## v9.10.0

### Minor Changes

> 16 January 2023

## v9.10.0-RELEASE

### Minor Changes

> 16 January 2023

- [#IOCIT-177 #ICC-276] Add pushnotif routing for canary users [`#960`](https://github.com/pagopa/io-backend/pull/960)
- Bump version to 9.10.0 [skip ci] [`e287374`](https://github.com/pagopa/io-backend/commit/e28737444eaf172808f0540413beea9c9227709c)

## v9.9.0

### Minor Changes

> 12 January 2023

## v9.9.0-RELEASE

### Minor Changes

> 12 January 2023

- Bump version to 9.9.0 [skip ci] [`0a261d7`](https://github.com/pagopa/io-backend/commit/0a261d76acb621ca005da7191d07740f09ccf2dc)

## v9.8.0

### Minor Changes

> 12 January 2023

- [#IOCIT-242 #ICC-273 #ICC-271] Add Lollipop Support to Login Endpoint [`#959`](https://github.com/pagopa/io-backend/pull/959)
- Update tsconfig, add dist directory [`#956`](https://github.com/pagopa/io-backend/pull/956)
- hotfix: remove unused spec files [`8a9c02d`](https://github.com/pagopa/io-backend/commit/8a9c02db8ff001bc12d38514564d57dbdd957104)
- Bump version to 9.7.1 [skip ci] [`f5b0f12`](https://github.com/pagopa/io-backend/commit/f5b0f12c91d2c2979b78f20039736e95cf906519)
- Bump version to 9.8.0 [skip ci] [`2070ce1`](https://github.com/pagopa/io-backend/commit/2070ce1b43543838e026ab95e0153f7906fa6cc1)

## v9.8.0-RELEASE

### Minor Changes

> 3 January 2023

- [#IC-514] Publish SDK packages [`#957`](https://github.com/pagopa/io-backend/pull/957)
- [#IC-514] Refactor OpenAPI specification usage [`#955`](https://github.com/pagopa/io-backend/pull/955)

## v9.7.3

### Patch Changes

> 30 December 2022

- [#IC-514] refactor: move api_backend [`4a70772`](https://github.com/pagopa/io-backend/commit/4a70772fd86046bde37f6c475ed782b79599659f)
- [#IC-514] refactor: move api-piattaforma-notifiche [`66140c1`](https://github.com/pagopa/io-backend/commit/66140c168ddafeee220613632622f31107f8196c)
- [#IC-514] refactor: move api_cgn_operator_search [`6148bce`](https://github.com/pagopa/io-backend/commit/6148bce46e7f2783e7777c0091479149a0dc48aa)

## v9.7.2

### Patch Changes

> 4 January 2023

## v9.7.2-RELEASE

### Patch Changes

> 4 January 2023

- Bump version to 9.7.2 [skip ci] [`3162937`](https://github.com/pagopa/io-backend/commit/31629370fc0aebf31240bfbba185e55b3e78903d)

## v9.7.1

### Patch Changes

> 4 January 2023

- Update tsconfig, add dist directory [`#956`](https://github.com/pagopa/io-backend/pull/956)
- Bump version to 9.7.1 [skip ci] [`f5b0f12`](https://github.com/pagopa/io-backend/commit/f5b0f12c91d2c2979b78f20039736e95cf906519)
- hotfix: version script [`9dbed25`](https://github.com/pagopa/io-backend/commit/9dbed259ab0700ddb1fb2bf664ae5f07927d7382)

## v9.7.1-RELEASE

### Patch Changes

> 3 January 2023

- [#IC-514] Publish SDK packages [`#957`](https://github.com/pagopa/io-backend/pull/957)
- [#IC-514] Refactor OpenAPI specification usage [`#955`](https://github.com/pagopa/io-backend/pull/955)
- hotfix: remove unused spec files [`8a9c02d`](https://github.com/pagopa/io-backend/commit/8a9c02db8ff001bc12d38514564d57dbdd957104)
- hotfix: sdk specification sources [`458ea21`](https://github.com/pagopa/io-backend/commit/458ea21ecdaaf54f4a2877bc223a0a03afb8c0bd)
- hotfix: eucovidcert specs [`e67a8f2`](https://github.com/pagopa/io-backend/commit/e67a8f29524928d8bf6a0641c2c20221842e4798)

## v9.7.0

### Minor Changes

> 23 December 2022

## v9.7.0-RELEASE

### Minor Changes

> 23 December 2022

- [#IOCIT-177] Enable canary for new pushnotif [`#953`](https://github.com/pagopa/io-backend/pull/953)
- Bump version to 9.7.0 [skip ci] [`91ece7c`](https://github.com/pagopa/io-backend/commit/91ece7c4dd29c7a1568c515e6059ae6fdb7c4f66)

## v9.6.0

### Minor Changes

> 14 December 2022

## v9.6.0-RELEASE

### Minor Changes

> 14 December 2022

- feat(io-sign): [SFEQS-1209, SFEQS-1226] Add getSignatureRequest and createSignature endpoint [`#950`](https://github.com/pagopa/io-backend/pull/950)
- Bump version to 9.6.0 [skip ci] [`b4c00bc`](https://github.com/pagopa/io-backend/commit/b4c00bc4a6a5a5938789e13b822bfa7a2a5b67f9)

## v9.5.0

### Minor Changes

> 12 December 2022

## v9.5.0-RELEASE

### Minor Changes

> 12 December 2022

- fix: package.json & yarn.lock to reduce vulnerabilities [`#943`](https://github.com/pagopa/io-backend/pull/943)
- feat(io-sign): [SFEQS-1131] Add io-sign endpoint. [`#940`](https://github.com/pagopa/io-backend/pull/940)
- chore(deps): bump qs from 6.5.2 to 6.5.3 [`#944`](https://github.com/pagopa/io-backend/pull/944)
- chore(deps): bump express from 4.17.1 to 4.17.3 [`#946`](https://github.com/pagopa/io-backend/pull/946)
- Bump version to 9.5.0 [skip ci] [`5defe58`](https://github.com/pagopa/io-backend/commit/5defe58fe748a0c27703daa747328c750eb86443)

## v9.4.0

### Minor Changes

> 21 November 2022

## v9.4.0-RELEASE

### Minor Changes

> 21 November 2022

- [#IOCIT-151] remove service name from notification title + add test [`#939`](https://github.com/pagopa/io-backend/pull/939)
- Bump version to 9.4.0 [skip ci] [`ad8264d`](https://github.com/pagopa/io-backend/commit/ad8264d062f25f8ecf6aa1cc9755eb3cf413593c)

## v9.3.0

### Minor Changes

> 7 November 2022

## v9.3.0-RELEASE

### Minor Changes

> 7 November 2022

- [IOCIT-144] Add PDF check to get third party attachment to limit the downloadable file type from an external service [`#937`](https://github.com/pagopa/io-backend/pull/937)
- Bump version to 9.3.0 [skip ci] [`07c7d6c`](https://github.com/pagopa/io-backend/commit/07c7d6cd6c27c10bf733faa490d1c2cf69aae374)

## v9.2.0

### Minor Changes

> 27 October 2022

## v9.2.0-RELEASE

### Minor Changes

> 27 October 2022

- [#IOCIT-149] New profile preference for Descriptive Push Notifications [`#936`](https://github.com/pagopa/io-backend/pull/936)
- Bump version to 9.2.0 [skip ci] [`3e819ff`](https://github.com/pagopa/io-backend/commit/3e819ff8c7b6df0ea350808d62ffbbc436442cd2)

## v9.1.0

### Minor Changes

> 3 October 2022

## v9.1.0-RELEASE

### Minor Changes

> 3 October 2022

- [#IOCIT-112] Included opt-in for reminder [`#930`](https://github.com/pagopa/io-backend/pull/930)
- Bump version to 9.1.0 [skip ci] [`aa7d7c6`](https://github.com/pagopa/io-backend/commit/aa7d7c64c71b582d87f229b15a6e26c59c80a76c)

## v9.0.2

### Patch Changes

> 28 September 2022

## v9.0.2-RELEASE

### Patch Changes

> 28 September 2022

- [#ICC-246] make attachment id unique [`#934`](https://github.com/pagopa/io-backend/pull/934)
- Bump version to 9.0.2 [skip ci] [`dde4a77`](https://github.com/pagopa/io-backend/commit/dde4a772be7de826da129cdbc55847eb1e3de887)

## v9.0.1

### Patch Changes

> 27 September 2022

## v9.0.1-RELEASE

### Patch Changes

> 27 September 2022

- [#IOCIT-121] update io-spid-commons [`#933`](https://github.com/pagopa/io-backend/pull/933)
- Bump version to 9.0.1 [skip ci] [`23acf83`](https://github.com/pagopa/io-backend/commit/23acf8394b076f7e0c15ecd935211f35eee41552)

## v9.0.0

### Major Changes

> 14 September 2022

## v9.0.0-RELEASE

### Major Changes

> 14 September 2022

- [#ICC-227] Update PN definitions with freezed one [`#932`](https://github.com/pagopa/io-backend/pull/932)
- Upgrade io-fn-commons dependencies [`#931`](https://github.com/pagopa/io-backend/pull/931)
- Bump version to 9.0.0 [skip ci] [`e1695d8`](https://github.com/pagopa/io-backend/commit/e1695d8578b03157f5c0f9a67704f4e236b3923d)

## v8.11.0

### Minor Changes

> 8 September 2022

## v8.11.0-RELEASE

### Minor Changes

> 8 September 2022

- [#ICC-238] add get user session endpoint [`#929`](https://github.com/pagopa/io-backend/pull/929)
- [IAI-211] Upgrade `min_app_version` to `2.3.0` [`#914`](https://github.com/pagopa/io-backend/pull/914)
- Bump version to 8.11.0 [skip ci] [`bef74ae`](https://github.com/pagopa/io-backend/commit/bef74aefbf1da092d0c1d71b42a9b39e263a2116)

## v8.10.2

### Patch Changes

> 7 September 2022

## v8.10.2-RELEASE

### Patch Changes

> 7 September 2022

- [#IOCIT-90] Modify /session at runtime to change the zendeskToken if profile email address change [`#926`](https://github.com/pagopa/io-backend/pull/926)
- Update IS_APPBACKENDLI documentation on README [`#928`](https://github.com/pagopa/io-backend/pull/928)
- Bump version to 8.10.2 [skip ci] [`104a180`](https://github.com/pagopa/io-backend/commit/104a180667b2837bf011fe92e50612a9383fcd89)

## v8.10.1

### Patch Changes

> 8 August 2022

## v8.10.1-RELEASE

### Patch Changes

> 8 August 2022

- [ICC-188] Upgrade `@pagopa/openapi-codegen-ts` and remove custom implementation [`#927`](https://github.com/pagopa/io-backend/pull/927)
- Bump version to 8.10.1 [skip ci] [`2d2c8a8`](https://github.com/pagopa/io-backend/commit/2d2c8a8b55f0ca5a9fe99cb61e4bdb1e7c959986)

## v8.10.0

### Minor Changes

> 29 July 2022

## v8.10.0-RELEASE

### Minor Changes

> 29 July 2022

- [#ICC-180] remove pafopaform from required [`#924`](https://github.com/pagopa/io-backend/pull/924)
- Bump version to 8.10.0 [skip ci] [`87492fb`](https://github.com/pagopa/io-backend/commit/87492fbae524246ad24ca69d475dd479b9095ba0)

## v8.9.3

### Patch Changes

> 25 July 2022

## v8.9.3-RELEASE

### Patch Changes

> 25 July 2022

- [#ICC-179] add missing CNCELLED to NotificationStatus [`#923`](https://github.com/pagopa/io-backend/pull/923)
- Bump version to 8.9.3 [skip ci] [`1779100`](https://github.com/pagopa/io-backend/commit/1779100529094f04fc7be753c9ea3fa4734cead2)

## v8.9.2

### Patch Changes

> 20 July 2022

## v8.9.2-RELEASE

### Patch Changes

> 20 July 2022

- [#IOCIT-84] Stripped trailing slash from PN baseUrl [`#922`](https://github.com/pagopa/io-backend/pull/922)
- Bump version to 8.9.2 [skip ci] [`588582c`](https://github.com/pagopa/io-backend/commit/588582cbd1f57babbc5d391c6afbdab3711ab5fd)

## v8.9.1

### Patch Changes

> 20 July 2022

## v8.9.1-RELEASE

### Patch Changes

> 20 July 2022

- [#IOCIT-82] passport update [`#920`](https://github.com/pagopa/io-backend/pull/920)
- [#IOCIT-80] Removed OPENAPI_SPEC_PATHS parameter from the deploy pipeline [`#919`](https://github.com/pagopa/io-backend/pull/919)
- Bump version to 8.9.1 [skip ci] [`12ae149`](https://github.com/pagopa/io-backend/commit/12ae1499b68265b430d5108da2d03d7d5a2fa294)

## v8.9.0

### Minor Changes

> 14 July 2022

## v8.9.0-RELEASE

### Minor Changes

> 14 July 2022

- [#IOCIT-35] Get Activation for PN courtesy service [`#915`](https://github.com/pagopa/io-backend/pull/915)
- [#IOCIT-34] Upsert Activation for PN courtesy service [`#913`](https://github.com/pagopa/io-backend/pull/913)
- [#IOCIT-76] Upgrade Codegen and fix CGN specs [`#918`](https://github.com/pagopa/io-backend/pull/918)
- Bump version to 8.9.0 [skip ci] [`b3a0f1b`](https://github.com/pagopa/io-backend/commit/b3a0f1b11217a3165a39f9559c49d99313a03f61)

## v8.8.1

### Patch Changes

> 12 July 2022

## v8.8.1-RELEASE

### Patch Changes

> 12 July 2022

- [#ICC-146] fix adapter regex for matching attachment_url [`#917`](https://github.com/pagopa/io-backend/pull/917)
- Bump version to 8.8.1 [skip ci] [`d5d0971`](https://github.com/pagopa/io-backend/commit/d5d09712cf2532b2e02314268c03a6148f3d4953)

## v8.8.0

### Minor Changes

> 11 July 2022

## v8.8.0-RELEASE

### Minor Changes

> 11 July 2022

- [#ICC-144] enable routing to handle slashes in parameter [`#916`](https://github.com/pagopa/io-backend/pull/916)
- [#IOCIT-73] removed publishsdktonpm stage from deploy pipeline [`#911`](https://github.com/pagopa/io-backend/pull/911)
- Bump version to 8.8.0 [skip ci] [`2091be4`](https://github.com/pagopa/io-backend/commit/2091be46bb3c0e22aa1e5b5f09f157bee5d2e186)

## v8.7.0

### Minor Changes

> 8 July 2022

## v8.7.0-RELEASE

### Minor Changes

> 8 July 2022

- [ICC-88] Add getThirdPartyAttachments implementation [`#912`](https://github.com/pagopa/io-backend/pull/912)
- Bump version to 8.7.0 [skip ci] [`5c72375`](https://github.com/pagopa/io-backend/commit/5c723755a173bf49632e86781cb709717d0f70a6)

## v8.6.0

### Minor Changes

> 7 July 2022

## v8.6.0-RELEASE

### Minor Changes

> 7 July 2022

- [#ICC-139] Add support to PN client for iso date with timezone [`#910`](https://github.com/pagopa/io-backend/pull/910)
- update pn category definitions [`#909`](https://github.com/pagopa/io-backend/pull/909)
- Bump version to 8.6.0 [skip ci] [`9379825`](https://github.com/pagopa/io-backend/commit/9379825c285a0b4ff0e199dbc99f6ddcf4fad192)

## v8.5.2

### Patch Changes

> 5 July 2022

## v8.5.2-RELEASE

### Patch Changes

> 5 July 2022

- add fix to pn adpater [`#908`](https://github.com/pagopa/io-backend/pull/908)
- Bump version to 8.5.2 [skip ci] [`42530f4`](https://github.com/pagopa/io-backend/commit/42530f4e9d44613a2367e0ae42141c5ccc3a6fbd)

## v8.5.1

### Patch Changes

> 5 July 2022

## v8.5.1-RELEASE

### Patch Changes

> 5 July 2022

- fix errorResponse [`#907`](https://github.com/pagopa/io-backend/pull/907)
- Bump version to 8.5.1 [skip ci] [`67fe95a`](https://github.com/pagopa/io-backend/commit/67fe95a353451df43445c59347d3c3de1a9d8637)

## v8.5.0

### Minor Changes

> 5 July 2022

## v8.5.0-RELEASE

### Minor Changes

> 5 July 2022

- [FIX] log title, detail and type when error occurred retriving a TP message [`#906`](https://github.com/pagopa/io-backend/pull/906)
- Bump version to 8.5.0 [skip ci] [`2f86e0f`](https://github.com/pagopa/io-backend/commit/2f86e0ff96267bd75c152881ba639e9424867d86)

## v8.4.0

### Minor Changes

> 28 June 2022

## v8.4.0-RELEASE

### Minor Changes

> 28 June 2022

- [#ICC-97] Add getThirdPartyMessage implementation [`#899`](https://github.com/pagopa/io-backend/pull/899)
- [#ICC-81] Add PN Category to message and messages endpoints [`#894`](https://github.com/pagopa/io-backend/pull/894)
- [#ICC-80] Add adapter from thirdparty message to pn messsage [`#901`](https://github.com/pagopa/io-backend/pull/901)
- Bump version to 8.4.0 [skip ci] [`323f866`](https://github.com/pagopa/io-backend/commit/323f86616bf943f25328f34a0890a4d7ea10b3ce)

## v8.3.0

### Minor Changes

> 27 June 2022

## v8.3.0-RELEASE

### Minor Changes

> 27 June 2022

- [#IOCIT-9, #IOCIT-11] App version on profile update and retrieve [`#903`](https://github.com/pagopa/io-backend/pull/903)
- Bump version to 8.3.0 [skip ci] [`da49480`](https://github.com/pagopa/io-backend/commit/da49480cbc4ef0f1899a10641355fb7f97c2964e)

## v8.2.0

### Minor Changes

> 22 June 2022

## v8.2.0-RELEASE

### Minor Changes

> 22 June 2022

- [#IOCIT-6, #IOCIT-5] Add can_access_message_read_status to ServicePreference [`#897`](https://github.com/pagopa/io-backend/pull/897)
- Bump version to 8.2.0 [skip ci] [`91cbd5f`](https://github.com/pagopa/io-backend/commit/91cbd5fab6bad4163e9b84bf42e3e841362ef27b)

## v8.1.0

### Minor Changes

> 20 June 2022

## v8.1.0-RELEASE

### Minor Changes

> 20 June 2022

- [#ICC-117] fix after fn-app cleanup [`#900`](https://github.com/pagopa/io-backend/pull/900)
- Bump version to 8.1.0 [skip ci] [`7765d9e`](https://github.com/pagopa/io-backend/commit/7765d9edc3e07f783673c7dabc1a4cf45c05d8cc)

## v8.0.0

### Major Changes

> 16 June 2022

## v8.0.0-RELEASE

### Major Changes

> 16 June 2022

- [#IP-331] Migrate fp-ts version from 1.x to 2.x [`#826`](https://github.com/pagopa/io-backend/pull/826)
- chore(deps): bump ajv from 6.12.0 to 6.12.6 [`#872`](https://github.com/pagopa/io-backend/pull/872)
- [#ICC-78] Add openapi for Third Party services [`#893`](https://github.com/pagopa/io-backend/pull/893)
- Bump version to 8.0.0 [skip ci] [`65f11fa`](https://github.com/pagopa/io-backend/commit/65f11fa546af0cf3f64e17533f7bd8b0ac853c01)

## v7.43.2

### Patch Changes

> 10 June 2022

## v7.43.2-RELEASE

### Patch Changes

> 10 June 2022

- [ICC-113] [FIX] Add FF for enabling notify and session lock endpoints [`#898`](https://github.com/pagopa/io-backend/pull/898)
- Bump version to 7.43.2 [skip ci] [`3a42826`](https://github.com/pagopa/io-backend/commit/3a42826009484dc402607cb7a512aa78facbf812)

## v7.43.1

### Patch Changes

> 9 June 2022

## v7.43.1-RELEASE

### Patch Changes

> 9 June 2022

- [#ICC-111] fix - remove checkIP from session lock [`#896`](https://github.com/pagopa/io-backend/pull/896)
- Bump version to 7.43.1 [skip ci] [`13ce919`](https://github.com/pagopa/io-backend/commit/13ce919647891a9e5c17f0d6d88ddfbf59e1d8b2)

## v7.43.0

### Minor Changes

> 9 June 2022

## v7.43.0-RELEASE

### Minor Changes

> 9 June 2022

- fix test [`6c0b99e`](https://github.com/pagopa/io-backend/commit/6c0b99ea6e9f9f9f60ee974b29a2619f89299bae)
- Bump version to 7.43.0 [skip ci] [`c653c6d`](https://github.com/pagopa/io-backend/commit/c653c6de68dcd3f6ea8878ab94621005d70e9ab3)

## v7.42.0

### Minor Changes

> 9 June 2022

## v7.42.0-RELEASE

### Minor Changes

> 9 June 2022

- [#ICC-87] New Third party get message and attachments endpoints definition [`#892`](https://github.com/pagopa/io-backend/pull/892)
- [#ICC-73] Add ThirdPartyConfiguration [`#890`](https://github.com/pagopa/io-backend/pull/890)
- Bump version to 7.42.0 [skip ci] [`3643ad2`](https://github.com/pagopa/io-backend/commit/3643ad23bf1990fd89b6dcc9df956d552e997c9b)
- [ICC-109] Disable ip filter for notification [`fd31dfd`](https://github.com/pagopa/io-backend/commit/fd31dfd6b24c6e9dd8ca2b7d0b842dbe41e391be)

## v7.41.0

### Minor Changes

> 13 May 2022

## v7.41.0-RELEASE

### Minor Changes

> 13 May 2022

- [#IC-456] Add Enriched Data to GetMessage [`#889`](https://github.com/pagopa/io-backend/pull/889)
- [#IC-372] FIMS token [`#884`](https://github.com/pagopa/io-backend/pull/884)
- Bump version to 7.41.0 [skip ci] [`d4530b2`](https://github.com/pagopa/io-backend/commit/d4530b280a14f5cd2099f6b60aabef42b529973f)

## v7.40.0

### Minor Changes

> 11 May 2022

## v7.40.0-RELEASE

### Minor Changes

> 11 May 2022

- [#PE-306] New api specs for operator search [`#888`](https://github.com/pagopa/io-backend/pull/888)
- Bump version to 7.40.0 [skip ci] [`c560319`](https://github.com/pagopa/io-backend/commit/c5603197f772ce0323027faba9b9e45ebd65da0d)

## v7.39.1

### Patch Changes

> 3 May 2022

## v7.39.1-RELEASE

### Patch Changes

> 3 May 2022

- [#IC-405] add beta tester in canary FF [`#885`](https://github.com/pagopa/io-backend/pull/885)
- Bump version to 7.39.1 [skip ci] [`9370af7`](https://github.com/pagopa/io-backend/commit/9370af7e2eda39154d2a97d8bc94cf385f4ff63b)

## v7.39.0

### Minor Changes

> 12 April 2022

## v7.39.0-RELEASE

### Minor Changes

> 12 April 2022

- [#176595075] Add HTTPS fetch for API and Bonus client [`#760`](https://github.com/pagopa/io-backend/pull/760)
- [#176595075] Add HTTPS fetch for API and Bonus client (#760) [`#176595075`](https://www.pivotaltracker.com/story/show/176595075) [`#176595075`](https://www.pivotaltracker.com/story/show/176595075) [`#176595075`](https://www.pivotaltracker.com/story/show/176595075) [`#176595075`](https://www.pivotaltracker.com/story/show/176595075)
- Bump version to 7.39.0 [skip ci] [`bbbee7d`](https://github.com/pagopa/io-backend/commit/bbbee7d32571cf44ba10f92e6fffcb58e4418e49)

## v7.38.1

### Patch Changes

> 31 March 2022

## v7.38.1-RELEASE

### Patch Changes

> 31 March 2022

- [IC-395] add 403 response to upsert message status [`#883`](https://github.com/pagopa/io-backend/pull/883)
- Bump version to 7.38.1 [skip ci] [`f1905dc`](https://github.com/pagopa/io-backend/commit/f1905dc001f8cd913495f19ee57ca64b50ce063a)

## v7.38.0

### Minor Changes

> 29 March 2022

## v7.38.0-RELEASE

### Minor Changes

> 29 March 2022

- [#IC-388] Add new fn-app-messages client + A/B testing [`#882`](https://github.com/pagopa/io-backend/pull/882)
- upgrade min app version to 1.38.0 [`#881`](https://github.com/pagopa/io-backend/pull/881)
- [IC-377] Add upsert message status [`#879`](https://github.com/pagopa/io-backend/pull/879)
- [#IC-378] Fix unit test RedisSessionStorage#set [`#880`](https://github.com/pagopa/io-backend/pull/880)
- Bump version to 7.38.0 [skip ci] [`910d38d`](https://github.com/pagopa/io-backend/commit/910d38dff8c9094a2125071e2a5da71490813d0c)
- configure https for App Messages Client [`1ce2b09`](https://github.com/pagopa/io-backend/commit/1ce2b09513ce22bec79a92bbda462fda4d8bde15)

## v7.37.0

### Minor Changes

> 17 March 2022

## v7.37.0-RELEASE

### Minor Changes

> 17 March 2022

- [#IC-327] Added endpoint and pointed fn-app with upsert message status defined [`#876`](https://github.com/pagopa/io-backend/pull/876)
- [#IC-294] update GetMessages endpoint [`#875`](https://github.com/pagopa/io-backend/pull/875)
- [#IC-226] Add Env to configure SAML requests cache TTL [`#868`](https://github.com/pagopa/io-backend/pull/868)
- Bump version to 7.37.0 [skip ci] [`321a46e`](https://github.com/pagopa/io-backend/commit/321a46e5fcf6bb25ebcebc23e42ec58ca507c39b)

## v7.36.0

### Minor Changes

> 21 February 2022

## v7.36.0-RELEASE

### Minor Changes

> 21 February 2022

- [#IC-254] New Pagopa proxy config and specs [`#874`](https://github.com/pagopa/io-backend/pull/874)
- Bump version to 7.36.0 [skip ci] [`e1c597b`](https://github.com/pagopa/io-backend/commit/e1c597b60602212f2f454a59f77ebda9e2908a68)

## v7.35.0

### Minor Changes

> 14 February 2022

## v7.35.0-RELEASE

### Minor Changes

> 14 February 2022

- [#IC-260] Added endpoint for CGN Operator Search [`#871`](https://github.com/pagopa/io-backend/pull/871)
- upgrade [`#869`](https://github.com/pagopa/io-backend/pull/869)
- Bump version to 7.35.0 [skip ci] [`f2fdf24`](https://github.com/pagopa/io-backend/commit/f2fdf240e02bed33d582c8cdedf1029e5d7fcd2c)

## v7.34.1

### Patch Changes

> 8 February 2022

## v7.34.1-RELEASE

### Patch Changes

> 8 February 2022

- updated operator search version [`#870`](https://github.com/pagopa/io-backend/pull/870)
- Bump version to 7.34.1 [skip ci] [`a0057c9`](https://github.com/pagopa/io-backend/commit/a0057c9b02e6c642cec15996ed2921f60f249fbb)

## v7.34.0

### Minor Changes

> 1 February 2022

## v7.34.0-RELEASE

### Minor Changes

> 1 February 2022

- Bump version to 7.34.0 [skip ci] [`c264971`](https://github.com/pagopa/io-backend/commit/c264971b37b646eb8c198b6fb307e5840be4a987)
- hotfix legal message attachment route [`2e10da7`](https://github.com/pagopa/io-backend/commit/2e10da7f039e3990c564623093c63863b3f65405)

## v7.33.0

### Minor Changes

> 28 January 2022

## v7.33.0-RELEASE

### Minor Changes

> 28 January 2022

- [#IC-206] Enable multi-provider for Legal Message [`#864`](https://github.com/pagopa/io-backend/pull/864)
- Bump version to 7.33.0 [skip ci] [`b5f771f`](https://github.com/pagopa/io-backend/commit/b5f771f4c5aa8323debfdc643aeae082f22c490a)

## v7.32.1

### Patch Changes

> 27 January 2022

## v7.32.1-RELEASE

### Patch Changes

> 27 January 2022

- Changed functions operator search version [`#866`](https://github.com/pagopa/io-backend/pull/866)
- [#IC-69] Add unit tests for MVL [`#850`](https://github.com/pagopa/io-backend/pull/850)
- Bump version to 7.32.1 [skip ci] [`9bbccf4`](https://github.com/pagopa/io-backend/commit/9bbccf43b43568bb7a673fedeec4892a6f605f1e)

## v7.32.0

### Minor Changes

> 19 January 2022

## v7.32.0-RELEASE

### Minor Changes

> 19 January 2022

- [#IC-146] Add CGN Unsubscription API [`#862`](https://github.com/pagopa/io-backend/pull/862)
- Bump version to 7.32.0 [skip ci] [`840675c`](https://github.com/pagopa/io-backend/commit/840675cffa4c52537a5c0a3e20e4aeb2e30de8a0)

## v7.31.0

### Minor Changes

> 18 January 2022

## v7.31.0-RELEASE

### Minor Changes

> 18 January 2022

- [#IC-205] Add header info to eucovicert certificates [`#858`](https://github.com/pagopa/io-backend/pull/858)
- Bump version to 7.31.0 [skip ci] [`5015481`](https://github.com/pagopa/io-backend/commit/5015481a788d48987facbc04a4a9f2ef24396cff)

## v7.30.3

### Patch Changes

> 13 January 2022

## v7.30.3-RELEASE

### Patch Changes

> 13 January 2022

- [#IC-209] Updated cgn operator search version [`#857`](https://github.com/pagopa/io-backend/pull/857)
- Bump version to 7.30.3 [skip ci] [`5534410`](https://github.com/pagopa/io-backend/commit/5534410c1a71d55872fa9e152dc84874d193433f)

## v7.30.2

### Patch Changes

> 13 January 2022

## v7.30.2-RELEASE

### Patch Changes

> 13 January 2022

- changed cgn os version [`#856`](https://github.com/pagopa/io-backend/pull/856)
- Bump version to 7.30.2 [skip ci] [`ed796c5`](https://github.com/pagopa/io-backend/commit/ed796c56b0e2f6209b5fcb0777dab08ae56eb0a6)

## v7.30.1

### Patch Changes

> 13 January 2022

## v7.30.1-RELEASE

### Patch Changes

> 13 January 2022

- added openapi spec [`#855`](https://github.com/pagopa/io-backend/pull/855)
- Bump version to 7.30.1 [skip ci] [`95d8bc6`](https://github.com/pagopa/io-backend/commit/95d8bc6839ca968e9800cb74d413e148edd01318)

## v7.30.0

### Minor Changes

> 13 January 2022

## v7.30.0-RELEASE

### Minor Changes

> 13 January 2022

- [#IC-179] Fixed CGN paths, clients and tests [`#853`](https://github.com/pagopa/io-backend/pull/853)
- Bump version to 7.30.0 [skip ci] [`10d99fd`](https://github.com/pagopa/io-backend/commit/10d99fd72ab36988419ad1e0c84ef0401b1f3abc)

## v7.29.3

### Patch Changes

> 12 January 2022

## v7.29.3-RELEASE

### Patch Changes

> 12 January 2022

- [#IC-182] Remove errorMessage from CIE redirect error url params [`#854`](https://github.com/pagopa/io-backend/pull/854)
- Bump version to 7.29.3 [skip ci] [`a21be9b`](https://github.com/pagopa/io-backend/commit/a21be9b715ce71b3e81635e09926a69a55fa2be6)

## v7.29.2

### Patch Changes

> 29 December 2021

## v7.29.2-RELEASE

### Patch Changes

> 29 December 2021

- fix [`#852`](https://github.com/pagopa/io-backend/pull/852)
- Bump version to 7.29.2 [skip ci] [`5a3de26`](https://github.com/pagopa/io-backend/commit/5a3de263e6765ddf840317702b7819a73e91180e)

## v7.29.1

### Patch Changes

> 29 December 2021

## v7.29.1-RELEASE

### Patch Changes

> 29 December 2021

- fix [`#851`](https://github.com/pagopa/io-backend/pull/851)
- Bump version to 7.29.1 [skip ci] [`52db79e`](https://github.com/pagopa/io-backend/commit/52db79eda92b729a52d2b8de16f4b1d522042b50)

## v7.29.0

### Minor Changes

> 29 December 2021

## v7.29.0-RELEASE

### Minor Changes

> 29 December 2021

- [#PE-20] Add cgn-operator-search APIs (#804) + mocks cleaning [`834cb10`](https://github.com/pagopa/io-backend/commit/834cb10cff52b7f8ad4277a8b0eed6cf89b2c4ec)
- Bump version to 7.29.0 [skip ci] [`f4152b4`](https://github.com/pagopa/io-backend/commit/f4152b462ee657148726e2a6392432e19a89af97)

## v7.28.2

### Patch Changes

> 23 December 2021

## v7.28.2-RELEASE

### Patch Changes

> 23 December 2021

- Bump version to 7.28.2 [skip ci] [`1103e3e`](https://github.com/pagopa/io-backend/commit/1103e3ebf843f53e14135cdb909fb11ce42e2573)
- Rebase [`4a495ce`](https://github.com/pagopa/io-backend/commit/4a495ce8d28b4375f0f670a965dd10d78a479340)
- hotfix https agent on pec server [`3b4f1ab`](https://github.com/pagopa/io-backend/commit/3b4f1ab9f3779adaf50c30ebd3aabcdb9f21345b)

## v7.28.1

### Patch Changes

> 23 December 2021

## v7.28.1-RELEASE

### Patch Changes

> 23 December 2021

- Bump version to 7.28.1 [skip ci] [`ca4e214`](https://github.com/pagopa/io-backend/commit/ca4e2149557533fb50c0803787fed37121c68fab)

## v7.28.0

### Minor Changes

> 23 December 2021

## v7.28.0-RELEASE

### Minor Changes

> 23 December 2021

- [#IC-69] Add get legal-message endpoint [`#848`](https://github.com/pagopa/io-backend/pull/848)
- Bump version to 7.28.0 [skip ci] [`d742fdb`](https://github.com/pagopa/io-backend/commit/d742fdb6e215fbe80b94b67fb3ca650dd8eeb670)

## v7.27.2

### Patch Changes

> 22 December 2021

## v7.27.2-RELEASE

### Patch Changes

> 22 December 2021

- inverted name and family name for zendesk token [`#849`](https://github.com/pagopa/io-backend/pull/849)
- Bump version to 7.27.2 [skip ci] [`6008b61`](https://github.com/pagopa/io-backend/commit/6008b6164d8b4801c0d0e84d84b4f3176e1bf4cb)

## v7.27.1

### Patch Changes

> 16 December 2021

## v7.27.1-RELEASE

### Patch Changes

> 16 December 2021

- [#IC-138] Changed logic to avoid spid email to be used to validate users on zen… [`#847`](https://github.com/pagopa/io-backend/pull/847)
- Bump version to 7.27.1 [skip ci] [`493640d`](https://github.com/pagopa/io-backend/commit/493640d50d36ea8b5dcf952f64985880bd2278d4)

## v7.27.0

### Minor Changes

> 14 December 2021

## v7.27.0-RELEASE

### Minor Changes

> 14 December 2021

- [IABT-1292] manage PAA_SYSTEM_ERROR and 504 gtw error [`#845`](https://github.com/pagopa/io-backend/pull/845)
- Bump version to 7.27.0 [skip ci] [`53c10bf`](https://github.com/pagopa/io-backend/commit/53c10bfe32d28f93ab19713d8fa8cb643c36536c)

## v7.26.0

### Minor Changes

> 9 December 2021

## v7.26.0-RELEASE

### Minor Changes

> 9 December 2021

- added definitions [`#846`](https://github.com/pagopa/io-backend/pull/846)
- [#IC-45] Update Special Services specification [`#841`](https://github.com/pagopa/io-backend/pull/841)
- Bump version to 7.26.0 [skip ci] [`6a9dfbf`](https://github.com/pagopa/io-backend/commit/6a9dfbf254fbb3454c99d49bc155e496ee06186d)

## v7.25.0

### Minor Changes

> 24 November 2021

## v7.25.0-RELEASE

### Minor Changes

> 24 November 2021

- [#IC-109] User login age limit [`#844`](https://github.com/pagopa/io-backend/pull/844)
- Bump version to 7.25.0 [skip ci] [`e413543`](https://github.com/pagopa/io-backend/commit/e413543688dc0b0e65eabbad75af31eb1b05cd6f)

## v7.24.0

### Minor Changes

> 18 November 2021

## v7.24.0-RELEASE

### Minor Changes

> 18 November 2021

- [#IC-83] Zendesk JWT endpoint [`#843`](https://github.com/pagopa/io-backend/pull/843)
- [#IP-456] Upgrade pipelines template to v18 [`#838`](https://github.com/pagopa/io-backend/pull/838)
- Bump version to 7.24.0 [skip ci] [`1b5ca44`](https://github.com/pagopa/io-backend/commit/1b5ca44c1b0905e160d81626dde4ba7322fbab34)

## v7.23.0

### Minor Changes

> 13 October 2021

## v7.23.0-RELEASE

### Minor Changes

> 13 October 2021

- [#IP-182] Upgrade GetMessage specs for required payee [`#837`](https://github.com/pagopa/io-backend/pull/837)
- Bump version to 7.22.0 [skip ci] [`20dfbf3`](https://github.com/pagopa/io-backend/commit/20dfbf390388730769320965a54cec5597ecefc6)
- Bump version to 7.23.0 [skip ci] [`a8212ca`](https://github.com/pagopa/io-backend/commit/a8212caa2c9d74a2b0e0d21de55afb4c7d1f2e3b)

## v7.21.1

### Patch Changes

> 5 October 2021

## v7.21.1-RELEASE

### Patch Changes

> 5 October 2021

- [#IP-362] Fixes parameters [`#835`](https://github.com/pagopa/io-backend/pull/835)
- Bump version to 7.21.1 [skip ci] [`9e8ca80`](https://github.com/pagopa/io-backend/commit/9e8ca8078bb36e66edb85c3172a31beb445ec8d0)

## v7.21.0

### Minor Changes

> 5 October 2021

## v7.21.0-RELEASE

### Minor Changes

> 5 October 2021

- [#IP-209, #IP-316] Change SPID required attributes [`#831`](https://github.com/pagopa/io-backend/pull/831)
- Bump version to 7.21.0 [skip ci] [`0679823`](https://github.com/pagopa/io-backend/commit/0679823678e17478ddbe2469ebec90c729bd3812)

## v7.20.1

### Patch Changes

> 28 September 2021

## v7.20.1-RELEASE

### Patch Changes

> 28 September 2021

- [IP-415] Fix Healthcheck [`#833`](https://github.com/pagopa/io-backend/pull/833)
- Bump version to 7.20.1 [skip ci] [`fced6bd`](https://github.com/pagopa/io-backend/commit/fced6bdc62bdd700c818a6731e3300e3bbe24e49)

## v7.20.0

### Minor Changes

> 28 September 2021

## v7.20.0-RELEASE

### Minor Changes

> 28 September 2021

- [#IP-362] Messages pagination [`#830`](https://github.com/pagopa/io-backend/pull/830)
- Bump version to 7.20.0 [skip ci] [`07ce727`](https://github.com/pagopa/io-backend/commit/07ce7271024e4295e161cf41cc56a482c071d830)

## v7.19.5

### Patch Changes

> 23 September 2021

## v7.19.5-RELEASE

### Patch Changes

> 23 September 2021

- Bump version to 7.19.5 [skip ci] [`1b9a8c3`](https://github.com/pagopa/io-backend/commit/1b9a8c3f33220b207ce23c0e631c8d68bdfd7764)

## v7.19.4

### Patch Changes

> 23 September 2021

## v7.19.4-RELEASE

### Patch Changes

> 23 September 2021

- [PAG-754] upd pagopa-proxy service with new detail_v2 response [`#828`](https://github.com/pagopa/io-backend/pull/828)
- Bump version to 7.19.4 [skip ci] [`108df4a`](https://github.com/pagopa/io-backend/commit/108df4a02f5c4fe0963b64fe22b5e3d9082fcb07)
- set all contributors as CODEOWNER [`9403a8d`](https://github.com/pagopa/io-backend/commit/9403a8d50e30d97dd60e17635020428f5197b22d)

## v7.19.3

### Patch Changes

> 14 September 2021

## v7.19.3-RELEASE

### Patch Changes

> 14 September 2021

- update dependency [`#827`](https://github.com/pagopa/io-backend/pull/827)
- Bump version to 7.19.3 [skip ci] [`ecb7905`](https://github.com/pagopa/io-backend/commit/ecb79053e5f02a9c2b98accf74e16df0a03eb01c)

## v7.19.2

### Patch Changes

> 6 September 2021

## v7.19.2-RELEASE

### Patch Changes

> 6 September 2021

- [#346] Update Node to 14.16.0 [`#824`](https://github.com/pagopa/io-backend/pull/824)
- Update api_notification.yaml to latest fn-commons definitions [`#825`](https://github.com/pagopa/io-backend/pull/825)
- chore(deps): bump y18n from 3.2.1 to 3.2.2 [`#793`](https://github.com/pagopa/io-backend/pull/793)
- chore(deps): bump ini from 1.3.5 to 1.3.8 [`#743`](https://github.com/pagopa/io-backend/pull/743)
- chore(deps): bump ws from 5.2.2 to 5.2.3 [`#809`](https://github.com/pagopa/io-backend/pull/809)
- chore(deps): bump path-parse from 1.0.6 to 1.0.7 [`#822`](https://github.com/pagopa/io-backend/pull/822)
- chore(deps): bump xmldom from 0.1.31 to 0.6.0 [`#820`](https://github.com/pagopa/io-backend/pull/820)
- [#IP-325] Upgrade typescript to v4.3.5 [`#821`](https://github.com/pagopa/io-backend/pull/821)
- [#346] Update Node to 14.16.0 (#824) [`#346`](https://www.pivotaltracker.com/story/show/346)
- Bump version to 7.19.2 [skip ci] [`8c6c145`](https://github.com/pagopa/io-backend/commit/8c6c1452a60f453cd43eeb3b34f62094261cdf16)

## v7.19.1

### Patch Changes

> 13 July 2021

## v7.19.1-RELEASE

### Patch Changes

> 13 July 2021

- better Mit Voucher token typing [`#819`](https://github.com/pagopa/io-backend/pull/819)
- Bump version to 7.19.1 [skip ci] [`5c1cdfd`](https://github.com/pagopa/io-backend/commit/5c1cdfd1e7af4487e25c2910f99c5fe29873f17e)

## v7.19.0

### Minor Changes

> 13 July 2021

## v7.19.0-RELEASE

### Minor Changes

> 13 July 2021

- [#ISV-29] Enable Mit Voucher Jwt Token [`#807`](https://github.com/pagopa/io-backend/pull/807)
- Bump version to 7.19.0 [skip ci] [`faed707`](https://github.com/pagopa/io-backend/commit/faed7075cc822e1b61cacebe9cc27f45f71719fd)

## v7.18.0

### Minor Changes

> 5 July 2021

## v7.18.0-RELEASE

### Minor Changes

> 5 July 2021

- [#IP-271] Add Upsert Service Preferences endpoint [`#818`](https://github.com/pagopa/io-backend/pull/818)
- [#IP-272] Add GetServicePreference endpoint [`#817`](https://github.com/pagopa/io-backend/pull/817)
- [#IP-263] Update API specs for Service opt-in [`#816`](https://github.com/pagopa/io-backend/pull/816)
- Bump version to 7.18.0 [skip ci] [`c981c06`](https://github.com/pagopa/io-backend/commit/c981c06669f4a069a4a5ef7e06d7bbc05a5605c5)

## v7.17.3

### Patch Changes

> 28 June 2021

## v7.17.3-RELEASE

### Patch Changes

> 28 June 2021

- Revert "[Snyk] Upgrade applicationinsights from 1.7.4 to 1.8.8" [`#814`](https://github.com/pagopa/io-backend/pull/814)
- Bump version to 7.17.3 [skip ci] [`0e0f743`](https://github.com/pagopa/io-backend/commit/0e0f74346c19dfdaeae3b0876ac7cb6aca1a42c3)

## v7.17.2

### Patch Changes

> 28 June 2021

## v7.17.2-RELEASE

### Patch Changes

> 28 June 2021

- [Snyk] Upgrade applicationinsights from 1.7.4 to 1.8.8 [`#768`](https://github.com/pagopa/io-backend/pull/768)
- Bump app min version [`#813`](https://github.com/pagopa/io-backend/pull/813)
- Update pipelines templates to v15 [`#812`](https://github.com/pagopa/io-backend/pull/812)
- Bump version to 7.17.2 [skip ci] [`860b663`](https://github.com/pagopa/io-backend/commit/860b6634166379e68ab85932350d00f55ae43aa7)

## v7.17.1

### Patch Changes

> 23 June 2021

## v7.17.1-RELEASE

### Patch Changes

> 23 June 2021

- Add delay when updating an installation id [`#810`](https://github.com/pagopa/io-backend/pull/810)
- [#IP-122] Reduce log data ingestion [`#795`](https://github.com/pagopa/io-backend/pull/795)
- Bump version to 7.17.1 [skip ci] [`60fefd6`](https://github.com/pagopa/io-backend/commit/60fefd621416a2d763870fc2b257f9fc4f20da03)

## v7.17.0

### Minor Changes

> 14 June 2021

## v7.17.0-RELEASE

### Minor Changes

> 14 June 2021

- [#P-235] Handle ProblemJson from fn-eucovidcert and return it [`#808`](https://github.com/pagopa/io-backend/pull/808)
- Bump version to 7.17.0 [skip ci] [`b3b5839`](https://github.com/pagopa/io-backend/commit/b3b583962b73a2af427f2d150df6cdb05ea8dc2b)

## v7.16.0

### Minor Changes

> 7 June 2021

## v7.16.0-RELEASE

### Minor Changes

> 7 June 2021

- chore(deps): bump lodash from 4.17.20 to 4.17.21 [`#800`](https://github.com/pagopa/io-backend/pull/800)
- [#IP-205] Add getCertificate endpoint [`#803`](https://github.com/pagopa/io-backend/pull/803)
- Update MessageContent to v20.4.0 [`#806`](https://github.com/pagopa/io-backend/pull/806)
- Bump version to 7.16.0 [skip ci] [`93a1e3f`](https://github.com/pagopa/io-backend/commit/93a1e3fa3dea9e556f0101ef6e12fd590268e99b)

## v7.15.6

### Patch Changes

> 5 May 2021

## v7.15.6-RELEASE

### Patch Changes

> 5 May 2021

- Upgrade `@pagopa/io-spid-commons` to v6.2.0 [`#799`](https://github.com/pagopa/io-backend/pull/799)
- Bump version to 7.15.6 [skip ci] [`8de8b9d`](https://github.com/pagopa/io-backend/commit/8de8b9d9e000eac7f1f2217751182921e219f6a7)
- Update CODEOWNERS [`c35c10e`](https://github.com/pagopa/io-backend/commit/c35c10ed733cbaf9195409b3393bbcb0e0bde15b)

## v7.15.5

### Patch Changes

> 25 March 2021

## v7.15.5-RELEASE

### Patch Changes

> 25 March 2021

- fix sdk generator in deploy pipeline [`#792`](https://github.com/pagopa/io-backend/pull/792)
- Bump version to 7.15.5 [skip ci] [`ed04960`](https://github.com/pagopa/io-backend/commit/ed049604437adeebca31d47f6a8432c2042c1e59)

## v7.15.4

### Patch Changes

> 24 March 2021

## v7.15.4-RELEASE

### Patch Changes

> 24 March 2021

- [#177137914] Add Allowed Test Fiscal Codes [`#785`](https://github.com/pagopa/io-backend/pull/785)
- [#175761529] Add CGN generate OTP API [`#787`](https://github.com/pagopa/io-backend/pull/787)
- [#177145295] Add release ref on io-functions-cgn [`#786`](https://github.com/pagopa/io-backend/pull/786)
- [#177081289] Add proper response statuses [`#784`](https://github.com/pagopa/io-backend/pull/784)
- [#176924278] Add specific openapi defs for EYCA CCDB API integration [`#783`](https://github.com/pagopa/io-backend/pull/783)
- [#177060696] Add missing remote references [`#782`](https://github.com/pagopa/io-backend/pull/782)
- [#176924316] Add EYCA activation API [`#780`](https://github.com/pagopa/io-backend/pull/780)
- [#177017837] added getEycaStatus api [`#781`](https://github.com/pagopa/io-backend/pull/781)
- [#176782168] CGN Api specs refactor [`#778`](https://github.com/pagopa/io-backend/pull/778)
- [#176591026] Added new stage for deploying client SDK to NPM [`#772`](https://github.com/pagopa/io-backend/pull/772)
- fix: upgrade winston from 3.2.1 to 3.3.3 [`#777`](https://github.com/pagopa/io-backend/pull/777)
- [#175761632] Add CGN Activation API [`#771`](https://github.com/pagopa/io-backend/pull/771)
- [#175896908] add get cgn status api [`#751`](https://github.com/pagopa/io-backend/pull/751)
- fix: upgrade helmet from 3.21.1 to 3.23.3 [`#770`](https://github.com/pagopa/io-backend/pull/770)
- chore(deps): bump lodash from 4.17.15 to 4.17.20 [`#765`](https://github.com/pagopa/io-backend/pull/765)
- [#176614756] Update dependency @pagopa/io-spid-commons [`#762`](https://github.com/pagopa/io-backend/pull/762)
- [#177137914] Add Allowed Test Fiscal Codes (#785) [`#177137914`](https://www.pivotaltracker.com/story/show/177137914)
- [#175761529] Add CGN generate OTP API (#787) [`#175761529`](https://www.pivotaltracker.com/story/show/175761529)
- [#177145295] Add release ref on io-functions-cgn (#786) [`#177145295`](https://www.pivotaltracker.com/story/show/177145295)
- [#177081289] Add proper response statuses (#784) [`#177081289`](https://www.pivotaltracker.com/story/show/177081289)
- [#176924278] Add specific openapi defs for EYCA CCDB API integration (#783) [`#176924278`](https://www.pivotaltracker.com/story/show/176924278)
- [#177060696] Add missing remote references (#782) [`#177060696`](https://www.pivotaltracker.com/story/show/177060696)
- [#176924316] Add EYCA activation API (#780) [`#176924316`](https://www.pivotaltracker.com/story/show/176924316)
- [#177017837] added getEycaStatus api (#781) [`#177017837`](https://www.pivotaltracker.com/story/show/177017837) [`#177017837`](https://www.pivotaltracker.com/story/show/177017837)
- [#176782168] CGN Api specs refactor (#778) [`#176782168`](https://www.pivotaltracker.com/story/show/176782168) [`#176782168`](https://www.pivotaltracker.com/story/show/176782168)
- [#176591026] Added new stage for deploying client SDK to NPM (#772) [`#176591026`](https://www.pivotaltracker.com/story/show/176591026) [`#221686427`](https://www.pivotaltracker.com/story/show/221686427) [`#221686427`](https://www.pivotaltracker.com/story/show/221686427) [`#176013578`](https://www.pivotaltracker.com/story/show/176013578)
- [#175761632] Add CGN Activation API (#771) [`#175761632`](https://www.pivotaltracker.com/story/show/175761632)
- [#175896908] add get cgn status api (#751) [`#175896908`](https://www.pivotaltracker.com/story/show/175896908)
- [#176614756] Update dependency @pagopa/io-spid-commons (#762) [`#176614756`](https://www.pivotaltracker.com/story/show/176614756)
- Revert "hotfix revert to local node-job-setup template" [`bb4a93f`](https://github.com/pagopa/io-backend/commit/bb4a93fbf0b8375f382f6dbc64e05524bb6266f9)
- hotfix revert to local node-job-setup template [`00ad8bb`](https://github.com/pagopa/io-backend/commit/00ad8bb00bb46313e596d734d803144d9ab91c09)
- Bump version to 7.15.4 [skip ci] [`841b525`](https://github.com/pagopa/io-backend/commit/841b525aadc2450881f148c4047790fbeb037793)

## v7.15.3

### Patch Changes

> 1 February 2021

## v7.15.3-RELEASE

### Patch Changes

> 1 February 2021

- update pipeline templates [`832bd29`](https://github.com/pagopa/io-backend/commit/832bd29eba321026e2a2443f15b6c9acde5820a7)
- Bump version to 7.15.3 [skip ci] [`26cfc0e`](https://github.com/pagopa/io-backend/commit/26cfc0e5bfda45854aec8bd20c140156cbe8e21a)

## v7.15.2

### Patch Changes

> 1 February 2021

## v7.15.2-RELEASE

### Patch Changes

> 1 February 2021

- Bump version to 7.15.2 [skip ci] [`29f4045`](https://github.com/pagopa/io-backend/commit/29f4045f3dbb1fb4d9ec6a834a89bf3eb101dacb)
- update pipeline templates [`dfd7875`](https://github.com/pagopa/io-backend/commit/dfd78750b61685e21a879043949d37f9cb471fe2)

## v7.15.1

### Patch Changes

> 28 January 2021

## v7.15.1-RELEASE

### Patch Changes

> 28 January 2021

- [#176013578] Update pipeline templates [`#764`](https://github.com/pagopa/io-backend/pull/764)
- [#176013578] refactor pipeline [`#757`](https://github.com/pagopa/io-backend/pull/757)
- [#174416949] Replace tslint with eslint [`#752`](https://github.com/pagopa/io-backend/pull/752)
- [#176255952] Log startup and spid config time [`#745`](https://github.com/pagopa/io-backend/pull/745)
- fix spec [`#759`](https://github.com/pagopa/io-backend/pull/759)
- [#176559282] [#176559344] Fix wrong definition on pagopa api and public api specifications [`#758`](https://github.com/pagopa/io-backend/pull/758)
- [#176013578] Update pipeline templates (#764) [`#176013578`](https://www.pivotaltracker.com/story/show/176013578)
- [#176013578] refactor pipeline (#757) [`#176013578`](https://www.pivotaltracker.com/story/show/176013578)
- [#174416949] Replace tslint with eslint (#752) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949) [`#174416949`](https://www.pivotaltracker.com/story/show/174416949)
- [#176255952] Log startup and spid config time (#745) [`#176255952`](https://www.pivotaltracker.com/story/show/176255952) [`#176255952`](https://www.pivotaltracker.com/story/show/176255952) [`#176255952`](https://www.pivotaltracker.com/story/show/176255952) [`#176255952`](https://www.pivotaltracker.com/story/show/176255952) [`#176255952`](https://www.pivotaltracker.com/story/show/176255952) [`#176255952`](https://www.pivotaltracker.com/story/show/176255952)
- [#176559282] [#176559344] Fix wrong definition on pagopa api and public api specifications (#758) [`#176559282`](https://www.pivotaltracker.com/story/show/176559282) [`#176559344`](https://www.pivotaltracker.com/story/show/176559344)
- Bump version to 7.15.1 [skip ci] [`8828d76`](https://github.com/pagopa/io-backend/commit/8828d76edc42635dde39d665d81ffe54e346dee9)

## v7.15.0

### Minor Changes

> 18 January 2021

- [#176458169] Remove unused code path for bonus activation [`#755`](https://github.com/pagopa/io-backend/pull/755)
- [#176314485] Use x-client-ip for internal calls [`#749`](https://github.com/pagopa/io-backend/pull/749)
- [#176458169] Remove unused code path for bonus activation (#755) [`#176458169`](https://www.pivotaltracker.com/story/show/176458169)
- [#176314485] Use x-client-ip for internal calls (#749) [`#176314485`](https://www.pivotaltracker.com/story/show/176314485)
- chore: release 7.15.0 [`f523227`](https://github.com/pagopa/io-backend/commit/f52322750b776ce8991519234e4d5bff6dea6410)

## v7.14.1

### Patch Changes

> 30 December 2020

- [#176314485] Fix source IP parsing [`#748`](https://github.com/pagopa/io-backend/pull/748)
- [#176314485] Fix source IP parsing (#748) [`#176314485`](https://www.pivotaltracker.com/story/show/176314485)
- chore: release 7.14.1 [`68269da`](https://github.com/pagopa/io-backend/commit/68269da039d0e6ff0b3ee6d4d3e94f4b5c34ba9c)

## v7.14.0

### Minor Changes

> 30 December 2020

- [#176257846] Disable bonus requests at a given date [`#747`](https://github.com/pagopa/io-backend/pull/747)
- [#173792786] Spid Level Whitelist [`#744`](https://github.com/pagopa/io-backend/pull/744)
- [#176077315] Get client ip from x-forwarded-for header [`#742`](https://github.com/pagopa/io-backend/pull/742)
- [#175971735] Add notice email redis cache [`#738`](https://github.com/pagopa/io-backend/pull/738)
- [#176257846] Disable bonus requests at a given date (#747) [`#176257846`](https://www.pivotaltracker.com/story/show/176257846)
- [#173792786] Spid Level Whitelist (#744) [`#173792786`](https://www.pivotaltracker.com/story/show/173792786) [`#173792786`](https://www.pivotaltracker.com/story/show/173792786) [`#173792786`](https://www.pivotaltracker.com/story/show/173792786) [`#173792786`](https://www.pivotaltracker.com/story/show/173792786)
- [#176077315] Get client ip from x-forwarded-for header (#742) [`#176077315`](https://www.pivotaltracker.com/story/show/176077315) [`#176077315`](https://www.pivotaltracker.com/story/show/176077315)
- [#175971735] Add notice email redis cache (#738) [`#175971735`](https://www.pivotaltracker.com/story/show/175971735)
- chore: release 7.14.0 [`1a27996`](https://github.com/pagopa/io-backend/commit/1a2799695c1e3b631809d07d85dc73b044f87e17)
- Update CODEOWNERS [`792eddf`](https://github.com/pagopa/io-backend/commit/792eddfd51f1530d864dbe6684d50cd245ea9326)

## v7.13.0

### Minor Changes

> 6 December 2020

- chore: release 7.13.0 [`1a22b50`](https://github.com/pagopa/io-backend/commit/1a22b50161df13f78d02ea491ae035eb35d03967)
- hotfix: log source ip [`d5a9c7e`](https://github.com/pagopa/io-backend/commit/d5a9c7e3ff0c7619074111ecfd1605f73f12a460)

## v7.12.0

### Minor Changes

> 6 December 2020

- chore: release 7.12.0 [`19b4136`](https://github.com/pagopa/io-backend/commit/19b413618053cac019445729fb96d8da085f1771)
- hotfix: removed cloud role in application insights [`e7d065a`](https://github.com/pagopa/io-backend/commit/e7d065a93a9e01d69f9cdad3eb18a7c90da7bf4b)

## v7.11.1

### Patch Changes

> 6 December 2020

- chore: release 7.11.1 [`8572951`](https://github.com/pagopa/io-backend/commit/8572951a2ae1a9fbf7eb02f3b03f3d01a682957a)

## v7.11.0

### Minor Changes

> 6 December 2020

- chenge default deploy type [`#737`](https://github.com/pagopa/io-backend/pull/737)
- chore: release 7.11.0 [`e1752a6`](https://github.com/pagopa/io-backend/commit/e1752a6996cb6677b73a4baed9b47b9f2330013a)

## v7.10.0

### Minor Changes

> 6 December 2020

- add deploy to app 3 backends linux [`#736`](https://github.com/pagopa/io-backend/pull/736)
- deploy with linux appservice [`#735`](https://github.com/pagopa/io-backend/pull/735)
- chore: release 7.10.0 [`adeaaf1`](https://github.com/pagopa/io-backend/commit/adeaaf172b583908693240a2a7caecefd2086b6d)

## v7.9.3

### Patch Changes

> 5 December 2020

- Hotfix: upgrade io-utils [`#734`](https://github.com/pagopa/io-backend/pull/734)
- chore: release 7.9.3 [`3713acc`](https://github.com/pagopa/io-backend/commit/3713accad0f33c539b1c61912625496177f31549)
- hotfix: revert 401 to 501 / change node process count [`68ea91c`](https://github.com/pagopa/io-backend/commit/68ea91c83d1b6538f4fc1edb5b633c7856fcd453)
- Hotfix: revert nodeProcessCountPerApplication [`0b21b00`](https://github.com/pagopa/io-backend/commit/0b21b002aec879c45a953bf03f1c73892e01eff7)

## v7.9.2

### Patch Changes

> 5 December 2020

- Revert changes on passport strategy [`#733`](https://github.com/pagopa/io-backend/pull/733)
- add slot name parameter [`#732`](https://github.com/pagopa/io-backend/pull/732)
- fix parameters boolean [`#731`](https://github.com/pagopa/io-backend/pull/731)
- fix boolean [`#730`](https://github.com/pagopa/io-backend/pull/730)
- add second app service [`#729`](https://github.com/pagopa/io-backend/pull/729)
- chore: release 7.9.2 [`c3636f2`](https://github.com/pagopa/io-backend/commit/c3636f2bfea183056fba05d963490bc514e6bf24)

## v7.9.1

### Patch Changes

> 4 December 2020

- [#176003320] Return 500 instead of 401 on system errors [`#728`](https://github.com/pagopa/io-backend/pull/728)
- [#176003320] Return 500 instead of 401 on system errors (#728) [`#176003320`](https://www.pivotaltracker.com/story/show/176003320) [`#176003320`](https://www.pivotaltracker.com/story/show/176003320)
- chore: release 7.9.1 [`480050e`](https://github.com/pagopa/io-backend/commit/480050e4331ae0c232f7d1c94140a316fb6af160)
- Update azure-pipelines.yml for Azure Pipelines [`2ddafb0`](https://github.com/pagopa/io-backend/commit/2ddafb06db46d34e087e6106fcfd8c9bf8828ae5)

## v7.9.0

### Minor Changes

> 24 November 2020

- [#175679733] Rename GetSupport Token endpoint [`#727`](https://github.com/pagopa/io-backend/pull/727)
- [#175679733] Add GetSupportToken API [`#726`](https://github.com/pagopa/io-backend/pull/726)
- [#175679733] Rename GetSupport Token endpoint (#727) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733)
- [#175679733] Add GetSupportToken API (#726) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733) [`#175679733`](https://www.pivotaltracker.com/story/show/175679733)
- chore: release 7.9.0 [`2e70348`](https://github.com/pagopa/io-backend/commit/2e703481605bc3c254497532441a16a18685a756)

## v7.8.0

### Minor Changes

> 2 November 2020

- [#175434645] Proxy abort user data processing [`#724`](https://github.com/pagopa/io-backend/pull/724)
- [#175434645] Proxy abort user data processing (#724) [`#175434645`](https://www.pivotaltracker.com/story/show/175434645)
- chore: release 7.8.0 [`95de2e8`](https://github.com/pagopa/io-backend/commit/95de2e8f486686d587291f5b97f3be08afbf97b4)

## v7.7.1

### Patch Changes

> 29 October 2020

- [#175499507] update spid-commons [`#725`](https://github.com/pagopa/io-backend/pull/725)
- [#175499507] update spid-commons (#725) [`#175499507`](https://www.pivotaltracker.com/story/show/175499507)
- chore: release 7.7.1 [`6a7a1d8`](https://github.com/pagopa/io-backend/commit/6a7a1d8c0e4eab92062112d6c55a46ee16746634)

## v7.7.0

### Minor Changes

> 27 October 2020

- [#174877080] Upgrade io utils to v6 [`#723`](https://github.com/pagopa/io-backend/pull/723)
- [#174877080] Upgrade to italia-utils 5.x [`#711`](https://github.com/pagopa/io-backend/pull/711)
- [#174877080] Upgrade io utils to v6 (#723) [`#174877080`](https://www.pivotaltracker.com/story/show/174877080)
- [#174877080] Upgrade to italia-utils 5.x (#711) [`#174877080`](https://www.pivotaltracker.com/story/show/174877080)
- chore: release 7.7.0 [`f59c56d`](https://github.com/pagopa/io-backend/commit/f59c56d7a4c1b3606c8bfc04eefe270e7f0d0ede)

## v7.6.0

### Minor Changes

> 21 October 2020

- chore: release 7.6.0 [`8028b3d`](https://github.com/pagopa/io-backend/commit/8028b3d5ba4ffdfb80f041927864ba2e76d7bc7a)

## v7.5.0

### Minor Changes

> 21 October 2020

- [#175146179] Fix user-identity spec and add logout spec [`#721`](https://github.com/pagopa/io-backend/pull/721)
- [#175146179] Fix user-identity spec and add logout spec (#721) [`#175146179`](https://www.pivotaltracker.com/story/show/175146179)
- chore: release 7.5.0 [`67816b2`](https://github.com/pagopa/io-backend/commit/67816b27cd07d14a2124a44e62d7cfcf569a5f4a)

## v7.4.0

### Minor Changes

> 6 October 2020

- [#175097052] getUser for BPD send name and surname [`#719`](https://github.com/pagopa/io-backend/pull/719)
- forgotten script referrerpolicy [`#720`](https://github.com/pagopa/io-backend/pull/720)
- [#175097052] getUser for BPD send name and surname (#719) [`#175097052`](https://www.pivotaltracker.com/story/show/175097052)
- chore: release 7.4.0 [`7e1db7b`](https://github.com/pagopa/io-backend/commit/7e1db7b2ebdcefb49b61b593a2a41e92d69d5c9c)

## v7.3.0

### Minor Changes

> 1 October 2020

- [#174710289] Add SPID/CIE events tracking [`#715`](https://github.com/pagopa/io-backend/pull/715)
- [#174710289] Add SPID/CIE events tracking (#715) [`#174710289`](https://www.pivotaltracker.com/story/show/174710289)
- chore: release 7.3.0 [`d3f3320`](https://github.com/pagopa/io-backend/commit/d3f3320f9733cbcd65cc2a1a246b7f207b326b22)

## v7.2.0

### Minor Changes

> 29 September 2020

- [#175036072] Fix auth spec for getUserForMyPortal [`#718`](https://github.com/pagopa/io-backend/pull/718)
- [#174819389] Update USERSESSIONS set on logout [`#717`](https://github.com/pagopa/io-backend/pull/717)
- [#175036072] Fix auth spec for getUserForMyPortal (#718) [`#175036072`](https://www.pivotaltracker.com/story/show/175036072)
- [#174819389] Update USERSESSIONS set on logout (#717) [`#174819389`](https://www.pivotaltracker.com/story/show/174819389)
- chore: release 7.2.0 [`d61e107`](https://github.com/pagopa/io-backend/commit/d61e107b39a27a551ee7ac06aab63b721e51661c)

## v7.1.0

### Minor Changes

> 28 September 2020

- [#175012093] Bugfix Register.it downcase Fiscal Code [`#716`](https://github.com/pagopa/io-backend/pull/716)
- [#174620451] Remove old PagoPAUser, getUser returns always a ExtendedPagoPAUser [`#713`](https://github.com/pagopa/io-backend/pull/713)
- [#174749913] Remove age validation from getUserForBPD [`#714`](https://github.com/pagopa/io-backend/pull/714)
- [#174749913] Add getUser for BPD [`#712`](https://github.com/pagopa/io-backend/pull/712)
- [#174819389] Fix listSessions with only user active session [`#710`](https://github.com/pagopa/io-backend/pull/710)
- [#175012093] Bugfix Register.it downcase Fiscal Code (#716) [`#175012093`](https://www.pivotaltracker.com/story/show/175012093)
- [#174620451] Remove old PagoPAUser, getUser returns always a ExtendedPagoPAUser (#713) [`#174620451`](https://www.pivotaltracker.com/story/show/174620451)
- [#174749913] Remove age validation from getUserForBPD (#714) [`#174749913`](https://www.pivotaltracker.com/story/show/174749913)
- [#174749913] Add getUser for BPD (#712) [`#174749913`](https://www.pivotaltracker.com/story/show/174749913) [`#174749913`](https://www.pivotaltracker.com/story/show/174749913) [`#174749913`](https://www.pivotaltracker.com/story/show/174749913) [`#174749913`](https://www.pivotaltracker.com/story/show/174749913)
- [#174819389] Fix listSessions with only user active session (#710) [`#174819389`](https://www.pivotaltracker.com/story/show/174819389)
- chore: release 7.1.0 [`6e09751`](https://github.com/pagopa/io-backend/commit/6e09751d2f1b8bae779b191244330002d6c101b0)
- Update CODEOWNERS [`96fa518`](https://github.com/pagopa/io-backend/commit/96fa518298b6fe33e23b7c174a40bb1d8780273e)

## v7.0.0

### Major Changes

> 16 September 2020

- [#174749917] Create bpdToken and update getSession [`#709`](https://github.com/pagopa/io-backend/pull/709)
- [#174749912] BPD getUser api specs [`#707`](https://github.com/pagopa/io-backend/pull/707)
- chore(deps): bump node-fetch from 2.6.0 to 2.6.1 [`#706`](https://github.com/pagopa/io-backend/pull/706)
- [#174621326] Add getUser endpoint for MyPortal [`#705`](https://github.com/pagopa/io-backend/pull/705)
- [#174621860] Generate myportal_token [`#703`](https://github.com/pagopa/io-backend/pull/703)
- [#174749917] Create bpdToken and update getSession (#709) [`#174749917`](https://www.pivotaltracker.com/story/show/174749917)
- [#174749912] BPD getUser api specs (#707) [`#174749912`](https://www.pivotaltracker.com/story/show/174749912)
- [#174621326] Add getUser endpoint for MyPortal (#705) [`#174621326`](https://www.pivotaltracker.com/story/show/174621326)
- [#174621860] Generate myportal_token (#703) [`#174621860`](https://www.pivotaltracker.com/story/show/174621860)
- chore: release 6.16.0 [`1912534`](https://github.com/pagopa/io-backend/commit/19125348b7b868036d07dbb44e27100e120a0b2b)
- chore: release 7.0.0 [`0b24e5d`](https://github.com/pagopa/io-backend/commit/0b24e5dc2b78528fbe197e142db78c1d24c81b44)

## v6.15.0

### Minor Changes

> 10 September 2020

- Do not send full Referer for browsers sessions [`#704`](https://github.com/pagopa/io-backend/pull/704)
- [#174574145] MyPortal auth spec [`#702`](https://github.com/pagopa/io-backend/pull/702)
- [#174575321] Fix base path of test-login [`#701`](https://github.com/pagopa/io-backend/pull/701)
- [#174574145] MyPortal auth spec (#702) [`#174574145`](https://www.pivotaltracker.com/story/show/174574145)
- [#174575321] Fix base path of test-login (#701) [`#174575321`](https://www.pivotaltracker.com/story/show/174575321)
- chore: release 6.15.0 [`6721c62`](https://github.com/pagopa/io-backend/commit/6721c62567c9f9217de750659599ddc7db6c6876)
- hotfix: change branch pointer [`4a58b7a`](https://github.com/pagopa/io-backend/commit/4a58b7a88db2f3adb2112178c5ea96ecae8286ad)

## v6.14.0

### Minor Changes

> 16 August 2020

- Fix CIE invalid date format [`#699`](https://github.com/pagopa/io-backend/pull/699)
- [#174229710] newApp use TaskEither, add some tests [`#698`](https://github.com/pagopa/io-backend/pull/698)
- [#174212137] Test login with ResponseSuccessJson [`#697`](https://github.com/pagopa/io-backend/pull/697)
- [#174006044] Log users logins [`#695`](https://github.com/pagopa/io-backend/pull/695)
- Fix controller method [`#696`](https://github.com/pagopa/io-backend/pull/696)
- [#174229710] newApp use TaskEither, add some tests (#698) [`#174229710`](https://www.pivotaltracker.com/story/show/174229710)
- [#174212137] Test login with ResponseSuccessJson (#697) [`#174212137`](https://www.pivotaltracker.com/story/show/174212137)
- [#174006044] Log users logins (#695) [`#174006044`](https://www.pivotaltracker.com/story/show/174006044) [`#174006044`](https://www.pivotaltracker.com/story/show/174006044) [`#174006044`](https://www.pivotaltracker.com/story/show/174006044) [`#174006044`](https://www.pivotaltracker.com/story/show/174006044) [`#174006044`](https://www.pivotaltracker.com/story/show/174006044) [`#174006044`](https://www.pivotaltracker.com/story/show/174006044)
- Fix authentication specification on Session API [`5e70591`](https://github.com/pagopa/io-backend/commit/5e70591749560a2c2083d50762447918b080f1e8)
- chore: release 6.14.0 [`3ef02bf`](https://github.com/pagopa/io-backend/commit/3ef02bf17a2d1906f9de684f3d9a7555ea1f9d05)
- hotfix: development environment [`9a143ca`](https://github.com/pagopa/io-backend/commit/9a143caa621aa10c7b59af822be329ff92618e6d)

## v6.13.0

### Minor Changes

> 20 July 2020

- [#172884867] Add lock / unlock session APIs to be used during user delete [`#691`](https://github.com/pagopa/io-backend/pull/691)
- [#172884867] Add lock / unlock session APIs to be used during user delete (#691) [`#172884867`](https://www.pivotaltracker.com/story/show/172884867)
- chore: release 6.13.0 [`ee97528`](https://github.com/pagopa/io-backend/commit/ee97528c9f16d8d8e382ee2d5ba56dcf4ca4ff0a)

## v6.12.0

### Minor Changes

> 16 July 2020

- [#173768306] Change adult check HTTP response on DSU eligibility check [`#692`](https://github.com/pagopa/io-backend/pull/692)
- updated api spec with UserDataProcessingStatus ABORTED [`#693`](https://github.com/pagopa/io-backend/pull/693)
- [#173768306] Change adult check HTTP response on DSU eligibility check (#692) [`#173768306`](https://www.pivotaltracker.com/story/show/173768306)
- chore: release 6.12.0 [`e4e5834`](https://github.com/pagopa/io-backend/commit/e4e583438a309fac884d69f5d42e7b1b57ed1385)

## v6.11.1

### Patch Changes

> 1 July 2020

- [#173605507] Fix invalid PNG [`#689`](https://github.com/pagopa/io-backend/pull/689)
- [#173605507] Fix invalid PNG (#689) [`#173605507`](https://www.pivotaltracker.com/story/show/173605507)
- chore: release 6.11.1 [`676b28c`](https://github.com/pagopa/io-backend/commit/676b28cde8ffb3f8bc5b08c33d0234337bd5a751)

## v6.11.0

### Minor Changes

> 27 June 2020

- [#173535710] Adult check by extracting date of birth from fiscalCode data [`#687`](https://github.com/pagopa/io-backend/pull/687)
- [#173535710] Adult check by extracting date of birth from fiscalCode data (#687) [`#173535710`](https://www.pivotaltracker.com/story/show/173535710)
- chore: release 6.11.0 [`1495879`](https://github.com/pagopa/io-backend/commit/1495879626b734dce33c538478981e826695a4ed)

## v6.10.0

### Minor Changes

> 26 June 2020

- [#173530790] Adult Check on startBonusEligibilityCheck [`#686`](https://github.com/pagopa/io-backend/pull/686)
- [#173530790] Adult Check on startBonusEligibilityCheck (#686) [`#173530790`](https://www.pivotaltracker.com/story/show/173530790)
- chore: release 6.10.0 [`3f0c829`](https://github.com/pagopa/io-backend/commit/3f0c8290706c4a3ae76c0f3dbe3f90257afe1e4e)

## v6.9.0

### Minor Changes

> 25 June 2020

- [#173509483] Align backend bonus API specs [`#685`](https://github.com/pagopa/io-backend/pull/685)
- [#173509483] Align backend bonus API specs (#685) [`#173509483`](https://www.pivotaltracker.com/story/show/173509483)
- [#173421579] Align OpenAPI spec to io-functions-bonus [`#173421579`](https://www.pivotaltracker.com/story/show/173421579)
- chore: release 6.9.0 [`70098da`](https://github.com/pagopa/io-backend/commit/70098da16d6faae0891dba1362f3d499020fb3fd)

## v6.8.0

### Minor Changes

> 19 June 2020

- [#173394559] Add fill black into bonus qrcode [`#683`](https://github.com/pagopa/io-backend/pull/683)
- [#173394559] Add fill black into bonus qrcode (#683) [`#173394559`](https://www.pivotaltracker.com/story/show/173394559)
- chore: release 6.8.0 [`45afc4f`](https://github.com/pagopa/io-backend/commit/45afc4f51223e36e0a9b0dcf5dc6a620ba6227c6)

## v6.7.0

### Minor Changes

> 16 June 2020

- Remove useless refs from bonus API specification [`#682`](https://github.com/pagopa/io-backend/pull/682)
- chore: release 6.7.0 [`adf3d1e`](https://github.com/pagopa/io-backend/commit/adf3d1e73057434a6a3d85fe1cb303599c72ba9c)

## v6.6.0

### Minor Changes

> 12 June 2020

- Fix call to bonus API [`#680`](https://github.com/pagopa/io-backend/pull/680)
- chore: release 6.6.0 [`b1f2361`](https://github.com/pagopa/io-backend/commit/b1f2361d047306ef10670d833ddfdaf22f8b725d)

## v6.5.0

### Minor Changes

> 11 June 2020

- [#173284346] align bonus specs [`#679`](https://github.com/pagopa/io-backend/pull/679)
- [#173284346] align bonus specs (#679) [`#173284346`](https://www.pivotaltracker.com/story/show/173284346)
- chore: release 6.5.0 [`aaa1c7c`](https://github.com/pagopa/io-backend/commit/aaa1c7c4754730d309715be57605c50099b975d8)

## v6.4.0

### Minor Changes

> 11 June 2020

- [#173079501] add qrcode to bonus [`#677`](https://github.com/pagopa/io-backend/pull/677)
- [#173284346] align bonus API specs [`#678`](https://github.com/pagopa/io-backend/pull/678)
- align api specs to io-functions-bonus [`#676`](https://github.com/pagopa/io-backend/pull/676)
- [#173248200] add 202 status code [`#675`](https://github.com/pagopa/io-backend/pull/675)
- [#173241768] Add securityDefinitions in bonus API spec [`#674`](https://github.com/pagopa/io-backend/pull/674)
- [#173079501] add qrcode to bonus (#677) [`#173079501`](https://www.pivotaltracker.com/story/show/173079501)
- [#173284346] align bonus API specs (#678) [`#173284346`](https://www.pivotaltracker.com/story/show/173284346)
- [#173248200] add 202 status code (#675) [`#173248200`](https://www.pivotaltracker.com/story/show/173248200)
- [#173241768] Add securityDefinitions in bonus API spec (#674) [`#173241768`](https://www.pivotaltracker.com/story/show/173241768)
- hotfix: align bonus controller to specs [`fdd742c`](https://github.com/pagopa/io-backend/commit/fdd742c455a859cea0ef22dface33b85d60b968b)
- chore: release 6.4.0 [`177fc9c`](https://github.com/pagopa/io-backend/commit/177fc9cc40f8ea0f70fc324e5e08e9b170497bb2)
- fix test [`45f75fd`](https://github.com/pagopa/io-backend/commit/45f75fde6b380f56b56579e840775a8508cb3426)

## v6.3.0

### Minor Changes

> 7 June 2020

- hotfix: align tolatest version of bonus api [`59ed705`](https://github.com/pagopa/io-backend/commit/59ed7053554f1a9864a888ca050ca421e6349447)
- chore: release 6.3.0 [`c7de883`](https://github.com/pagopa/io-backend/commit/c7de8839642e1a6174fbecae0a88f77b7f63cdd5)

## v6.2.0

### Minor Changes

> 7 June 2020

- [#173034992] Add endpoint to get bonuses for user [`#672`](https://github.com/pagopa/io-backend/pull/672)
- [#173017550] start activation procedure [`#670`](https://github.com/pagopa/io-backend/pull/670)
- [#173017529] Add bonus activation detail endpoint [`#671`](https://github.com/pagopa/io-backend/pull/671)
- [#173017441] implement getBonusEligibilityCheck method [`#666`](https://github.com/pagopa/io-backend/pull/666)
- hotfix: fix bonus API definitions paths [`#668`](https://github.com/pagopa/io-backend/pull/668)
- [#173081682] align Bonus API specs to functions [`#667`](https://github.com/pagopa/io-backend/pull/667)
- [#173081682] update bonus spec according to latest INPS specs [`#665`](https://github.com/pagopa/io-backend/pull/665)
- [#173034992] Add endpoint to get bonuses for user (#672) [`#173034992`](https://www.pivotaltracker.com/story/show/173034992)
- [#173017550] start activation procedure (#670) [`#173017550`](https://www.pivotaltracker.com/story/show/173017550)
- [#173017529] Add bonus activation detail endpoint (#671) [`#173017529`](https://www.pivotaltracker.com/story/show/173017529)
- [#173017441] implement getBonusEligibilityCheck method (#666) [`#173017441`](https://www.pivotaltracker.com/story/show/173017441)
- [#173081682] align Bonus API specs to functions (#667) [`#173081682`](https://www.pivotaltracker.com/story/show/173081682)
- [#173081682] update bonus spec according to latest INPS specs (#665) [`#173081682`](https://www.pivotaltracker.com/story/show/173081682)
- chore: release 6.2.0 [`f5a96d4`](https://github.com/pagopa/io-backend/commit/f5a96d4d1d0bacb39c78111956bacbc5e714b51b)
- hotfix: fix bonus api specs [`99ef2f6`](https://github.com/pagopa/io-backend/commit/99ef2f6bc1679db02c5fe2ee20e4de51bac54430)
- hotfix: align bonus specs to new api [`e9fb66a`](https://github.com/pagopa/io-backend/commit/e9fb66a1174fc2e2b532175645abcff9b67b9404)

## v6.1.0

### Minor Changes

> 31 May 2020

- [#173098243] add bonus feature flag [`#664`](https://github.com/pagopa/io-backend/pull/664)
- [#173017550] start bonus eligibility check [`#663`](https://github.com/pagopa/io-backend/pull/663)
- [#173035929] code generation + bonus client [`#659`](https://github.com/pagopa/io-backend/pull/659)
- [#173010343] API specs for bonus vacanze [`#655`](https://github.com/pagopa/io-backend/pull/655)
- Makes a bunch of async operation parallel in acs [`#662`](https://github.com/pagopa/io-backend/pull/662)
- Makes token generation async and parallel [`#661`](https://github.com/pagopa/io-backend/pull/661)
- Properly validate the SPID payload [`#660`](https://github.com/pagopa/io-backend/pull/660)
- added missing reference [`#658`](https://github.com/pagopa/io-backend/pull/658)
- Removes unused module json-set-map [`#656`](https://github.com/pagopa/io-backend/pull/656)
- [#173098243] add bonus feature flag (#664) [`#173098243`](https://www.pivotaltracker.com/story/show/173098243)
- [#173017550] start bonus eligibility check (#663) [`#173017550`](https://www.pivotaltracker.com/story/show/173017550)
- [#173035929] code generation + bonus client (#659) [`#173035929`](https://www.pivotaltracker.com/story/show/173035929)
- [#173010343] API specs for bonus vacanze (#655) [`#173010343`](https://www.pivotaltracker.com/story/show/173010343)
- chore: release 6.1.0 [`593e08d`](https://github.com/pagopa/io-backend/commit/593e08df1ad0f2ec0b55f3966e402eade91d0f52)

### v6.0.0

### Major Changes

> 23 May 2020

- [#172407010] Queue Storage to send message for notificationhub actions [`#647`](https://github.com/pagopa/io-backend/pull/647)
- fix docker env to work aside functions [`#654`](https://github.com/pagopa/io-backend/pull/654)
- [#172376369] Add password login for reviewers and integration tests [`#650`](https://github.com/pagopa/io-backend/pull/650)
- [#172885142] block blacklisted users [`#652`](https://github.com/pagopa/io-backend/pull/652)
- [#172407010] Queue Storage to send message for notificationhub actions (#647) [`#172407010`](https://www.pivotaltracker.com/story/show/172407010)
- [#172376369] Add password login for reviewers and integration tests (#650) [`#172376369`](https://www.pivotaltracker.com/story/show/172376369)
- [#172885142] block blacklisted users (#652) [`#172885142`](https://www.pivotaltracker.com/story/show/172885142)
- chore: release 6.0.0 [`cac3a24`](https://github.com/pagopa/io-backend/commit/cac3a24263ba0b72ba5160c0ed1f53d85971cb2c)

## v5.22.0

### Minor Changes

> 16 May 2020

- [#172693963] - UserDataProcessing transient statuses management [`#651`](https://github.com/pagopa/io-backend/pull/651)
- [#172693963] - UserDataProcessing transient statuses management (#651) [`#172693963`](https://www.pivotaltracker.com/story/show/172693963)
- chore: release 5.22.0 [`720b5a5`](https://github.com/pagopa/io-backend/commit/720b5a54c9d6624c86d67008dfc6ac328f3b2e1c)

## v5.21.1

### Patch Changes

> 10 May 2020

- hotfix: upgrade io-spid-commons [`2867943`](https://github.com/pagopa/io-backend/commit/2867943efc420245a98303179b128c3e9dff0e47)
- chore: release 5.21.1 [`9e5c5c3`](https://github.com/pagopa/io-backend/commit/9e5c5c34c19790b0205bf48ffc9f0160904f3318)

## v5.21.0

### Minor Changes

> 4 May 2020

- [#172331475] Barcode generation on Receipt Prescription Data [`#648`](https://github.com/pagopa/io-backend/pull/648)
- [#172331475] Barcode generation on Receipt Prescription Data (#648) [`#172331475`](https://www.pivotaltracker.com/story/show/172331475)
- chore: release 5.21.0 [`be481ad`](https://github.com/pagopa/io-backend/commit/be481ada72364df3209a9e527b3863bfe58b6d73)

## v5.20.0

### Minor Changes

> 22 April 2020

- upgrade io-spid-commons to log error during login [`aea96ae`](https://github.com/pagopa/io-backend/commit/aea96ae50daf01c453e5ff35262589cf7f236af4)
- chore: release 5.20.0 [`7ce9658`](https://github.com/pagopa/io-backend/commit/7ce9658d9e79ec523f4f6ee86e168c7bb4c1e0ef)

## v5.19.1

### Patch Changes

> 20 April 2020

- [#172408462] try fix SPID login [`#645`](https://github.com/pagopa/io-backend/pull/645)
- [#172408462] try fix SPID login (#645) [`#172408462`](https://www.pivotaltracker.com/story/show/172408462)
- chore: release 5.19.1 [`73236ee`](https://github.com/pagopa/io-backend/commit/73236eeea9070d5cc91a58ebbcf551e3b6576545)

## v5.19.0

### Minor Changes

> 20 April 2020

- make calls to notification hub async (fire & forget) [`#644`](https://github.com/pagopa/io-backend/pull/644)
- chore: release 5.19.0 [`24e6aa8`](https://github.com/pagopa/io-backend/commit/24e6aa839964427fbce84e608eae2b3fc5be35a7)

## v5.18.0

### Minor Changes

> 19 April 2020

- [#172397257] make application insights configurable [`#643`](https://github.com/pagopa/io-backend/pull/643)
- [#172397257] make application insights configurable (#643) [`#172397257`](https://www.pivotaltracker.com/story/show/172397257)
- chore: release 5.18.0 [`30f7365`](https://github.com/pagopa/io-backend/commit/30f73657882e89f282f58bd703a3ca4303c2615c)

## v5.17.0

### Minor Changes

> 19 April 2020

- Upgrades applicationinsights to 1.7.4 to enable availability tracking [`#642`](https://github.com/pagopa/io-backend/pull/642)
- chore: release 5.17.0 [`2c6fa6d`](https://github.com/pagopa/io-backend/commit/2c6fa6d56846fdd8ae84de2d6343d0ee9c7b4ca8)

## v5.16.0

### Minor Changes

> 17 April 2020

- Adds tracking of unique users in application insights [`#641`](https://github.com/pagopa/io-backend/pull/641)
- Fixes tracking of user sessions in appinsights [`#640`](https://github.com/pagopa/io-backend/pull/640)
- chore: release 5.16.0 [`9616684`](https://github.com/pagopa/io-backend/commit/9616684a1b5d880fb167057c5acb8c9add9ca6ff)

## v5.15.0

### Minor Changes

> 15 April 2020

- [#172328755] make pagopa client https only [`#639`](https://github.com/pagopa/io-backend/pull/639)
- Adds session tracking to application insights [`#638`](https://github.com/pagopa/io-backend/pull/638)
- [#172328755] make pagopa client https only (#639) [`#172328755`](https://www.pivotaltracker.com/story/show/172328755)
- chore: release 5.15.0 [`6c037bd`](https://github.com/pagopa/io-backend/commit/6c037bd076a707fd7c34309f29bb77701c452d55)
- hotfix: upgdrade io-ts-commons [`fffaf52`](https://github.com/pagopa/io-backend/commit/fffaf524cb792acc3f07c2a975e1221378c643fb)

## v5.14.0

### Minor Changes

> 10 April 2020

- hotfix: replace npm prune with yarn install [`dd4ce6b`](https://github.com/pagopa/io-backend/commit/dd4ce6beb623e49c74d4cac59a275cf88b3e44ee)
- chore: release 5.14.0 [`80a9c0b`](https://github.com/pagopa/io-backend/commit/80a9c0b521d71951545a6a0e4e3513e7823c00f7)
- [skip ci] set deployToStagingSlot as default deploy [`fe427c8`](https://github.com/pagopa/io-backend/commit/fe427c8877f7d01fc6f1b6020392b626d0778d82)

## v5.13.5

### Patch Changes

> 9 April 2020

- [#172248390] invert keepalive condition [`#172248390`](https://www.pivotaltracker.com/story/show/172248390)
- hotfix: revert agentkeepalive package version [`1b671e1`](https://github.com/pagopa/io-backend/commit/1b671e19583d40fe3a60ec32b3b8afb459132a05)
- chore: release 5.13.5 [`adeddb0`](https://github.com/pagopa/io-backend/commit/adeddb057c55d6543b90f83038865577bad057cc)

## v5.13.4

### Patch Changes

> 9 April 2020

- hotfix: align agentkeepalive version to the one used by io-ts-commons [`36e11c1`](https://github.com/pagopa/io-backend/commit/36e11c11a3fd58f5159b478175340a500a323d33)
- chore: release 5.13.4 [`9a52efe`](https://github.com/pagopa/io-backend/commit/9a52efe03cdd68b9716c9dee686c2668751099c4)

## v5.13.3

### Patch Changes

> 9 April 2020

- hotfix: add agentkeepalive dep [`1fa1037`](https://github.com/pagopa/io-backend/commit/1fa103779ded978b78e9116206021185b68a8342)
- chore: release 5.13.3 [`734f527`](https://github.com/pagopa/io-backend/commit/734f527449cc6f127492abea5ff85fbfcdfe28c5)

## v5.13.2

### Patch Changes

> 9 April 2020

- [#169692181] fix profile service conflict api response [`#636`](https://github.com/pagopa/io-backend/pull/636)
- [#169692181] fix profile service conflict api response (#636) [`#169692181`](https://www.pivotaltracker.com/story/show/169692181)
- chore: release 5.13.2 [`5c58026`](https://github.com/pagopa/io-backend/commit/5c58026deeaabd823697efd4efadf8ffc1f81e48)

## v5.13.1

### Patch Changes

> 8 April 2020

- [#172222141] fix required body in notification endpoint [`#172222141`](https://www.pivotaltracker.com/story/show/172222141)
- chore: release 5.13.1 [`991a873`](https://github.com/pagopa/io-backend/commit/991a873a632281a7b52034419e33f43e9f16e990)

## v5.13.0

### Minor Changes

> 8 April 2020

- [#169692181] fix profile service conflict api response [`#634`](https://github.com/pagopa/io-backend/pull/634)
- [#172038263] Add Express Error Middleware, catch passport exceptions [`#632`](https://github.com/pagopa/io-backend/pull/632)
- [#172124299] Fix obfuscate token and access_token [`#633`](https://github.com/pagopa/io-backend/pull/633)
- [#169692181] fix profile service conflict api response (#634) [`#169692181`](https://www.pivotaltracker.com/story/show/169692181)
- [#172038263] Add Express Error Middleware, catch passport exceptions (#632) [`#172038263`](https://www.pivotaltracker.com/story/show/172038263)
- [#172124299] Fix obfuscate token and access_token (#633) [`#172124299`](https://www.pivotaltracker.com/story/show/172124299)
- chore: release 5.13.0 [`c2b0e9a`](https://github.com/pagopa/io-backend/commit/c2b0e9ac191036d681363baed6bc12d2e78bda15)

## v5.12.0

### Minor Changes

> 7 April 2020

- [#172179161] refactor keepalive [`#631`](https://github.com/pagopa/io-backend/pull/631)
- [#170944582] removed [`#630`](https://github.com/pagopa/io-backend/pull/630)
- [#172179161] refactor keepalive (#631) [`#172179161`](https://www.pivotaltracker.com/story/show/172179161)
- [#170944582] removed (#630) [`#170944582`](https://www.pivotaltracker.com/story/show/170944582)
- [#172124428] hotfix: appinsights https agent [`#172124428`](https://www.pivotaltracker.com/story/show/172124428)
- [#172123296] pipeline deploy to staging slot [`#172123296`](https://www.pivotaltracker.com/story/show/172123296)
- [#172123296] add pipeline staging slot [`#172123296`](https://www.pivotaltracker.com/story/show/172123296)
- chore: release 5.12.0 [`18942d6`](https://github.com/pagopa/io-backend/commit/18942d6681b6d1a620ac9c180f4d23d005193357)

## v5.11.0

### Minor Changes

> 2 April 2020

- [#172124428] Adds option to enable keepalive in fetch client [`#628`](https://github.com/pagopa/io-backend/pull/628)
- [#172124428] Adds option to enable keepalive in fetch client (#628) [`#172124428`](https://www.pivotaltracker.com/story/show/172124428)
- chore: release 5.11.0 [`990d85e`](https://github.com/pagopa/io-backend/commit/990d85e4956fa454f2fee2d8897604cdc2300255)

## v5.10.0

### Minor Changes

> 2 April 2020

- [#172124428] Adds option to enable keepalive in fetch client [`#627`](https://github.com/pagopa/io-backend/pull/627)
- [#172121576] update readme [`#626`](https://github.com/pagopa/io-backend/pull/626)
- [#172037511] Move REDIS client and SessionStorage into app [`#625`](https://github.com/pagopa/io-backend/pull/625)
- [#172124428] Adds option to enable keepalive in fetch client (#627) [`#172124428`](https://www.pivotaltracker.com/story/show/172124428)
- [#172121576] update readme (#626) [`#172121576`](https://www.pivotaltracker.com/story/show/172121576)
- [#172037511] Move REDIS client and SessionStorage into app (#625) [`#172037511`](https://www.pivotaltracker.com/story/show/172037511)
- chore: release 5.10.0 [`8c20453`](https://github.com/pagopa/io-backend/commit/8c204539c8f5024aa8dbccdd4a5818512e378a46)
- [pipeline] add variable CACHE_VERSION_ID [`0b89912`](https://github.com/pagopa/io-backend/commit/0b899123a76102cf787234a238ed71108050c46b)
- Fixes link in table of contents [`3e8d2eb`](https://github.com/pagopa/io-backend/commit/3e8d2eb858832db124ee12445076c7fd46750f39)

## v5.9.0

### Minor Changes

> 31 March 2020

- [#172067300] log SPID assertions on response only [`#624`](https://github.com/pagopa/io-backend/pull/624)
- [#172067300] log SPID assertions on response only (#624) [`#172067300`](https://www.pivotaltracker.com/story/show/172067300)
- chore: release 5.9.0 [`64fcacb`](https://github.com/pagopa/io-backend/commit/64fcacba3eda83ea586f168b014d82ec067a147e)

## v5.8.0

### Minor Changes

> 30 March 2020

- [#172059189] Change pagopaproxyprod envvar name [`#623`](https://github.com/pagopa/io-backend/pull/623)
- [#172059189] Change pagopaproxyprod envvar name (#623) [`#172059189`](https://www.pivotaltracker.com/story/show/172059189)
- chore: release 5.8.0 [`037d43a`](https://github.com/pagopa/io-backend/commit/037d43a85e198db7c899fe580289debe60f5ef4c)

## v5.7.0

### Minor Changes

> 30 March 2020

- [#172051710] Remove ALLOW_MULTIPLE_SESSIONS option [`#622`](https://github.com/pagopa/io-backend/pull/622)
- [#168929351] fix installatioid to last device [`#621`](https://github.com/pagopa/io-backend/pull/621)
- [#172051710] Remove ALLOW_MULTIPLE_SESSIONS option (#622) [`#172051710`](https://www.pivotaltracker.com/story/show/172051710)
- [#168929351] fix installatioid to last device (#621) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351)
- hotfix: add jest debug [`ad95cef`](https://github.com/pagopa/io-backend/commit/ad95cefac575fbf057381acb8ace5d52f79702fa)
- chore: release 5.7.0 [`6f817dd`](https://github.com/pagopa/io-backend/commit/6f817ddcd65b8560fb29fe8e38f58047f71501d8)
- hotfix: expose redis local port [`5f70e3f`](https://github.com/pagopa/io-backend/commit/5f70e3fa95a1ab23418e6865ede94b088bbf8cc4)

## v5.6.2

### Patch Changes

> 30 March 2020

- chore: release 5.6.2 [`8e938dc`](https://github.com/pagopa/io-backend/commit/8e938dcd66a788af84882e37f6057f93e8c5b703)
- hotfix: linting [`0aefd34`](https://github.com/pagopa/io-backend/commit/0aefd34681a4eff26a07d6c8adfeb545b00855ca)

## v5.6.1

### Patch Changes

> 29 March 2020

- chore: release 5.6.1 [`771574f`](https://github.com/pagopa/io-backend/commit/771574f918ca44d9310b50fa30c22ebfd13a2ae0)
- hotfix: authentication strategy for logout [`e8fa64f`](https://github.com/pagopa/io-backend/commit/e8fa64fe7a2011a4ba4da182d029390f8b7e9570)

## v5.6.0

### Minor Changes

> 29 March 2020

- [#172042254] allow multiple CIDR(s) or IP(s) in checkIP middleware [`#620`](https://github.com/pagopa/io-backend/pull/620)
- [#172042254] allow multiple CIDR(s) or IP(s) in checkIP middleware (#620) [`#172042254`](https://www.pivotaltracker.com/story/show/172042254)
- chore: release 5.6.0 [`bb466ec`](https://github.com/pagopa/io-backend/commit/bb466ec2c8c1e11b3eff9b6d923baca911e09318)

## v5.5.0

### Minor Changes

> 29 March 2020

- [#172041089] use different passport strategies [`#619`](https://github.com/pagopa/io-backend/pull/619)
- [#172040712] Allow multiple node processes in App Service [`#618`](https://github.com/pagopa/io-backend/pull/618)
- [#172041089] use different passport strategies (#619) [`#172041089`](https://www.pivotaltracker.com/story/show/172041089)
- [#172040712] Allow multiple node processes in App Service (#618) [`#172040712`](https://www.pivotaltracker.com/story/show/172040712)
- chore: release 5.5.0 [`390cedd`](https://github.com/pagopa/io-backend/commit/390ceddfdb3b2071c7df4d70d42458c2b58f484a)

## v5.4.2

### Patch Changes

> 28 March 2020

- [#172038183] fix exception during notify [`#617`](https://github.com/pagopa/io-backend/pull/617)
- [#172038183] fix exception during notify (#617) [`#172038183`](https://www.pivotaltracker.com/story/show/172038183)
- chore: release 5.4.2 [`f4c5b03`](https://github.com/pagopa/io-backend/commit/f4c5b0341ad1743686067c1c6c98f03cc01cadf1)

## v5.4.1

### Patch Changes

> 28 March 2020

- [#172037528] fix import from config during tests [`#616`](https://github.com/pagopa/io-backend/pull/616)
- [#172037528] fix import from config during tests (#616) [`#172037528`](https://www.pivotaltracker.com/story/show/172037528)
- chore: release 5.4.1 [`be5ceba`](https://github.com/pagopa/io-backend/commit/be5cebaef9b9a80f1b3de3b0987fe48770853838)

## v5.4.0

### Minor Changes

> 28 March 2020

- [#171916455] accept notifications without content [`#615`](https://github.com/pagopa/io-backend/pull/615)
- [#168929351] Single Intallation per user [`#614`](https://github.com/pagopa/io-backend/pull/614)
- [#171916455] accept notifications without content (#615) [`#171916455`](https://www.pivotaltracker.com/story/show/171916455)
- [#168929351] Single Intallation per user (#614) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351)
- [#172016612] Update azure-pipelines.yml for Danger [`#172016612`](https://www.pivotaltracker.com/story/show/172016612)
- chore: release 5.4.0 [`1f30214`](https://github.com/pagopa/io-backend/commit/1f30214cebb88a4626a77d0ed03b4c878b6b4f3d)

## v5.3.1

### Patch Changes

> 25 March 2020

- hotfix: bump packages [`171a284`](https://github.com/pagopa/io-backend/commit/171a28472e9e4f43ddcd3f50e9c462e41c872aee)
- chore: release 5.3.1 [`27c4280`](https://github.com/pagopa/io-backend/commit/27c42806cf77771f8a4a3480ea21b5ea8a95c0d7)

## v5.3.0

### Minor Changes

> 25 March 2020

- [#158818736] add callback to store SAML (SPID/CIE) request and responses [`#611`](https://github.com/pagopa/io-backend/pull/611)
- [#171949770] add vscode configuration [`#613`](https://github.com/pagopa/io-backend/pull/613)
- [#171949770] add debug environment [`#612`](https://github.com/pagopa/io-backend/pull/612)
- [#171877614] Remove refresh IDP metadata endpoint [`#610`](https://github.com/pagopa/io-backend/pull/610)
- [#171839291] Refresh of IDP Metadata on interval [`#609`](https://github.com/pagopa/io-backend/pull/609)
- [#158818736] add callback to store SAML (SPID/CIE) request and responses (#611) [`#158818736`](https://www.pivotaltracker.com/story/show/158818736)
- [#171949770] add vscode configuration (#613) [`#171949770`](https://www.pivotaltracker.com/story/show/171949770)
- [#171949770] add debug environment (#612) [`#171949770`](https://www.pivotaltracker.com/story/show/171949770)
- [#171877614] Remove refresh IDP metadata endpoint (#610) [`#171877614`](https://www.pivotaltracker.com/story/show/171877614)
- [#171839291] Refresh of IDP Metadata on interval (#609) [`#171839291`](https://www.pivotaltracker.com/story/show/171839291)
- chore: release 5.3.0 [`4af9091`](https://github.com/pagopa/io-backend/commit/4af9091f43614ef78691f8ff45f844721acc9135)

## v5.2.0

### Minor Changes

> 17 March 2020

- [#171833480] Optional SPID_TESTENV_URL without default [`#608`](https://github.com/pagopa/io-backend/pull/608)
- [#171833480] Optional SPID_TESTENV_URL without default (#608) [`#171833480`](https://www.pivotaltracker.com/story/show/171833480)
- chore: release 5.2.0 [`a054776`](https://github.com/pagopa/io-backend/commit/a054776f7b6e5b1d2ef2da079a1e43e1fda3b26d)

## v5.1.0

### Minor Changes

> 17 March 2020

- [#171800318] Upgrade io-spid-commons with acceptedClockSkewMs in preValidate [`#607`](https://github.com/pagopa/io-backend/pull/607)
- [#171800318] Upgrade io-spid-commons with acceptedClockSkewMs in preValidate (#607) [`#171800318`](https://www.pivotaltracker.com/story/show/171800318)
- chore: release 5.1.0 [`2e64356`](https://github.com/pagopa/io-backend/commit/2e64356f348e58d9f7e852a1ae87fbdf72f74f46)

## v5.0.1

### Patch Changes

> 16 March 2020

- hotfix: bump io-spid-commons [`61ea616`](https://github.com/pagopa/io-backend/commit/61ea616134d30bb3fe40a8b2ea2bfb1c69e01227)
- chore: release 5.0.1 [`d08eeda`](https://github.com/pagopa/io-backend/commit/d08eedac83cdfd22c6011574f0cf99f4142d4553)

## v5.0.0

### Major Changes

> 16 March 2020

- upgrade io-spid-commons [`#606`](https://github.com/pagopa/io-backend/pull/606)
- [#171706038] API for manual refresh idps metadata [`#603`](https://github.com/pagopa/io-backend/pull/603)
- [#171784821] Allow socket pipe for http/s server [`#602`](https://github.com/pagopa/io-backend/pull/602)
- [#171784425] Use info to log app service assigned port [`#601`](https://github.com/pagopa/io-backend/pull/601)
- [#171784425] Log app service assigned port [`#600`](https://github.com/pagopa/io-backend/pull/600)
- [#171784225] Add log before starting http/https server [`#599`](https://github.com/pagopa/io-backend/pull/599)
- [#171706038] API for manual refresh idps metadata (#603) [`#171706038`](https://www.pivotaltracker.com/story/show/171706038)
- [#171784821] Allow socket pipe for http/s server (#602) [`#171784821`](https://www.pivotaltracker.com/story/show/171784821)
- [#171784425] Use info to log app service assigned port (#601) [`#171784425`](https://www.pivotaltracker.com/story/show/171784425)
- [#171784425] Log app service assigned port (#600) [`#171784425`](https://www.pivotaltracker.com/story/show/171784425)
- [#171784225] Add log before starting http/https server (#599) [`#171784225`](https://www.pivotaltracker.com/story/show/171784225) [`#171784225`](https://www.pivotaltracker.com/story/show/171784225) [`#171784225`](https://www.pivotaltracker.com/story/show/171784225)
- chore: release 5.0.0 [`01266af`](https://github.com/pagopa/io-backend/commit/01266afe4e17698f07fb2b5e43e49ca8b0e88987)

## v4.8.1

### Patch Changes

> 12 March 2020

- [#171772077] fix env variables i nconfig [`#598`](https://github.com/pagopa/io-backend/pull/598)
- [#171770742] Add web.config [`#597`](https://github.com/pagopa/io-backend/pull/597)
- [#171705742] Add Startup IDPS metadata setting procedure into README [`#596`](https://github.com/pagopa/io-backend/pull/596)
- [#171772077] fix env variables i nconfig (#598) [`#171772077`](https://www.pivotaltracker.com/story/show/171772077)
- [#171770742] Add web.config (#597) [`#171770742`](https://www.pivotaltracker.com/story/show/171770742)
- [#171705742] Add Startup IDPS metadata setting procedure into README (#596) [`#171705742`](https://www.pivotaltracker.com/story/show/171705742)
- chore: release 4.8.1 [`e142abf`](https://github.com/pagopa/io-backend/commit/e142abf2bfdeebeb07f692d8babb0885a8d49227)

## v4.8.0

### Minor Changes

> 10 March 2020

- [#171703313] SAML certs and Startup IDP metadata from ENV [`#595`](https://github.com/pagopa/io-backend/pull/595)
- [#171549850] add azure pipeline [`#594`](https://github.com/pagopa/io-backend/pull/594)
- [#171683935] remove unused endpoint [`#593`](https://github.com/pagopa/io-backend/pull/593)
- **Breaking change:** [#171211343] BREAKING CHANGE: remove fiscal_code from user data processing API [`#592`](https://github.com/pagopa/io-backend/pull/592)
- [#171703313] SAML certs and Startup IDP metadata from ENV (#595) [`#171703313`](https://www.pivotaltracker.com/story/show/171703313)
- [#171549850] add azure pipeline (#594) [`#171549850`](https://www.pivotaltracker.com/story/show/171549850) [`#171549850`](https://www.pivotaltracker.com/story/show/171549850) [`#171549850`](https://www.pivotaltracker.com/story/show/171549850)
- [#171683935] remove unused endpoint (#593) [`#171683935`](https://www.pivotaltracker.com/story/show/171683935)
- **Breaking change:** [#171211343] BREAKING CHANGE: remove fiscal_code from user data processing API (#592) [`#171211343`](https://www.pivotaltracker.com/story/show/171211343)
- chore: release 4.8.0 [`89eec55`](https://github.com/pagopa/io-backend/commit/89eec55894aa8681ac524eab261bb305922036d1)

## v4.7.0

### Minor Changes

> 4 March 2020

- [#171622618] fix metadata refresh timeout [`#591`](https://github.com/pagopa/io-backend/pull/591)
- [#171211343] Adds user-data-processing API [`#584`](https://github.com/pagopa/io-backend/pull/584)
- [#171622618] fix metadata refresh timeout (#591) [`#171622618`](https://www.pivotaltracker.com/story/show/171622618)
- [#171211343] Adds user-data-processing API (#584) [`#171211343`](https://www.pivotaltracker.com/story/show/171211343)
- chore: release 4.7.0 [`5b6fea4`](https://github.com/pagopa/io-backend/commit/5b6fea44b01d0b5fadc858132518ad7eb4912e22)

## v4.6.0

### Minor Changes

> 4 March 2020

- bump io-spid-commons [`7f9d44e`](https://github.com/pagopa/io-backend/commit/7f9d44e7287510cb272b33a10b5d8953fb704a40)
- chore: release 4.6.0 [`a025cec`](https://github.com/pagopa/io-backend/commit/a025cec140ccca1ae7efa42f175188eeeda4afac)

## v4.5.0

### Minor Changes

> 4 March 2020

- [#171550422] Add ENV var for CIE metadata download [`#589`](https://github.com/pagopa/io-backend/pull/589)
- [#171550422] Add ENV var for CIE metadata download (#589) [`#171550422`](https://www.pivotaltracker.com/story/show/171550422)
- chore: release 4.5.0 [`bbb3cb4`](https://github.com/pagopa/io-backend/commit/bbb3cb4bfccae45b57aa62024162031bd5510053)

## v4.4.0

### Minor Changes

> 3 March 2020

- Remove apk cache from the final image. [`#528`](https://github.com/pagopa/io-backend/pull/528)
- [#171467326] Upgrade io-spid-commons to v.2.5.0 [`#588`](https://github.com/pagopa/io-backend/pull/588)
- [#170699667] upgrade unsecure packages [`#587`](https://github.com/pagopa/io-backend/pull/587)
- [#171467326] Upgrade io-spid-commons to v.2.5.0 (#588) [`#171467326`](https://www.pivotaltracker.com/story/show/171467326)
- [#170699667] upgrade unsecure packages (#587) [`#170699667`](https://www.pivotaltracker.com/story/show/170699667)
- chore: release 4.4.0 [`775afce`](https://github.com/pagopa/io-backend/commit/775afce45ea6d9f7c49bf7c9b10214a79d033d27)

## v4.3.0

### Minor Changes

> 20 February 2020

- [#171377968] update openapi specs [`#171377968`](https://www.pivotaltracker.com/story/show/171377968)
- chore: release 4.3.0 [`883698e`](https://github.com/pagopa/io-backend/commit/883698eeabc63fdb392c69fc843dbaedc2a88a75)

## v4.2.0

### Minor Changes

> 19 February 2020

- bump io-spid-commons [`d106e4b`](https://github.com/pagopa/io-backend/commit/d106e4bc085d503a6634ea91d34794b08b0bd8f6)
- chore: release 4.2.0 [`3730efc`](https://github.com/pagopa/io-backend/commit/3730efc9c36181bac67ac577bb03322afa8e43d1)

## v4.1.1

### Patch Changes

> 19 February 2020

- fix: path in package.json [`cbad9cb`](https://github.com/pagopa/io-backend/commit/cbad9cbb37a48c148420ed3e76363ac11f9995bd)
- chore: release 4.1.1 [`a00eb37`](https://github.com/pagopa/io-backend/commit/a00eb373260685fb2f1900d4a9b6369994605980)
- fix: path in package.json [`ad6298e`](https://github.com/pagopa/io-backend/commit/ad6298e3299f3a131b56c94e33bd1f5762aea5ae)

## v4.1.0

### Minor Changes

> 19 February 2020

- [#171332737] integrate new io-spid-commons [`#581`](https://github.com/pagopa/io-backend/pull/581)
- [#171332737] integrate new io-spid-commons (#581) [`#171332737`](https://www.pivotaltracker.com/story/show/171332737)
- chore: release 4.1.0 [`89dac20`](https://github.com/pagopa/io-backend/commit/89dac203016c299d2c3385b19ee9ae69667bdbb7)

## v4.0.1

### Patch Changes

> 19 February 2020

- changelog [`0958737`](https://github.com/pagopa/io-backend/commit/0958737c373a476ffd838c4ce9c676327c680dc3)
- chore: release 4.0.1 [`a7bb9d9`](https://github.com/pagopa/io-backend/commit/a7bb9d9262b49ca4e0193cfac7825a60aa1f8304)
- chore: fix release-it [`72cdcac`](https://github.com/pagopa/io-backend/commit/72cdcac986de2478b148617937efa24351f0858d)

### v4.0.0

### Major Changes

> 19 February 2020

- [#171154124] fix local development [`#580`](https://github.com/pagopa/io-backend/pull/580)
- [#171332737] integrate new io-spid-commons [`#171332737`](https://www.pivotaltracker.com/story/show/171332737)
- [#171154124] fix local development (#580) [`#171154124`](https://www.pivotaltracker.com/story/show/171154124)
- chore: refactor [`06cd88f`](https://github.com/pagopa/io-backend/commit/06cd88f92cc632f6ddf6b74f5a37875bebf6286c)
- fix: chaining [`95db041`](https://github.com/pagopa/io-backend/commit/95db04175575ef2316ec1545a7133a7c8e72a8cc)
- chore: release 4.0.0 [`aa28bab`](https://github.com/pagopa/io-backend/commit/aa28bab319e50b22b83af1975819abe1b8903560)

## v3.1.0

### Minor Changes

> 3 February 2020

- [#170333051] Use io-spid-commons for spid login implementation [`#576`](https://github.com/pagopa/io-backend/pull/576)
- [#170333051] Use io-spid-commons for spid login implementation (#576) [`#170333051`](https://www.pivotaltracker.com/story/show/170333051)
- chore: added changelog [`856e643`](https://github.com/pagopa/io-backend/commit/856e64388a0f300c2ae4e91b0ec3a44a5332477d)
- chore: release 3.1.0 [`19845c0`](https://github.com/pagopa/io-backend/commit/19845c02b946e07cc1ba4ae7c7f39ecf28c5486c)

## v3.0.0

### Major Changes

> 24 January 2020

- [#155184481] chore: adds release-it [`#578`](https://github.com/pagopa/io-backend/pull/578)
- [#170259398] Add new API getUser for PagoPA with Extended infos [`#557`](https://github.com/pagopa/io-backend/pull/557)
- [#170699667] Update npm dependencies [`#574`](https://github.com/pagopa/io-backend/pull/574)
- [#16986208] Change ServerInfo interface with different versions for ios and android [`#573`](https://github.com/pagopa/io-backend/pull/573)
- [#166734445] Remove awilix [`#520`](https://github.com/pagopa/io-backend/pull/520)
- [#170332978] Add Spid Validator IDP [`#558`](https://github.com/pagopa/io-backend/pull/558)
- Update AUTHORS.md [`#572`](https://github.com/pagopa/io-backend/pull/572)
- [#168726815] Invalidate old wallet token on new login [`#527`](https://github.com/pagopa/io-backend/pull/527)
- [#168779317] add User Identity get API [`#502`](https://github.com/pagopa/io-backend/pull/502)
- [#169862087] Add info to handle PagoPA compatibility for mobile app [`#565`](https://github.com/pagopa/io-backend/pull/565)
- [#170231555] send always SpidEmail to PagoPA, test for pagoPaController [`#556`](https://github.com/pagopa/io-backend/pull/556)
- [#169390560] Upgrade passport-saml for verbose error Invalid Signature [`#551`](https://github.com/pagopa/io-backend/pull/551)
- [#169289920] Change definitions to support CIE login [`#555`](https://github.com/pagopa/io-backend/pull/555)
- [#169288535] Unique user's session can be disabled [`#519`](https://github.com/pagopa/io-backend/pull/519)
- [#168929351] Generic Push notification when user has no active session [`#511`](https://github.com/pagopa/io-backend/pull/511)
- [#155184481] chore: adds release-it (#578) [`#155184481`](https://www.pivotaltracker.com/story/show/155184481)
- [#170259398] Add new API getUser for PagoPA with Extended infos (#557) [`#170259398`](https://www.pivotaltracker.com/story/show/170259398)
- [#170699667] Update npm dependencies (#574) [`#170699667`](https://www.pivotaltracker.com/story/show/170699667)
- [#16986208] Change ServerInfo interface with different versions for ios and android (#573) [`#16986208`](https://www.pivotaltracker.com/story/show/16986208)
- [#166734445] Remove awilix (#520) [`#166734445`](https://www.pivotaltracker.com/story/show/166734445)
- [#170332978] Add Spid Validator IDP (#558) [`#170332978`](https://www.pivotaltracker.com/story/show/170332978)
- [#168726815] Invalidate old wallet token on new login (#527) [`#168726815`](https://www.pivotaltracker.com/story/show/168726815)
- [#168779317] add User Identity get API (#502) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317) [`#168779317`](https://www.pivotaltracker.com/story/show/168779317)
- [#169862087] Add info to handle PagoPA compatibility for mobile app (#565) [`#169862087`](https://www.pivotaltracker.com/story/show/169862087) [`#169862087`](https://www.pivotaltracker.com/story/show/169862087) [`#169862087`](https://www.pivotaltracker.com/story/show/169862087) [`#169862087`](https://www.pivotaltracker.com/story/show/169862087) [`#169862087`](https://www.pivotaltracker.com/story/show/169862087)
- [#170231555] send always SpidEmail to PagoPA, test for pagoPaController (#556) [`#170231555`](https://www.pivotaltracker.com/story/show/170231555)
- [#169390560] Upgrade passport-saml for verbose error Invalid Signature (#551) [`#169390560`](https://www.pivotaltracker.com/story/show/169390560)
- [#169289920] Change definitions to support CIE login (#555) [`#169289920`](https://www.pivotaltracker.com/story/show/169289920)
- [#169288535] Unique user's session can be disabled (#519) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535) [`#169288535`](https://www.pivotaltracker.com/story/show/169288535)
- [#168929351] Generic Push notification when user has no active session (#511) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351) [`#168929351`](https://www.pivotaltracker.com/story/show/168929351)
- chore: release 3.0.0 [`661d87e`](https://github.com/pagopa/io-backend/commit/661d87e6e887a560b8f390cb83bac62103518fda)

## v2.6.0

### Minor Changes

> 17 December 2019

- [#169700602] Remove AuthenticatedProfile [`#538`](https://github.com/pagopa/io-backend/pull/538)
- [#169836230] Add required APNS headers to send notification [`#544`](https://github.com/pagopa/io-backend/pull/544)
- [#169700602] Remove AuthenticatedProfile (#538) [`#169700602`](https://www.pivotaltracker.com/story/show/169700602) [`#169700602`](https://www.pivotaltracker.com/story/show/169700602) [`#169700602`](https://www.pivotaltracker.com/story/show/169700602) [`#169700602`](https://www.pivotaltracker.com/story/show/169700602) [`#169700602`](https://www.pivotaltracker.com/story/show/169700602) [`#169700602`](https://www.pivotaltracker.com/story/show/169700602)
- [#169836230] Add required APNS headers to send notification (#544) [`#169836230`](https://www.pivotaltracker.com/story/show/169836230)

## v2.5.2

### Patch Changes

> 25 November 2019

- [#168984041] Validation Email front-end like provided layout [`#546`](https://github.com/pagopa/io-backend/pull/546)
- [#168984041] Validation Email front-end like provided layout (#546) [`#168984041`](https://www.pivotaltracker.com/story/show/168984041) [`#168984041`](https://www.pivotaltracker.com/story/show/168984041) [`#168984041`](https://www.pivotaltracker.com/story/show/168984041)

## v2.5.1

### Patch Changes

> 22 November 2019

- [#169809736] Use custom decoder for startEmailValidationProcess [`#545`](https://github.com/pagopa/io-backend/pull/545)
- [#169809736] Use custom decoder for startEmailValidationProcess (#545) [`#169809736`](https://www.pivotaltracker.com/story/show/169809736) [`#169809736`](https://www.pivotaltracker.com/story/show/169809736) [`#169809736`](https://www.pivotaltracker.com/story/show/169809736)

## v2.5.0

### Minor Changes

> 18 November 2019

- [#169809736] Forward API to start email validation process [`#542`](https://github.com/pagopa/io-backend/pull/542)
- [#169289920] Update openapi profile definition [`#541`](https://github.com/pagopa/io-backend/pull/541)
- [#169809736] Forward API to start email validation process (#542) [`#169809736`](https://www.pivotaltracker.com/story/show/169809736)
- [#169289920] Update openapi profile definition (#541) [`#169289920`](https://www.pivotaltracker.com/story/show/169289920) [`#169289920`](https://www.pivotaltracker.com/story/show/169289920) [`#169289920`](https://www.pivotaltracker.com/story/show/169289920)

## v2.4.0

### Minor Changes

> 15 November 2019

- [#168984041] Create static page for email validation message [`#521`](https://github.com/pagopa/io-backend/pull/521)
- [#166824380] Propagate available_notification_channels service metadata [`#536`](https://github.com/pagopa/io-backend/pull/536)
- [#168984041] Create static page for email validation message (#521) [`#168984041`](https://www.pivotaltracker.com/story/show/168984041) [`#168984041`](https://www.pivotaltracker.com/story/show/168984041) [`#168984041`](https://www.pivotaltracker.com/story/show/168984041) [`#168984041`](https://www.pivotaltracker.com/story/show/168984041)
- [#166824380] Propagate available_notification_channels service metadata (#536) [`#166824380`](https://www.pivotaltracker.com/story/show/166824380) [`#166824380`](https://www.pivotaltracker.com/story/show/166824380) [`#166824380`](https://www.pivotaltracker.com/story/show/166824380)
- Update CODEOWNERS [`4db6582`](https://github.com/pagopa/io-backend/commit/4db6582550a4bcf30cdcb52a3ac3d72ac692c8de)

## v2.3.0

### Minor Changes

> 11 November 2019

- [#166672369] Forward is_email_enabled field into InitializedProfile [`#512`](https://github.com/pagopa/io-backend/pull/512)
- [#166672369] Forward is_email_enabled field into InitializedProfile (#512) [`#166672369`](https://www.pivotaltracker.com/story/show/166672369) [`#166672369`](https://www.pivotaltracker.com/story/show/166672369) [`#166672369`](https://www.pivotaltracker.com/story/show/166672369)

## v2.2.2

### Patch Changes

> 4 November 2019

- [#168821515] Change spec for POST profile to Profile Interface [`#530`](https://github.com/pagopa/io-backend/pull/530)
- [#168821515] Change spec for POST profile to Profile Interface (#530) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515)

## v2.2.1

### Patch Changes

> 4 November 2019

- [#168821515] Add spec for isEmailVerified into profile [`#529`](https://github.com/pagopa/io-backend/pull/529)
- [#168821515] Add spec for isEmailVerified into profile (#529) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515)

## v2.2.0

### Minor Changes

> 4 November 2019

- [#168821515] Create a Profile into the API during the Auth process [`#507`](https://github.com/pagopa/io-backend/pull/507)
- [#168726455] fix 500 error when logout is called [`#518`](https://github.com/pagopa/io-backend/pull/518)
- [#168779334] New API to get user profile from the functions [`#504`](https://github.com/pagopa/io-backend/pull/504)
- [#168821515] Create a Profile into the API during the Auth process (#507) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515) [`#168821515`](https://www.pivotaltracker.com/story/show/168821515)
- [#168726455] fix 500 error when logout is called (#518) [`#168726455`](https://www.pivotaltracker.com/story/show/168726455) [`#168726455`](https://www.pivotaltracker.com/story/show/168726455) [`#168726455`](https://www.pivotaltracker.com/story/show/168726455)
- [#168779334] New API to get user profile from the functions (#504) [`#168779334`](https://www.pivotaltracker.com/story/show/168779334) [`#168779334`](https://www.pivotaltracker.com/story/show/168779334) [`#168779334`](https://www.pivotaltracker.com/story/show/168779334)

## v2.1.2

### Patch Changes

> 8 October 2019

- [#168982311] Set Context app version inside TelemetryClient [`#508`](https://github.com/pagopa/io-backend/pull/508)
- [#168982311] Set Context app version inside TelemetryClient (#508) [`#168982311`](https://www.pivotaltracker.com/story/show/168982311)

## v2.1.1

### Patch Changes

> 7 October 2019

- [#158143202] App Insights to monitor API performance [`#503`](https://github.com/pagopa/io-backend/pull/503)
- [#158143202] App Insights to monitor API performance (#503) [`#158143202`](https://www.pivotaltracker.com/story/show/158143202)
- Adds francescopersico to codeowners [skip ci] [`813a56a`](https://github.com/pagopa/io-backend/commit/813a56a68252743109a939f88c917229b2c5687e)

## v2.1.0

### Minor Changes

> 23 September 2019

- [#161862749] add issuer info on spid auth errors logs [`#494`](https://github.com/pagopa/io-backend/pull/494)
- [#165307029] On new login, invalidate existing sessions [`#492`](https://github.com/pagopa/io-backend/pull/492)
- [#161862749] add issuer info on spid auth errors logs (#494) [`#161862749`](https://www.pivotaltracker.com/story/show/161862749)
- [#165307029] On new login, invalidate existing sessions (#492) [`#165307029`](https://www.pivotaltracker.com/story/show/165307029)

## v2.0.1

### Patch Changes

> 18 September 2019

- [#168542131] Fix Dockerfile build error [`#493`](https://github.com/pagopa/io-backend/pull/493)
- [#168542131] Fix Dockerfile build error (#493) [`#168542131`](https://www.pivotaltracker.com/story/show/168542131)

## v2.0.0

### Major Changes

> 17 September 2019

- Bump nodemon from 1.18.4 to 1.19.2 [`#488`](https://github.com/pagopa/io-backend/pull/488)
- Bump helmet from 3.13.0 to 3.21.0 [`#491`](https://github.com/pagopa/io-backend/pull/491)
- [#166785497] Better RedisSessionStorage Errors logging [`#471`](https://github.com/pagopa/io-backend/pull/471)
- Bump typescript from 3.4.5 to 3.6.2 [`#475`](https://github.com/pagopa/io-backend/pull/475)
- Bump @types/request-ip from 0.0.33 to 0.0.34 [`#479`](https://github.com/pagopa/io-backend/pull/479)
- Bump swagger-cli from 2.3.0 to 2.3.1 [`#482`](https://github.com/pagopa/io-backend/pull/482)
- Bump @types/xml2js from 0.4.3 to 0.4.5 [`#484`](https://github.com/pagopa/io-backend/pull/484)
- Bump @types/redis from 2.8.6 to 2.8.13 [`#483`](https://github.com/pagopa/io-backend/pull/483)
- Bump http-graceful-shutdown from 2.3.1 to 2.3.2 [`#481`](https://github.com/pagopa/io-backend/pull/481)
- [#166785497] Better RedisSessionStorage Errors logging (#471) [`#166785497`](https://www.pivotaltracker.com/story/show/166785497)

## v1.9.0

### Minor Changes

> 10 September 2019

- [#168375969] Add ca-certificates setup to Dockerfile [`#485`](https://github.com/pagopa/io-backend/pull/485)
- [#168375969] Add ca-certificates setup to Dockerfile (#485) [`#168375969`](https://www.pivotaltracker.com/story/show/168375969)

## v1.8.1

### Patch Changes

> 6 September 2019

- [#166672369] update new functions api specs, fix tests with is_email_enabled [`#478`](https://github.com/pagopa/io-backend/pull/478)
- Bump lolex from 2.7.5 to 4.2.0 [`#466`](https://github.com/pagopa/io-backend/pull/466)
- [Security] Bump mixin-deep from 1.3.1 to 1.3.2 [`#474`](https://github.com/pagopa/io-backend/pull/474)
- [Security] Bump lodash from 4.17.10 to 4.17.15 [`#461`](https://github.com/pagopa/io-backend/pull/461)
- [Security] Bump lodash.merge from 4.6.1 to 4.6.2 [`#452`](https://github.com/pagopa/io-backend/pull/452)
- [Security] Bump handlebars from 4.0.11 to 4.1.0 [`#377`](https://github.com/pagopa/io-backend/pull/377)
- [Security] Bump merge from 1.2.0 to 1.2.1 [`#369`](https://github.com/pagopa/io-backend/pull/369)
- [#166672369] update new functions api specs, fix tests with is_email_enabled (#478) [`#166672369`](https://www.pivotaltracker.com/story/show/166672369)

## v1.8.0

### Minor Changes

> 29 August 2019

- [#166152893] Gracefully shutdown on SIGTERM and SIGINT [`#431`](https://github.com/pagopa/io-backend/pull/431)
- [#166152893] Gracefully shutdown on SIGTERM and SIGINT (#431) [`#166152893`](https://www.pivotaltracker.com/story/show/166152893)

## v1.7.3

### Patch Changes

> 23 August 2019

- [#168080600] Adds Functions auth header [`#472`](https://github.com/pagopa/io-backend/pull/472)
- [#168080600] Adds Functions auth header (#472) [`#168080600`](https://www.pivotaltracker.com/story/show/168080600)

## v1.7.2

### Patch Changes

> 20 August 2019

- [#167976266] upgrade io-ts-commons to v5.1.7 [`#469`](https://github.com/pagopa/io-backend/pull/469)
- [#167976266] upgrade io-ts-commons to v5.1.7 (#469) [`#167976266`](https://www.pivotaltracker.com/story/show/167976266)

## v1.7.1

### Patch Changes

> 24 July 2019

- Add schema to 429 responses [`#463`](https://github.com/pagopa/io-backend/pull/463)

## v1.7.0

### Minor Changes

> 20 July 2019

- [#167174987] upgrade spid-passport dependency v1.1.7 [`#460`](https://github.com/pagopa/io-backend/pull/460)
- [#158104939] re-init sessioninfo and sessioninfoset if token is missing [`#444`](https://github.com/pagopa/io-backend/pull/444)
- [#167313043] Removed patch for spid-passport [`#459`](https://github.com/pagopa/io-backend/pull/459)
- [#167270217] Min app version support in API [`#458`](https://github.com/pagopa/io-backend/pull/458)
- [#166999390] add cache control on /service/:id and /services APIs [`#454`](https://github.com/pagopa/io-backend/pull/454)
- [#167199639] Fixed metadata service provider [`#455`](https://github.com/pagopa/io-backend/pull/455)
- [#166734366] change toExpressHandler interface [`#445`](https://github.com/pagopa/io-backend/pull/445)
- [#167174987] upgrade spid-passport dependency v1.1.7 (#460) [`#167174987`](https://www.pivotaltracker.com/story/show/167174987)
- [#158104939] re-init sessioninfo and sessioninfoset if token is missing (#444) [`#158104939`](https://www.pivotaltracker.com/story/show/158104939)
- [#167313043] Removed patch for spid-passport (#459) [`#167313043`](https://www.pivotaltracker.com/story/show/167313043)
- [#167270217] Min app version support in API (#458) [`#167270217`](https://www.pivotaltracker.com/story/show/167270217)
- [#166999390] add cache control on /service/:id and /services APIs (#454) [`#166999390`](https://www.pivotaltracker.com/story/show/166999390)
- [#167199639] Fixed metadata service provider (#455) [`#167199639`](https://www.pivotaltracker.com/story/show/167199639)
- [#166734366] change toExpressHandler interface (#445) [`#166734366`](https://www.pivotaltracker.com/story/show/166734366)

## v1.6.2

### Patch Changes

> 9 July 2019

- Upgrade spid-passport to 1.1.4 [`#451`](https://github.com/pagopa/io-backend/pull/451)

## v1.6.1

### Patch Changes

> 9 July 2019

- [#167119660] add function for logs x509 cert expiration [`#447`](https://github.com/pagopa/io-backend/pull/447)
- [#167119660] add function for logs x509 cert expiration (#447) [`#167119660`](https://www.pivotaltracker.com/story/show/167119660)

## v1.6.0

### Minor Changes

> 9 July 2019

- [#167164430] Update SPID org metadata [`#450`](https://github.com/pagopa/io-backend/pull/450)
- [#167165248] add IResponseErrorConflict on upsertMetadata [`#449`](https://github.com/pagopa/io-backend/pull/449)
- [#167164430] Update SPID org metadata (#450) [`#167164430`](https://www.pivotaltracker.com/story/show/167164430)
- [#167165248] add IResponseErrorConflict on upsertMetadata (#449) [`#167165248`](https://www.pivotaltracker.com/story/show/167165248)

## v1.5.0

### Minor Changes

> 9 July 2019

- [#166739839] User Metadata API [`#440`](https://github.com/pagopa/io-backend/pull/440)
- [#165675454] add linting API and split tasks on circleci [`#414`](https://github.com/pagopa/io-backend/pull/414)
- Bump tslint-sonarts from 1.7.0 to 1.9.0 [`#381`](https://github.com/pagopa/io-backend/pull/381)
- Bump swagger-cli from 2.1.1 to 2.3.0 [`#438`](https://github.com/pagopa/io-backend/pull/438)
- Bump @types/helmet from 0.0.41 to 0.0.43 [`#391`](https://github.com/pagopa/io-backend/pull/391)
- Fixes metadata in tests [`#448`](https://github.com/pagopa/io-backend/pull/448)
- [#166739839] User Metadata API (#440) [`#166739839`](https://www.pivotaltracker.com/story/show/166739839)
- [#165675454] add linting API and split tasks on circleci (#414) [`#165675454`](https://www.pivotaltracker.com/story/show/165675454)

## v1.4.3

### Patch Changes

> 8 July 2019

- Upgrades spid-passport to 1.1.3 [`b4e5f09`](https://github.com/pagopa/io-backend/commit/b4e5f093d058cfdb996d812a8603c45c84ba77ef)

## v1.4.2

### Patch Changes

> 5 July 2019

- [#167072976] Add SAML cert for Servizi CIE [`#443`](https://github.com/pagopa/io-backend/pull/443)
- [#167072976] Add SAML cert for Servizi CIE (#443) [`#167072976`](https://www.pivotaltracker.com/story/show/167072976)

## v1.4.1

### Patch Changes

> 5 July 2019

- [#166705248] Upgrade spid-passport to 1.1.2 [`#442`](https://github.com/pagopa/io-backend/pull/442)
- [#166705248] Upgrade spid-passport to 1.1.2 (#442) [`#166705248`](https://www.pivotaltracker.com/story/show/166705248)

## v1.4.0

### Minor Changes

> 4 July 2019

- [#158104939] Get user sessions list [`#432`](https://github.com/pagopa/io-backend/pull/432)
- [#166429876] don't update idp metadata if new download/parse fails [`#436`](https://github.com/pagopa/io-backend/pull/436)
- [#158104939] Get user sessions list (#432) [`#158104939`](https://www.pivotaltracker.com/story/show/158104939)
- [#166429876] don't update idp metadata if new download/parse fails (#436) [`#166429876`](https://www.pivotaltracker.com/story/show/166429876)

## v1.3.3

### Patch Changes

> 10 June 2019

- [#161886901] Implements 429 return code. [`#421`](https://github.com/pagopa/io-backend/pull/421)
- [#161886901] Implements 429 return code. (#421) [`#161886901`](https://www.pivotaltracker.com/story/show/161886901)

## v1.3.2

### Patch Changes

> 31 May 2019

- [#166378350] fix metadata method on AuthenticationController [`#429`](https://github.com/pagopa/io-backend/pull/429)
- [#166378350] fix metadata method on AuthenticationController (#429) [`#166378350`](https://www.pivotaltracker.com/story/show/166378350)

## v1.3.1

### Patch Changes

> 31 May 2019

- [#157122753] update azure-sb types definition, remove string casting [`#428`](https://github.com/pagopa/io-backend/pull/428)
- [#157122753] update azure-sb types definition, remove string casting (#428) [`#157122753`](https://www.pivotaltracker.com/story/show/157122753)

## v1.3.0

### Minor Changes

> 31 May 2019

- [#164984241] automatically update idp metadata [`#425`](https://github.com/pagopa/io-backend/pull/425)
- [#164984241] automatically update idp metadata (#425) [`#164984241`](https://www.pivotaltracker.com/story/show/164984241)

## v1.2.3

### Patch Changes

> 28 May 2019

- [#160895015] Obfuscate token in query params on logs [`#427`](https://github.com/pagopa/io-backend/pull/427)
- [#160895015] Obfuscate token in query params on logs (#427) [`#160895015`](https://www.pivotaltracker.com/story/show/160895015)

## v1.2.2

### Patch Changes

> 21 May 2019

- [#164984224] Use HTTP:Redirect Location for login and logout idp configuration [`#424`](https://github.com/pagopa/io-backend/pull/424)
- [#164984224] Use HTTP:Redirect Location for login and logout idp configuration (#424) [`#164984224`](https://www.pivotaltracker.com/story/show/164984224)

## v1.2.1

### Patch Changes

> 20 May 2019

- [#164984241] use Array instead NonEmptyArray for idp options [`#423`](https://github.com/pagopa/io-backend/pull/423)
- [#164984241] use Array instead NonEmptyArray for idp options (#423) [`#164984241`](https://www.pivotaltracker.com/story/show/164984241)

## v1.2.0

### Minor Changes

> 20 May 2019

- [#164984224] Download IDP metadata and configure SpidStrategy on startup [`#420`](https://github.com/pagopa/io-backend/pull/420)
- [#164984224] Download IDP metadata and configure SpidStrategy on startup (#420) [`#164984224`](https://www.pivotaltracker.com/story/show/164984224)
- Upgrades italia-tslint-rules to 1.1.3 [`01aeeb7`](https://github.com/pagopa/io-backend/commit/01aeeb7470acd38efb8d3858c93a3fedf27e13d1)

## v1.1.0

### Minor Changes

> 14 May 2019

- [#163190244] Adds ToS parameter to profile [`#418`](https://github.com/pagopa/io-backend/pull/418)
- [#163190244] Adds ToS parameter to profile (#418) [`#163190244`](https://www.pivotaltracker.com/story/show/163190244)

## v1.0.1

### Patch Changes

> 6 May 2019

- [#165630447] Enables routing PagoPA requests to Test PagoPA Proxy [`#416`](https://github.com/pagopa/io-backend/pull/416)
- [#165630447] Enables routing PagoPA requests to Test PagoPA Proxy (#416) [`#165630447`](https://www.pivotaltracker.com/story/show/165630447)

### v1.0.0

### Major Changes

> 3 May 2019

- MAJOR refactoring to use generated decoders [`#415`](https://github.com/pagopa/io-backend/pull/415)

## v1.0.0

### Major Changes

> 3 May 2019

- Fixes [`5af4862`](https://github.com/pagopa/io-backend/commit/5af486271b38916ec35a37e63f730824e6c2af1f)

## v1.0.0

### Major Changes

> 3 May 2019

- Fixes [`6e505df`](https://github.com/pagopa/io-backend/commit/6e505dfcd4a749f160849aa4e882dfe5aff6633d)
- Bumps version to v1.0.0-rc7 [`e37f731`](https://github.com/pagopa/io-backend/commit/e37f731c387b7defec90f2766e5bf1d8760898b5)

## v1.0.0

### Major Changes

> 3 May 2019

- Fixes [`cb81360`](https://github.com/pagopa/io-backend/commit/cb81360b98dc4bd504d2c5c135e637e233611892)
- Bumps version to v1.0.0-rc6 [skip ci] [`24ae63d`](https://github.com/pagopa/io-backend/commit/24ae63d0d5f96cbf320f112017a12b5c1ce64d38)

## v1.0.0

### Major Changes

> 3 May 2019

- Improves decoding errors [`a45d79f`](https://github.com/pagopa/io-backend/commit/a45d79fb3e30b135a6d4408ced1396b5184f8f91)
- Bumps version to v1.0.0-rc5 [`45232b8`](https://github.com/pagopa/io-backend/commit/45232b8e533948bfa8f5f2df1b9f27d9a1141baf)

## v1.0.0

### Major Changes

> 3 May 2019

- Removes paths mapping [`633a7d7`](https://github.com/pagopa/io-backend/commit/633a7d7f12bb95183ebf8f4a6df55546c8173f97)
- Bumps version to v1.0.0-rc4 [`88da3cb`](https://github.com/pagopa/io-backend/commit/88da3cb08b909ffe7a281ac928eec53ab9c309b3)

## v1.0.0

### Major Changes

> 3 May 2019

- Fixes import paths [`ebd9104`](https://github.com/pagopa/io-backend/commit/ebd9104ba36e9dab26272c929cb68b819b29e2ae)
- Bumps version to v1.0.0-rc3 [`93b050b`](https://github.com/pagopa/io-backend/commit/93b050be546da4be01514bda3f4d95dfe89f8f27)

## v1.0.0

### Major Changes

> 3 May 2019

- Bumps version to v1.0.0-rc2 [`16a0015`](https://github.com/pagopa/io-backend/commit/16a0015fcd2d24ff500097409c764fb58c0b1649)
- Fixes Dockerfile [`2bc110e`](https://github.com/pagopa/io-backend/commit/2bc110eae8ad2db0e44d0fe9bd2bcbf6e739f055)

## v1.0.0

### Major Changes

> 3 May 2019

- Refactoring the proxy logic to use generated decoders [`caacc1d`](https://github.com/pagopa/io-backend/commit/caacc1d01b4292f780505abd13d23bda85e248bc)
- WIP [`3145c01`](https://github.com/pagopa/io-backend/commit/3145c01d757c98d507ae1e98b730ada9dc2ed310)

## v0.5.4

### Patch Changes

> 16 April 2019

- Update API definitions to v0.59.0 [`#408`](https://github.com/pagopa/io-backend/pull/408)
- Adds CODEOWNERS [skip ci] [`6d732c2`](https://github.com/pagopa/io-backend/commit/6d732c2ee7bbebcfa670dbcee4f3a0ea7a934596)

## v0.5.3

### Patch Changes

> 29 March 2019

- Update spid-passport to v1.1.1 [`#401`](https://github.com/pagopa/io-backend/pull/401)

## v0.5.2

### Patch Changes

> 29 March 2019

- [#164981426] IPD cert as array [`#400`](https://github.com/pagopa/io-backend/pull/400)
- [#164981426] IPD cert as array (#400) [`#164981426`](https://www.pivotaltracker.com/story/show/164981426)

## v0.5.1

### Patch Changes

> 29 March 2019

- [#164981426] Updates infocert cert [`#164981426`](https://www.pivotaltracker.com/story/show/164981426)

## v0.5.0

### Minor Changes

> 28 March 2019

- Upgrades API specs to 0.58.0 [`#399`](https://github.com/pagopa/io-backend/pull/399)

## v0.4.3

### Patch Changes

> 20 March 2019

- [#164725697] Fixes Lapida ID URLs [`#395`](https://github.com/pagopa/io-backend/pull/395)
- [#164725697] Fixes Lapida ID URLs (#395) [`#164725697`](https://www.pivotaltracker.com/story/show/164725697)

## v0.4.2

### Patch Changes

> 20 March 2019

- [#164725697] Adds Lepida ID [`#394`](https://github.com/pagopa/io-backend/pull/394)
- [#164725697] Adds Lepida ID (#394) [`#164725697`](https://www.pivotaltracker.com/story/show/164725697)
- Updates yarn.lock [`a01ca17`](https://github.com/pagopa/io-backend/commit/a01ca17729dfc5f2238fba3d00b229643ec74b2e)
- Fixes wrong doc [`1009532`](https://github.com/pagopa/io-backend/commit/10095322995a7d3ff26c016908f5d3572e2bc3f4)

## v0.4.1

### Patch Changes

> 19 February 2019

## v0.4.0

### Minor Changes

> 19 February 2019

- [#161981230] bind error code to page url [`#375`](https://github.com/pagopa/io-backend/pull/375)
- [#161981230] bind error code to page url (#375) [`#161981230`](https://www.pivotaltracker.com/story/show/161981230)

## v0.3.4

### Patch Changes

> 23 January 2019

- log installation failures [`#372`](https://github.com/pagopa/io-backend/pull/372)

## v0.3.3

### Patch Changes

> 12 November 2018

- [#161861088] Update SPID cert for TIM id [`#371`](https://github.com/pagopa/io-backend/pull/371)
- [#161861088] Update SPID cert for TIM id (#371) [`#161861088`](https://www.pivotaltracker.com/story/show/161861088)

## v0.3.2

### Patch Changes

> 12 November 2018

- [#161877043] log raw spid response [`#370`](https://github.com/pagopa/io-backend/pull/370)
- [#161877043] log raw spid response (#370) [`#161877043`](https://www.pivotaltracker.com/story/show/161877043)
- Bump ts-jest from 23.10.1 to 23.10.4 (#362) [skip ci] [`d79505c`](https://github.com/pagopa/io-backend/commit/d79505ca0fa3b08d30282d8f643d59a4cf7dbc4b)
- Bump @types/jest from 23.3.2 to 23.3.3 (#361) [skip ci] [`38fa2b0`](https://github.com/pagopa/io-backend/commit/38fa2b09ef700c8f32825bb2bf4350f4c7d6eeb6)
- Bump io-ts-types from 0.3.13 to 0.3.14 (#360) [skip ci] [`ff3df0b`](https://github.com/pagopa/io-backend/commit/ff3df0b2172bfd5011b708cd954b393e093f4deb)

## v0.3.1

### Patch Changes

> 8 October 2018

- [#160088397] Set large and small icon name in the notification template [`#363`](https://github.com/pagopa/io-backend/pull/363)
- [#160088397] Set large and small icon name in the notification template (#363) [`#160088397`](https://www.pivotaltracker.com/story/show/160088397)

## v0.3.0

### Minor Changes

> 3 October 2018

- Fixes specs of notification API [`#358`](https://github.com/pagopa/io-backend/pull/358)

## v0.2.3

### Patch Changes

> 1 October 2018

- [#160413467] Fixes Android notification payload [`#357`](https://github.com/pagopa/io-backend/pull/357)
- [#160413467] Fixes Android notification payload (#357) [`#160413467`](https://www.pivotaltracker.com/story/show/160413467)
- Bump validator from 10.7.1 to 10.8.0 (#356) [skip ci] [`44f44c3`](https://github.com/pagopa/io-backend/commit/44f44c33773e1771b7c9908e2a94c885fe4bc08b)
- Bump typestrict from 1.0.0 to 1.0.1 (#354) [skip ci] [`1683f6d`](https://github.com/pagopa/io-backend/commit/1683f6d78b28fd83d60e5cfaf57dd6e83ccee1a9)
- Bump io-ts-types from 0.3.11 to 0.3.13 (#340) [skip ci] [`cfc28e1`](https://github.com/pagopa/io-backend/commit/cfc28e1d28fa016453cc139e4060987b933016d6)

## v0.2.2

### Patch Changes

> 28 September 2018

- Update italia-pagopa-proxy specs to v0.8.6 [`#350`](https://github.com/pagopa/io-backend/pull/350)

## v0.2.1

### Patch Changes

> 26 September 2018

- Aligns specs to pagopa-proxy 0.8.2 [`#349`](https://github.com/pagopa/io-backend/pull/349)

## v0.2.0

### Minor Changes

> 26 September 2018

- Updates pagopa-proxy specs to 0.8.0 [`#348`](https://github.com/pagopa/io-backend/pull/348)

## v0.1.1

### Patch Changes

> 26 September 2018

- Aligning code to specs with request types [`#347`](https://github.com/pagopa/io-backend/pull/347)
- Bump lolex from 2.7.4 to 2.7.5 [`#342`](https://github.com/pagopa/io-backend/pull/342)
- Bump ts-jest from 23.1.4 to 23.10.1 [`#341`](https://github.com/pagopa/io-backend/pull/341)
- Bump danger from 4.0.1 to 4.0.2 [`#343`](https://github.com/pagopa/io-backend/pull/343)
- Bump prettier from 1.14.2 to 1.14.3 [`#344`](https://github.com/pagopa/io-backend/pull/344)
- Bump italia-ts-commons from 2.12.3 to 2.14.0 [`#346`](https://github.com/pagopa/io-backend/pull/346)

## v0.1.0

### Minor Changes

> 24 September 2018

- [#160710078] Parse ProblemJson from pagopa proxy and forward 400 errors to the app [`#339`](https://github.com/pagopa/io-backend/pull/339)
- [#160710078] Parse ProblemJson from pagopa proxy and forward 400 errors to the app (#339) [`#160710078`](https://www.pivotaltracker.com/story/show/160710078)

## v0.0.60

### Patch Changes

> 22 September 2018

- [#160704826] fix rest api calls [`#338`](https://github.com/pagopa/io-backend/pull/338)
- [#160704826] fix rest api calls (#338) [`#160704826`](https://www.pivotaltracker.com/story/show/160704826)

## v0.0.59

### Patch Changes

> 20 September 2018

- [#160670643] Fixes parsing of API response for GetMessage [`#337`](https://github.com/pagopa/io-backend/pull/337)
- [#160670643] Fixes parsing of API response for GetMessage (#337) [`#160670643`](https://www.pivotaltracker.com/story/show/160670643)

## v0.0.58

### Patch Changes

> 20 September 2018

- [#160659288] fix installationID format [`#336`](https://github.com/pagopa/io-backend/pull/336)
- [#160659288] fix installationID format (#336) [`#160659288`](https://www.pivotaltracker.com/story/show/160659288)

## v0.0.57

### Patch Changes

> 20 September 2018

- [#157768307] Replaces autorest with fetch and autogenerated models [`#292`](https://github.com/pagopa/io-backend/pull/292)
- [#157768307] Replaces autorest with fetch and autogenerated models (#292) [`#157768307`](https://www.pivotaltracker.com/story/show/157768307)
- [#158907283] Remove latest references to the old spid-testenv-identityserver [`#158907283`](https://www.pivotaltracker.com/story/show/158907283)
- [#160420040] Fix simple Redis client creation [`#160420040`](https://www.pivotaltracker.com/story/show/160420040)
- Bump jest from 23.5.0 to 23.6.0 (#334) [skip ci] [`3f5c126`](https://github.com/pagopa/io-backend/commit/3f5c126d0d5ced6128a35d5fc0c4053949d71a3f)
- Bump danger from 3.9.0 to 4.0.1 (#332) [skip ci] [`4c784a3`](https://github.com/pagopa/io-backend/commit/4c784a3aed84088672cbc4547e7ea093d4ffcf26)
- Bump morgan from 1.9.0 to 1.9.1 (#333) [skip ci] [`9c82fc8`](https://github.com/pagopa/io-backend/commit/9c82fc81d919214196eda7c8a5ef8b661764edbd)

## v0.0.56

### Patch Changes

> 11 September 2018

- [#158907283] Use the same certificate as in test. Bump to version 0.0.56 [`#158907283`](https://www.pivotaltracker.com/story/show/158907283)

## v0.0.55

### Patch Changes

> 11 September 2018

- [#158907283] Use the same issuer as in production [`#158907283`](https://www.pivotaltracker.com/story/show/158907283)
- [#158907283] Replace the old spid-testenv-identityserver with the new spid-testenv2 [`#158907283`](https://www.pivotaltracker.com/story/show/158907283)

## v0.0.54

### Patch Changes

> 10 September 2018

- Return profile fields that are either from a temporary SPID profile or from an initialized API profile [`#324`](https://github.com/pagopa/io-backend/pull/324)
- Bump supertest from 3.1.0 to 3.3.0 (#320) [skip ci] [`b175607`](https://github.com/pagopa/io-backend/commit/b175607e35f0263f181602a855ef805a05002dcb)
- Bump italia-utils from 3.12.0 to 3.13.0 (#318) [skip ci] [`f878073`](https://github.com/pagopa/io-backend/commit/f87807342bbc8e1759717020c41cedc01c4c322b)
- Bump danger from 3.8.9 to 3.9.0 (#315) [skip ci] [`258ab5b`](https://github.com/pagopa/io-backend/commit/258ab5b24aaab778c7140186b7d0b5813b2ec421)

## v0.0.53

### Patch Changes

> 6 September 2018

- Updates pagopa proxy specs to 0.5.12 [`#313`](https://github.com/pagopa/io-backend/pull/313)
- [#159851430] Markdown and Subject in a MessageWithContent need to be required [`#290`](https://github.com/pagopa/io-backend/pull/290)
- Bump typescript from 2.9.2 to 3.0.3 [`#309`](https://github.com/pagopa/io-backend/pull/309)
- [#160014945] Make sessionIndex an optional field in SpidUser and User [`#305`](https://github.com/pagopa/io-backend/pull/305)
- Bump fp-ts from 1.7.1 to 1.8.0 [`#301`](https://github.com/pagopa/io-backend/pull/301)
- [#159851430] Markdown and Subject in a MessageWithContent need to be required (#290) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430) [`#159851430`](https://www.pivotaltracker.com/story/show/159851430)
- [#160014945] Make sessionIndex an optional field in SpidUser and User (#305) [`#160014945`](https://www.pivotaltracker.com/story/show/160014945) [`#160014945`](https://www.pivotaltracker.com/story/show/160014945) [`#160014945`](https://www.pivotaltracker.com/story/show/160014945) [`#160014945`](https://www.pivotaltracker.com/story/show/160014945) [`#160014945`](https://www.pivotaltracker.com/story/show/160014945)
- Bump swagger-parser from 5.0.1 to 5.0.5 (#295) [skip ci] [`a97b636`](https://github.com/pagopa/io-backend/commit/a97b63612d89d5acecbc821668b10babbaffb875)
- Bump danger from 3.8.0 to 3.8.9 (#312) [skip ci] [`521f709`](https://github.com/pagopa/io-backend/commit/521f709f2839202731797cd3abe6a2e0a354b76c)
- Bump ts-jest from 23.1.3 to 23.1.4 (#306) [skip ci] [`f7b65c8`](https://github.com/pagopa/io-backend/commit/f7b65c8973ff97a553ed3325bd9825f6d77d4b67)

## v0.0.52

### Patch Changes

> 30 August 2018

- [#160014945] makes sessionIndex in SPID profile as optional [`#304`](https://github.com/pagopa/io-backend/pull/304)
- [#160014945] makes sessionIndex in SPID profile as optional (#304) [`#160014945`](https://www.pivotaltracker.com/story/show/160014945)

## v0.0.51

### Patch Changes

> 28 August 2018

- [#160014945] Remove SessionIndex from User and other optional fields [`#303`](https://github.com/pagopa/io-backend/pull/303)
- [#160014945] Remove SessionIndex from User and other optional fields (#303) [`#160014945`](https://www.pivotaltracker.com/story/show/160014945)

## v0.0.50

### Patch Changes

> 24 August 2018

- Add more logs to AuthenticationController. Bump to version 0.0.50 [`629f46f`](https://github.com/pagopa/io-backend/commit/629f46ff1c2cec76402dc2a5a1274401b79e896a)

## v0.0.49

### Patch Changes

> 24 August 2018

- [#159820125] Fix profile upsert specs [`#159820125`](https://www.pivotaltracker.com/story/show/159820125)
- [#159802090] Fix version Type [`#159802090`](https://www.pivotaltracker.com/story/show/159802090)
- Bump jest from 23.4.2 to 23.5.0 [`9206734`](https://github.com/pagopa/io-backend/commit/9206734cf600e588e19ad3a1226a96ce21f55ec8)
- Bump ts-jest from 23.0.1 to 23.1.3 [`3b97388`](https://github.com/pagopa/io-backend/commit/3b9738896bfdf92e1f7e6b2d2d22cf5146cbebcc)
- Bump ts-node from 7.0.0 to 7.0.1 [`6b01bd7`](https://github.com/pagopa/io-backend/commit/6b01bd737a62a0d2fc295c9102c2532a5414033f)

## v0.0.48

### Patch Changes

> 8 August 2018

- Fix and execute prettify command for WIN and BASH [`#278`](https://github.com/pagopa/io-backend/pull/278)
- [#159519359] Remove conn retry on error 500 + Add a whitelist for errors to forward [`#277`](https://github.com/pagopa/io-backend/pull/277)
- [#159519359] Remove conn retry on error 500 + Add a whitelist for errors to forward (#277) [`#159519359`](https://www.pivotaltracker.com/story/show/159519359)
- Bump prettier from 1.13.7 to 1.14.0 (#268) [skip ci] [`3599154`](https://github.com/pagopa/io-backend/commit/35991541ab97adb8e5ce0cfe8ac5f4fbd9fea2ac)

## v0.0.47

### Patch Changes

> 7 August 2018

- Updates pagopa proxy specs to 0.5.5 (#276) [skip ci] [`3e7d092`](https://github.com/pagopa/io-backend/commit/3e7d0929aa03250add007acd65c769cff43dea65)

## v0.0.46

### Patch Changes

> 3 August 2018

- Create only one redis client per node [`#274`](https://github.com/pagopa/io-backend/pull/274)

## v0.0.45

### Patch Changes

> 2 August 2018

- Upgrades pagopa proxy specs to 0.5.4 [`#273`](https://github.com/pagopa/io-backend/pull/273)

## v0.0.44

### Patch Changes

> 1 August 2018

- fix: configure pagopa endpoint [`#272`](https://github.com/pagopa/io-backend/pull/272)

## v0.0.43

### Patch Changes

> 31 July 2018

- chore: add blockedInboxOrChannels to profile [`#271`](https://github.com/pagopa/io-backend/pull/271)
- Update package.json [`4a3e617`](https://github.com/pagopa/io-backend/commit/4a3e617003c90ae004b0fea7f69fc13f10532bc6)

## v0.0.42

### Patch Changes

> 30 July 2018

- [#158589222] Request services list to opt out [`#227`](https://github.com/pagopa/io-backend/pull/227)
- [#158589222] Request services list to opt out (#227) [`#158589222`](https://www.pivotaltracker.com/story/show/158589222)
- Bump helmet from 3.12.1 to 3.13.0 (#247) [skip ci] [`8a26374`](https://github.com/pagopa/io-backend/commit/8a2637455e1d9901a4def1063e75e527e123565b)
- Bump tslint from 5.10.0 to 5.11.0 (#250) [skip ci] [`1128f69`](https://github.com/pagopa/io-backend/commit/1128f69d786781135c44fa5f03c87b12435741df)
- Bump nodemon from 1.18.2 to 1.18.3 (#248) [skip ci] [`3660191`](https://github.com/pagopa/io-backend/commit/3660191c4792067a39e93004dba3cf63db58afce)

## v0.0.41

### Patch Changes

> 26 July 2018

- [#159265784] add mobile phone to user's attributes [`#262`](https://github.com/pagopa/io-backend/pull/262)
- [#159265784] add mobile phone to user's attributes (#262) [`#159265784`](https://www.pivotaltracker.com/story/show/159265784)
- Update package.json [`f14e805`](https://github.com/pagopa/io-backend/commit/f14e8050c07fcf0b860a85d348cb1bf94be7b5e3)

## v0.0.40

### Patch Changes

> 25 July 2018

- display user decoding errors [`#261`](https://github.com/pagopa/io-backend/pull/261)
- Update package.json [`c7ee967`](https://github.com/pagopa/io-backend/commit/c7ee967e470e04dbe19bf8e67fd7ebfb33b72aa9)

## v0.0.39

### Patch Changes

> 25 July 2018

- removed extra logging [`#260`](https://github.com/pagopa/io-backend/pull/260)
- [#159195406] add SPID Italia and IntesaId providers [`#259`](https://github.com/pagopa/io-backend/pull/259)
- [#159195406] add SPID Italia and IntesaId providers (#259) [`#159195406`](https://www.pivotaltracker.com/story/show/159195406)

## v0.0.38

### Patch Changes

> 24 July 2018

- update spid-passport [`#258`](https://github.com/pagopa/io-backend/pull/258)

## v0.0.37

### Patch Changes

> 24 July 2018

- Update package.json [`f2ffec7`](https://github.com/pagopa/io-backend/commit/f2ffec7fbe89a10c79dbbe4731c15481bb74a1dd)
- Create .gitkeep [`26a233c`](https://github.com/pagopa/io-backend/commit/26a233cfb4c77d58cf4698115a38acf28a404edf)

## v0.0.36

### Patch Changes

> 24 July 2018

- fix: update spid passport [`#257`](https://github.com/pagopa/io-backend/pull/257)
- [#159266512] fix: SPID authContext [`#256`](https://github.com/pagopa/io-backend/pull/256)
- Decode and log the SAML XML response [`#242`](https://github.com/pagopa/io-backend/pull/242)
- [#159196621] fix: session duration to 30 days [`#254`](https://github.com/pagopa/io-backend/pull/254)
- [#157589713] The app does not need the deep_link attribute in the push notification [`#246`](https://github.com/pagopa/io-backend/pull/246)
- [#157589713] define and implement text and format of a push notification message [`#229`](https://github.com/pagopa/io-backend/pull/229)
- Fixed reference to pagopa proxy specs (to 0.3.0) [`#245`](https://github.com/pagopa/io-backend/pull/245)
- Bump danger from 3.7.19 to 3.7.20 [`#233`](https://github.com/pagopa/io-backend/pull/233)
- [#157245744] Add endpoints for PagoPA proxy [`#191`](https://github.com/pagopa/io-backend/pull/191)
- [#159266512] fix: SPID authContext (#256) [`#159266512`](https://www.pivotaltracker.com/story/show/159266512)
- [#159196621] fix: session duration to 30 days (#254) [`#159196621`](https://www.pivotaltracker.com/story/show/159196621)
- [#157589713] The app does not need the deep_link attribute in the push notification (#246) [`#157589713`](https://www.pivotaltracker.com/story/show/157589713)
- [#157589713] define and implement text and format of a push notification message (#229) [`#157589713`](https://www.pivotaltracker.com/story/show/157589713) [`#157589713`](https://www.pivotaltracker.com/story/show/157589713) [`#157589713`](https://www.pivotaltracker.com/story/show/157589713) [`#155934635`](https://www.pivotaltracker.com/story/show/155934635) [`#157589713`](https://www.pivotaltracker.com/story/show/157589713)
- [#157245744] Add endpoints for PagoPA proxy (#191) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744) [`#157245744`](https://www.pivotaltracker.com/story/show/157245744)
- Bump @types/lolex from 2.1.2 to 2.1.3 (#232) [skip ci] [`43b3a00`](https://github.com/pagopa/io-backend/commit/43b3a0000afd1837be3f625b4c09e1819515fff4)
- Bump nodemon from 1.17.5 to 1.18.2 (#236) [skip ci] [`2f39ba0`](https://github.com/pagopa/io-backend/commit/2f39ba0a09aa372f3e4842360d1750cc852b16e2)
- Bump @types/supertest from 2.0.4 to 2.0.5 (#240) [skip ci] [`27b5bcc`](https://github.com/pagopa/io-backend/commit/27b5bcc2291d63f96c143534ab2d4bfadffacf0e)

## v0.0.35

### Patch Changes

> 17 July 2018

- Enable custom acceptedClockSkewMs using an environment variable [`#241`](https://github.com/pagopa/io-backend/pull/241)
- Update package.json [`bc06017`](https://github.com/pagopa/io-backend/commit/bc060177cd2149d6d854c543e4ff51bdb1f2b10d)

## v0.0.34

### Patch Changes

> 16 July 2018

- Bump request-ip from 2.0.2 to 2.1.1 [`#239`](https://github.com/pagopa/io-backend/pull/239)
- Bump italia-utils from 3.11.2 to 3.12.0 [`#234`](https://github.com/pagopa/io-backend/pull/234)
- Bump io-ts from 1.1.5 to 1.2.1 [`#237`](https://github.com/pagopa/io-backend/pull/237)
- [#159031255] Add due_date to message details [`#230`](https://github.com/pagopa/io-backend/pull/230)
- [#159031255] Add due_date to message details (#230) [`#159031255`](https://www.pivotaltracker.com/story/show/159031255)

## v0.0.33

### Patch Changes

> 13 July 2018

- [#159038859] Signs SPID/SAML requests with sha256 [`#231`](https://github.com/pagopa/io-backend/pull/231)
- [#159038859] Signs SPID/SAML requests with sha256 (#231) [`#159038859`](https://www.pivotaltracker.com/story/show/159038859)

## v0.0.32

### Patch Changes

> 12 July 2018

- [#158998658] Return 200 on /logout [`#158998658`](https://www.pivotaltracker.com/story/show/158998658)
- Bump to version 0.0.32 [`2e068df`](https://github.com/pagopa/io-backend/commit/2e068df9b016fa054e5ab0c50e121c012cdc13ed)

## v0.0.31

### Patch Changes

> 10 July 2018

- Add the logout path to the bearerTokenStrategy [`#226`](https://github.com/pagopa/io-backend/pull/226)

## v0.0.30

### Patch Changes

> 10 July 2018

- [#158909119] Fix Payment data in messages [`#158909119`](https://www.pivotaltracker.com/story/show/158909119)
- Bump ts-jest from 22.4.6 to 23.0.0 (#206) [skip ci] [`5917eb8`](https://github.com/pagopa/io-backend/commit/5917eb80110afe9b185a260612ac22fe7e8304bb)
- Bump jest from 23.2.0 to 23.3.0 (#222) [skip ci] [`e5d4ac0`](https://github.com/pagopa/io-backend/commit/e5d4ac0b3e8b7bcd17a7e40769082f9cf18fe3c9)
- Enables tslint-language-service plugin (#224) [skip ci] [`e40739c`](https://github.com/pagopa/io-backend/commit/e40739c637a5c4bdc3f087ceeaa6cb8d0004dd54)

## v0.0.29

### Patch Changes

> 7 July 2018

- Removes info/uptime and makes /ping available in http [`#217`](https://github.com/pagopa/io-backend/pull/217)
- [#158868099] Convert upsert fields to the format expected by autorest [`#158868099`](https://www.pivotaltracker.com/story/show/158868099)

## v0.0.28

### Patch Changes

> 6 July 2018

- Fixes broken docker build [`#215`](https://github.com/pagopa/io-backend/pull/215)
- Updates instructions to generate SPID certs [`#214`](https://github.com/pagopa/io-backend/pull/214)

## v0.0.27

### Patch Changes

> 6 July 2018

- [#158816228] Provides a public /info endpoint [`#213`](https://github.com/pagopa/io-backend/pull/213)
- [#158816228] Provides a public /info endpoint (#213) [`#158816228`](https://www.pivotaltracker.com/story/show/158816228)

## v0.0.26

### Patch Changes

> 5 July 2018

- [#158832766] Fix profile upsert specs [`#158832766`](https://www.pivotaltracker.com/story/show/158832766)
- [#157930299] Update model messaggio with payment metadata [`#157930299`](https://www.pivotaltracker.com/story/show/157930299)
- [#158521318] Split generate proxy api models command [`#158521318`](https://www.pivotaltracker.com/story/show/158521318)
- Push tags after npm version [`7ce2976`](https://github.com/pagopa/io-backend/commit/7ce2976545f54c7d861de6a506e97f0eaa4b47a6)

## v0.0.25

### Patch Changes

> 4 July 2018

- [#158818736] Log the xml assertion [`#158818736`](https://www.pivotaltracker.com/story/show/158818736)

## v0.0.24

### Patch Changes

> 4 July 2018

- [#158521335] Replace custom implementation of toExpressHandler to italia-ts-commons one in app.ts [`#208`](https://github.com/pagopa/io-backend/pull/208)
- Bump jest from 23.1.0 to 23.2.0 [`#203`](https://github.com/pagopa/io-backend/pull/203)
- Bump prettier from 1.13.5 to 1.13.7 [`#202`](https://github.com/pagopa/io-backend/pull/202)
- Bump danger from 3.7.18 to 3.7.19 [`#205`](https://github.com/pagopa/io-backend/pull/205)
- Add license scan report and status [`#207`](https://github.com/pagopa/io-backend/pull/207)
- [#158521335] Replace custom implementation of toExpressHandler to italia-ts-commons one in app.ts (#208) [`#158521335`](https://www.pivotaltracker.com/story/show/158521335)
- Add logs to SPID authentication [`830b707`](https://github.com/pagopa/io-backend/commit/830b7072df2a7525003e8545a632d1bf7c72a39c)
- Update LICENSE [`621e151`](https://github.com/pagopa/io-backend/commit/621e151e97f430bd137a142503d380cc334964a1)
- Update LICENSE [`b0e2833`](https://github.com/pagopa/io-backend/commit/b0e2833cfd418322a96b306f280eb7d9b7f8ce5e)

## v0.0.23

### Patch Changes

> 26 June 2018

- Imports custom rules from italia-tslint-rules [`#189`](https://github.com/pagopa/io-backend/pull/189)
- [#158422238] Use Redis on Docker in dev environment [`#158422238`](https://www.pivotaltracker.com/story/show/158422238)
- [#157719534] Add a new endpoint that returns the user email [`#157719534`](https://www.pivotaltracker.com/story/show/157719534)
- Bump winston from 2.4.2 to 3.0.0 [`568b1f8`](https://github.com/pagopa/io-backend/commit/568b1f8bf05a04af213abe44ce85f61283440473)
- Update winston [`e8fe443`](https://github.com/pagopa/io-backend/commit/e8fe4439f9e74a531b4e7d90a62bda23331dc894)
- Bump swagger-cli from 2.0.0 to 2.1.0 [`2ec8537`](https://github.com/pagopa/io-backend/commit/2ec8537fa228144fe215dfc164ae4abb6390dc33)

## v0.0.22

### Patch Changes

> 19 June 2018

- [#158064173] Switched response of notification service from string to JSON object [`#174`](https://github.com/pagopa/io-backend/pull/174)
- Bump @types/jest from 23.0.0 to 23.1.0 [`#175`](https://github.com/pagopa/io-backend/pull/175)
- Bump danger from 3.7.16 to 3.7.18 [`#176`](https://github.com/pagopa/io-backend/pull/176)
- Bump tslint-immutable from 4.5.4 to 4.6.0 [`#177`](https://github.com/pagopa/io-backend/pull/177)
- Bump ts-node from 6.1.0 to 6.1.1 [`#179`](https://github.com/pagopa/io-backend/pull/179)
- Bump prettier from 1.13.2 to 1.13.5 [`#183`](https://github.com/pagopa/io-backend/pull/183)
- Bump italia-ts-commons from 2.0.1 to 2.1.0 [`#185`](https://github.com/pagopa/io-backend/pull/185)
- Bump validator from 10.2.0 to 10.3.0 [`#157`](https://github.com/pagopa/io-backend/pull/157)
- [#158283419] Remove the refresh logic and use Redis to expire sessions [`#158283419`](https://www.pivotaltracker.com/story/show/158283419)
- [#158064201] replace "SenderMetadata" to its snake_case equivalent [`#158064201`](https://www.pivotaltracker.com/story/show/158064201)
- [#158110992] Insert SPID certificates generation step in README.md [`#158110992`](https://www.pivotaltracker.com/story/show/158110992)
- [#158064173] Switched response of notification service from string to JSON object (#174) [`#158064173`](https://www.pivotaltracker.com/story/show/158064173)
- [#158320079] Fix error reporting in IDP import script [`#158320079`](https://www.pivotaltracker.com/story/show/158320079)
- [#158142427] Return the wallet token in /session endpoint [`#158142427`](https://www.pivotaltracker.com/story/show/158142427)
- [#158149710] Run the proxy on HTTPS in dev environment [`#158149710`](https://www.pivotaltracker.com/story/show/158149710)
- Bump swagger-parser from 4.1.0 to 5.0.0 [`7145a3c`](https://github.com/pagopa/io-backend/commit/7145a3cdcdc94f446ede1ae76f7052891bb352f6)
- Bump italia-utils from 3.6.1 to 3.8.1 [`3f8a972`](https://github.com/pagopa/io-backend/commit/3f8a97275f64dff5a8fa14801f50f9c1926684a4)
- Bump swagger-cli from 1.0.2 to 2.0.0 [`5453cac`](https://github.com/pagopa/io-backend/commit/5453cacd2b58a455199cf3dc4ae019645d3f73a8)

## v0.0.21

### Patch Changes

> 4 June 2018

- Bump jest from 23.0.1 to 23.1.0 [`#152`](https://github.com/pagopa/io-backend/pull/152)
- Bump danger from 3.7.14 to 3.7.15 [`#156`](https://github.com/pagopa/io-backend/pull/156)
- Bump awilix from 3.0.7 to 3.0.8 [`#132`](https://github.com/pagopa/io-backend/pull/132)
- Bump prettier from 1.12.1 to 1.13.2 [`#143`](https://github.com/pagopa/io-backend/pull/143)
- Bump fp-ts from 1.3.0 to 1.6.1 [`#142`](https://github.com/pagopa/io-backend/pull/142)
- Bump italia-ts-commons from 1.12.0 to 1.14.0 [`#133`](https://github.com/pagopa/io-backend/pull/133)
- Bump body-parser from 1.18.2 to 1.18.3 [`#137`](https://github.com/pagopa/io-backend/pull/137)
- Bump danger-plugin-digitalcitizenship from 0.2.0 to 0.3.1 [`#138`](https://github.com/pagopa/io-backend/pull/138)
- Bump tslint-config-prettier from 1.12.0 to 1.13.0 [`#139`](https://github.com/pagopa/io-backend/pull/139)
- Bump jest from 22.4.3 to 23.0.1 [`#140`](https://github.com/pagopa/io-backend/pull/140)
- [#157431497] Backend is deployed on more than one instance [`#157431497`](https://www.pivotaltracker.com/story/show/157431497)
- [#157969241] Add session endpoint to swagger specs [`#157969241`](https://www.pivotaltracker.com/story/show/157969241)
- Bump @types/superagent from 3.5.8 to 3.8.0 [`1652078`](https://github.com/pagopa/io-backend/commit/1652078cdff4a730fb7e7fd39675ea005ea6389a)
- Bump lolex from 2.6.0 to 2.7.0 [`65203aa`](https://github.com/pagopa/io-backend/commit/65203aa5ad5cba856c8a960b6d7f82cdf6a513e6)
- Bump to version 0.0.21 [`27267b4`](https://github.com/pagopa/io-backend/commit/27267b4d42bc6189b8bcbe5220db65ebcfb90a70)

## v0.0.20

### Patch Changes

> 25 May 2018

- [#157539460] Fix api specs [`#157539460`](https://www.pivotaltracker.com/story/show/157539460)
- Update dependencies [`7331384`](https://github.com/pagopa/io-backend/commit/73313849dd24145039f7a818441d1a3bf39cc82a)
- Copy api_proxy.yaml and api_notifications.yaml to the Docker image [`a62d065`](https://github.com/pagopa/io-backend/commit/a62d065e0658210e2b58bfaef978649662125b56)

## v0.0.19

### Patch Changes

> 25 May 2018

- Bump to version 0.0.19 [`#129`](https://github.com/pagopa/io-backend/pull/129)
- Removes example certs and updates docs [`#125`](https://github.com/pagopa/io-backend/pull/125)
- [#157838808] Replace hardcoded SP certificate with the generated one when registering the SP to the test IDP [`#157838808`](https://www.pivotaltracker.com/story/show/157838808)
- [#157834776] Proxy the created_at value [`#157834776`](https://www.pivotaltracker.com/story/show/157834776)
- Run danger only if DANGER_GITHUB_API_TOKEN is set [`8d35762`](https://github.com/pagopa/io-backend/commit/8d35762212fe0206750230b73d802d6c55ee42fb)

## v0.0.18

### Patch Changes

> 21 May 2018

- [#157123071] Copy api.yml file to Docker image in Dockerfile [`#157123071`](https://www.pivotaltracker.com/story/show/157123071)
- [#157123071] Generate api typescript models [`#157123071`](https://www.pivotaltracker.com/story/show/157123071)
- Fix autorest typescript extension to a know version [`e5e1804`](https://github.com/pagopa/io-backend/commit/e5e18046670f979f91b67717ff9713f4417b6f55)

## v0.0.17

### Patch Changes

> 9 May 2018

- Bump to version 0.0.17 [`#109`](https://github.com/pagopa/io-backend/pull/109)
- [#157391229] Fixes API specs [`#108`](https://github.com/pagopa/io-backend/pull/108)
- Bump ts-node from 5.0.1 to 6.0.0 [`#85`](https://github.com/pagopa/io-backend/pull/85)
- [#156986329,#156977340] adds italia-ts-commons and removes unneeded code [`#83`](https://github.com/pagopa/io-backend/pull/83)
- Bump winston from 2.4.1 to 2.4.2 [`#86`](https://github.com/pagopa/io-backend/pull/86)
- Bump typestrict from 0.0.7 to 0.0.8 [`#84`](https://github.com/pagopa/io-backend/pull/84)
- Bump @types/passport from 0.4.3 to 0.4.5 [`#78`](https://github.com/pagopa/io-backend/pull/78)
- Bump helmet from 3.11.0 to 3.12.0 [`#77`](https://github.com/pagopa/io-backend/pull/77)
- Bump supertest from 2.0.1 to 3.0.0 [`#76`](https://github.com/pagopa/io-backend/pull/76)
- Bump jest from 22.4.2 to 22.4.3 [`#75`](https://github.com/pagopa/io-backend/pull/75)
- Bump @types/lolex from 2.1.1 to 2.1.2 [`#72`](https://github.com/pagopa/io-backend/pull/72)
- Bump ms-rest-js from 0.3.0 to 0.3.1 [`#71`](https://github.com/pagopa/io-backend/pull/71)
- Bump nodemon from 1.17.2 to 1.17.3 [`#74`](https://github.com/pagopa/io-backend/pull/74)
- Bump tslint-config-prettier from 1.10.0 to 1.12.0 [`#79`](https://github.com/pagopa/io-backend/pull/79)
- Bump prettier from 1.11.1 to 1.12.1 [`#70`](https://github.com/pagopa/io-backend/pull/70)
- [#156017209] Add session endpoint [`#59`](https://github.com/pagopa/io-backend/pull/59)
- [#156121070] Add logging when errors occur [`#58`](https://github.com/pagopa/io-backend/pull/58)
- [#156121044] Align async style in services [`#57`](https://github.com/pagopa/io-backend/pull/57)
- TSlint: enables linting in CI and adds no-import-side-effects rule [`#51`](https://github.com/pagopa/io-backend/pull/51)
- [#155911635] Add sonar ts [`#52`](https://github.com/pagopa/io-backend/pull/52)
- [#157391229] Fixes API specs (#108) [`#157391229`](https://www.pivotaltracker.com/story/show/157391229) [`#157391229`](https://www.pivotaltracker.com/story/show/157391229) [`#157391229`](https://www.pivotaltracker.com/story/show/157391229)
- [#157387922] Fix typing [`#157387922`](https://www.pivotaltracker.com/story/show/157387922)
- [#155181485] Post notification to NH [`#155181485`](https://www.pivotaltracker.com/story/show/155181485)
- [#155934142] Add device to Azure Notification Hub [`#155934142`](https://www.pivotaltracker.com/story/show/155934142)
- [#155934419] Add notification endpoint [`#155934419`](https://www.pivotaltracker.com/story/show/155934419)
- [#155934507] Pass the isWebhookEnabled preference from app to API backend (and vice versa) [`#155934507`](https://www.pivotaltracker.com/story/show/155934507)
- [#156463232] Return spid level in session [`#156463232`](https://www.pivotaltracker.com/story/show/156463232)
- [#156395849] Remove strict validation for API responses [`#156395849`](https://www.pivotaltracker.com/story/show/156395849)
- [#156568809] Autogenerate the api client [`#156568809`](https://www.pivotaltracker.com/story/show/156568809)
- [#155902063] Update to new version of spid-passport [`#155902063`](https://www.pivotaltracker.com/story/show/155902063)
- [#156343142] Fix Redis version in docker-compose [`#156343142`](https://www.pivotaltracker.com/story/show/156343142)
- [#156017209] Add session endpoint (#59) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209) [`#156017209`](https://www.pivotaltracker.com/story/show/156017209)
- [#153397207] Unit test [`#153397207`](https://www.pivotaltracker.com/story/show/153397207)
- [#156121070] Add logging when errors occur (#58) [`#156121070`](https://www.pivotaltracker.com/story/show/156121070) [`#156121070`](https://www.pivotaltracker.com/story/show/156121070) [`#156121070`](https://www.pivotaltracker.com/story/show/156121070)
- [#156121044] Align async style in services (#57) [`#156121044`](https://www.pivotaltracker.com/story/show/156121044)
- [#155911635] Add sonar ts (#52) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635) [`#155911635`](https://www.pivotaltracker.com/story/show/155911635)
- Refresh yarn.lock [`3e899d0`](https://github.com/pagopa/io-backend/commit/3e899d0ff743f0627f956af8e3f5fc28fb86d7c8)
- Update dependencies [`6c7ca58`](https://github.com/pagopa/io-backend/commit/6c7ca58ac652d2e3f166bea2224d0d86664bda7d)
- Add step to documentation to generate the autorest api client [`19c8976`](https://github.com/pagopa/io-backend/commit/19c89763695bee16f5838ba1e850a33693cae274)

## v0.0.15

### Patch Changes

> 19 March 2018

- [#156090306] Bump to version 0.0.15 [`#156090306`](https://www.pivotaltracker.com/story/show/156090306)

## v0.0.14

### Patch Changes

> 19 March 2018

- [#156090306] Bump to version 0.0.14 [`#156090306`](https://www.pivotaltracker.com/story/show/156090306)

## v0.0.13

### Patch Changes

> 19 March 2018

- [#156090306] remove international prefix [`#56`](https://github.com/pagopa/io-backend/pull/56)
- [#156090306] remove international prefix (#56) [`#156090306`](https://www.pivotaltracker.com/story/show/156090306) [`#156090306`](https://www.pivotaltracker.com/story/show/156090306) [`#156090306`](https://www.pivotaltracker.com/story/show/156090306)

## v0.0.12

### Patch Changes

> 19 March 2018

- Fix namirial endpoint. Bump to version 0.0.12 [`#55`](https://github.com/pagopa/io-backend/pull/55)

## v0.0.11

### Patch Changes

> 15 March 2018

- Fix poste endpoint [`#54`](https://github.com/pagopa/io-backend/pull/54)

## v0.0.10

### Patch Changes

> 15 March 2018

- Fix poste endpoint. Bump to version 0.0.10 [`#53`](https://github.com/pagopa/io-backend/pull/53)

## v0.0.9

### Patch Changes

> 14 March 2018

- [#155973550] attribute consuming service index from environment [`#155973550`](https://www.pivotaltracker.com/story/show/155973550)
- Bumps version to 0.0.9 [`5c0f670`](https://github.com/pagopa/io-backend/commit/5c0f670ec5d46d04dc4fcd9ecdcd66fec65d0a63)

## v0.0.8

### Patch Changes

> 14 March 2018

- Update spid-passport to the latest version. Bump to version 0.0.8 [`#48`](https://github.com/pagopa/io-backend/pull/48)

## v0.0.7

### Patch Changes

> 14 March 2018

- Update spid-passport to the latest version. Bump to version 0.0.7 [`#47`](https://github.com/pagopa/io-backend/pull/47)

## v0.0.6

### Patch Changes

> 14 March 2018

- Add src folder from the builder image. Bump to version 0.0.6 [`#46`](https://github.com/pagopa/io-backend/pull/46)

## v0.0.5

### Patch Changes

> 13 March 2018

- Add src folder and tsconfig.json to the Docker image. Bump to version 0.0.5 [`4ed5d80`](https://github.com/pagopa/io-backend/commit/4ed5d80e3f65209f239973633ab2cfe76f097c86)

## v0.0.4

### Patch Changes

> 13 March 2018

- Run yarn build during image build [`57a7a08`](https://github.com/pagopa/io-backend/commit/57a7a081c56f313cf77f6fcaf6ab4b5a839f64cf)
- Update spid-passport to the latest commit. [`e1ebdbd`](https://github.com/pagopa/io-backend/commit/e1ebdbd38b252fefd11521692246203455ca6f12)

## v0.0.3

### Patch Changes

> 13 March 2018

- Adds DangerJS rules [`#40`](https://github.com/pagopa/io-backend/pull/40)
- Tsc fixes [`#34`](https://github.com/pagopa/io-backend/pull/34)
- [#155034431] documents the app/backend interactions [`#26`](https://github.com/pagopa/io-backend/pull/26)
- [#155244935] SSL redirect [`#155244935`](https://www.pivotaltracker.com/story/show/155244935) [`#155244935`](https://www.pivotaltracker.com/story/show/155244935) [`#155244935`](https://www.pivotaltracker.com/story/show/155244935) [`#155244935`](https://www.pivotaltracker.com/story/show/155244935) [`#155244935`](https://www.pivotaltracker.com/story/show/155244935) [`#155244935`](https://www.pivotaltracker.com/story/show/155244935) [`#155244935`](https://www.pivotaltracker.com/story/show/155244935)
- [#155181167] Refactor controllers and move the business logic in services. [`#155181167`](https://www.pivotaltracker.com/story/show/155181167)
- [#155217349] Replaced old sessionId token with new crypto generated token. Fix sessionIndex return for logout. [`#155217349`](https://www.pivotaltracker.com/story/show/155217349)
- [#155186338] Update dependencies. [`#155186338`](https://www.pivotaltracker.com/story/show/155186338)
- Tsc fixes (#34) [`#155323080`](https://www.pivotaltracker.com/story/show/155323080) [`#155323080`](https://www.pivotaltracker.com/story/show/155323080) [`#155323080`](https://www.pivotaltracker.com/story/show/155323080) [`#155323080`](https://www.pivotaltracker.com/story/show/155323080) [`#155323080`](https://www.pivotaltracker.com/story/show/155323080)
- [#155323080] Migrate to typescript. [`#155323080`](https://www.pivotaltracker.com/story/show/155323080)
- [#155217349] Use crypto.randomBytes to generate new session tokens. [`#155217349`](https://www.pivotaltracker.com/story/show/155217349)
- [#155034431] documents the app/backend interactions (#26) [`#155034431`](https://www.pivotaltracker.com/story/show/155034431)
- Fixes invalid jest peer dependency [`f69e1b0`](https://github.com/pagopa/io-backend/commit/f69e1b01ddcee36006cbc829ec9de184b3e8f06e)
- Adds types for glob package [`09237cf`](https://github.com/pagopa/io-backend/commit/09237cfcd37cda0f269d1799ec1bfefce397f98a)
- Updates danger-plugin-digitalcitizenship to v0.0.2 [`66b0b2a`](https://github.com/pagopa/io-backend/commit/66b0b2a7773d71db0b26e908edcf4253d828742e)

## v0.0.2

### Patch Changes

> 13 February 2018

- [#155183412] Adds link to adrs from the readme. [`#29`](https://github.com/pagopa/io-backend/pull/29)
- [#155184154] Adds a liveness probe endpoint. [`#28`](https://github.com/pagopa/io-backend/pull/28)
- [#155183986] Switch proxy to port 80. [`#27`](https://github.com/pagopa/io-backend/pull/27)
- Enables jest coverage reporting to Codecov [`#25`](https://github.com/pagopa/io-backend/pull/25)
- Fixes some paths. [`#23`](https://github.com/pagopa/io-backend/pull/23)
- Moves source of app to root of repo [`#22`](https://github.com/pagopa/io-backend/pull/22)
- Adds node-security to linter [`#21`](https://github.com/pagopa/io-backend/pull/21)
- [#155183412] Adds link to adrs from the readme. (#29) [`#155183412`](https://www.pivotaltracker.com/story/show/155183412)
- [#155184154] Adds a liveness probe endpoint. (#28) [`#155184154`](https://www.pivotaltracker.com/story/show/155184154)
- [#155183986] Switch proxy to port 80. (#27) [`#155183986`](https://www.pivotaltracker.com/story/show/155183986)
- Adds Docker build badge [`b1b0c54`](https://github.com/pagopa/io-backend/commit/b1b0c548f068111046334b9721afe1a852b522af)
- Bumped version to 0.0.2 [`bda598c`](https://github.com/pagopa/io-backend/commit/bda598c5d6732cd99ecc9e5dd29f9a84309c9a20)
- Adds Codecov badge [`f6fd669`](https://github.com/pagopa/io-backend/commit/f6fd669c1fb993722578360d3bcccbc46a6ff922)

## v0.0.1

### Patch Changes

> 9 February 2018

- [#154553451] Logout endpoint and session expiration [`#17`](https://github.com/pagopa/io-backend/pull/17)
- Improves eslint checks by requiring more comments [`#19`](https://github.com/pagopa/io-backend/pull/19)
- [#152810792] update profile [`#9`](https://github.com/pagopa/io-backend/pull/9)
- [#153668369] passport saml [`#8`](https://github.com/pagopa/io-backend/pull/8)
- [#152809992] proxy messages [`#7`](https://github.com/pagopa/io-backend/pull/7)
- [#151996083] Adds containers and configurations to allow local test w… [`#4`](https://github.com/pagopa/io-backend/pull/4)
- [#151995185] Defines the initial structure of folders and the initial… [`#3`](https://github.com/pagopa/io-backend/pull/3)
- 151723133 api design [`#2`](https://github.com/pagopa/io-backend/pull/2)
- [#154553469] Send SPID mail in profile responses. [`#154553469`](https://www.pivotaltracker.com/story/show/154553469)
- [#154134211] model validation [`#154134211`](https://www.pivotaltracker.com/story/show/154134211)
- [#154553451] Logout endpoint and session expiration (#17) [`#154553451`](https://www.pivotaltracker.com/story/show/154553451) [`#154553469`](https://www.pivotaltracker.com/story/show/154553469) [`#154553451`](https://www.pivotaltracker.com/story/show/154553451) [`#154553451`](https://www.pivotaltracker.com/story/show/154553451) [`#154553451`](https://www.pivotaltracker.com/story/show/154553451) [`#154553451`](https://www.pivotaltracker.com/story/show/154553451) [`#154553451`](https://www.pivotaltracker.com/story/show/154553451)
- [#154587208] Redirect to error.html in case of IDP authentication failure. [`#154587208`](https://www.pivotaltracker.com/story/show/154587208)
- [#154357642] Implements the services proxy [`#154357642`](https://www.pivotaltracker.com/story/show/154357642) [`#154357642`](https://www.pivotaltracker.com/story/show/154357642)
- [#154400504] SPID metadata [`#154400504`](https://www.pivotaltracker.com/story/show/154400504) [`#154400504`](https://www.pivotaltracker.com/story/show/154400504)
- [#153208936] Copy yarn.lock to the builder image [`#153208936`](https://www.pivotaltracker.com/story/show/153208936)
- [#153208936] Move yarn install in Dockerfile. [`#153208936`](https://www.pivotaltracker.com/story/show/153208936)
- [#152810187] Forward messages to the app [`#152810187`](https://www.pivotaltracker.com/story/show/152810187) [`#152810187`](https://www.pivotaltracker.com/story/show/152810187)
- [#153208936] docker images [`#153208936`](https://www.pivotaltracker.com/story/show/153208936) [`#153208936`](https://www.pivotaltracker.com/story/show/153208936)
- [#153208936] Rename the Docker hub repo name. [`#153208936`](https://www.pivotaltracker.com/story/show/153208936)
- [#153208936] Fix server port, add the public folder, fix required dependencies. [`#153208936`](https://www.pivotaltracker.com/story/show/153208936)
- [#152810792] update profile (#9) [`#152810792`](https://www.pivotaltracker.com/story/show/152810792) [`#152810792`](https://www.pivotaltracker.com/story/show/152810792)
- [#153668369] passport saml (#8) [`#153668369`](https://www.pivotaltracker.com/story/show/153668369) [`#153668369`](https://www.pivotaltracker.com/story/show/153668369)
- [#152809992] proxy messages (#7) [`#152809992`](https://www.pivotaltracker.com/story/show/152809992) [`#152809992`](https://www.pivotaltracker.com/story/show/152809992)
- [#153208936] WIP Docker image for the api-proxy container. [`#153208936`](https://www.pivotaltracker.com/story/show/153208936)
- [#152810465] Implements the user profile proxy [`#152810465`](https://www.pivotaltracker.com/story/show/152810465)
- [#151996083] Adds containers and configurations to allow local test w… (#4) [`#151996083`](https://www.pivotaltracker.com/story/show/151996083) [`#151996083`](https://www.pivotaltracker.com/story/show/151996083)
- [#151995185] Adds instruction on how to run the application and how to contribute. [`#151995185`](https://www.pivotaltracker.com/story/show/151995185)
- Merge pull request #3 from teamdigitale/151995185-docker-container [`#151995185`](https://www.pivotaltracker.com/story/show/151995185)
- [#151995185] Defines the initial structure of folders and the initial version of Docker Compose file. [`#151995185`](https://www.pivotaltracker.com/story/show/151995185)
- [#151723133] Removes the Fiscal Code from the url. Adds a new endpoint to retrieve data about a single service provider. [`#151723133`](https://www.pivotaltracker.com/story/show/151723133)
- [#151723133] Adds the initial version of the OpenAPI specification. [`#151723133`](https://www.pivotaltracker.com/story/show/151723133)
- [#151723133] Adds ADR and initial decisions about Docker and OpenAPI [`#151723133`](https://www.pivotaltracker.com/story/show/151723133)
- Aggiunge express e flow [`9fa1e75`](https://github.com/pagopa/io-backend/commit/9fa1e755ce6b62c7850cf46fe73d7252c80c5b11)
- Implementa semplice API con autenticazione [`96b30ff`](https://github.com/pagopa/io-backend/commit/96b30ff61f40e0814dbffe12128756ea23674af5)
- Aggiunge dipendenze base [`f9eaa9b`](https://github.com/pagopa/io-backend/commit/f9eaa9bc6959c35e72f421ebaa4b4e1b65fe114c)
