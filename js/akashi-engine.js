/**
 * ============================================================================
 * AKASHI 自動計算・自動集計エンジン (akashi-engine.js)
 * - 開示リミット自動計算（投稿日 + 90日 / カスタム日数 / ログ保存済判定）
 * - ホーム画面サマリー・円グラフ・媒体別バランスの自動集計
 * - 「落ち込む分析」4カテゴリ別却下理由ランキング＆累計コスト自動集計
 * - 現状データに基づく AI改善アドバイス生成
 * ※ ブラウザ（window.AkashiEngine）＆ Node.js テスト両対応（UMD）
 * ============================================================================
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AkashiEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const DEFAULT_LIMIT_DAYS = 90;

  /**
   * 日付文字列を Date に変換（YYYY/MM/DD, YYYY-MM-DD, YYYY年M月D日 に対応）
   */
  function parseDateLoose(input) {
    if (!input) return null;
    if (input instanceof Date && !isNaN(input.getTime())) return input;
    const s = String(input)
      .trim()
      .replace(/年|\//g, "-")
      .replace(/月/g, "-")
      .replace(/日/g, "");
    const m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return isNaN(d.getTime()) ? null : d;
  }

  /**
   * 開示リミット計算（投稿日 + 90日 - 今日）
   * @param {string|Date} postDate 投稿日時
   * @param {string} [statusText] 現在の進捗ステータス
   * @param {Object} [options] { customDays?: number, today?: Date }
   */
  function calcDisclosureLimit(postDate, statusText, options) {
    const opts = options || {};
    const status = String(statusText || "");

    // 既にログ保存済み・開示済み・解決済みの場合はリミットクリア扱い
    if (/(ログ保存済|IP開示済|開示完了|特定済|解決済|振込完了|示談)/.test(status)) {
      return {
        mode: "cleared",
        daysLeft: null,
        deadlineStr: "",
        label: "ログ保存済",
        urgent: false,
      };
    }

    const baseDate = parseDateLoose(postDate);
    if (!baseDate) {
      return {
        mode: "unknown",
        daysLeft: null,
        deadlineStr: "",
        label: "開示リミット 未設定",
        urgent: false,
      };
    }

    const limitDays = Number(opts.customDays) > 0 ? Number(opts.customDays) : DEFAULT_LIMIT_DAYS;
    const deadline = new Date(baseDate.getTime());
    deadline.setDate(deadline.getDate() + limitDays);

    const now = opts.today ? parseDateLoose(opts.today) || new Date() : new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffMs = deadline.getTime() - todayStart.getTime();
    const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    const deadlineStr = `${deadline.getFullYear()}/${String(deadline.getMonth() + 1).padStart(2, "0")}/${String(deadline.getDate()).padStart(2, "0")}`;

    if (daysLeft <= 0) {
      return {
        mode: "expired",
        daysLeft,
        deadlineStr,
        label: "開示リミット 超過目安",
        urgent: true,
      };
    }

    return {
      mode: daysLeft <= 30 ? "urgent" : "normal",
      daysLeft,
      deadlineStr,
      label: `開示リミット あと${daysLeft}日`,
      urgent: daysLeft <= 30,
    };
  }

  /**
   * ホーム画面用メトリクス自動集計
   */
  function computeHomeMetrics(cases, expenses) {
    const list = Array.isArray(cases) ? cases : [];
    const exp = expenses || {};

    // 1. 媒体別案件バランス
    const media = { x: 0, bbs: 0, other: 0 };
    // 2. 開示実績
    let disclosedCount = 0;
    let inProgressCount = 0;
    // 3. 権利侵害の理由
    const rights = { defamation: 0, honorFeeling: 0, insult: 0, privacy: 0 };

    for (const c of list) {
      const m = String(c.media || "");
      if (/x|twitter/i.test(m)) media.x++;
      else if (/5ch|5ちゃんねる|ちゃんねる|掲示板|爆サイ|好き嫌い/i.test(m)) media.bbs++;
      else media.other++;

      if (c.outcome === "disclosed" || c.outcome === "settled") {
        disclosedCount++;
      } else if (c.outcome === "in_progress" || !c.outcome) {
        inProgressCount++;
      }

      const r = String(c.rightType || "");
      if (/名誉毀損/.test(r)) rights.defamation++;
      else if (/名誉感情/.test(r)) rights.honorFeeling++;
      else if (/侮辱/.test(r)) rights.insult++;
      else if (/プライバシー/.test(r)) rights.privacy++;
      else rights.defamation++;
    }

    const totalActiveOrSuccess = disclosedCount + inProgressCount || 1;
    const disclosedPct = Math.round((disclosedCount / totalActiveOrSuccess) * 100);

    const rightsTotal =
      rights.defamation + rights.honorFeeling + rights.insult + rights.privacy || 1;
    const rightsPct = {
      defamation: Math.round((rights.defamation / rightsTotal) * 100),
      honorFeeling: Math.round((rights.honorFeeling / rightsTotal) * 100),
      insult: Math.round((rights.insult / rightsTotal) * 100),
      privacy: Math.round((rights.privacy / rightsTotal) * 100),
    };

    const retainerTotal = Number(exp.retainerTotal) || 0;
    const recoveredTotal = Number(exp.recoveredTotal) || 0;
    const recoveryRate = retainerTotal > 0 ? Math.round((recoveredTotal / retainerTotal) * 100) : 0;

    return {
      totalCases: list.length,
      media,
      disclosedCount,
      inProgressCount,
      disclosedPct,
      rights,
      rightsPct,
      retainerTotal,
      recoveredTotal,
      recoveryRate,
    };
  }

  /**
   * 理由リストを集計して件数・％付きランキング（降順）にするヘルパー
   */
  function buildReasonRanking(reasons) {
    const total = reasons.length;
    if (total === 0) return [];
    const map = {};
    for (const r of reasons) {
      const key = String(r || "その他").trim() || "その他";
      map[key] = (map[key] || 0) + 1;
    }
    return Object.keys(map)
      .map((reason) => ({
        reason,
        count: map[reason],
        pct: Math.round((map[reason] / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);
  }

  /**
   * 「落ち込む分析」用メトリクス自動集計
   */
  function computeGloomMetrics(cases, expenses) {
    const list = Array.isArray(cases) ? cases : [];
    const exp = expenses || {};

    const buckets = {
      lawyer: [],   // 弁護士却下（受任見送り）
      court: [],    // 裁判所で却下
      provider: [], // プロバイダまで（ログ切れ等）
      ip: [],       // IP開示まで（特定不可）
    };

    for (const c of list) {
      if (c.outcome !== "rejected") continue;
      const stage = c.rejectStage || "lawyer";
      if (buckets[stage]) {
        buckets[stage].push(c.rejectReason || "その他");
      }
    }

    const totalRejected =
      buckets.lawyer.length +
      buckets.court.length +
      buckets.provider.length +
      buckets.ip.length;

    const retainerTotal = Number(exp.retainerTotal) || 0;
    const actualCostTotal = Number(exp.actualCostTotal) || 0;
    const recoveredTotal = Number(exp.recoveredTotal) || 0;
    const netOutOfPocket = Math.max(0, retainerTotal + actualCostTotal - recoveredTotal);

    return {
      totalRejected,
      counts: {
        lawyer: buckets.lawyer.length,
        court: buckets.court.length,
        provider: buckets.provider.length,
        ip: buckets.ip.length,
      },
      rankings: {
        lawyer: buildReasonRanking(buckets.lawyer),
        court: buildReasonRanking(buckets.court),
        provider: buildReasonRanking(buckets.provider),
        ip: buildReasonRanking(buckets.ip),
      },
      costs: {
        retainerTotal,
        actualCostTotal,
        recoveredTotal,
        netOutOfPocket,
      },
    };
  }

  /**
   * 現状の集計データをもとに AI 改善アドバイスを動的生成
   */
  function generateAiAdvice(homeMetrics, gloomMetrics) {
    const tips = [];

    const topLawyer = gloomMetrics.rankings.lawyer[0];
    if (topLawyer) {
      tips.push(
        `弁護士却下の最多理由は「${topLawyer.reason}（${topLawyer.pct}%）」です。単体投稿だけでなく、事実の摘示を含む別投稿や前後の文脈もセットで相談すると受任率が上がります。`
      );
    }

    const topProvider = gloomMetrics.rankings.provider[0];
    if (topProvider) {
      tips.push(
        `プロバイダ段階では「${topProvider.reason}（${topProvider.pct}%）」が課題です。携帯回線・掲示板は最短90日でログが消えるため、発見から2週間以内のログ保存要請を優先してください。`
      );
    }

    if (gloomMetrics.costs.netOutOfPocket > 0) {
      tips.push(
        `現在の開示成功率は ${homeMetrics.disclosedPct}%、実質持ち出し額は ¥${gloomMetrics.costs.netOutOfPocket.toLocaleString()} です。名誉毀損（${homeMetrics.rightsPct.defamation}%）など回収見込みの高い案件を優先進行するのが効果的です。`
      );
    }

    if (tips.length === 0) {
      tips.push("現在の進捗は順調です。引き続き期日とログ保存期間（90日目安）を優先して管理しましょう。");
    }

    return tips;
  }

  /**
   * 金額フォーマット（¥1,200,000）
   */
  function formatYen(amount) {
    return "¥" + (Number(amount) || 0).toLocaleString("ja-JP");
  }

  /**
   * サンプル案件データ（Googleスプレッドシート未連携時の初期データ）
   */
  const DEFAULT_SAMPLE_CASES = [
    { id: "#01", media: "X (Twitter)", postDate: "2026/09/15", status: "開示完了", outcome: "disclosed", rightType: "名誉毀損" },
    { id: "#02", media: "X (Twitter)", postDate: "2026/10/10", status: "X側IP開示待ち", outcome: "in_progress", rightType: "名誉毀損" },
    { id: "#03", media: "好き嫌い.com", postDate: "2026/10/20", status: "弁護士が申立て準備中", outcome: "in_progress", rightType: "名誉感情" },
    { id: "#04", media: "X (Twitter)", postDate: "2026/10/15", status: "X側IP開示待ち", outcome: "in_progress", rightType: "名誉毀損" },
    { id: "#05", media: "5ちゃんねる", postDate: "2026/02/08", status: "示談了承→振込待ち", outcome: "settled", rightType: "名誉毀損" },
    { id: "#06", media: "X (Twitter)", postDate: "2025/08/26", status: "振込完了", outcome: "settled", rightType: "名誉毀損" },
    { id: "#07", media: "X (Twitter)", postDate: "2026/09/01", status: "開示完了", outcome: "disclosed", rightType: "名誉感情" },
    { id: "#08", media: "5ちゃんねる", postDate: "2026/05/01", status: "プロバイダ却下", outcome: "rejected", rejectStage: "provider", rejectReason: "通信ログの保存期間切れ", rightType: "侮辱" },
    { id: "#09", media: "X (Twitter)", postDate: "2026/06/10", status: "弁護士却下", outcome: "rejected", rejectStage: "lawyer", rejectReason: "権利侵害の明白性が弱い", rightType: "名誉感情" },
    { id: "#10", media: "X (Twitter)", postDate: "2026/07/01", status: "裁判所却下", outcome: "rejected", rejectStage: "court", rejectReason: "意見・論評の範囲内と判断", rightType: "名誉感情" },
    { id: "#11", media: "その他", postDate: "2026/08/05", status: "IP止まり", outcome: "rejected", rejectStage: "ip", rejectReason: "海外プロバイダ・VPN経由", rightType: "プライバシー" },
  ];

  const DEFAULT_EXPENSES = {
    retainerTotal: 1980000,
    actualCostTotal: 142000,
    recoveredTotal: 1200000,
  };

  /**
   * ブラウザDOMへ自動計算結果を反映
   */
  function applyDisclosureLimitToDetail(postDate, statusText) {
    if (typeof document === "undefined") return;
    const badge = document.getElementById("kd-limit-badge");
    if (!badge) return;
    const res = calcDisclosureLimit(postDate, statusText);
    const span = badge.querySelector("span");
    if (span) span.textContent = res.label;
    badge.title = res.deadlineStr ? `ログ保存目安期限：${res.deadlineStr}` : res.label;
  }

  return {
    DEFAULT_LIMIT_DAYS,
    DEFAULT_SAMPLE_CASES,
    DEFAULT_EXPENSES,
    parseDateLoose,
    calcDisclosureLimit,
    computeHomeMetrics,
    computeGloomMetrics,
    buildReasonRanking,
    generateAiAdvice,
    formatYen,
    applyDisclosureLimitToDetail,
  };
});
