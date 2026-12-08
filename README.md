# korean-family-cert — 가족관계·기본·혼인관계 증명서 (Korean family relation certificates)

[![npm](https://img.shields.io/npm/v/korean-family-cert.svg)](https://www.npmjs.com/package/korean-family-cert) [![license](https://img.shields.io/npm/l/korean-family-cert.svg)](LICENSE)

**기본증명서, 가족관계증명서, 혼인관계증명서를 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean basic, family relation and marriage relation certificates.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert) · [개발가이드](https://apick.app/dev_guide/data_family_cert_family?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-family-cert
```

```js
const { requestFamilyCertFamily } = require('korean-family-cert');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestFamilyCertFamily({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestFamilyCertFamily({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**가족관계증명서 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_family_cert_family/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthday":"sample-birthday","phone":"sample-phone","provider":"sample-provider","rrn":"sample-rrn","add_info":"sample-add_info","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_family_cert_family \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthday":"sample-birthday","phone":"sample-phone","provider":"sample-provider","rrn":"sample-rrn","add_info":"sample-add_info","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [가족관계증명서 조회 요청 개발가이드](https://apick.app/dev_guide/data_family_cert_family?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-family-cert` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-family-cert').requestFamilyCertFamily({'name':'sample-name','birthday':'sample-birthday','phone':'sample-phone','provider':'sample-provider','rrn':'sample-rrn','add_info':'sample-add_info','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestFamilyCertFamily } = require('korean-family-cert');

const result = await requestFamilyCertFamily({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestFamilyCertFamily()` | 가족관계증명서 조회 요청 | 20P |
| `getFamilyCertFamily()` | 가족관계증명서 결과 조회 | 개발가이드 참고 |
| `requestFamilyCertBasic()` | 기본증명서 조회 요청 | 20P |
| `getFamilyCertBasic()` | 기본증명서 결과 조회 | 개발가이드 참고 |
| `requestFamilyCertMarriage()` | 혼인관계증명서 조회 요청 | 20P |
| `getFamilyCertMarriage()` | 혼인관계증명서 결과 조회 | 개발가이드 참고 |
| `requestFamilyCertBundle()` | 가족관계 증명서 통합 조회 요청 | 20P |
| `getFamilyCertBundle()` | 가족관계 증명서 통합 결과 조회 | 개발가이드 참고 |
| `waitForFamilyCertFamily(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForFamilyCertBasic(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForFamilyCertMarriage(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForFamilyCertBundle(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestFamilyCertFamily(input, options?)` — 가족관계증명서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 발급 대상자 이름 |
| `birthday` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `provider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) |

### `getFamilyCertFamily(input, options?)` — 가족관계증명서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestFamilyCertBasic(input, options?)` — 기본증명서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 발급 대상자 이름 |
| `birthday` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `provider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) |

### `getFamilyCertBasic(input, options?)` — 기본증명서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestFamilyCertMarriage(input, options?)` — 혼인관계증명서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 발급 대상자 이름 |
| `birthday` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `provider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) |

### `getFamilyCertMarriage(input, options?)` — 혼인관계증명서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestFamilyCertBundle(input, options?)` — 가족관계 증명서 통합 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 발급 대상자 이름 |
| `birthday` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `provider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) |

### `getFamilyCertBundle(input, options?)` — 가족관계 증명서 통합 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForFamilyCertFamily`

```js
const { requestFamilyCertFamily, waitForFamilyCertFamily } = require('korean-family-cert');
const accepted = await requestFamilyCertFamily({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForFamilyCertFamily(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForFamilyCertBasic`

```js
const { requestFamilyCertBasic, waitForFamilyCertBasic } = require('korean-family-cert');
const accepted = await requestFamilyCertBasic({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForFamilyCertBasic(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForFamilyCertMarriage`

```js
const { requestFamilyCertMarriage, waitForFamilyCertMarriage } = require('korean-family-cert');
const accepted = await requestFamilyCertMarriage({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForFamilyCertMarriage(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForFamilyCertBundle`

```js
const { requestFamilyCertBundle, waitForFamilyCertBundle } = require('korean-family-cert');
const accepted = await requestFamilyCertBundle({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForFamilyCertBundle(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-resident-registration | [npm](https://www.npmjs.com/package/korean-resident-registration) | [GitHub](https://github.com/lead788/korean-resident-registration) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_family_cert_family?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-family-cert)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
