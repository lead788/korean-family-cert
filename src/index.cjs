'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestFamilyCertFamily: { path: "/rest/req_family_cert_family", method: "POST" },
	getFamilyCertFamily: { path: "/rest/get_family_cert_family", method: "POST" },
	requestFamilyCertBasic: { path: "/rest/req_family_cert_basic", method: "POST" },
	getFamilyCertBasic: { path: "/rest/get_family_cert_basic", method: "POST" },
	requestFamilyCertMarriage: { path: "/rest/req_family_cert_marriage", method: "POST" },
	getFamilyCertMarriage: { path: "/rest/get_family_cert_marriage", method: "POST" },
	requestFamilyCertBundle: { path: "/rest/req_family_cert_bundle", method: "POST" },
	getFamilyCertBundle: { path: "/rest/get_family_cert_bundle", method: "POST" },
};

/** 가족관계증명서 조회 요청 */
function requestFamilyCertFamily(input, options) {
	return request(OPS.requestFamilyCertFamily, input, options);
}

/** 가족관계증명서 결과 조회 */
function getFamilyCertFamily(input, options) {
	return request(OPS.getFamilyCertFamily, input, options);
}

/** 기본증명서 조회 요청 */
function requestFamilyCertBasic(input, options) {
	return request(OPS.requestFamilyCertBasic, input, options);
}

/** 기본증명서 결과 조회 */
function getFamilyCertBasic(input, options) {
	return request(OPS.getFamilyCertBasic, input, options);
}

/** 혼인관계증명서 조회 요청 */
function requestFamilyCertMarriage(input, options) {
	return request(OPS.requestFamilyCertMarriage, input, options);
}

/** 혼인관계증명서 결과 조회 */
function getFamilyCertMarriage(input, options) {
	return request(OPS.getFamilyCertMarriage, input, options);
}

/** 가족관계 증명서 통합 조회 요청 */
function requestFamilyCertBundle(input, options) {
	return request(OPS.requestFamilyCertBundle, input, options);
}

/** 가족관계 증명서 통합 결과 조회 */
function getFamilyCertBundle(input, options) {
	return request(OPS.getFamilyCertBundle, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFamilyCertFamily(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFamilyCertFamily({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFamilyCertBasic(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFamilyCertBasic({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFamilyCertMarriage(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFamilyCertMarriage({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFamilyCertBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFamilyCertBundle({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestFamilyCertFamily: bind(requestFamilyCertFamily),
		getFamilyCertFamily: bind(getFamilyCertFamily),
		requestFamilyCertBasic: bind(requestFamilyCertBasic),
		getFamilyCertBasic: bind(getFamilyCertBasic),
		requestFamilyCertMarriage: bind(requestFamilyCertMarriage),
		getFamilyCertMarriage: bind(getFamilyCertMarriage),
		requestFamilyCertBundle: bind(requestFamilyCertBundle),
		getFamilyCertBundle: bind(getFamilyCertBundle),
		waitForFamilyCertFamily: function (id, options) { return waitForFamilyCertFamily(id, Object.assign({}, base, options)); },
		waitForFamilyCertBasic: function (id, options) { return waitForFamilyCertBasic(id, Object.assign({}, base, options)); },
		waitForFamilyCertMarriage: function (id, options) { return waitForFamilyCertMarriage(id, Object.assign({}, base, options)); },
		waitForFamilyCertBundle: function (id, options) { return waitForFamilyCertBundle(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestFamilyCertFamily;
module.exports.default = requestFamilyCertFamily;
Object.assign(module.exports, { requestFamilyCertFamily, getFamilyCertFamily, requestFamilyCertBasic, getFamilyCertBasic, requestFamilyCertMarriage, getFamilyCertMarriage, requestFamilyCertBundle, getFamilyCertBundle, waitForFamilyCertFamily, waitForFamilyCertBasic, waitForFamilyCertMarriage, waitForFamilyCertBundle, createClient, ApickError });
