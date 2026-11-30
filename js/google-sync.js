/**
 * ============================================================================
 * AKASHI Googleスプレッドシート＆ドライブ直接連携クライアント (google-sync.js)
 * - 運営者サーバーを一切経由せず、利用者本人の GAS Webアプリ URL と直接通信
 * - エンドポイントURLは利用者のブラウザ（localStorage）のみに保存
 * ============================================================================
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.GoogleSheetSync = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const ENDPOINT_KEY = "akashi_gas_endpoint_v1";

  function isValidGasUrl(url) {
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(
      String(url || "").trim()
    );
  }

  function getEndpoint() {
    try {
      return localStorage.getItem(ENDPOINT_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function setEndpoint(url) {
    const cleaned = String(url || "").trim();
    if (cleaned && !isValidGasUrl(cleaned)) {
      throw new Error("GASウェブアプリのURL形式（https://script.google.com/macros/s/.../exec）ではありません");
    }
    try {
      if (cleaned) localStorage.setItem(ENDPOINT_KEY, cleaned);
      else localStorage.removeItem(ENDPOINT_KEY);
    } catch (_) {}
    return cleaned;
  }

  function buildReviewPayload(item) {
    return {
      action: "add_review",
      item: {
        id: item.id || "rv_" + Date.now(),
        createdAt: item.createdAt || new Date().toISOString().slice(0, 10),
        category: item.category || "target",
        url: item.url || "",
        title: item.title || "",
        reason: item.reason || "",
        sub: item.sub || "",
        memo: item.memo || "",
      },
    };
  }

  async function fetchAll(customUrl) {
    const endpoint = customUrl || getEndpoint();
    if (!endpoint) throw new Error("Googleスプレッドシートの連携URLが未設定です");
    const res = await fetch(endpoint, { method: "GET" });
    if (!res.ok) throw new Error(`Sync GET failed: HTTP ${res.status}`);
    return await res.json();
  }

  async function pushReviewItem(item, customUrl) {
    const endpoint = customUrl || getEndpoint();
    if (!endpoint) return { skipped: true, reason: "not_configured" };
    const payload = buildReviewPayload(item);
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Sync POST failed: HTTP ${res.status}`);
    return await res.json();
  }

  return {
    ENDPOINT_KEY,
    isValidGasUrl,
    getEndpoint,
    setEndpoint,
    buildReviewPayload,
    fetchAll,
    pushReviewItem,
  };
});
