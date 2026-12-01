/**
 * ============================================================================
 * AKASHI 自動計算・自動集計エンジン (akashi-engine.js)
 * - 開示リミット自動計算（実務準拠：媒体別・プロバイダ別保存期間・手続フェーズ逆算・ログ保全/特定済判定）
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
  const FIXED_LINE_LIMIT_DAYS = 180;
  const IP_DISCLOSURE_LEAD_DAYS = {
    login: 45,   // X・Instagram等（開示命令/仮処分でのIP開示に約1〜1.5ヶ月）
    post_ip: 35, // 5ch・掲示板等（IP開示に約1ヶ月前後）
  };
  const PRESERVATION_LEAD_DAYS = 14; // IP開示後、プロバイダへの消去禁止命令・保存要請に要する目安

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

  function formatDateYmd(d) {
    return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
  }

  /**
   * 経由プロバイダ名から実務上のログ保存期間目安を判定
   * - 固定光回線系（朝日ネット・OCN・So-net・NURO・ドコモ光・auひかり等）: 約180日（6ヶ月）
   * - 携帯キャリア / オプテージ(eo光) / 未判明: 約90日（3ヶ月・安全側基準）
   * - VPN・海外ISP・公衆Wi-Fi等: 特定困難（カウント対象外）
   */
  function resolveProviderRetention(providerName) {
    const raw = String(providerName || "").trim();
    if (!raw || /^(未判明|不明|-|—)$/.test(raw)) {
      return {
        days: DEFAULT_LIMIT_DAYS,
        type: "unknown",
        label: "プロバイダ未判明（携帯回線90日基準）",
        strictPreservation: false,
      };
    }

    if (/(vpn|海外|tor|プロキシ|proxy|公衆wi-?fi|フリーwi-?fi)/i.test(raw)) {
      return {
        days: null,
        type: "untraceable",
        label: `${raw}（特定困難）`,
        strictPreservation: false,
      };
    }

    // 固定回線系を先に判定（「ドコモ光」「ソフトバンク光」「auひかり」「楽天ひかり」を携帯回線と区別するため）
    if (
      /(朝日ネット|asahi|ocn|so-?net|ソネット|biglobe|ビッグローブ|nifty|ニフティ|nuro|j:?com|ジェイコム|ぷらら|plala|excite|ドコモ光|auひかり|楽天ひかり|softbank光|ソフトバンク光|固定回線|光回線)/i.test(
        raw
      )
    ) {
      return {
        days: FIXED_LINE_LIMIT_DAYS,
        type: "fixed",
        label: `${raw}（固定回線・約180日目安）`,
        strictPreservation: false,
      };
    }

    if (/(ソフトバンク|softbank|ワイモバイル|y!?mobile|linemo)/i.test(raw)) {
      return {
        days: DEFAULT_LIMIT_DAYS,
        type: "mobile",
        label: `${raw}（約90日目安・消去禁止命令推奨）`,
        strictPreservation: true,
      };
    }

    if (/(オプテージ|optage|eo光)/i.test(raw)) {
      return {
        days: DEFAULT_LIMIT_DAYS,
        type: "mobile",
        label: `${raw}（約90日目安）`,
        strictPreservation: false,
      };
    }

    if (/(ドコモ|docomo|spモード|ahamo|home\s*5g|kddi|au|uq|povo|楽天|rakuten|モバイル|携帯|キャリア|mvno)/i.test(raw)) {
      return {
        days: DEFAULT_LIMIT_DAYS,
        type: "mobile",
        label: `${raw}（携帯回線・約90日目安）`,
        strictPreservation: false,
      };
    }

    return {
      days: DEFAULT_LIMIT_DAYS,
      type: "unknown",
      label: `${raw}（安全側90日基準）`,
      strictPreservation: false,
    };
  }

  /**
   * プラットフォーム種別の判定
   * - ログイン型（X・Instagram・TikTok・YouTube等）：投稿時IPを保持せず直近ログインIPを開示
   * - 投稿時IP型（5ch・好き嫌い.com・爆サイ等）：投稿瞬間のIPが消えると原則特定不可
   */
  function resolvePlatformType(mediaName) {
    const raw = String(mediaName || "").trim();
    if (/(^x$|twitter|x\s*\(|instagram|インスタ|tiktok|youtube|threads|facebook|note)/i.test(raw)) {
      return {
        type: "login",
        label: "ログインIP型",
        ipDisclosureLeadDays: IP_DISCLOSURE_LEAD_DAYS.login,
      };
    }
    if (/(5ch|5ちゃん|2ch|好き嫌い|爆サイ|掲示板|bbs|ホスラブ|ママスタ|ガルちゃん|ガールズちゃんねる)/i.test(raw)) {
      return {
        type: "post_ip",
        label: "投稿時IP型",
        ipDisclosureLeadDays: IP_DISCLOSURE_LEAD_DAYS.post_ip,
      };
    }
    return {
      type: "post_ip",
      label: "投稿日基準",
      ipDisclosureLeadDays: IP_DISCLOSURE_LEAD_DAYS.login,
    };
  }

  /**
   * 現在の手続フェーズを判定
   * ※ 重要：「IP開示済」の時点ではプロバイダのログはまだ保存されていないためカウント継続（after_ip）
   */
  function resolveDisclosurePhase(statusText, options) {
    const opts = options || {};
    const combined = `${statusText || ""} ${opts.state || ""}`.trim();
    const step = Number(opts.step) || 0;
    const sender = String(opts.sender || "").trim();

    if (/(止まった|停止|特定不可|特定できず|却下|見送り|保存期間切れ|開示不可)/.test(combined)) {
      return "stopped";
    }

    if (/(解決|振込完了|終了|判決)/.test(combined) || step >= 12) {
      return "resolved";
    }

    const hasKnownSender = Boolean(sender && !/^(特定できず|未特定|-|—)$/.test(sender));
    if (
      hasKnownSender ||
      /(開示完了|契約者開示|特定済|個人特定|氏名・住所判明|相手判明|示談|振込待ち)/.test(combined) ||
      step >= 10
    ) {
      return "identified";
    }

    if (/(ログ保存済|ログ保全済|消去禁止命令|保存要請済|ログ凍結|保全完了)/.test(combined)) {
      return "preserved";
    }

    if (
      step === 9 ||
      /(IP開示済|IPアドレス開示|プロバイダ待ち|プロバイダ照会|プロバイダへ|意見照会|回答書が届いた)/.test(combined)
    ) {
      return "after_ip";
    }

    return "before_ip";
  }

  /**
   * 開示リミット計算（発信者情報開示請求の実務準拠）
   * 呼び出し形式：
   *   1) calcDisclosureLimit(postDate, statusText, options)
   *   2) calcDisclosureLimit(caseObj, options)
   *
   * @param {string|Date|Object} postDateOrCase 投稿日時 または 案件オブジェクト
   * @param {string|Object} [statusTextOrOpts] 現在の進捗ステータス または options
   * @param {Object} [options] {
   *   media?: string,       // 媒体（X, 5ch, 好き嫌い.com 等）
   *   provider?: string,    // 経由プロバイダ（ソフトバンク, ドコモ, 朝日ネット, オプテージ, VPN 等）
   *   step?: number,        // 進捗ステップ (1〜12)
   *   state?: string,       // 大ステータス（準備中, 依頼者待ち, 進行中, 終了, 止まった）
   *   sender?: string,      // 判明済み発信者名
   *   loginDate?: string|Date, // X等の直近ログイン日時（判明している場合の起算日）
   *   customDays?: number,  // 任意カスタム保存日数（弁護士確認済みの正確な日数など）
   *   today?: Date|string   // 基準日（省略時は今日）
   * }
   */
  function calcDisclosureLimit(postDateOrCase, statusTextOrOpts, options) {
    let postDate = postDateOrCase;
    let statusText = statusTextOrOpts;
    let opts = options || {};

    if (postDateOrCase && typeof postDateOrCase === "object" && !(postDateOrCase instanceof Date)) {
      const c = postDateOrCase;
      postDate = c.postDate || c.date;
      statusText = c.ps || c.status || "";
      opts = Object.assign(
        {
          media: c.sv || c.media,
          provider: c.pv || c.provider,
          step: c.step,
          state: c.st || c.state,
          sender: c.snd || c.sender,
          loginDate: c.loginDate,
          customDays: c.customDays,
        },
        statusTextOrOpts && typeof statusTextOrOpts === "object" ? statusTextOrOpts : {}
      );
    }

    const phase = resolveDisclosurePhase(statusText, opts);
    const platform = resolvePlatformType(opts.media);
    const providerInfo = resolveProviderRetention(opts.provider);

    if (phase === "stopped") {
      return {
        mode: "stopped",
        phase,
        daysLeft: null,
        actionDaysLeft: null,
        retentionDays: null,
        providerType: providerInfo.type,
        platformType: platform.type,
        deadlineStr: "",
        actionDeadlineStr: "",
        label: "手続停止",
        detail: "この案件は手続停止・見送りのため、ログ保存期間のカウントを終了しています。",
        urgent: false,
      };
    }

    if (phase === "resolved") {
      return {
        mode: "cleared",
        phase,
        daysLeft: null,
        actionDaysLeft: null,
        retentionDays: null,
        providerType: providerInfo.type,
        platformType: platform.type,
        deadlineStr: "",
        actionDeadlineStr: "",
        label: "解決済",
        detail: "解決済みのため、開示リミットのカウントは完了しています。",
        urgent: false,
      };
    }

    if (phase === "identified") {
      return {
        mode: "cleared",
        phase,
        daysLeft: null,
        actionDaysLeft: null,
        retentionDays: null,
        providerType: providerInfo.type,
        platformType: platform.type,
        deadlineStr: "",
        actionDeadlineStr: "",
        label: "発信者特定済",
        detail: "契約者（氏名・住所）が判明しているため、ログ保存期間のリミットはクリアしています。",
        urgent: false,
      };
    }

    if (phase === "preserved") {
      return {
        mode: "preserved",
        phase,
        daysLeft: null,
        actionDaysLeft: null,
        retentionDays: null,
        providerType: providerInfo.type,
        platformType: platform.type,
        deadlineStr: "",
        actionDeadlineStr: "",
        label: "ログ保全済",
        detail: "プロバイダへの消去禁止命令・ログ保存要請が完了しているため、ログ消失リスクは回避済みです。",
        urgent: false,
      };
    }

    if (providerInfo.type === "untraceable") {
      return {
        mode: "untraceable",
        phase,
        daysLeft: null,
        actionDaysLeft: null,
        retentionDays: null,
        providerType: "untraceable",
        platformType: platform.type,
        deadlineStr: "",
        actionDeadlineStr: "",
        label: "特定困難（VPN等）",
        detail: `${providerInfo.label}のため、国内プロバイダのログ保存期間カウント対象外です。`,
        urgent: false,
      };
    }

    // 起算日：ログイン型で直近ログイン日が判明していればそれを優先、なければ投稿日
    const loginParsed = platform.type === "login" ? parseDateLoose(opts.loginDate) : null;
    const baseDate = loginParsed || parseDateLoose(postDate);
    const baseLabel = loginParsed ? "直近ログイン日" : "投稿日";

    if (!baseDate) {
      return {
        mode: "unknown",
        phase,
        daysLeft: null,
        actionDaysLeft: null,
        retentionDays: null,
        providerType: providerInfo.type,
        platformType: platform.type,
        deadlineStr: "",
        actionDeadlineStr: "",
        label: "開示リミット 未設定",
        detail: "投稿日時が未設定のため、開示リミットを計算できません。",
        urgent: false,
      };
    }

    const retentionDays =
      Number(opts.customDays) > 0
        ? Number(opts.customDays)
        : providerInfo.days || DEFAULT_LIMIT_DAYS;

    const deadline = new Date(baseDate.getTime());
    deadline.setDate(deadline.getDate() + retentionDays);

    const leadDays =
      phase === "after_ip" ? PRESERVATION_LEAD_DAYS : platform.ipDisclosureLeadDays;
    const actionDeadline = new Date(deadline.getTime());
    actionDeadline.setDate(actionDeadline.getDate() - leadDays);

    const now = opts.today ? parseDateLoose(opts.today) || new Date() : new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const dayMs = 1000 * 60 * 60 * 24;
    const daysLeft = Math.ceil((deadline.getTime() - todayStart.getTime()) / dayMs);
    const actionDaysLeft = Math.ceil((actionDeadline.getTime() - todayStart.getTime()) / dayMs);

    const deadlineStr = formatDateYmd(deadline);
    const actionDeadlineStr = formatDateYmd(actionDeadline);
    const baseDateStr = formatDateYmd(baseDate);
    const providerCaption =
      Number(opts.customDays) > 0 ? `カスタム設定（${retentionDays}日）` : providerInfo.label;

    // 期限超過時の分岐：X等のログイン型と、5ch等の投稿時IP型で実態を分ける
    if (daysLeft <= 0) {
      if (platform.type === "login") {
        const label =
          phase === "after_ip"
            ? `${retentionDays}日超過（最新ログイン確認）`
            : `${retentionDays}日超過（ログインIP）`;
        return {
          mode: "login_fallback",
          phase,
          daysLeft,
          actionDaysLeft,
          retentionDays,
          providerType: providerInfo.type,
          platformType: platform.type,
          deadlineStr,
          actionDeadlineStr,
          label,
          detail: `${baseLabel} ${baseDateStr} から ${retentionDays}日（${providerCaption}）を超過。ただし${platform.label}のため、アカウントが稼働中であれば直近ログインIPで特定できる可能性があります。`,
          urgent: true,
        };
      }

      return {
        mode: "expired",
        phase,
        daysLeft,
        actionDaysLeft,
        retentionDays,
        providerType: providerInfo.type,
        platformType: platform.type,
        deadlineStr,
        actionDeadlineStr,
        label: "ログ消失リスク大",
        detail: `${baseLabel} ${baseDateStr} + ${retentionDays}日（${providerCaption}）＝目安 ${deadlineStr} を超過。携帯回線ではログ削除の可能性が高い状態です${providerInfo.type === "unknown" ? "（固定回線の場合は最大180日残存の可能性あり）" : ""}。`,
        urgent: true,
      };
    }

    // 期限内：フェーズ別に緊急度とラベルを決定
    if (phase === "after_ip") {
      const isUrgent = daysLeft <= 21 || actionDaysLeft <= 0;
      const isWarning = !isUrgent && daysLeft <= 45;
      const mode = isUrgent ? "urgent" : isWarning ? "warning" : "normal";
      const label = isUrgent
        ? `ログ保存急務 あと${daysLeft}日`
        : `ログ保存目安 あと${daysLeft}日`;
      const strictNote = providerInfo.strictPreservation
        ? "※ソフトバンク系は任意保存に応じにくいため、消去禁止命令の申立を優先してください。"
        : "";
      return {
        mode,
        phase,
        daysLeft,
        actionDaysLeft,
        retentionDays,
        providerType: providerInfo.type,
        platformType: platform.type,
        deadlineStr,
        actionDeadlineStr,
        label,
        detail: `IP開示後のログ保全フェーズ｜${baseLabel} ${baseDateStr} + ${retentionDays}日（${providerCaption}）→ 消失目安 ${deadlineStr}（${actionDeadlineStr}までの保存申立推奨）。${strictNote}`,
        urgent: isUrgent,
      };
    }

    // Phase 1: IP開示前（サイト側へのIP開示に約35〜45日かかる実態を反映）
    const isUrgent = daysLeft <= 30 || actionDaysLeft <= 0;
    const isWarning = !isUrgent && (daysLeft <= 60 || actionDaysLeft <= 15);
    const mode = isUrgent ? "urgent" : isWarning ? "warning" : "normal";
    const label = `開示リミット あと${daysLeft}日`;
    const actionNote =
      actionDaysLeft <= 0
        ? `IP開示に約${leadDays}日要するため、携帯回線ログに間に合わせるには即時の申立が必須です。`
        : `IP開示所要期間（約${leadDays}日）から逆算した着手推奨目安：${actionDeadlineStr}（あと${actionDaysLeft}日）。`;

    return {
      mode,
      phase,
      daysLeft,
      actionDaysLeft,
      retentionDays,
      providerType: providerInfo.type,
      platformType: platform.type,
      deadlineStr,
      actionDeadlineStr,
      label,
      detail: `${baseLabel} ${baseDateStr} + ${retentionDays}日（${providerCaption}）→ ログ消失目安 ${deadlineStr}。${actionNote}`,
      urgent: isUrgent,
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

  const REJECT_STAGE_LABELS = {
    lawyer: "弁護士却下（受任見送り）",
    court: "裁判所却下",
    provider: "プロバイダ却下（ログ切れ等）",
    ip: "IP止まり（特定不可）",
  };

  const AI_PROMPT_PRESETS = [
    {
      id: "next_win",
      label: "次を成功させる作戦",
      shortDesc: "敗因の整理と、次に通る投稿の選び方・証拠準備を壁打ち",
    },
    {
      id: "retry_post",
      label: "別投稿で再挑戦",
      shortDesc: "同じ相手の別投稿から通りやすい1本を選ぶ作戦を壁打ち",
    },
    {
      id: "lawyer_consult",
      label: "弁護士への相談整理",
      shortDesc: "弁護士に確認すべき論点・質問リストと補強資料を整理",
    },
    {
      id: "cost_roi",
      label: "費用・優先順位の見直し",
      shortDesc: "着手金・回収率を踏まえた案件選定（Go/No-Go）基準を作る",
    },
  ];

  function maskForPrompt(text, anonymize) {
    const raw = String(text || "").trim();
    if (!raw || !anonymize) return raw;
    return raw
      .replace(/https?:\/\/\S+/g, "[URL省略]")
      .replace(/@[A-Za-z0-9_.-]+/g, "@[アカウントID伏せ字]")
      .replace(/神田\s*敬一\s*弁護士|神田弁護士|神田法律事務所/g, "担当弁護士");
  }

  /**
   * 未開示・却下案件を分析し、敗因ボトルネックと「次を成功させる具体策」を返す
   */
  function analyzeUndisclosedCases(undisclosedCases, options) {
    const list = Array.isArray(undisclosedCases) ? undisclosedCases : [];
    const opts = options || {};
    const stageCounts = { lawyer: 0, court: 0, provider: 0, ip: 0 };
    const reasons = [];
    let retryableCount = 0;

    for (const c of list) {
      const stage = REJECT_STAGE_LABELS[c.rejectStage] ? c.rejectStage : "lawyer";
      stageCounts[stage]++;
      if (c.rejectReason) reasons.push(String(c.rejectReason));
      if (Number(c.altPostsCount) > 0) retryableCount++;
    }

    const ranking = buildReasonRanking(reasons);
    const joinedReasons = reasons.join(" ");
    const actions = [];

    if (/明白性|意見|論評|権利侵害|悪口|侮辱/.test(joinedReasons) || stageCounts.lawyer + stageCounts.court > 0) {
      actions.push({
        tag: "投稿選定",
        title: "「意見・悪口」ではなく「事実の摘示」を含む投稿を優先",
        detail: "虚偽の経歴・犯罪歴・不正行為の断定など、客観的に真偽を検証できる投稿を選ぶと弁護士受任・裁判所判断の両方で通りやすくなります。",
      });
    }
    if (/同定|特定しにくい|本人特定/.test(joinedReasons)) {
      actions.push({
        tag: "証拠補強",
        title: "前後の文脈・引用元・リプライ連鎖も一緒に魚拓保全",
        detail: "単体投稿で誰を指すか曖昧な場合は、直前のやり取りやプロフィール・固定ツイートをセットで提示すると同定可能性が補強できます。",
      });
    }
    if (/保存期間|ログ|タイムスタンプ/.test(joinedReasons) || stageCounts.provider > 0) {
      actions.push({
        tag: "スピード対策",
        title: "発見から14日以内に着手・消去禁止命令を優先",
        detail: "携帯キャリア・掲示板は90日前後で通信ログが消えます。投稿日から逆算し、残り45日を切る前に弁護士へ回す運用が効果的です。",
      });
    }
    if (/vpn|海外|wi-?fi|ネットカフェ/i.test(joinedReasons) || stageCounts.ip > 0) {
      actions.push({
        tag: "回線対策",
        title: "同一アカウントの別時間帯・別日の投稿を複数確保",
        detail: "常時VPNでない投稿者は、別日の投稿で自宅回線や携帯回線に切り替わることがあります。複数投稿をセットで控えておくと突破口になります。",
      });
    }
    if (retryableCount > 0) {
      actions.push({
        tag: "再挑戦候補",
        title: `保存済みの別投稿（対象 ${retryableCount}件）でリベンジ検討`,
        detail: "同じ相手でも、より権利侵害が明確・またはログ保存期間内の新しい投稿に切り替えることで、調査知識を活かしつつ再挑戦できます。",
      });
    }
    if (actions.length === 0) {
      actions.push({
        tag: "予防チェック",
        title: "証拠（URL・日時・前後文脈）と90日リミットを事前確認",
        detail: "未開示案件の傾向をもとに、依頼前のチェックリストを外部AIと壁打ちして作っておくと次回以降の成功率が安定します。",
      });
    }

    const topStageKey = Object.keys(stageCounts).sort((a, b) => stageCounts[b] - stageCounts[a])[0];
    const topStage = stageCounts[topStageKey] > 0 ? REJECT_STAGE_LABELS[topStageKey] : "該当なし";

    return {
      total: list.length,
      stageCounts,
      topStage,
      topReason: ranking[0] || null,
      ranking,
      retryableCount,
      actions: actions.slice(0, 4),
      netOutOfPocket: opts.expenses
        ? Math.max(
            0,
            (Number(opts.expenses.retainerTotal) || 0) +
              (Number(opts.expenses.actualCostTotal) || 0) -
              (Number(opts.expenses.recoveredTotal) || 0)
          )
        : null,
    };
  }

  /**
   * 外部AI（ChatGPT / Claude / Gemini 等）と壁打ちするための構造化プロンプトを生成
   */
  function buildExternalAiPrompt(undisclosedCases, options) {
    const list = Array.isArray(undisclosedCases) ? undisclosedCases : [];
    const opts = options || {};
    const goal = opts.goal || "next_win";
    const anonymize = opts.anonymize !== false;
    const userNote = String(opts.userNote || "").trim();
    const expenses = opts.expenses || DEFAULT_EXPENSES;
    const analysis = analyzeUndisclosedCases(list, { expenses });
    const homeMetrics = opts.homeMetrics || null;

    const goalInstructions = {
      next_win: [
        "1. 今回の未開示案件に共通する「本当のボトルネック（投稿選定・証拠・スピード・回線）」を整理してください。",
        "2. 次に開示請求を成功させるための「通る投稿の選び方チェックリスト（5〜7項目）」を作ってください。",
        "3. 弁護士に依頼する前に私側で準備しておくべき証拠・整理メモの型を提案してください。",
      ],
      retry_post: [
        "1. 未開示になった案件のうち、同じ相手の「別投稿」で再挑戦する価値が高い順と理由を整理してください。",
        "2. 再挑戦するときに前回の却下理由（明白性・同定可能性・ログ期限など）をどう乗り越えるか具体策を出してください。",
        "3. 追加で魚拓・スクショを撮っておくべき周辺証拠（前後リプ・引用元・プロフィール等）をリスト化してください。",
      ],
      lawyer_consult: [
        "1. 担当弁護士に感情論ではなく簡潔に状況を伝えるための「相談サマリー（箇条書き）」を作成してください。",
        "2. 次回の着手前に弁護士へ確認すべき重要な質問リスト（5問）を作ってください。",
        "3. 弁護士が受任判断しやすいように、事前に揃えておくべき資料・時系列メモの項目を教えてください。",
      ],
      cost_roi: [
        "1. 現在の着手金・実費・回収状況と未開示の傾向を踏まえ、費用倒れを防ぐ「Go / No-Go 判定基準」を作ってください。",
        "2. 今後優先して着手すべき媒体・権利侵害類型と、見送るべきパターンの線引きを提案してください。",
        "3. 限られた予算で回収率・成功率を上げるための進め方（まとめ申立て・優先順位付け等）を一緒に検討してください。",
      ],
    };

    const goalMeta = AI_PROMPT_PRESETS.find((p) => p.id === goal) || AI_PROMPT_PRESETS[0];

    const lines = [];
    lines.push("あなたは、日本のSNS・掲示板における「発信者情報開示請求（情報流通プラットフォーム対処法／旧プロバイダ責任制限法）」の運用整理に詳しい法務戦略アドバイザー兼、壁打ちパートナーです。");
    lines.push("※最終的な法的判断は担当弁護士に確認する前提で、依頼者（私）が次回以降の開示成功率を上げるための実践的な作戦を一緒に壁打ちしてください。");
    lines.push("");
    lines.push(`## 今回の壁打ちテーマ：${goalMeta.label}`);
    lines.push(goalMeta.shortDesc);
    lines.push("");
    lines.push("## 全体の状況サマリー");
    if (homeMetrics) {
      lines.push(`- 開示成功率（目安）：${homeMetrics.disclosedPct}%（開示・解決 ${homeMetrics.disclosedCount}件 / 進行中 ${homeMetrics.inProgressCount}件）`);
    }
    lines.push(`- 今回の分析対象（未開示・却下）：${analysis.total}件`);
    lines.push(
      `- 止まった段階の内訳：弁護士却下 ${analysis.stageCounts.lawyer}件 ／ 裁判所却下 ${analysis.stageCounts.court}件 ／ プロバイダ却下 ${analysis.stageCounts.provider}件 ／ IP止まり ${analysis.stageCounts.ip}件`
    );
    if (analysis.topReason) {
      lines.push(`- 最多の未開示理由：${analysis.topReason.reason}（${analysis.topReason.count}件 / ${analysis.topReason.pct}%）`);
    }
    if (expenses && (expenses.retainerTotal || expenses.recoveredTotal)) {
      const net = Math.max(
        0,
        (Number(expenses.retainerTotal) || 0) +
          (Number(expenses.actualCostTotal) || 0) -
          (Number(expenses.recoveredTotal) || 0)
      );
      lines.push(
        `- 費用状況：着手金計 ${formatYen(expenses.retainerTotal)} ／ 実費 ${formatYen(expenses.actualCostTotal)} ／ 回収済 ${formatYen(expenses.recoveredTotal)}（実質持ち出し ${formatYen(net)}）`
      );
    }
    lines.push("");
    lines.push(`## 開示できなかった案件一覧${anonymize ? "（個人名・IDは匿名化済）" : ""}`);

    if (list.length === 0) {
      lines.push("- 現在、未開示・却下として登録されている案件はありません（予防的な基準作りとして相談）。");
    } else {
      list.forEach((c, idx) => {
        const label = anonymize
          ? `案件${idx + 1}（${c.id || "#" + (idx + 1)} / ${c.media || "媒体不明"}）`
          : `${c.id || "#" + (idx + 1)} ${c.name || ""}（${c.media || "媒体不明"}${c.handle ? " " + c.handle : ""}）`;
        const stageLabel = REJECT_STAGE_LABELS[c.rejectStage] || c.status || "未開示";
        const parts = [
          `段階：${stageLabel}`,
          `理由：${maskForPrompt(c.rejectReason || "詳細未記録", anonymize)}`,
          c.rightType ? `侵害類型：${c.rightType}` : "",
          c.provider ? `経由プロバイダ：${c.provider}` : "",
          c.postDate ? `投稿日：${c.postDate}` : "",
          Number(c.altPostsCount) > 0 ? `同一相手の保存済別投稿：${c.altPostsCount}件` : "",
          c.memo ? `補足：${maskForPrompt(c.memo, anonymize)}` : "",
        ].filter(Boolean);
        lines.push(`- **${label}**`);
        lines.push(`  - ${parts.join(" ／ ")}`);
      });
    }

    if (userNote) {
      lines.push("");
      lines.push("## 私からの追加メモ・希望条件");
      lines.push(maskForPrompt(userNote, anonymize));
    }

    lines.push("");
    lines.push("## 壁打ちで整理したいこと");
    (goalInstructions[goal] || goalInstructions.next_win).forEach((q) => lines.push(q));
    lines.push("");
    lines.push("## 進め方のお願い");
    lines.push("- まずは上記データから見える「最大の敗因仮説」と「次を成功させる優先アクション3つ」を簡潔に提示してください。");
    lines.push("- そのあと、作戦を具体化するために私へ3つ質問を投げかけて、対話形式（壁打ち）で深掘りしてください。");

    return lines.join("\n");
  }

  /**
   * 「関係整理」タスク用：対象案件と関連アカウント・投稿データをまとめた外部AIプロンプトを生成
   */
  function buildRelationOrgPrompt(targetCase, relatedCases, options) {
    const c = targetCase || {};
    const rel = Array.isArray(relatedCases) ? relatedCases : [];
    const opts = options || {};
    const anonymize = opts.anonymize !== false;
    const taskTitle = String(opts.taskTitle || "関係アカウントの整理").trim();
    const userNote = String(opts.userNote || "").trim();

    const fmtAccount = (item, idx) => {
      const noStr = item.no ? `#${String(item.no).padStart(2, "0")}` : `案件${idx + 1}`;
      const namePart = anonymize
        ? `${noStr}（${item.sv || item.media || "SNS"}アカウント${String.fromCharCode(65 + (idx % 26))}）`
        : `${noStr} ${item.name || ""}（${item.sv || item.media || "SNS"} ${item.id || ""}）`;
      const details = [
        item.date ? `投稿日：${item.date}` : "",
        item.pv ? `経由プロバイダ：${item.pv}` : "",
        item.snd ? `判明発信者：${anonymize ? "判明済（氏名伏せ字）" : item.snd}` : "",
        item.ps ? `現在状況：${maskForPrompt(item.ps, anonymize)}` : "",
        item.reason ? `侵害類型：${item.reason}` : "",
        item.post ? `投稿抜粋：「${maskForPrompt(item.post, anonymize)}」` : "",
      ].filter(Boolean);
      return `- **${namePart}**\n  - ${details.join(" ／ ")}`;
    };

    const lines = [];
    lines.push("あなたは、SNS・掲示板の発信者情報開示請求における「複数アカウント・複数投稿の同一人物性・関係性の整理」に詳しい法務アシスタントです。");
    lines.push("※最終的な法的評価は担当弁護士へ確認する前提で、弁護士へ提出しやすい形に情報を整理・壁打ちしてください。");
    lines.push("");
    lines.push(`## 今回こなしたいタスク：${taskTitle}`);
    lines.push("");
    lines.push(`## メイン対象アカウント・投稿${anonymize ? "（個人名・IDは伏せ字済）" : ""}`);
    lines.push(fmtAccount(c, 0));
    lines.push("");
    lines.push("## 関連が疑われる／同一発信者候補のアカウント・投稿データ");
    if (rel.length === 0) {
      lines.push("- まだ紐づく関連アカウントデータは登録されていません（特徴の洗い出しから相談）。");
    } else {
      rel.forEach((item, i) => lines.push(fmtAccount(item, i + 1)));
    }
    if (userNote) {
      lines.push("");
      lines.push("## 私からの気づき・補足メモ");
      lines.push(maskForPrompt(userNote, anonymize));
    }
    lines.push("");
    lines.push("## 整理してほしいこと");
    lines.push("1. 上記アカウント・投稿どうしの共通点（時間帯・文体・経由プロバイダ・内容の連続性）と相違点を表形式で整理してください。");
    lines.push("2. 「同一人物または同一グループの可能性」を弁護士に端的に説明するための、時系列サマリー（3〜5行）を作ってください。");
    lines.push("3. 同一性の裏付けとして追加でスクショ・魚拓を取っておくと強い証拠（リプライ関係・プロフ変更・共通URLなど）を教えてください。");
    lines.push("");
    lines.push("## 進め方のお願い");
    lines.push("- まずは弁護士へそのまま送れる「関係整理メモ（たたき台）」を出力し、不足している確認ポイントを3つ質問してください。");
    return lines.join("\n");
  }

  /**
   * 媒体別の「依頼件数・開示成功件数・開示失敗件数・回収件数」を群の棒グラフ用に自動集計
   */
  function computeMediaGroupedStats(cases) {
    const list = Array.isArray(cases) ? cases : [];
    const buckets = new Map();
    const normMedia = (c) => {
      const raw = String(c.sv || c.media || "その他").trim();
      if (/^x\b|twitter/i.test(raw)) return "X";
      if (/5ch|5ちゃんねる|ちゃんねる/i.test(raw)) return "5ch";
      return raw || "その他";
    };
    const isDisclosed = (c) => {
      const step = Number(c.step || 0);
      const st = String(c.st || c.status || "");
      const ps = String(c.ps || "");
      const snd = String(c.snd || "");
      if (c.outcome === "disclosed" || c.outcome === "settled") return true;
      if (c.k === "done" || step >= 10) return true;
      if (/開示完了|特定済|示談|振込|解決|終了/.test(st + " " + ps)) return true;
      if (snd && !/特定できず|不明|未/.test(snd)) return true;
      return false;
    };
    const isFailed = (c) => {
      if (isDisclosed(c)) return false;
      const st = String(c.st || c.status || "");
      const ps = String(c.ps || "");
      const snd = String(c.snd || "");
      if (c.outcome === "rejected" || c.k === "stop") return true;
      if (/止まった|停止|却下|不可|失敗|特定できず/.test(st + " " + ps + " " + snd)) return true;
      return false;
    };
    const isRecovered = (c) => {
      const step = Number(c.step || 0);
      const st = String(c.st || c.status || "");
      const ps = String(c.ps || "");
      if (c.k === "done" || step >= 12) return true;
      if (c.outcome === "settled" && /振込完了|回収|解決/.test(st + " " + ps)) return true;
      if (/振込完了|回収済|解決/.test(st + " " + ps)) return true;
      return false;
    };

    for (const c of list) {
      if (String(c.st || c.status || "") === "開示検討中") continue;
      const label = normMedia(c);
      if (!buckets.has(label)) {
        buckets.set(label, { media: label, requested: 0, disclosed: 0, failed: 0, recovered: 0 });
      }
      const b = buckets.get(label);
      b.requested += 1;
      if (isDisclosed(c)) b.disclosed += 1;
      if (isFailed(c)) b.failed += 1;
      if (isRecovered(c)) b.recovered += 1;
    }

    // X・5chを先頭に、他媒体は依頼件数順で並べる
    const order = (m) => (m === "X" ? 0 : m === "5ch" ? 1 : m === "その他" ? 99 : 10);
    const groups = Array.from(buckets.values()).sort((a, b) => {
      const oa = order(a.media), ob = order(b.media);
      if (oa !== ob) return oa - ob;
      return b.requested - a.requested;
    });
    const maxVal = groups.reduce((mx, g) => Math.max(mx, g.requested, g.disclosed, g.failed, g.recovered), 1);
    return { groups, maxVal };
  }

  /**
   * 媒体別の「依頼〜開示までにかかる平均スケジュール感」を算出（詳細ポップアップ用内訳つき）
   */
  function computeMediaScheduleStats(cases) {
    const grouped = computeMediaGroupedStats(cases);
    const byMedia = new Map(grouped.groups.map((g) => [g.media, g]));
    const templates = [
      {
        key: "X",
        media: "X (Twitter)",
        totalLabel: "約 4.5〜6ヶ月",
        avgDays: 155,
        summary: "海外法人あての手続きのため、IP開示に1.5〜2ヶ月ほどかかります",
        stages: [
          { key: "prep", label: "依頼・証拠整理〜申立て", range: "約2〜3週間", days: 18, note: "委任状・陳述書の準備と権利侵害の立証整理を行います。" },
          { key: "site", label: "裁判所 → X社（IP・ログイン開示）", range: "約1.5〜2ヶ月", days: 52, note: "X社（米国法人）への送達・審理を経てログイン時IP等を受領します。" },
          { key: "pv", label: "経由プロバイダ（契約者情報開示）", range: "約2.5〜3ヶ月", days: 85, note: "通信会社から発信者への意見照会を経て、氏名・住所が開示されます。" },
        ],
        postNote: "※ 発信者特定後、示談交渉〜振込回収まではさらに約1〜2ヶ月が目安です。",
        tip: "Xはログイン時IP型のため、投稿から日が経っていても相手が使い続けていれば開示できるケースがあります。ただし早めの着手が有利です。",
      },
      {
        key: "5ch",
        media: "5ch / 掲示板",
        totalLabel: "約 3.5〜5ヶ月",
        avgDays: 125,
        summary: "サイト側のIP仮処分が比較的早く、全体もXより短めです",
        stages: [
          { key: "prep", label: "依頼・証拠整理〜申立て", range: "約1〜2週間", days: 14, note: "対象レスの魚拓・前後文脈を整理し、仮処分をスピーディに申立てます。" },
          { key: "site", label: "サイト側（IP開示仮処分）", range: "約3〜5週間", days: 31, note: "投稿時IPの保存期間（携帯約90日）に間に合わせるため最速で進めます。" },
          { key: "pv", label: "経由プロバイダ（契約者情報開示）", range: "約2〜3ヶ月", days: 80, note: "ログ保全をかけたうえでプロバイダから氏名・住所の開示を受けます。" },
        ],
        postNote: "※ 発信者特定後、示談交渉〜振込回収まではさらに約1〜2ヶ月が目安です。",
        tip: "5chは投稿時のIPのみ残るため、投稿から45日以内の着手が理想です。VPN経由のレスはプロバイダ段階で止まりやすい点に注意。",
      },
      {
        key: "その他",
        media: "その他（Instagram・TikTok等）",
        totalLabel: "約 5〜7ヶ月",
        avgDays: 180,
        summary: "海外プラットフォーム審査が長めのため、余裕を持った計画が必要です",
        stages: [
          { key: "prep", label: "依頼・証拠整理〜申立て", range: "約2〜3週間", days: 20, note: "投稿URL・アカウントID・魚拓を揃え、海外法人向け申立書を作成します。" },
          { key: "site", label: "サイト側（IP・アカウント開示）", range: "約2〜3ヶ月", days: 75, note: "海外法人とのやり取り・英訳資料の確認に時間がかかりやすい工程です。" },
          { key: "pv", label: "経由プロバイダ（契約者情報開示）", range: "約2.5〜3ヶ月", days: 85, note: "プロバイダの意見照会・開示命令を経て発信者が特定されます。" },
        ],
        postNote: "※ 発信者特定後、示談交渉〜振込回収まではさらに約1〜2ヶ月が目安です。",
        tip: "ストーリーズやリールは消えやすいため、見つけたその日にURL登録と魚拓保全を済ませておくとスムーズです。",
      },
    ];

    return templates.map((tpl) => {
      const stat = byMedia.get(tpl.key) || { requested: 0, disclosed: 0, failed: 0, recovered: 0 };
      return {
        ...tpl,
        requested: stat.requested,
        disclosed: stat.disclosed,
        failed: stat.failed,
        recovered: stat.recovered,
      };
    });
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

  const LIMIT_BADGE_STYLES = {
    urgent: { bg: "rgba(194,67,42,0.10)", border: "rgba(194,67,42,0.34)", color: "#C2432A" },
    expired: { bg: "rgba(194,67,42,0.13)", border: "rgba(184,52,27,0.38)", color: "#B8341B" },
    warning: { bg: "rgba(198,125,22,0.11)", border: "rgba(154,91,6,0.30)", color: "#9A5B06" },
    login_fallback: { bg: "rgba(198,125,22,0.11)", border: "rgba(154,91,6,0.30)", color: "#9A5B06" },
    normal: { bg: "rgba(45,106,79,0.09)", border: "rgba(45,106,79,0.28)", color: "#2D6A4F" },
    preserved: { bg: "rgba(36,112,79,0.10)", border: "rgba(36,112,79,0.30)", color: "#24704F" },
    cleared: { bg: "rgba(36,112,79,0.10)", border: "rgba(36,112,79,0.30)", color: "#24704F" },
    stopped: { bg: "rgba(90,78,82,0.08)", border: "rgba(90,78,82,0.24)", color: "#5A4E52" },
    untraceable: { bg: "rgba(90,78,82,0.08)", border: "rgba(90,78,82,0.24)", color: "#5A4E52" },
    unknown: { bg: "rgba(90,78,82,0.08)", border: "rgba(90,78,82,0.24)", color: "#5A4E52" },
  };

  function formatLimitBoxParts(res) {
    if (!res) return { k: "開示リミット", v: "未設定" };
    switch (res.mode) {
      case "urgent":
      case "warning":
      case "normal":
        return {
          k: "開示リミット",
          v: typeof res.daysLeft === "number" ? `あと${Math.max(0, res.daysLeft)}日` : res.label,
        };
      case "expired":
        return { k: "開示リミット", v: "期限超過" };
      case "login_fallback":
        return { k: "X ログイン型", v: "90日経過" };
      case "preserved":
        return { k: "ログ保存", v: "保全済" };
      case "cleared":
        return { k: "開示手続", v: res.phase === "resolved" ? "解決済" : "特定済" };
      case "stopped":
        return { k: "開示手続", v: "手続停止" };
      case "untraceable":
        return { k: "回線判定", v: "特定困難" };
      default:
        return { k: "開示リミット", v: "未設定" };
    }
  }

  /**
   * ブラウザDOMへ自動計算結果を反映（角丸四角タイル・色分け＋タップ時の計算根拠表示）
   * @param {string|Date|Object} postDateOrCase
   * @param {string|Object} [statusTextOrOpts]
   * @param {Object} [options]
   */
  function applyDisclosureLimitToDetail(postDateOrCase, statusTextOrOpts, options) {
    if (typeof document === "undefined") return null;
    const badge = document.getElementById("kd-limit-badge");
    if (!badge) return null;
    const res = calcDisclosureLimit(postDateOrCase, statusTextOrOpts, options);
    const parts = formatLimitBoxParts(res);
    const kEl = badge.querySelector(".kd-limit-k");
    const vEl = badge.querySelector(".kd-limit-v");
    if (kEl && vEl) {
      kEl.textContent = parts.k;
      vEl.textContent = parts.v;
    } else {
      const span = badge.querySelector("span");
      if (span) span.textContent = res.label;
    }

    const st = LIMIT_BADGE_STYLES[res.mode] || LIMIT_BADGE_STYLES.unknown;
    badge.style.background = st.bg;
    badge.style.borderColor = st.border;
    badge.style.color = st.color;
    badge.style.cursor = "pointer";
    badge.dataset.limitMode = res.mode;
    badge.title = res.detail || (res.deadlineStr ? `ログ保存目安期限：${res.deadlineStr}` : res.label);
    badge.onclick = function () {
      if (typeof window !== "undefined" && typeof window.showToast === "function") {
        window.showToast(res.detail || res.label);
      }
    };
    return res;
  }

  return {
    DEFAULT_LIMIT_DAYS,
    FIXED_LINE_LIMIT_DAYS,
    IP_DISCLOSURE_LEAD_DAYS,
    PRESERVATION_LEAD_DAYS,
    DEFAULT_SAMPLE_CASES,
    DEFAULT_EXPENSES,
    REJECT_STAGE_LABELS,
    AI_PROMPT_PRESETS,
    parseDateLoose,
    resolveProviderRetention,
    resolvePlatformType,
    resolveDisclosurePhase,
    calcDisclosureLimit,
    computeHomeMetrics,
    computeMediaGroupedStats,
    computeMediaScheduleStats,
    computeGloomMetrics,
    buildReasonRanking,
    generateAiAdvice,
    analyzeUndisclosedCases,
    buildExternalAiPrompt,
    buildRelationOrgPrompt,
    formatYen,
    applyDisclosureLimitToDetail,
  };
});
