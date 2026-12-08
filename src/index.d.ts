export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestFamilyCertFamilyInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) */
	format?: string;
}
/** 가족관계증명서 조회 요청 */
export function requestFamilyCertFamily(input: RequestFamilyCertFamilyInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFamilyCertFamilyInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 가족관계증명서 결과 조회 */
export function getFamilyCertFamily(input: GetFamilyCertFamilyInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFamilyCertBasicInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) */
	format?: string;
}
/** 기본증명서 조회 요청 */
export function requestFamilyCertBasic(input: RequestFamilyCertBasicInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFamilyCertBasicInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 기본증명서 결과 조회 */
export function getFamilyCertBasic(input: GetFamilyCertBasicInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFamilyCertMarriageInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) */
	format?: string;
}
/** 혼인관계증명서 조회 요청 */
export function requestFamilyCertMarriage(input: RequestFamilyCertMarriageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFamilyCertMarriageInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 혼인관계증명서 결과 조회 */
export function getFamilyCertMarriage(input: GetFamilyCertMarriageInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFamilyCertBundleInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·j on(발급 정보만) */
	format?: string;
}
/** 가족관계 증명서 통합 조회 요청 */
export function requestFamilyCertBundle(input: RequestFamilyCertBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFamilyCertBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 가족관계 증명서 통합 결과 조회 */
export function getFamilyCertBundle(input: GetFamilyCertBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForFamilyCertFamily(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFamilyCertBasic(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFamilyCertMarriage(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFamilyCertBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestFamilyCertFamily(input: RequestFamilyCertFamilyInput, options?: ApickOptions): Promise<ApickResponse>;
	getFamilyCertFamily(input: GetFamilyCertFamilyInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFamilyCertBasic(input: RequestFamilyCertBasicInput, options?: ApickOptions): Promise<ApickResponse>;
	getFamilyCertBasic(input: GetFamilyCertBasicInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFamilyCertMarriage(input: RequestFamilyCertMarriageInput, options?: ApickOptions): Promise<ApickResponse>;
	getFamilyCertMarriage(input: GetFamilyCertMarriageInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFamilyCertBundle(input: RequestFamilyCertBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getFamilyCertBundle(input: GetFamilyCertBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForFamilyCertFamily(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFamilyCertBasic(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFamilyCertMarriage(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFamilyCertBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestFamilyCertFamily;
export default main;
