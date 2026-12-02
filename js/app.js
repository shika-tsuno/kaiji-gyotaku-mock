/* ============================================================
   共通ラインアイコン（ガイドライン準拠 stroke-width: 2）
   ============================================================ */
const UI_ICON_PATHS = {
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  circle: '<circle cx="12" cy="12" r="9"/>',
};
function uiIcon(name, cls = 'sm') {
  const p = UI_ICON_PATHS[name] || UI_ICON_PATHS.circle;
  return `<svg class="ui-ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
}

/* ============================================================
   Supabase 接続 & クラウド連携アダプター (SupabaseStore)
   ============================================================ */
const SupabaseStore = {
  client: null,
  currentUser: null,
  session: null,
  CONFIG_KEY: "kaiji_supabase_config",

  // デフォルト設定（window.SUPABASE_CONFIG または localStorage）
  getConfig() {
    try {
      const stored = localStorage.getItem(this.CONFIG_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return {
      url: window.SUPABASE_URL || "",
      anonKey: window.SUPABASE_ANON_KEY || ""
    };
  },

  saveConfig(url, anonKey) {
    const cfg = { url: (url || "").trim(), anonKey: (anonKey || "").trim() };
    localStorage.setItem(this.CONFIG_KEY, JSON.stringify(cfg));
    return this.init();
  },

  init() {
    const cfg = this.getConfig();
    if (window.supabase && cfg.url && cfg.anonKey) {
      try {
        this.client = window.supabase.createClient(cfg.url, cfg.anonKey);
        this.client.auth.onAuthStateChange((event, session) => {
          this.session = session;
          this.currentUser = session ? session.user : null;
          this.updateUiState();
        });
        this.client.auth.getSession().then(({ data: { session } }) => {
          this.session = session;
          this.currentUser = session ? session.user : null;
          this.updateUiState();
        });
        return true;
      } catch (err) {
        console.error("Supabase init error:", err);
      }
    }
    this.updateUiState();
    return false;
  },

  async signInWithOtp(email) {
    if (!this.client) throw new Error("Supabase接続先が設定されていません");
    const { data, error } = await this.client.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin + window.location.pathname }
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    if (this.client) {
      await this.client.auth.signOut();
      this.currentUser = null;
      this.session = null;
      this.updateUiState();
    }
  },

  updateUiState() {
    const statusBtn = document.getElementById("btn-cloud-status");
    const iconEl = document.getElementById("cloud-status-icon");
    const textEl = document.getElementById("cloud-status-text");
    const loggedInBox = document.getElementById("auth-logged-in-box");
    const loginBox = document.getElementById("auth-login-box");
    const emailEl = document.getElementById("auth-user-email");

    if (this.currentUser) {
      if (iconEl) iconEl.innerHTML = uiIcon("checkCircle", "sm");
      if (textEl) textEl.textContent = "連携中";
      if (statusBtn) statusBtn.style.color = "#15803D";
      if (loggedInBox) loggedInBox.style.display = "block";
      if (loginBox) loginBox.style.display = "none";
      if (emailEl) emailEl.textContent = this.currentUser.email || "ユーザー";
    } else {
      const isConfigured = !!this.client;
      if (iconEl) iconEl.innerHTML = uiIcon(isConfigured ? "cloud" : "settings", "sm");
      if (textEl) textEl.textContent = isConfigured ? "クラウド連携設定を開く" : "クラウド連携を設定する";
      if (statusBtn) statusBtn.style.color = "#FFFFFF";
      if (loggedInBox) loggedInBox.style.display = "none";
      if (loginBox) loginBox.style.display = "block";
    }
  },

  // バックエンド (Cloud Run) の /api/capture または /capture を呼び出し
  async captureUrl(targetUrl, crimeTypes = []) {
    const endpoint = "/api/capture";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        url: targetUrl,
        saveToStorage: true,
        format: "json"
      })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: "capture_failed" }));
      throw new Error(err.message || err.error || "撮影に失敗しました");
    }
    return await res.json();
  }
};

/* ============================================================
   UI操作・モーダル・イベント制御
   ============================================================ */
let lastCaptureResult = null;

function openAuthModal() {
  const cfg = SupabaseStore.getConfig();
  const urlInp = document.getElementById("cfg-supabase-url");
  const keyInp = document.getElementById("cfg-supabase-key");
  if (urlInp && cfg.url) urlInp.value = cfg.url;
  if (keyInp && cfg.anonKey) keyInp.value = cfg.anonKey;
  SupabaseStore.updateUiState();
  document.getElementById("auth-modal").classList.add("active");
}

function closeAuthModal() {
  document.getElementById("auth-modal").classList.remove("active");
}

function openUrlCaptureModal(prefillUrl) {
  document.getElementById("capture-url-input").value = typeof prefillUrl === "string" ? prefillUrl : "";
  document.getElementById("capture-progress-box").style.display = "none";
  document.getElementById("capture-result-box").style.display = "none";
  document.getElementById("btn-exec-capture").disabled = false;
  document.getElementById("url-capture-modal").classList.add("active");
}

function closeUrlCaptureModal() {
  document.getElementById("url-capture-modal").classList.remove("active");
}

async function handleSendMagicLink() {
  const email = (document.getElementById("auth-email-input").value || "").trim();
  if (!email || !email.includes("@")) {
    showToast("有効なメールアドレスを入力してください");
    return;
  }
  const btn = document.getElementById("btn-send-magiclink");
  btn.disabled = true;
  btn.textContent = "送信中...";
  try {
    await SupabaseStore.signInWithOtp(email);
    showToast("ログインリンクを送信しました！メールをご確認ください");
    closeAuthModal();
  } catch (err) {
    showToast("送信失敗: " + err.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = uiIcon("mail", "sm") + "ログインリンクを送信";
  }
}

async function handleSignOut() {
  await SupabaseStore.signOut();
  showToast("ログアウトしました");
  closeAuthModal();
}

function handleSaveSupabaseConfig() {
  const url = document.getElementById("cfg-supabase-url").value;
  const key = document.getElementById("cfg-supabase-key").value;
  const ok = SupabaseStore.saveConfig(url, key);
  if (ok) {
    showToast("Supabaseに再接続しました");
  } else {
    showToast("URLとAnon Keyを入力してください");
  }
}

async function fetchXMetadataClient(rawUrl) {
  const m = String(rawUrl).match(/https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([^/?#]+)\/status\/(\d+)/i);
  if (!m) return null;
  const [, user, statusId] = m;
  const res = await fetch(`https://api.fxtwitter.com/${encodeURIComponent(user)}/status/${statusId}`);
  if (!res.ok) throw new Error("X投稿の取得に失敗しました（削除・鍵アカウントの可能性）");
  const json = await res.json();
  const tw = json && json.tweet;
  if (!tw) throw new Error("投稿データが見つかりませんでした");
  const normUrl = `https://x.com/${tw.author?.screen_name || user}/status/${statusId}`;
  const rawHashSrc = `${normUrl}|${tw.text || ""}|${tw.created_at || ""}`;
  let sha256 = "";
  if (window.crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(rawHashSrc));
    sha256 = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  const dt = tw.created_at ? new Date(tw.created_at) : new Date();
  const pad2 = n => String(n).padStart(2, "0");
  const dateStr = `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
  const timeStr = `${pad2(dt.getHours())}:${pad2(dt.getMinutes())} · ${dt.getFullYear()}年${dt.getMonth() + 1}月${dt.getDate()}日`;
  const now = new Date();
  const capStr = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())} ${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())} JST`;
  return {
    url: normUrl,
    sha256: sha256 || "client-hash-" + statusId,
    captured: capStr,
    meta: {
      name: tw.author?.name || user,
      handle: "@" + (tw.author?.screen_name || user),
      userId: tw.author?.id || "",
      avatar: tw.author?.avatar_url || "",
      text: tw.text || "",
      date: dateStr,
      timeLabel: timeStr,
      views: tw.views ? (tw.views >= 10000 ? (tw.views / 10000).toFixed(1) + "万" : String(tw.views)) : "-",
      likes: tw.likes ?? 0,
      retweets: tw.retweets ?? 0,
      replies: tw.replies ?? 0,
      bookmarks: tw.bookmarks ?? 0,
      media: (tw.media && Array.isArray(tw.media.all)) ? tw.media.all.map(x => x.url).filter(Boolean) : [],
      statusId
    }
  };
}

async function handleExecuteCapture() {
  const urlInp = document.getElementById("capture-url-input");
  const url = (urlInp.value || "").trim();
  if (!url || !/^https?:\/\//i.test(url)) {
    showToast("https:// から始まるURLを入力してください");
    return;
  }

  const crimes = [...document.querySelectorAll('input[name="crime-type"]:checked')].map(e => e.value);
  const btn = document.getElementById("btn-exec-capture");
  const progressBox = document.getElementById("capture-progress-box");
  const resultBox = document.getElementById("capture-result-box");

  btn.disabled = true;
  progressBox.style.display = "block";
  resultBox.style.display = "none";

  try {
    let res = null;
    try {
      res = await SupabaseStore.captureUrl(url, crimes);
    } catch {
      res = await fetchXMetadataClient(url);
      if (!res) throw new Error("Xの投稿URLを入力してください");
    }
    lastCaptureResult = { ...res, crimes, originalUrl: url };

    progressBox.style.display = "none";
    resultBox.style.display = "block";

    document.getElementById("result-sha256").textContent = res.sha256 || "計算完了";
    const imgEl = document.getElementById("result-preview-img");
    if (res.storage && res.storage.signedUrl) {
      imgEl.src = res.storage.signedUrl;
      imgEl.style.display = "inline-block";
    } else if (res.meta && res.meta.avatar) {
      imgEl.src = res.meta.avatar;
      imgEl.style.display = "inline-block";
    } else {
      imgEl.style.display = "none";
    }
    showToast("アイコン・投稿情報の取得＆保全に成功しました");
  } catch (err) {
    progressBox.style.display = "none";
    btn.disabled = false;
    showToast("取得失敗: " + err.message);
  }
}

function handleAddToCaseList() {
  if (lastCaptureResult && window.__casesApi && window.__casesApi.addFromCapture) {
    const added = window.__casesApi.addFromCapture(lastCaptureResult);
    closeUrlCaptureModal();
    showToast(`#${String(added.no).padStart(2, '0')} ${added.name} を案件一覧に追加しました`);
    handleTabClick("cases");
    return;
  }
  closeUrlCaptureModal();
  showToast("事案一覧に保全記録を追加しました");
  handleTabClick("cases");
}

/* ============================================================
   ビュー遷移 ＆ 5タブ制御（案件・分析・ホーム・タスク・その他）
   ============================================================ */
const TAB_VIEW_MAP = {
  cases: 'view-cases',
  analytics: 'view-analytics',
  home: 'view-home',
  tasks: 'view-tasks',
  more: 'view-qa'
};
const MAIN_VIEW_IDS = new Set(Object.values(TAB_VIEW_MAP));
let currentViewId = 'view-home';
const viewHistory = [];

function switchView(viewId, recordHistory = true) {
  if (recordHistory && currentViewId && currentViewId !== viewId) {
    viewHistory.push(currentViewId);
    if (viewHistory.length > 20) viewHistory.shift();
  }
  document.querySelectorAll('.view-page').forEach(el => {
    el.classList.remove('active');
  });
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
    currentViewId = viewId;
  }
  // グラフを含むビューが表示されたら幅を再計測して描画
  if (viewId === 'view-analytics' || viewId === 'view-home') {
    requestAnimationFrame(() => {
      if (window.redrawAnalytics) window.redrawAnalytics();
    });
  }
}

function goBackView() {
  const prev = viewHistory.pop() || 'view-cases';
  switchView(prev, false);
  // メインタブに戻った場合はアクティブタブも同期
  Object.entries(TAB_VIEW_MAP).forEach(([tab, vid]) => {
    if (vid === prev) {
      document.querySelectorAll('.tab-item').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-tab') === tab);
      });
    }
  });
}

/* 左から右へのフリック／スワイプで前の画面へ戻る */
function initSwipeBackGesture() {
  const appEl = document.getElementById('app-container') || document.body;
  if (!appEl) return;

  let indicator = document.getElementById('swipe-back-indicator');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.id = 'swipe-back-indicator';
    indicator.className = 'swipe-back-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    indicator.innerHTML = '<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>';
    document.body.appendChild(indicator);
  }

  let tracking = false;
  let locked = null; // 'back' | 'vertical' | null
  let startX = 0;
  let startY = 0;
  let lastDx = 0;
  let startTime = 0;
  let activePage = null;

  function canSwipeBack() {
    return viewHistory.length > 0 || !MAIN_VIEW_IDS.has(currentViewId);
  }

  function hasHorizontallyScrolledAncestor(el) {
    let cur = el;
    while (cur && cur !== appEl && cur !== document.body) {
      if (cur.scrollWidth > cur.clientWidth + 4 && cur.scrollLeft > 0) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function resetVisual() {
    indicator.classList.remove('show', 'ready');
    indicator.style.transform = 'translate3d(-44px, -50%, 0)';
    if (activePage) {
      activePage.style.transition = 'transform 0.2s ease';
      activePage.style.transform = '';
      const targetPage = activePage;
      setTimeout(() => {
        if (targetPage) targetPage.style.transition = '';
      }, 220);
      activePage = null;
    }
    tracking = false;
    locked = null;
    lastDx = 0;
  }

  appEl.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    if (!canSwipeBack()) return;
    if (document.querySelector('.modal-overlay.active, .media-lightbox.active')) return;

    const target = e.target;
    if (target && target.closest('.sr-court, input, textarea, select, [contenteditable]')) return;
    if (hasHorizontallyScrolledAncestor(target)) return;

    const t = e.touches[0];
    const rect = appEl.getBoundingClientRect();
    const relX = t.clientX - rect.left;
    // 左端〜中央寄りからの左→右フリックを受け付け
    if (relX < 0 || relX > rect.width * 0.65) return;

    tracking = true;
    locked = null;
    startX = t.clientX;
    startY = t.clientY;
    lastDx = 0;
    startTime = performance.now();
    activePage = document.querySelector('.view-page.active');
  }, { passive: true });

  appEl.addEventListener('touchmove', (e) => {
    if (!tracking || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;

    if (!locked) {
      if (Math.hypot(dx, dy) < 10) return;
      if (dx > 0 && dx > Math.abs(dy) * 1.35) {
        locked = 'back';
        if (activePage) activePage.style.transition = 'none';
      } else {
        locked = 'vertical';
        tracking = false;
        return;
      }
    }

    if (locked === 'back') {
      lastDx = Math.max(0, dx);
      const progress = Math.min(1, lastDx / 68);
      const tx = -44 + progress * 44;
      indicator.classList.add('show');
      indicator.classList.toggle('ready', lastDx >= 68);
      indicator.style.transform = `translate3d(${tx.toFixed(1)}px, -50%, 0)`;
      if (activePage) {
        const shift = Math.min(lastDx * 0.25, 42);
        activePage.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      }
    }
  }, { passive: true });

  appEl.addEventListener('touchend', () => {
    if (!tracking) return;
    const dt = Math.max(1, performance.now() - startTime);
    const velocity = lastDx / dt;
    const shouldGoBack = locked === 'back' && (lastDx >= 68 || (lastDx >= 40 && velocity >= 0.42));
    resetVisual();
    if (shouldGoBack) {
      goBackView();
    }
  }, { passive: true });

  appEl.addEventListener('touchcancel', () => {
    if (tracking) resetVisual();
  }, { passive: true });
}

function handleTabClick(tabName) {
  document.querySelectorAll('.tab-item').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-tab') === tabName);
  });
  const viewId = TAB_VIEW_MAP[tabName] || 'view-home';
  if (currentViewId === viewId) {
    const el = document.getElementById(viewId);
    if (el) el.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  switchView(viewId, true);
}

function openChatFromBubble() {
  switchView('view-post-detail', true);
  switchKarteTab('chat');
}

const KARTE_TITLES = {
  post: '投稿詳細',
  account: 'アカウント詳細',
  sender: '発信者情報',
  docs: '書類・証拠',
  chat: 'チャット'
};

function switchKarteTab(tabKey) {
  const valid = KARTE_TITLES[tabKey] ? tabKey : 'post';
  document.querySelectorAll('#view-post-detail .karte-tab').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-ktab') === valid);
  });
  document.querySelectorAll('#view-post-detail .karte-panel').forEach(el => {
    el.classList.toggle('active', el.id === 'kpanel-' + valid);
  });
  const titleEl = document.getElementById('detail-nav-title');
  if (titleEl) titleEl.textContent = KARTE_TITLES[valid];
  const detailView = document.getElementById('view-post-detail');
  if (detailView) detailView.scrollTop = 0;
}

function sendKarteChat() {
  const input = document.getElementById('karte-chat-input');
  const box = document.getElementById('karte-chat-messages');
  if (!input || !box) return;
  const text = input.value.trim();
  if (!text) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const div = document.createElement('div');
  div.style.cssText = 'display:flex; justify-content:flex-end;';
  div.innerHTML = `<div style="background:linear-gradient(135deg, #D4553B 0%, #C2432A 100%); color:#FFFFFF; padding:9px 12px; border-radius:14px 14px 4px 14px; font-size:12px; line-height:1.45; max-width:82%; box-shadow:0 3px 10px rgba(194,67,42,0.22);">
    ${text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}
    <div style="font-size:9.5px; color:rgba(255,255,255,0.85); text-align:right; margin-top:3px;">送信済 ${hh}:${mm}</div>
  </div>`;
  box.appendChild(div);
  input.value = '';
  showToast('弁護士へメッセージを送信しました');
}

function openQuickModal() {
  document.getElementById('quick-modal').classList.add('active');
}
function closeQuickModal() {
  document.getElementById('quick-modal').classList.remove('active');
}

function closeModalIfOutside(e, modalEl) {
  if (e.target === modalEl) {
    modalEl.classList.remove('active');
  }
}

function sendUnifiedChat() {
  const inp = document.getElementById('unified-chat-input');
  const list = document.getElementById('unified-chat-list');
  if (!inp || !list) return;
  const text = (inp.value || '').trim();
  if (!text) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const div = document.createElement('div');
  div.style.cssText = 'display:flex; justify-content:flex-end;';
  div.innerHTML = `<div style="background:linear-gradient(135deg, #D4553B 0%, #C2432A 100%); color:#FFFFFF; padding:10px 12px; border-radius:14px 14px 4px 14px; font-size:12.5px; line-height:1.5; max-width:82%; box-shadow:0 3px 10px rgba(194,67,42,0.22);">${text.replace(/</g, '&lt;')}<div style="font-size:9.5px; color:rgba(255,255,255,0.85); text-align:right; margin-top:3px;">送信済 ${hh}:${mm}</div></div>`;
  list.appendChild(div);
  inp.value = '';
  div.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

function openUnifiedChatAt(label) {
  switchView('view-chat-thread', true);
  if (label) showToast(`統合チャット：${label} を表示`);
}

function openFlowchartInMore() {
  handleTabClick('more');
  const acc = document.getElementById('more-acc-flowchart');
  if (acc) {
    acc.classList.add('open');
    setTimeout(() => acc.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  }
}

const CASE_PROGRESS_STEPS = [
  { step: 1, title: '証拠整理・弁護士へ共有', short: '弁護士に連絡済', defaultSt: '準備中', defaultK: 'warn' },
  { step: 2, title: '開示可能性確認・弁護士準備', short: '弁護士が準備中', defaultSt: '準備中', defaultK: 'go' },
  { step: 3, title: '依頼者書類の署名・発送', short: '書類発送待ち', defaultSt: '依頼者待ち', defaultK: 'warn' },
  { step: 4, title: '弁護士が申立て最終準備', short: '申立準備中', defaultSt: '準備中', defaultK: 'go' },
  { step: 5, title: '発信者情報開示命令・仮処分申立て', short: '開示命令申立て', defaultSt: '進行中', defaultK: 'go' },
  { step: 6, title: '裁判所による開示命令', short: '開示命令発令', defaultSt: '進行中', defaultK: 'go' },
  { step: 7, title: 'ウェブ期日・仮処分審理', short: 'ウェブ期日待ち', defaultSt: '進行中', defaultK: 'go' },
  { step: 8, title: 'サイト側（X等）のIP開示待ち／受領', short: 'X側IP開示待ち', defaultSt: '進行中', defaultK: 'go' },
  { step: 9, title: '経由プロバイダ特定・開示請求', short: 'プロバイダ照会中', defaultSt: '進行中', defaultK: 'go' },
  { step: 10, title: '発信者特定・示談交渉', short: '示談交渉中', defaultSt: '進行中', defaultK: 'go' },
  { step: 11, title: '示談了承・振込待ち', short: '振込待ち', defaultSt: '進行中', defaultK: 'go' },
  { step: 12, title: '振込完了・解決', short: '振込完了（解決）', defaultSt: '終了', defaultK: 'done' },
];

function escapeHtmlSafe(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatShortDateLabel(ymd) {
  const s = String(ymd || '').trim();
  const m = s.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (m) return `${Number(m[2])}/${Number(m[3])}`;
  return s || '';
}

function loadCaseProgressStore() {
  try {
    const raw = JSON.parse(localStorage.getItem('kaiji_case_progress_v2') || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function saveCaseProgressStore(store) {
  try {
    localStorage.setItem('kaiji_case_progress_v2', JSON.stringify(store));
  } catch {}
}

function renderCaseProgressTimeline(d) {
  const tl = document.getElementById('kd-timeline');
  const sum = document.getElementById('kd-prog-summary');
  if (!tl || !d) return;

  const isStopped = d.k === 'stop' || d.st === '止まった';
  const isResolved = !isStopped && (d.k === 'done' || d.st === '終了' || Number(d.step) >= 12);
  const curStep = Math.max(1, Math.min(12, Number(d.step) || 1));
  const pct = Math.round((curStep / 12) * 100);
  const pillCls = isStopped ? 'stop' : isResolved ? 'done' : d.k === 'warn' ? 'warn' : 'go';
  const stepMeta = CASE_PROGRESS_STEPS[curStep - 1] || CASE_PROGRESS_STEPS[0];

  if (sum) {
    const stepSummaryLabel = isStopped
      ? `Step ${String(curStep).padStart(2, '0')} / 12 で停止`
      : isResolved
        ? '全12ステップ完了（解決）'
        : `Step ${String(curStep).padStart(2, '0')} / 12`;
    sum.innerHTML = `
      <div class="kd-prog-summary-top">
        <span class="kd-prog-step-lbl">${stepSummaryLabel}<small>${escapeHtmlSafe(stepMeta.short)}</small></span>
        <span class="kd-prog-pill ${pillCls}">${escapeHtmlSafe(d.st || stepMeta.defaultSt)}</span>
      </div>
      <div class="kd-prog-track"><div class="kd-prog-fill ${pillCls}" style="width:${pct}%"></div></div>
    `;
  }

  const milestones = d.milestones || {};
  const postDateShort = formatShortDateLabel(d.date) || '記録済';
  const contextParts = [];
  if (d.snd && d.snd !== '特定できず') contextParts.push(`発信者：${d.snd}`);
  if (d.pv) contextParts.push(`経由プロバイダ：${d.pv}`);
  const activeMilestone = milestones[curStep] || {};
  const activeMemo = activeMilestone.memo || contextParts.join(' ・ ');
  const activeDate = activeMilestone.date || '';

  const linePct = isResolved ? 100 : isStopped ? 100 : Math.min(92, Math.max(12, Math.round((curStep / 13) * 100)));
  const lineGrad = isResolved
    ? 'linear-gradient(180deg, #5A4E52 0%, #24704F 100%)'
    : isStopped
      ? 'linear-gradient(180deg, #5A4E52 0%, #7E7296 100%)'
      : `linear-gradient(180deg, #5A4E52 0%, #C2432A ${linePct}%, #D6CECA ${Math.min(100, linePct + 6)}%, #D6CECA 100%)`;

  const rows = [];
  // 起点：投稿・魚拓保全
  rows.push(`
    <div class="kd-tl-item is-done">
      <div class="kd-tl-dot"></div>
      <div class="kd-tl-row">
        <span class="kd-tl-name"><span class="kd-tl-num">起点</span><span>対象投稿の発生・魚拓保全（${escapeHtmlSafe(d.sv || 'X')}）</span></span>
        <span class="kd-tl-date">${escapeHtmlSafe(postDateShort)}</span>
      </div>
    </div>
  `);

  const maxStepToRender = isStopped ? curStep : 12;
  for (let i = 1; i <= maxStepToRender; i++) {
    const meta = CASE_PROGRESS_STEPS[i - 1];
    const numStr = String(i).padStart(2, '0');
    const ms = milestones[i] || {};

    if (i < curStep) {
      rows.push(`
        <div class="kd-tl-item is-done">
          <div class="kd-tl-dot"></div>
          <div class="kd-tl-row">
            <span class="kd-tl-name"><span class="kd-tl-num">${numStr}</span><span>${escapeHtmlSafe(meta.title)}</span></span>
            <span class="kd-tl-date">${escapeHtmlSafe(ms.date || '済')}</span>
          </div>
          ${ms.memo ? `<div class="kd-tl-submemo">${escapeHtmlSafe(ms.memo)}</div>` : ''}
        </div>
      `);
    } else if (i === curStep) {
      const stateCls = isResolved ? ' is-resolved' : isStopped ? ' is-stopped' : '';
      const tagText = isResolved
        ? `完了${activeDate ? ' · ' + activeDate : ''}`
        : isStopped
          ? `手続停止${activeDate ? ' · ' + activeDate : ''}`
          : `いま · Step ${numStr}${activeDate ? '（' + activeDate + '）' : ''}`;
      const badgeText = isResolved
        ? '解決済'
        : isStopped
          ? '停止'
          : d.nextDate
            ? '期日・期限あり'
            : (d.st || '進行中');
      const nextHtml = !isResolved && !isStopped && d.nextDate ? `
        <div class="kd-tl-next">
          <span class="kd-tl-next-ic">${uiIcon("calendar", "sm solo")}</span>
          <div>
            <div class="kd-tl-next-lbl">${escapeHtmlSafe(d.nextLabel || '次回期日・予定')}</div>
            <div class="kd-tl-next-val">${escapeHtmlSafe(d.nextDate)}</div>
          </div>
        </div>
      ` : '';

      const stoppedAiBtnHtml = isStopped
        ? `<button type="button" class="kd-tl-ai-btn" onclick="openUndisclosedAiStudio('#${String(d.no).padStart(2, '0')}')">${uiIcon("sparkles", "xs")}この未開示案件を外部AIと壁打ちする ›</button>`
        : '';

      rows.push(`
        <div class="kd-tl-item is-current${stateCls}">
          <div class="kd-tl-dot"></div>
          <div class="kd-tl-card">
            <div class="kd-tl-card-hd">
              <span class="kd-tl-card-tag">${escapeHtmlSafe(tagText)}</span>
              <span class="kd-tl-card-badge">${escapeHtmlSafe(badgeText)}</span>
            </div>
            <div class="kd-tl-card-title">${escapeHtmlSafe(d.ps || meta.title)}</div>
            <div class="kd-tl-card-step">Step ${numStr}：${escapeHtmlSafe(meta.title)}</div>
            ${activeMemo ? `<div class="kd-tl-card-memo">${escapeHtmlSafe(activeMemo)}</div>` : ''}
            ${nextHtml}
            ${stoppedAiBtnHtml}
          </div>
          ${isStopped ? '<div class="kd-tl-stopped-note">※ 以降のステップ（Step ' + String(curStep + 1).padStart(2, '0') + '〜12）は手続停止のため進行していません</div>' : ''}
        </div>
      `);
    } else {
      rows.push(`
        <div class="kd-tl-item is-upcoming">
          <div class="kd-tl-dot"></div>
          <div class="kd-tl-row">
            <span class="kd-tl-name"><span class="kd-tl-num">${numStr}</span><span>${escapeHtmlSafe(meta.title)}</span></span>
            <span class="kd-tl-date">予定</span>
          </div>
        </div>
      `);
    }
  }

  tl.innerHTML = `<div class="kd-tl-line" style="background:${lineGrad};"></div>` + rows.join('');
}

function openAddProgressModal() {
  const stepSel = document.getElementById('prog-step-select');
  const cur = window.__casesApi && typeof window.__casesApi.getCurrentCase === 'function'
    ? window.__casesApi.getCurrentCase()
    : null;
  if (stepSel && cur) {
    const nextStep = cur.k === 'stop' ? 'stop' : String(Math.min(12, (Number(cur.step) || 1) + (cur.step >= 12 ? 0 : 1)));
    stepSel.value = nextStep;
  }
  const dateInp = document.getElementById('prog-date-input');
  if (dateInp) dateInp.value = new Date().toISOString().slice(0, 10);
  const memoInp = document.getElementById('prog-memo-input');
  const nextInp = document.getElementById('prog-next-input');
  if (memoInp) memoInp.value = '';
  if (nextInp) nextInp.value = '';
  const modal = document.getElementById('add-progress-modal');
  if (modal) modal.classList.add('active');
}

function closeAddProgressModal() {
  const modal = document.getElementById('add-progress-modal');
  if (modal) modal.classList.remove('active');
}

function renderAddedProgressTimeline() {
  const cur = window.__casesApi && typeof window.__casesApi.getCurrentCase === 'function'
    ? window.__casesApi.getCurrentCase()
    : null;
  if (cur) renderCaseProgressTimeline(cur);
}

function handleSaveProgress() {
  const stepVal = (document.getElementById('prog-step-select')?.value || '').trim();
  const dateRaw = (document.getElementById('prog-date-input')?.value || '').trim();
  const memo = (document.getElementById('prog-memo-input')?.value || '').trim();
  const next = (document.getElementById('prog-next-input')?.value || '').trim();
  if (!stepVal) return;

  const dateLabel = formatShortDateLabel(dateRaw) || '今日';
  const cur = window.__casesApi && typeof window.__casesApi.getCurrentCase === 'function'
    ? window.__casesApi.getCurrentCase()
    : null;

  if (cur && typeof window.__casesApi.applyProgressUpdate === 'function') {
    const label = window.__casesApi.applyProgressUpdate(cur.no, { stepVal, dateRaw, dateLabel, memo, next });
    closeAddProgressModal();
    showToast(`「${label}」へ進捗を更新しました`);
    return;
  }
  closeAddProgressModal();
}

function openMediaLightbox(url) {
  const modal = document.getElementById('media-lightbox-modal');
  const img = document.getElementById('media-lightbox-img');
  if (!modal || !img || !url) return;
  img.src = url;
  modal.classList.add('active');
}
function closeMediaLightbox() {
  const modal = document.getElementById('media-lightbox-modal');
  if (modal) modal.classList.remove('active');
}

function getTaskHideMode() {
  return localStorage.getItem('kaiji_task_hide_mode') === '12h' ? '12h' : '10s';
}
function getHideCompletedFlag() {
  return localStorage.getItem('kaiji_task_hide_done') === '1';
}
function syncTaskHideSettingsUi() {
  const mode = getTaskHideMode();
  const hideDone = getHideCompletedFlag();
  const badge = document.getElementById('task-hide-mode-badge');
  const b10 = document.getElementById('btn-task-mode-10s');
  const b12 = document.getElementById('btn-task-mode-12h');
  const hideBtn = document.getElementById('task-hide-done-btn');
  const subEl = document.getElementById('task-hd-sub');
  if (badge) badge.textContent = mode === '12h' ? '半日後' : '10秒後';
  if (b10) b10.classList.toggle('on', mode === '10s');
  if (b12) b12.classList.toggle('on', mode === '12h');
  if (hideBtn) {
    hideBtn.classList.toggle('show', mode === '12h');
    hideBtn.classList.toggle('on', hideDone);
    hideBtn.textContent = hideDone ? '完了済みを表示' : '完了済みを隠す';
  }
  if (subEl) subEl.style.display = mode === '12h' ? 'none' : '';
}
function setTaskHideMode(mode) {
  localStorage.setItem('kaiji_task_hide_mode', mode === '12h' ? '12h' : '10s');
  syncTaskHideSettingsUi();
  if (window.__renderTasksAll) window.__renderTasksAll();
  showToast(mode === '12h' ? '完了タスクは半日（12時間）後に非表示になります' : '完了タスクは10秒後に自動で非表示になります');
}
function toggleHideCompletedTasks() {
  const next = !getHideCompletedFlag();
  localStorage.setItem('kaiji_task_hide_done', next ? '1' : '0');
  syncTaskHideSettingsUi();
  if (window.__renderTasksAll) window.__renderTasksAll();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  const duration = String(msg || '').length > 35 ? 4500 : 2200;
  t._timer = setTimeout(() => t.classList.remove('show'), duration);
}

/* ============================================================
   1. 案件一覧（第33版 完全移植）
   ============================================================ */
function initCasesView() {
  const $ = id => document.getElementById(id);
  if (!$('c33-list')) return;

  const D = [
    {
      no: 12,
      name: 'wtp',
      sv: 'X',
      id: '@wtpmjgd65924109',
      st: '準備中',
      date: '2026-11-25',
      post: '⚠️【裁判について】⚠️ あなた、私たちを侮（あなど）ってますか？…',
      fullPost: '⚠️【裁判について】⚠️\nあなた、私たちを侮（あなど）ってますか？\n\n私たちが結託して呼びかけたら実名を出してあなたと裁判に臨める人は必ず出てきますよ。\n\nアンチが何万人いると思ってるんですか？その中からたった数人を見つけだすのは容易なことですよ？\n\nあなたは裁判であなたが全面勝利できると本気で思っているのですか？あれだけの過去が証拠付きであるのに。\n\n今後のあなたの動向次第では私は皆に、『実名であなたを告訴できる人がいるかどうか』呼びかけますよ。',
      avatar: 'https://pbs.twimg.com/profile_images/2100296181813596160/9Q5_ar17_200x200.jpg',
      url: 'https://x.com/wtpmjgd65924109/status/2125261688933064998',
      userId: '1280711048140517376',
      statusId: '2125261688933064998',
      timeLabel: '1:14 · 2026年11月25日',
      views: '2.8万',
      likes: 167,
      retweets: 11,
      replies: 1,
      bookmarks: 9,
      capturedAt: '2026-11-25 12:21:54 JST',
      sha256: '093b25be5119faee318f08b312fbc91b8f514271d17e5d55950a94ef80a5066f',
      media: [
        'https://pbs.twimg.com/media/HX5yPfhb0AA-qT2.jpg?name=orig',
        'https://pbs.twimg.com/media/HX5yPfja0AA9ZAf.jpg?name=orig'
      ],
      snd: '',
      pv: '',
      step: 1,
      k: 'warn',
      ps: '魚拓保全済・弁護士へ共有待ち',
      reason: '名誉毀損・脅迫の疑い',
      milestones: {
        1: { date: '11/25', memo: 'X投稿の魚拓・添付画像2枚を保全済。神田弁護士へ共有待ち' }
      }
    },
    {
      no: 1, name: 'サンプル太郎', sv: 'X', id: '@sample_user01', st: '依頼者待ち', date: '2026-03-14',
      post: 'A・Bの件、まだ許せません…', snd: '', pv: '', step: 3, k: 'warn',
      ps: '私の書類発送待ち（期限あと2日）',
      reason: '名誉毀損',
      nextLabel: '期限 - 訴訟委任状の署名・返送',
      nextDate: '11/21（金）',
      milestones: {
        1: { date: '3/14' },
        2: { date: '3/20' },
        3: { date: '11/19', memo: '訴訟委任状の印刷・署名押印・スキャン返送待ち' }
      }
    },
    {
      no: 2, name: '例のアカウント', sv: 'X', id: '@example_acc', st: '進行中', date: '2026-05-02',
      post: '〇〇はいつも嘘ばかり…', snd: '', pv: '朝日ネット', step: 8, k: 'go',
      ps: 'X側のIP開示待ち（次回期日 11/26）',
      reason: '名誉毀損・プライバシー侵害',
      nextLabel: '次回期日 - X側IP開示',
      nextDate: '11/26（木）',
      milestones: {
        1: { date: '5/2' }, 2: { date: '5/18' }, 3: { date: '5/25' }, 4: { date: '6/10' },
        5: { date: '7/15' }, 6: { date: '8/28' }, 7: { date: '10/20' },
        8: { date: '11/15', memo: '経由プロバイダ候補：朝日ネット。Xの回答書を確認中' }
      }
    },
    {
      no: 3, name: 'しつこい人A', sv: '5ch', id: '〇〇スレ >>345', st: '準備中', date: '2026-06-21',
      post: 'あいつの住所知ってる人いる？…', snd: '', pv: 'オプテージ', step: 2, k: 'go',
      ps: '弁護士が申立て準備中',
      reason: '名誉感情侵害・プライバシー侵害',
      milestones: {
        1: { date: '6/21' },
        2: { date: '7/2', memo: '開示可能性ありと判断。担当弁護士が申立方針を整理中（経由：オプテージ）' }
      }
    },
    {
      no: 4, name: 'ダミー次郎', sv: 'X', id: '@dummy_jiro', st: '依頼者待ち', date: '2026-08-10',
      post: '頭おかしいんじゃないの…',
      fullPost: '〇〇の経歴は全部嘘で犯罪歴もある。こいつのファンも詐欺グループと変わらんわ。店行くだけでもリスク。拡散希望。',
      snd: '', pv: 'ソフトバンク', step: 8, k: 'warn',
      ps: 'Xの回答書が届いた（結果記録待ち）',
      reason: '名誉毀損・侮辱・名誉感情侵害',
      nextLabel: '次回期日 - X側IP開示 口頭弁論',
      nextDate: '12/02（水）13:30',
      milestones: {
        1: { date: '8/10' }, 2: { date: '9/11' }, 3: { date: '9/18' }, 4: { date: '10/05' },
        5: { date: '10/20' }, 6: { date: '11/04' }, 7: { date: '11/12' },
        8: { date: '11/28', memo: 'ソフトバンク（見込）へのログ保存要請を準備中・X回答書の確認待ち' }
      }
    },
    {
      no: 5, name: '匿名レス88', sv: '5ch', id: '〇〇スレ >>88', st: '進行中', date: '2026-02-08',
      post: 'また同じこと書いてて草…', snd: '山田 太郎', pv: 'ドコモ', step: 11, k: 'go',
      ps: '示談了承→振込待ち（11/30）',
      reason: '名誉毀損・侮辱',
      nextLabel: '振込予定 - 合意示談金 30万円',
      nextDate: '12/10（木）',
      milestones: {
        1: { date: '2/8' }, 2: { date: '2/18' }, 3: { date: '2/26' }, 4: { date: '3/10' },
        5: { date: '4/15' }, 6: { date: '5/20' }, 7: { date: '6/12' }, 8: { date: '7/01' },
        9: { date: '8/18' }, 10: { date: '9/10' },
        11: { date: '11/15', memo: '発信者：山田 太郎（ドコモ）。合意示談金30万円の振込待ち' }
      }
    },
    {
      no: 6, name: 'アンチアカウントZ', sv: 'X', id: '@anti_z99', st: '終了', date: '2026-01-19',
      post: '消えてほしい…', snd: '佐藤 花子', pv: 'ソフトバンク', step: 12, k: 'done',
      ps: '振込完了（40万円・解決）',
      reason: '名誉毀損・侮辱',
      milestones: {
        1: { date: '1/19' }, 2: { date: '1/28' }, 3: { date: '2/05' }, 4: { date: '2/18' },
        5: { date: '3/05' }, 6: { date: '4/02' }, 7: { date: '4/24' }, 8: { date: '5/14' },
        9: { date: '6/30' }, 10: { date: '8/12' }, 11: { date: '9/25' },
        12: { date: '10/20', memo: '発信者：佐藤 花子（ソフトバンク）。示談金40万円の着金を確認済' }
      }
    },
    {
      no: 7, name: '通りすがりB', sv: 'X', id: '@passerby_b', st: '進行中', date: '2026-09-30',
      post: 'ネットで有名な〇〇って…', snd: '', pv: '', step: 7, k: 'go',
      ps: '仮処分の申立て中',
      reason: '名誉感情侵害',
      milestones: {
        1: { date: '9/30' }, 2: { date: '10/08' }, 3: { date: '10/15' }, 4: { date: '10/24' },
        5: { date: '11/05' }, 6: { date: '11/18' },
        7: { date: '11/26', memo: '裁判所にて仮処分・ウェブ期日の審理進行中' }
      }
    },
    {
      no: 8, name: '匿名レス512', sv: '5ch', id: '〇〇スレ >>512', st: '止まった', date: '2026-04-11',
      post: '晒しとくわ…', snd: '特定できず', pv: 'VPN', step: 5, k: 'stop',
      ps: '個人特定不可で停止',
      reason: 'プライバシー侵害',
      milestones: {
        1: { date: '4/11' }, 2: { date: '4/24' }, 3: { date: '5/01' }, 4: { date: '5/20' },
        5: { date: '6/10', memo: 'VPN経由・通信ログ保存期間切れのため個人特定不可で手続停止' }
      }
    },
    {
      no: 9, name: '匿名レス95', sv: '5ch', id: '〇〇スレ >>95', st: '進行中', date: '2026-02-09',
      post: '前にも書いたけど…', snd: '山田 太郎', pv: 'ドコモ', step: 10, k: 'go',
      ps: '示談交渉中',
      reason: '名誉毀損',
      milestones: {
        1: { date: '2/9' }, 2: { date: '2/19' }, 3: { date: '2/27' }, 4: { date: '3/12' },
        5: { date: '4/15' }, 6: { date: '5/22' }, 7: { date: '6/18' }, 8: { date: '7/05' },
        9: { date: '8/20' },
        10: { date: '10/14', memo: '発信者：山田 太郎（ドコモ）。内容証明送付済・示談条件を調整中' }
      }
    },
    {
      no: 10, name: 'くちわるガール', sv: 'X', id: '@kuchiwaru_g', st: '準備中', date: '2026-10-21',
      post: 'あの人ほんと最悪…', snd: '', pv: '', step: 2, k: 'go',
      ps: '弁護士が申立書を作成中',
      reason: '名誉感情侵害・侮辱',
      milestones: {
        1: { date: '10/21' },
        2: { date: '11/04', memo: '権利侵害の主張整理・申立書ドラフトを作成中' }
      }
    },
    {
      no: 11, name: '匿名レス702', sv: '5ch', id: '〇〇スレ >>702', st: '準備中', date: '2026-11-02',
      post: '特定してやろうか…', snd: '', pv: '', step: 1, k: 'go',
      ps: '証拠を整理中（提出前）',
      reason: '脅迫・名誉毀損',
      nextLabel: '期限 - 陳述書に署名',
      nextDate: '11/28（土）',
      milestones: {
        1: { date: '11/2', memo: '投稿証拠の整理・陳述書の準備を進行中' }
      }
    },
    {
      no: 13, name: '@target_acc', sv: 'X', id: '@target_acc', st: '開示検討中', date: '2026-11-26',
      post: '事実無根のデマ拡散について弁護士へ開示可否を相談中…', snd: '', pv: '', step: 1, k: 'warn',
      ps: '弁護士へ「開示できますか？」相談中・回答待ち',
      reason: '名誉毀損',
      milestones: { 1: { date: '11/26', memo: '弁護士へ投稿URLと魚拓を送付済。開示可否の回答待ち' } }
    },
    {
      no: 14, name: '「詐欺師」断定投稿', sv: 'X', id: '@anti_sub99', st: '開示検討中', date: '2026-11-28',
      post: 'こいつは完全な詐欺師、関わると被害にあう…', snd: '', pv: '', step: 1, k: 'warn',
      ps: '弁護士へ「開示できますか？」相談中・回答待ち',
      reason: '名誉毀損',
      milestones: { 1: { date: '11/28', memo: '名誉毀損で開示できるか弁護士へ確認依頼済。回答待ち' } }
    },
  ];

  // localStorageに保存された追加案件を復元
  try {
    const saved = JSON.parse(localStorage.getItem('kaiji_added_cases_v1') || '[]');
    if (Array.isArray(saved)) saved.forEach(item => { if (!D.some(x => x.no === item.no)) D.unshift(item); });
  } catch {}

  // localStorageに保存された案件別の進捗更新を復元
  (function restoreCaseProgress() {
    const store = loadCaseProgressStore();
    D.forEach(item => {
      const rec = store[String(item.no)];
      if (!rec) return;
      if (typeof rec.step === 'number') item.step = rec.step;
      if (rec.st) item.st = rec.st;
      if (rec.k) item.k = rec.k;
      if (rec.ps) item.ps = rec.ps;
      if (rec.nextDate !== undefined) item.nextDate = rec.nextDate;
      if (rec.nextLabel !== undefined) item.nextLabel = rec.nextLabel;
      if (rec.milestones && typeof rec.milestones === 'object') {
        item.milestones = Object.assign({}, item.milestones || {}, rec.milestones);
      }
    });
  })();

  let currentDetailCase = D.find(x => x.no === 4) || D[0];

  const pad = n => '#' + String(n).padStart(2, '0');
  const ICON = { warn: '● ', go: '→ ', done: '✓ ', stop: '■ ' };
  const ST = ['開示検討中', '依頼者待ち', '準備中', '進行中', '終了', '止まった'];
  const SVN = { X: '𝕏 (Twitter)', '5ch': '5ちゃんねる' };
  const GROUPS = [['sv', '媒体別'], ['st', '進捗別'], ['pv', 'プロバイダ別'], ['date', '月別'], ['snd', '発信者別']];
  const SORTS = [['no', 'No.'], ['date', '投稿日'], ['name', '名前'], ['step', '進捗'], ['st', '状態']];
  const V = { icon: ['アイコン', true], no: ['No.', true], acc: ['アカウント名', true], post: ['投稿内容', false], snd: ['発信者情報', true], ps: ['いまの状況', true], bar: ['進捗バー', true] };
  let G = 'sv', S = 'no', asc = true;
  const closed = new Set();

  const KEY = { no: d => d.no, date: d => d.date, name: d => d.name, step: d => d.step, st: d => ST.indexOf(d.st) * 100 + d.step };
  const gkey = d => G === 'sv' ? SVN[d.sv] : G === 'st' ? d.st : G === 'pv' ? (d.pv || 'プロバイダ未判明') : G === 'date' ? d.date.slice(0, 7).replace('-', '年') + '月' : (d.snd && d.snd !== '特定できず' ? d.snd : d.snd || '未特定');

  function renderChips() {
    $('c33-chips').innerHTML = GROUPS.map(([k, l]) => `<button type="button" class="c33-tab${k === G ? ' on' : ''}" data-k="${k}">${l}</button>`).join('');
    $('c33-chips').querySelectorAll('.c33-tab').forEach(c => {
      c.onclick = () => { G = c.dataset.k; closed.clear(); renderChips(); renderList(); };
    });
  }

  $('c33-per').onclick = () => {
    const p = $('c33-prow');
    const isOn = p.classList.toggle('on');
    $('c33-per').classList.toggle('on', isOn);
    if (!isOn) { $('c33-from').value = ''; $('c33-to').value = ''; renderList(); }
  };

  function renderMenus() {
    $('c33-vm').innerHTML = '<h6>一覧に出す情報</h6>' + Object.entries(V).map(([k, [l, c]]) => `<div data-k="${k}"><i>${c ? '✓' : ''}</i>${l}</div>`).join('');
    $('c33-vm').querySelectorAll('div').forEach(x => {
      x.onclick = e => { e.stopPropagation(); V[x.dataset.k][1] = !V[x.dataset.k][1]; renderMenus(); renderList(); };
    });
    $('c33-sm').innerHTML = '<h6>並べ替え</h6>' + SORTS.map(([k, l]) => `<div data-k="${k}"><i>${k === S ? '✓' : ''}</i>${l}</div>`).join('') + `<h6>順番</h6><div data-d="1"><i>${asc ? '✓' : ''}</i>小さい順 ↑</div><div data-d="0"><i>${asc ? '' : '✓'}</i>大きい順 ↓</div>`;
    $('c33-sm').querySelectorAll('div').forEach(x => {
      x.onclick = e => {
        e.stopPropagation();
        if (x.dataset.d) asc = x.dataset.d === '1';
        else S = x.dataset.k;
        renderMenus();
        renderList();
      };
    });
  }

  $('c33-vb').onclick = e => { e.stopPropagation(); $('c33-sm').classList.remove('on'); $('c33-vm').classList.toggle('on'); };
  $('c33-sb').onclick = e => { e.stopPropagation(); $('c33-vm').classList.remove('on'); $('c33-sm').classList.toggle('on'); };
  document.addEventListener('click', () => { $('c33-vm').classList.remove('on'); $('c33-sm').classList.remove('on'); });

  function buildRow(d) {
    const end = d.k === 'done' || d.k === 'stop';
    const sub = [V.acc[1] ? d.id : '', V.snd[1] && d.snd ? `${d.snd}（${d.pv}）` : ''].filter(Boolean).join(' · ');
    const avHtml = d.avatar
      ? `<span class="c33-av has-img"><span>${d.name[0]}</span><img src="${d.avatar}" alt="${d.name}" onerror="this.remove()"></span>`
      : `<span class="c33-av">${d.name[0]}</span>`;
    return `<div class="c33-row${end ? ' end' : ''}" data-no="${d.no}">${V.icon[1] ? avHtml : ''}<div class="c33-mid">
      <div class="c33-t1">${V.no[1] ? `<span class="c33-no">${pad(d.no)}</span>` : ''}<span class="c33-nm">${d.name}</span></div>
      ${sub ? `<div class="c33-sub">${sub}</div>` : ''}${V.post[1] ? `<div class="c33-post">「${d.post}」</div>` : ''}
      ${V.ps[1] ? `<div class="c33-stl ${d.k}">${ICON[d.k]}${d.ps}</div>` : ''}</div>
      <div class="c33-rt"><span class="c33-chev">›</span>${V.bar[1] ? `<span class="c33-bar ${d.k}"><i style="width:${d.step / 12 * 100}%"></i></span>` : '<span></span>'}</div></div>`;
  }

  function populatePostDetail(d) {
    if (!d) return;
    currentDetailCase = d;
    const av = $('kd-avatar');
    const sav = $('kd-shot-avatar');
    const avInner = d.avatar
      ? `<img src="${d.avatar}" alt="${d.name}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.remove()">`
      : d.name[0];
    const postNo = d.statusId ? d.statusId.slice(-8) : `200810${String(d.no).padStart(2, '0')}`;
    const fullUrl = d.url || (d.sv === '5ch'
      ? `https://5ch.net/test/read.cgi/thread/${postNo}`
      : `https://x.com/${(d.id || '').replace(/^@/, '')}/status/${postNo}`);
    if (av) av.innerHTML = avInner;
    if (sav) sav.innerHTML = avInner;
    if ($('kd-name')) $('kd-name').textContent = d.name;
    if ($('kd-handle')) $('kd-handle').textContent = `${d.sv}: ${d.id}`;
    if ($('kd-meta-ids')) $('kd-meta-ids').textContent = d.userId ? `ID: ${d.userId} ・ 案件${pad(d.no)}` : `発信者No. 20080${String(d.no).padStart(2, '0')} ・ 投稿No. ${postNo}`;
    if ($('kd-url')) $('kd-url').textContent = fullUrl;
    if ($('kd-shot-name')) $('kd-shot-name').textContent = d.name;
    if ($('kd-shot-handle')) $('kd-shot-handle').textContent = d.id;
    if ($('kd-shot-text')) $('kd-shot-text').textContent = d.fullPost || d.post;
    const mediaEl = $('kd-shot-media');
    if (mediaEl) {
      const imgs = Array.isArray(d.media) ? d.media.filter(Boolean) : [];
      if (imgs.length) {
        mediaEl.className = 'kd-media-grid has-media' + (imgs.length === 1 ? ' single' : '');
        mediaEl.innerHTML = imgs.slice(0, 4).map((u, i) =>
          `<div class="kd-media-item" onclick="openMediaLightbox('${u.replace(/'/g, "\\'")}')"><img src="${u}" alt="添付画像${i + 1}" loading="lazy"><span class="kd-media-badge">原寸 ${i + 1}/${imgs.length}</span></div>`
        ).join('');
      } else {
        mediaEl.className = 'kd-media-grid';
        mediaEl.innerHTML = '';
      }
    }
    if ($('kd-shot-time')) $('kd-shot-time').innerHTML = `${d.timeLabel || d.date} · <strong style="color:#0F172A;">${d.views || '1.8万'}</strong> 件の表示`;
    if ($('kd-shot-stats')) $('kd-shot-stats').innerHTML = `<span>${uiIcon("chat", "xs solo")}${d.replies ?? 14}</span><span>${uiIcon("repeat", "xs solo")}${d.retweets ?? 42}</span><span>${uiIcon("heart", "xs solo")}${d.likes ?? 128}</span><span>${uiIcon("bookmark", "xs solo")}${d.bookmarks ?? 19}</span>`;
    if ($('kd-captured-at')) $('kd-captured-at').textContent = `保全日時: ${d.capturedAt || d.date + ' 21:18:24 JST'}`;
    if ($('kd-sha256')) $('kd-sha256').textContent = `SHA-256: ${d.sha256 || '8f4a3c10b7e289...d9a04ef12'}`;

    // 投稿情報テーブルも案件実態に同期
    if ($('kd-info-no')) $('kd-info-no').textContent = postNo;
    if ($('kd-info-date')) $('kd-info-date').textContent = d.timeLabel || String(d.date || '').replace(/-/g, '/');
    if ($('kd-info-reason')) $('kd-info-reason').textContent = d.reason || '名誉毀損・侮辱';
    if ($('kd-info-ps')) $('kd-info-ps').textContent = d.ps || '';
    if ($('kd-info-file')) $('kd-info-file').textContent = `証拠_${postNo}.png`;
    if ($('kd-info-url')) $('kd-info-url').textContent = fullUrl.replace(/^https?:\/\//, '');
    const stateEl = $('kd-info-state');
    if (stateEl) {
      const isDone = d.k === 'done' || d.st === '終了' || Number(d.step) >= 12;
      const isStop = d.k === 'stop' || d.st === '止まった';
      stateEl.textContent = isDone ? '解決済' : isStop ? '停止' : (d.st || '未解決');
      stateEl.style.background = isDone
        ? 'rgba(36,112,79,0.14)'
        : isStop
          ? 'rgba(90,78,82,0.14)'
          : 'rgba(194,67,42,0.12)';
      stateEl.style.color = isDone ? '#24704F' : isStop ? '#5A4E52' : '#C2432A';
    }

    if (window.AkashiEngine && typeof window.AkashiEngine.applyDisclosureLimitToDetail === 'function') {
      window.AkashiEngine.applyDisclosureLimitToDetail(d);
    }
    renderCaseProgressTimeline(d);
  }

  function renderList() {
    const q = $('c33-q').value.trim(), f = $('c33-from').value, t = $('c33-to').value;
    let L = D.filter(d => (!f || d.date >= f) && (!t || d.date <= t) && (!q || (d.name + d.id + pad(d.no) + d.no).includes(q)));
    L.sort((a, b) => {
      const x = KEY[S](a), y = KEY[S](b);
      const k = (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'ja')) || a.no - b.no;
      return asc ? k : -k;
    });
    let order = [...new Set(L.map(gkey))];
    if (G === 'sv') order = Object.values(SVN).filter(k => order.includes(k));
    if (G === 'st') order = ST.filter(k => order.includes(k));
    if (G === 'date') order.sort().reverse();
    const html = order.map(k => {
      const R = L.filter(d => gkey(d) === k);
      return `<div class="c33-gh${closed.has(k) ? ' cl' : ''}" data-k="${k}"><span>${k}</span><span>${R.length}件</span></div><div class="c33-grp">${R.map(buildRow).join('')}</div>`;
    }).join('');
    $('c33-list').style.setProperty('--c33-sep', V.icon[1] ? '62px' : '16px');
    $('c33-list').innerHTML = html || '<div class="c33-empty">該当する案件はありません</div>';
    $('c33-list').querySelectorAll('.c33-gh').forEach(h => {
      h.onclick = () => { const k = h.dataset.k; closed.has(k) ? closed.delete(k) : closed.add(k); renderList(); };
    });
    $('c33-list').querySelectorAll('.c33-row').forEach(r => {
      r.onclick = () => {
        const d = D.find(x => x.no === Number(r.dataset.no));
        populatePostDetail(d);
        switchView('view-post-detail', true);
        switchKarteTab('post');
      };
    });
  }

  window.__casesApi = {
    getCases() {
      return D;
    },
    getCurrentCase() {
      return currentDetailCase;
    },
    openCaseByNo(no) {
      const d = D.find(x => x.no === Number(no));
      if (!d) return;
      populatePostDetail(d);
      switchView('view-post-detail', true);
      switchKarteTab('post');
    },
    openStatusGroup(statusName) {
      G = 'st';
      closed.clear();
      if ($('c33-q')) $('c33-q').value = '';
      if ($('c33-from')) $('c33-from').value = '';
      if ($('c33-to')) $('c33-to').value = '';
      renderChips();
      renderList();
      handleTabClick('cases');
      setTimeout(() => {
        const hdr = Array.from(document.querySelectorAll('#c33-list .c33-gh'))
          .find(el => el.dataset.k === statusName);
        if (hdr) {
          hdr.scrollIntoView({ behavior: 'smooth', block: 'start' });
          hdr.classList.add('is-focus-flash');
          setTimeout(() => hdr.classList.remove('is-focus-flash'), 1600);
        }
      }, 80);
    },
    applyProgressUpdate(caseNo, { stepVal, dateLabel, memo, next }) {
      const d = D.find(x => x.no === Number(caseNo));
      if (!d) return '';
      if (!d.milestones) d.milestones = {};

      let label = '';
      if (stepVal === 'stop') {
        d.st = '止まった';
        d.k = 'stop';
        d.ps = memo ? `手続停止（${memo.slice(0, 20)}）` : '手続停止・見送り';
        d.nextDate = '';
        d.nextLabel = '';
        d.milestones[d.step || 1] = { date: dateLabel, memo: memo || '手続停止・見送りとして記録' };
        label = '手続停止・見送り';
      } else {
        const stepNum = Math.max(1, Math.min(12, Number(stepVal) || d.step || 1));
        const meta = CASE_PROGRESS_STEPS[stepNum - 1] || CASE_PROGRESS_STEPS[0];
        d.step = stepNum;
        d.st = meta.defaultSt;
        d.k = meta.defaultK;
        d.ps = meta.title + (next ? `（次回 ${next}）` : '');
        d.milestones[stepNum] = { date: dateLabel, memo: memo || '' };
        if (next) {
          d.nextLabel = '次回期日・予定';
          d.nextDate = next;
        } else if (stepNum >= 12) {
          d.nextDate = '';
          d.nextLabel = '';
        }
        label = `Step ${String(stepNum).padStart(2, '0')}：${meta.title}`;
      }

      const store = loadCaseProgressStore();
      store[String(d.no)] = {
        step: d.step,
        st: d.st,
        k: d.k,
        ps: d.ps,
        nextDate: d.nextDate || '',
        nextLabel: d.nextLabel || '',
        milestones: d.milestones,
        updatedAt: Date.now()
      };
      saveCaseProgressStore(store);

      renderList();
      populatePostDetail(d);
      if (typeof window.__refreshUndisclosedAiStudio === 'function') {
        window.__refreshUndisclosedAiStudio();
      }
      if (typeof window.__refreshHomeMediaGroupedChart === 'function') {
        window.__refreshHomeMediaGroupedChart();
      }
      return label;
    },
    addFromCapture(res) {
      const m = res.meta || {};
      const nextNo = Math.max(...D.map(x => x.no), 0) + 1;
      const item = {
        no: nextNo,
        name: m.name || '新規アカウント',
        sv: 'X',
        id: m.handle || '@unknown',
        st: '準備中',
        date: m.date || new Date().toISOString().slice(0, 10),
        post: (m.text || '').replace(/\s+/g, ' ').slice(0, 42) + ((m.text || '').length > 42 ? '…' : ''),
        fullPost: m.text || '',
        avatar: m.avatar || '',
        url: res.url || res.originalUrl || '',
        userId: m.userId || '',
        statusId: m.statusId || '',
        timeLabel: m.timeLabel || '',
        views: m.views || '-',
        likes: m.likes ?? 0,
        retweets: m.retweets ?? 0,
        replies: m.replies ?? 0,
        bookmarks: m.bookmarks ?? 0,
        capturedAt: res.captured || '',
        sha256: res.sha256 || '',
        media: Array.isArray(m.media) ? m.media : [],
        snd: '',
        pv: '',
        step: 1,
        k: 'warn',
        ps: '魚拓保全済・弁護士へ共有待ち',
        reason: '確認中',
        milestones: {
          1: { date: formatShortDateLabel(m.date || new Date().toISOString().slice(0, 10)), memo: 'URLから魚拓を保全済。弁護士への共有待ち' }
        }
      };
      D.unshift(item);
      try {
        const prev = JSON.parse(localStorage.getItem('kaiji_added_cases_v1') || '[]');
        prev.unshift(item);
        localStorage.setItem('kaiji_added_cases_v1', JSON.stringify(prev.slice(0, 30)));
      } catch {}
      if (typeof syncAddedCasesToSheetSchema === 'function') syncAddedCasesToSheetSchema();
      if (typeof window.__refreshHomeMediaGroupedChart === 'function') window.__refreshHomeMediaGroupedChart();
      if (typeof renderGsSheetPreview === 'function' && document.getElementById('gs-sheet-preview')) {
        renderGsSheetPreview(currentGsSheetKey);
      }
      renderList();
      return item;
    }
  };

  ['c33-q', 'c33-from', 'c33-to'].forEach(id => $(id).addEventListener('input', renderList));
  renderChips();
  renderMenus();
  renderList();
  populatePostDetail(currentDetailCase);
}

/* ============================================================
   2. ホーム画面：ひよこ階段 ＆ 開示の進みぐあい（マイルストーン）
   ============================================================ */
function initHomeWidgets() {
  const barsEl = document.getElementById('home-bars');
  if (barsEl) {
    const STG = [[uiIcon('circle', 'sm solo'), 3, '#F2DDD7'], [uiIcon('clock', 'sm solo'), 4, '#E8BFB5'], [uiIcon('scale', 'sm solo'), 2, '#D89080'], [uiIcon('checkCircle', 'sm solo'), 1, '#C2432A']];
    const mx = Math.max(...STG.map(s => s[1]));
    barsEl.innerHTML = STG.map(([e, n, c]) => `<div class="sr-col"><span class="em">${e}</span><span class="n">${n}<small>件</small></span><span class="sbar" style="height:${n / mx * 64}px;background:${c}"></span></div>`).join('');
    barsEl.querySelectorAll('.sr-col').forEach(el => { el.onclick = () => handleTabClick('cases'); });
  }

  const MED_DEF = { x: ['X', '#111111'], suki: ['好き嫌い.com', '#FFFFFF'], ch5: ['5ちゃんねる', '#5A4E52'], ig: ['Instagram', '#A67C68'], yt: ['YouTube', '#C2432A'] };
  const pawnSvg = (c, d = 0) => `<svg viewBox="0 0 16 24" style="animation-delay:${d * 60}ms"><ellipse cx="8" cy="22" rx="6.5" ry="1.8" fill="rgba(0,24,58,.18)"/><g fill="${c}" stroke="rgba(0,24,58,.45)" stroke-width=".8"><path d="M8 10c-2.6 0-4 5.5-5.2 10.5h10.4C12 15.5 10.6 10 8 10z"/><circle cx="8" cy="6.5" r="4.2"/></g><circle cx="6.6" cy="5.2" r="1.3" fill="#fff" opacity=".5"/></svg>`;

  function getKomaColors() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem('komaColor') || '{}'); } catch (e) {}
    return saved;
  }

  function renderHomeMilestones() {
    const msEl = document.getElementById('home-ms');
    if (!msEl) return;
    const MED = getKomaColors();
    const mc = k => MED[k] || MED_DEF[k][1];
    const MS = [
      ['スクショ提出', '弁護士へ渡した', ['x', 'suki'], 'done'],
      ['開示請求中', 'IP・発信者情報', ['x', 'x', 'ch5'], 'active'],
      ['プロバイダ回答待ち', '契約者情報', ['suki', 'ig'], 'later'],
      ['相手判明', '氏名・住所', ['x', 'yt'], 'later'],
      ['解決', '示談・判決', ['x'], 'goal']
    ];
    let ki = 0;
    const used = new Set(MS.flatMap(m => m[2]));
    msEl.innerHTML = MS.map(([nm, sb, ks, state]) => {
      const cls = state === 'active' ? ' is-active' : state === 'later' ? ' is-later' : state === 'goal' ? ' goal' : '';
      return `<div class="sr-mr${cls}"><span class="dot">${state === 'goal' ? uiIcon('flag', 'xs solo') : ''}</span><span class="nm">${nm}<small>${sb}</small></span><span class="kp">${ks.length ? ks.map(k => pawnSvg(mc(k), ki++)).join('') : '<span class="none">—</span>'}</span><b>${ks.length}<small>件</small></b></div>`;
    }).join('')
      + `<div class="sr-mleg">${[...used].map(k => `<span><i style="background:${mc(k)}"></i>${MED_DEF[k][0]}</span>`).join('')}</div>`;
    msEl.querySelectorAll('.sr-mr').forEach(el => { el.onclick = () => handleTabClick('cases'); });
  }

  function renderKomaColorSettings() {
    const listEl = document.getElementById('koma-color-list');
    if (!listEl) return;
    const MED = getKomaColors();
    const mc = k => MED[k] || MED_DEF[k][1];
    listEl.innerHTML = Object.entries(MED_DEF).map(([k, [label]]) => {
      const col = mc(k);
      return `<div class="koma-color-row">
        <div class="koma-color-left">${pawnSvg(col, 0)}<span>${label}</span></div>
        <input type="color" class="koma-color-input" data-k="${k}" value="${col}" aria-label="${label}のコマ色">
      </div>`;
    }).join('');
    listEl.querySelectorAll('.koma-color-input').forEach(inp => {
      inp.addEventListener('input', () => {
        const cur = getKomaColors();
        cur[inp.dataset.k] = inp.value;
        localStorage.setItem('komaColor', JSON.stringify(cur));
        renderHomeMilestones();
        const prevSvg = inp.closest('.koma-color-row').querySelector('svg g');
        if (prevSvg) prevSvg.setAttribute('fill', inp.value);
      });
    });
  }

  window.resetKomaColors = function() {
    localStorage.removeItem('komaColor');
    renderHomeMilestones();
    renderKomaColorSettings();
    showToast('コマの色を初期設定に戻しました');
  };

  renderHomeMilestones();
  renderKomaColorSettings();
}

/* ============================================================
   3. ボールの受け渡し ＆ あなたのタスク（ホーム ＆ タスク画面同期）
   ============================================================ */
function initBallsAndTasks() {
  const B = [
    {
      o: 'me', no: '#01', caseNo: 1, nm: 'サンプル太郎', t: '訴訟委任状に署名・押印', d: '期限 11/21（金）',
      docName: '訴訟委任状（#01 サンプル太郎）.pdf',
      recvLabel: '弁護士からの送付書類',
      st: [['print', '委任状を印刷する'], ['sign', '署名して印鑑を押す'], ['scan', 'スキャンして読み込む']]
    },
    {
      o: 'me', no: '#02', caseNo: 2, nm: '例のアカウント', t: 'Xの回答書を読んで返信', d: '弁護士から新着',
      relatedNos: [4, 5],
      st: [['org', '回答書で分かった関係を整理する']]
    },
    {
      o: 'me', no: '#06', caseNo: 6, nm: '新しい投稿', t: '追加の投稿を証拠に出す', d: '弁護士から依頼',
      postUrl: 'https://x.com/anti_z99/status/1960328033933619288',
      relatedNos: [2, 4],
      st: [['shot', '投稿のスクショを撮って提出'], ['org', '前の投稿との関係を整理する']]
    },
    {
      o: 'me', no: '#11', caseNo: 11, nm: '匿名レス702', t: '陳述書に署名', d: '期限 11/28（金）',
      docName: '陳述書_被害経緯（#11 匿名レス702）.pdf',
      recvLabel: '弁護士からの送付書類',
      st: [['print', '陳述書を印刷する'], ['sign', '署名・捺印'], ['scan', '読み込んで送る']]
    },
    { o: 'law', no: '#03', caseNo: 3, nm: 'しつこい人A', t: '申立書を作成中', d: '弁護士が準備中' },
    { o: 'law', no: '#04', caseNo: 4, nm: 'ダミー次郎', t: 'X側のIP開示を待っている', d: '期日 11/26' },
    { o: 'law', no: '#07', caseNo: 7, nm: '通りすがりB', t: '仮処分の申立て中', d: '裁判所の判断待ち' },
    { o: 'law', no: '#09', caseNo: 9, nm: '匿名レス95', t: '示談交渉中', d: '相手の返事待ち' },
    { o: 'law', no: '#10', caseNo: 10, nm: 'くちわるガール', t: '申立書を作成中', d: '弁護士が準備中' },
  ];
  const TK = [
    ['print', uiIcon('printer', 'sm solo'), '印刷する'],
    ['sign', uiIcon('edit', 'sm solo'), '捺印・署名'],
    ['scan', uiIcon('camera', 'sm solo'), '読み込み'],
    ['shot', uiIcon('image', 'sm solo'), 'スクショ提出'],
    ['org', uiIcon('folder', 'sm solo'), '関係整理']
  ];

  // ひよこ（依頼者・左配置・右向き）
  const makeChickFig = (idPrefix) => `<defs>
      <radialGradient id="${idPrefix}ckBody" cx="38%" cy="32%" r="70%">
        <stop offset="0%" stop-color="#FFF29B"/>
        <stop offset="55%" stop-color="#FFD23F"/>
        <stop offset="100%" stop-color="#F2A41E"/>
      </radialGradient>
      <linearGradient id="${idPrefix}ckWing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFE675"/>
        <stop offset="100%" stop-color="#EFA01B"/>
      </linearGradient>
    </defs>
    <g class="sr-bird sr-chick">
      <ellipse cx="48" cy="128" rx="25" ry="4.2" fill="rgba(80,40,40,.12)"/>
      <!-- あし -->
      <path d="M40 111 L38 123 M38 123 L32 126 M38 123 L39 127 M38 123 L44 126" stroke="#E5731D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M56 111 L58 123 M58 123 L52 126 M58 123 L59 127 M58 123 L64 125" stroke="#E5731D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- しっぽのぴょこ羽 -->
      <path d="M23 94 Q13 88 17 81 Q23 84 26 89 Z" fill="#F4AA24" stroke="#D48B17" stroke-width="1.3" stroke-linejoin="round"/>
      <!-- 前に差し出す羽（投げる側） -->
      <g class="sr-wing-front">
        <path d="M67 84 Q81 77 86 84 Q83 94 69 96 Z" fill="url(#${idPrefix}ckWing)" stroke="#D48B17" stroke-width="1.4" stroke-linejoin="round"/>
      </g>
      <!-- 頭のぴょこ毛 -->
      <path d="M44 43 Q39 32 46 34 Q49 37 49 42" fill="#FFD64B" stroke="#D48B17" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M49 42 Q52 30 58 35 Q58 39 54 43" fill="#FFE46E" stroke="#D48B17" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- ぷっくり胴体＆頭 -->
      <path d="M49 41 C63 41, 73 50, 72 64 C71 70, 70 73, 73 79 C78 88, 76 105, 65 112 C56 117, 39 117, 30 111 C20 104, 19 88, 26 78 C29 73, 28 70, 27 64 C26 50, 35 41, 49 41 Z" fill="url(#${idPrefix}ckBody)" stroke="#D48B17" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- おなかのふわっとハイライト -->
      <ellipse cx="55" cy="98" rx="13" ry="11.5" fill="#FFF8D6" opacity="0.68"/>
      <ellipse cx="41" cy="52" rx="8" ry="4.2" transform="rotate(-18 41 52)" fill="rgba(255,255,255,.55)"/>
      <!-- 側面の羽 -->
      <g class="sr-wing">
        <path d="M37 83 Q25 94 36 104 Q48 105 51 95 Q50 85 37 83 Z" fill="url(#${idPrefix}ckWing)" stroke="#D48B17" stroke-width="1.3" stroke-linejoin="round"/>
      </g>
      <!-- くちばし（右向き） -->
      <path d="M67 62 Q76 61 81 65.5 Q75 69.5 67 68.5 Z" fill="#F58220" stroke="#C95F0E" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M67 68.5 Q72 71.5 76.5 68.8 Q72 68 67 68.5 Z" fill="#DE6912"/>
      <!-- つぶらな目（右向き3/4） -->
      <circle cx="51" cy="60" r="4.1" fill="#3B3054"/>
      <circle cx="49.7" cy="58.6" r="1.4" fill="#FFFFFF"/>
      <circle cx="63.5" cy="60" r="3.9" fill="#3B3054"/>
      <circle cx="62.3" cy="58.6" r="1.3" fill="#FFFFFF"/>
      <!-- ほっぺ -->
      <ellipse cx="45.5" cy="67" rx="4.2" ry="2.3" fill="#FF8A75" opacity="0.55"/>
      <ellipse cx="67.5" cy="67" rx="3.2" ry="2" fill="#FF8A75" opacity="0.45"/>
    </g>`;

  // 鶏（弁護士・右配置・左向き）
  const makeChickenFig = (idPrefix) => `<defs>
      <radialGradient id="${idPrefix}chBody" cx="55%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="68%" stop-color="#F7F2EC"/>
        <stop offset="100%" stop-color="#E7DDD4"/>
      </radialGradient>
      <linearGradient id="${idPrefix}chWing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#EAE0D7"/>
      </linearGradient>
      <linearGradient id="${idPrefix}chComb" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E45740"/>
        <stop offset="100%" stop-color="#C2432A"/>
      </linearGradient>
      <linearGradient id="${idPrefix}chTie" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#534673"/>
        <stop offset="100%" stop-color="#3B3054"/>
      </linearGradient>
    </defs>
    <g class="sr-bird sr-chicken">
      <ellipse cx="52" cy="128" rx="29" ry="4.5" fill="rgba(80,40,40,.12)"/>
      <!-- あし -->
      <path d="M43 108 L41 123 M41 123 L34 126 M41 123 L41 127 M41 123 L47 126" stroke="#E0781B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M61 108 L63 123 M63 123 L56 126 M63 123 L63 127 M63 123 L70 125" stroke="#E0781B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- 尾羽（右側・後ろ） -->
      <path d="M73 79 Q88 55 94 64 Q91 74 78 85 Z" fill="url(#${idPrefix}chWing)" stroke="#C4B6AC" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M75 84 Q92 69 95 79 Q89 87 77 92 Z" fill="url(#${idPrefix}chWing)" stroke="#C4B6AC" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M73 90 Q87 83 89 92 Q83 97 71 96 Z" fill="#EFE6DE" stroke="#C4B6AC" stroke-width="1.3" stroke-linejoin="round"/>
      <!-- 前に差し出す羽（左向き・受け取り側） -->
      <g class="sr-wing-front">
        <path d="M31 73 Q15 67 12 76 Q15 86 29 86 Z" fill="url(#${idPrefix}chWing)" stroke="#C4B6AC" stroke-width="1.4" stroke-linejoin="round"/>
      </g>
      <!-- 赤いとさか -->
      <path d="M35 27 C32 15, 42 11, 46 20 C48 9, 59 9, 59 20 C65 13, 72 19, 65 29 Q50 32 35 27 Z" fill="url(#${idPrefix}chComb)" stroke="#A6321D" stroke-width="1.2" stroke-linejoin="round"/>
      <!-- 堂々とした白い体＆頭 -->
      <path d="M49 24 C62 24, 69 33, 68 46 C68 53, 71 58, 76 68 C82 81, 80 101, 69 109 C60 115, 42 115, 33 108 C23 100, 22 80, 28 65 C31 58, 30 53, 30 45 C29 33, 36 24, 49 24 Z" fill="url(#${idPrefix}chBody)" stroke="#C4B6AC" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- くちばし（左向き） -->
      <path d="M31 41 Q20 40 14 45.5 Q21 49.5 31 48.5 Z" fill="#F58D24" stroke="#C96510" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M31 48.5 Q24 51.5 19.5 48.8 Q25 47.8 31 48.5 Z" fill="#DC6D14"/>
      <!-- 赤い肉垂（にくすい） -->
      <path d="M29 49.5 C25 54.5, 26 60.5, 30 60.5 C34 60.5, 35 54.5, 32 49.5 Z" fill="url(#${idPrefix}chComb)" stroke="#A6321D" stroke-width="1.1"/>
      <!-- 弁護士ネクタイ＆ひまわりバッジ -->
      <path d="M36 62 L43 69 L50 62" fill="none" stroke="#D1C4BA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M43 66 L39 73 L43 91 L47 73 Z" fill="url(#${idPrefix}chTie)"/>
      <polygon points="40,64 46,64 45,68 41,68" fill="#3B3054"/>
      <circle cx="54.5" cy="74" r="4.5" fill="#E6B43A" stroke="#FFFFFF" stroke-width="1.2"/>
      <circle cx="54.5" cy="74" r="1.8" fill="#B67712"/>
      <!-- 側面の羽 -->
      <g class="sr-wing">
        <path d="M60 72 Q75 75 74 91 Q68 102 57 97 Q52 88 60 72 Z" fill="url(#${idPrefix}chWing)" stroke="#C4B6AC" stroke-width="1.4" stroke-linejoin="round"/>
      </g>
      <!-- 落ち着いた弁護士の目＆やさしい丸メガネ（左向き3/4） -->
      <circle cx="37.5" cy="40" r="2.8" fill="#3B3054"/>
      <circle cx="36.6" cy="39" r="0.95" fill="#FFFFFF"/>
      <circle cx="49.5" cy="40" r="3.0" fill="#3B3054"/>
      <circle cx="48.5" cy="39" r="1.0" fill="#FFFFFF"/>
      <ellipse cx="37.5" cy="40.2" rx="5.2" ry="4.5" fill="none" stroke="#8C735B" stroke-width="1.05"/>
      <ellipse cx="49.5" cy="40.2" rx="5.2" ry="4.5" fill="none" stroke="#8C735B" stroke-width="1.05"/>
      <path d="M42.7 39.8 Q43.5 39.1 44.3 39.8" fill="none" stroke="#8C735B" stroke-width="1.05" stroke-linecap="round"/>
      <line x1="54.7" y1="39.8" x2="61.5" y2="38.2" stroke="#8C735B" stroke-width="1.0" stroke-linecap="round"/>
      <!-- やさしいほっぺ -->
      <ellipse cx="55.5" cy="48" rx="3.8" ry="2.1" fill="#F29B8B" opacity="0.48"/>
    </g>`;

  // 指でタップ＆ドラッグしてボールを渡せることを示すガイド（ボールは勝手に動かさない）
  const makeArcHtml = () => `<div class="sr-arc-stage">
      <svg class="sr-arc-svg" viewBox="0 0 116 44" overflow="visible" aria-hidden="true">
        <path d="M8 38 Q58 -6 108 38" fill="none" stroke="#C9BCC4" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>
        <path d="M101 32 L108 38 L99 40" fill="none" stroke="#C9BCC4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <div class="sr-drag-hint">
      <svg class="sr-hand-ic" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/>
        <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/>
        <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/>
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
      </svg>
      <span>指でドラッグして渡す</span>
    </div>
    <div class="sr-arc-lbl">ボール＝次に動く人</div>`;

  const courts = [
    { prefix: 'hm', court: document.getElementById('home-court'), blist: document.getElementById('home-blist'), softPass: false },
    { prefix: 'tk', court: document.getElementById('task-court'), blist: document.getElementById('task-blist'), softPass: true }
  ].filter(c => c.court);

  let sel = 'me';

  // ひよこ（依頼者）＆鶏（弁護士）SVGと指ドラッグガイドを描画
  courts.forEach(({ prefix, court }) => {
    const meFig = court.querySelector('.sr-side.me .sr-fig');
    const lawFig = court.querySelector('.sr-side.law .sr-fig');
    const arcEl = court.querySelector('.sr-arc');
    if (meFig) meFig.innerHTML = makeChickFig(prefix);
    if (lawFig) lawFig.innerHTML = makeChickenFig(prefix);
    if (arcEl) arcEl.innerHTML = makeArcHtml();

    // サイド切替
    court.querySelectorAll('.sr-side').forEach(s => {
      s.onclick = () => { sel = s.dataset.s; renderAll(); };
    });

    // 指でタップ＆ドラッグ＆ドロップしてボールを渡す
    court.querySelector('.sr-side.me .sr-pile').addEventListener('pointerdown', e => {
      const ballEl = e.target.closest('.sr-ball');
      if (!ballEl) return;
      e.preventDefault();
      e.stopPropagation();
      const mine = B.filter(b => b.o === 'me' && !b._flying);
      if (!mine.length) return;
      const target = mine.find(b => !b.st.every(z => z[2])) || mine[0];
      const cr = court.getBoundingClientRect(), law = court.querySelector('.sr-side.law');
      const startX = e.clientX, startY = e.clientY;
      let moved = false;
      court.classList.add('is-dragging');
      const g = document.createElement('span');
      g.className = 'sr-ball sr-ghost';
      court.appendChild(g);
      ballEl.style.visibility = 'hidden';
      const mv = ev => {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 4) moved = true;
        g.style.left = (ev.clientX - cr.left) + 'px';
        g.style.top = (ev.clientY - cr.top) + 'px';
        const r = law.getBoundingClientRect();
        law.classList.toggle('drop', ev.clientX > r.left - 12 && ev.clientX < r.right + 12 && ev.clientY > r.top - 12 && ev.clientY < r.bottom + 12);
      };
      mv(e);
      const cleanup = (doDrop) => {
        removeEventListener('pointermove', mv);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', cancel);
        g.remove();
        ballEl.style.visibility = '';
        court.classList.remove('is-dragging');
        const hit = doDrop && law.classList.contains('drop');
        law.classList.remove('drop');
        if (moved || hit) window.__skipClick = Date.now();
        if (hit) tryPass(court, target.no);
      };
      const up = () => cleanup(true);
      const cancel = () => cleanup(false);
      addEventListener('pointermove', mv);
      addEventListener('pointerup', up);
      addEventListener('pointercancel', cancel);
    });
  });

  function showPop(court, no) {
    court.querySelector('.sr-pop')?.remove();
    const b = B.find(x => x.no === no);
    const d = document.createElement('div');
    d.className = 'sr-pop';
    const paint = () => {
      const all = b.st.every(z => z[2]);
      d.innerHTML = `<div class="sr-pop-pt">${all ? '準備OK！渡そう' : 'この作業をやろう！'}</div>
        <div class="sr-pop-ps">${b.no} ${b.nm} · ${b.t}</div>
        ${b.st.map((x, i) => `<div class="sr-stp${x[2] ? ' done' : ''}" data-i="${i}" style="padding-left:0"><span class="ck">✓</span><span class="sr-stp-lbl">${x[1]}</span></div>`).join('')}
        <div class="sr-pop-pb"><button type="button" class="sr-pop-later">あとで</button><button type="button" class="sr-pop-go"${all ? '' : ' disabled'}>弁護士に渡す</button></div>`;
      d.querySelectorAll('.sr-stp').forEach(x => {
        x.onclick = e => { e.stopPropagation(); const s = b.st[+x.dataset.i]; s[2] = !s[2]; paint(); renderAll(); };
      });
      d.querySelector('.sr-pop-later').onclick = e => { e.stopPropagation(); d.remove(); };
      d.querySelector('.sr-pop-go').onclick = e => { e.stopPropagation(); d.remove(); throwBall(court, no); };
    };
    paint();
    d.onclick = e => e.stopPropagation();
    court.appendChild(d);
  }

  function tryPass(court, no) {
    const b = B.find(x => x.no === no);
    if (!b || b.o !== 'me' || b._flying) return;
    if (b.st && !b.st.every(z => z[2])) showPop(court, no);
    else throwBall(court, no);
  }

  function throwBall(court, no) {
    const b = B.find(x => x.no === no);
    if (!b || b.o !== 'me' || b._flying) return;
    const cr = court.getBoundingClientRect();
    const meSide = court.querySelector('.sr-side.me');
    const lawSide = court.querySelector('.sr-side.law');
    const fromPile = meSide.querySelector('.sr-pile');
    const toPile = lawSide.querySelector('.sr-pile');
    const fromBalls = fromPile.querySelectorAll('.sr-ball');
    const fromRect = (fromBalls.length ? fromBalls[fromBalls.length - 1] : fromPile).getBoundingClientRect();
    const toBalls = toPile.querySelectorAll('.sr-ball');
    const toRect = (toBalls.length ? toBalls[toBalls.length - 1] : toPile).getBoundingClientRect();

    // 飛行開始：ひよこの手元から離れ、着弾時に鶏側へ反映
    b._flying = true;
    renderAll();

    court.classList.add('is-throwing');
    meSide.classList.remove('is-toss');
    void meSide.offsetWidth;
    meSide.classList.add('is-toss');

    const f = document.createElement('span');
    f.className = 'sr-ball sr-fly';
    court.appendChild(f);

    const x0 = fromRect.left - cr.left + fromRect.width / 2 - 7.5;
    const y0 = fromRect.top - cr.top + fromRect.height / 2 - 7.5;
    const x1 = toRect.left - cr.left + toRect.width / 2 - 7.5;
    const y1 = toRect.top - cr.top + toRect.height / 2 - 7.5;
    const arcH = Math.max(84, Math.abs(x1 - x0) * 0.42);
    const t0 = performance.now();
    const D = 680;
    let lastTrail = 0;

    (function step(t) {
      const k = Math.min(1, (t - t0) / D);
      const x = x0 + (x1 - x0) * k;
      const y = y0 + (y1 - y0) * k - arcH * 4 * k * (1 - k);
      const sc = 1 + 0.28 * 4 * k * (1 - k);
      f.style.left = x + 'px';
      f.style.top = y + 'px';
      f.style.transform = `scale(${sc.toFixed(3)}) rotate(${(k * 360).toFixed(1)}deg)`;

      // 飛行中の軌跡ドット
      if (k > 0.08 && k < 0.92 && t - lastTrail > 65) {
        lastTrail = t;
        const tr = document.createElement('span');
        tr.className = 'sr-fly-trail';
        tr.style.left = (x + 4) + 'px';
        tr.style.top = (y + 4) + 'px';
        court.appendChild(tr);
        setTimeout(() => tr.remove(), 340);
      }

      if (k < 1) {
        requestAnimationFrame(step);
      } else {
        f.remove();
        b._flying = false;
        b.o = 'law';
        renderAll();

        lawSide.classList.remove('is-catch');
        void lawSide.offsetWidth;
        lawSide.classList.add('is-catch');
        const landedBall = lawSide.querySelector('.sr-pile .sr-ball:last-child');
        if (landedBall) landedBall.classList.add('sr-ball-land');

        setTimeout(() => {
          meSide.classList.remove('is-toss');
          lawSide.classList.remove('is-catch');
          if (!B.some(item => item._flying)) court.classList.remove('is-throwing');
        }, 420);
        showToast(`${b.no} のボールを弁護士に渡しました`);
      }
    })(t0);
  }

  // --- タスク＋2ステップ完遂アクション群 ---
  let pendingScanTarget = null;
  let currentOrgBall = null;
  let currentOrgTaskTitle = '';

  function openTaskCaseTab(caseNo, tabKey) {
    if (window.__casesApi && typeof window.__casesApi.openCaseByNo === 'function') {
      window.__casesApi.openCaseByNo(caseNo);
      if (tabKey && typeof switchKarteTab === 'function') switchKarteTab(tabKey);
    } else {
      handleTabClick('cases');
    }
  }

  function exportBatchPrintPdf() {
    const printItems = [];
    B.filter(b => b.o === 'me').forEach(b => {
      b.st.forEach(s => {
        if (s[0] === 'print' && !s[2]) {
          printItems.push({ no: b.no, nm: b.nm, title: s[1], docName: b.docName || `${b.t}.pdf`, due: b.d });
        }
      });
    });
    if (!printItems.length) {
      showToast('印刷待ちの書類はすべて完了しています');
      return;
    }
    const nowStr = new Date().toLocaleDateString('ja-JP');
    const pagesHtml = printItems.map((it, idx) => `
      <section class="sheet">
        <div class="hd">
          <span>AKASHI 印刷用まとめPDF（${idx + 1} / ${printItems.length}）</span>
          <span>出力日：${nowStr}</span>
        </div>
        <h1>${escapeHtmlSafe(it.docName)}</h1>
        <table class="meta">
          <tr><th>対象案件</th><td>${escapeHtmlSafe(it.no)} ${escapeHtmlSafe(it.nm)}</td></tr>
          <tr><th>作業内容</th><td>${escapeHtmlSafe(it.title)}</td></tr>
          <tr><th>期限・補足</th><td>${escapeHtmlSafe(it.due)}</td></tr>
        </table>
        <div class="box">
          <p><strong>署名・押印チェック欄</strong></p>
          <p>・日付記入： 2026年 _____月 _____日</p>
          <p>・依頼者 署名： ____________________________________　（印）</p>
          <p class="note">※ 署名・押印後、タスク画面の「読み込んで提出」からスキャン／撮影してそのまま送付できます。</p>
        </div>
      </section>
    `).join('');

    const docHtml = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>印刷用まとめPDF（${printItems.length}件）</title><style>
      body{font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans",sans-serif;color:#1E1B2E;margin:0;padding:16px;background:#F4F2F1;}
      .bar{max-width:720px;margin:0 auto 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;}
      .bar button{background:#C2432A;color:#fff;border:none;border-radius:10px;padding:9px 16px;font-weight:800;font-size:13px;cursor:pointer;}
      .sheet{max-width:720px;margin:0 auto 18px;background:#fff;padding:28px 30px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.06);page-break-after:always;}
      .sheet:last-of-type{page-break-after:auto;}
      .hd{display:flex;justify-content:space-between;font-size:11px;color:#7E7296;border-bottom:1px solid #E5DFE6;padding-bottom:8px;margin-bottom:14px;}
      h1{font-size:18px;margin:0 0 14px;}
      .meta{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:18px;}
      .meta th,.meta td{border:1px solid #E5DFE6;padding:8px 10px;text-align:left;}
      .meta th{width:110px;background:#FAF5F2;color:#5A4E52;}
      .box{border:1.5px dashed #C2432A;border-radius:10px;padding:14px 16px;font-size:13px;line-height:1.9;}
      .note{font-size:11px;color:#7E7296;margin:8px 0 0;}
      @media print{body{background:#fff;padding:0;}.bar{display:none;}.sheet{box-shadow:none;border-radius:0;margin:0;padding:16mm 14mm;}}
    </style></head><body>
      <div class="bar"><strong>印刷待ち ${printItems.length}件をまとめてPDF出力</strong><button onclick="window.print()">PDFとして保存 / 印刷</button></div>
      ${pagesHtml}
    </body></html>`;

    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write(docHtml);
      win.document.close();
      setTimeout(() => { try { win.focus(); win.print(); } catch {} }, 250);
    } else {
      showToast('ポップアップがブロックされました。ブラウザ設定を許可してください');
    }
    showToast(`印刷待ち ${printItems.length}件のまとめPDFを開きました`);
  }

  function rebuildOrgPromptModal() {
    const out = document.getElementById('org-prompt-output');
    const chars = document.getElementById('org-prompt-chars');
    const anon = document.getElementById('org-anonymize-chk');
    const note = document.getElementById('org-user-note');
    if (!out || !currentOrgBall) return;

    const allCases = window.__casesApi && typeof window.__casesApi.getCases === 'function'
      ? window.__casesApi.getCases()
      : [];
    const targetCase = allCases.find(c => c.no === currentOrgBall.caseNo) || {
      no: currentOrgBall.caseNo,
      name: currentOrgBall.nm,
      ps: currentOrgBall.t,
    };
    const relNos = Array.isArray(currentOrgBall.relatedNos) ? currentOrgBall.relatedNos : [];
    const relatedCases = allCases.filter(c => relNos.includes(c.no) || (targetCase.snd && c.snd === targetCase.snd && c.no !== targetCase.no));

    const prompt = window.AkashiEngine && typeof window.AkashiEngine.buildRelationOrgPrompt === 'function'
      ? window.AkashiEngine.buildRelationOrgPrompt(targetCase, relatedCases, {
          anonymize: anon ? anon.checked : true,
          taskTitle: currentOrgTaskTitle,
          userNote: note ? note.value : '',
        })
      : `${currentOrgBall.no} ${currentOrgBall.nm} の関係整理メモ`;

    out.value = prompt;
    if (chars) chars.textContent = `約 ${prompt.length.toLocaleString('ja-JP')}文字`;
  }

  function openTaskOrgPromptModal(ball, taskTitle) {
    currentOrgBall = ball;
    currentOrgTaskTitle = taskTitle || ball.t;
    const titleEl = document.getElementById('org-prompt-title');
    const subEl = document.getElementById('org-prompt-sub');
    const noteEl = document.getElementById('org-user-note');
    if (titleEl) titleEl.textContent = `関係整理プロンプト（${ball.no}）`;
    if (subEl) subEl.textContent = `${ball.nm}＋関連アカウントを整理`;
    if (noteEl) noteEl.value = '';
    rebuildOrgPromptModal();
    const modal = document.getElementById('task-org-prompt-modal');
    if (modal) modal.classList.add('active');
  }

  window.closeTaskOrgPromptModal = function() {
    const modal = document.getElementById('task-org-prompt-modal');
    if (modal) modal.classList.remove('active');
  };

  window.copyTaskOrgPrompt = function() {
    const out = document.getElementById('org-prompt-output');
    const text = out ? out.value.trim() : '';
    if (!text) return;
    copyTextSafe(text).then(() => {
      showToast('関係整理プロンプトをコピーしました！外部AIに貼り付けて壁打ちできます');
    });
  };

  window.launchTaskOrgAi = function(provider) {
    const out = document.getElementById('org-prompt-output');
    const text = out ? out.value.trim() : '';
    if (!text) return;
    copyTextSafe(text).then(() => {
      const encoded = encodeURIComponent(text);
      const useQuery = encoded.length < 3600;
      let url = 'https://chatgpt.com/';
      let name = 'ChatGPT';
      if (provider === 'chatgpt') {
        name = 'ChatGPT';
        url = useQuery ? `https://chatgpt.com/?q=${encoded}` : 'https://chatgpt.com/';
      } else if (provider === 'claude') {
        name = 'Claude';
        url = useQuery ? `https://claude.ai/new?q=${encoded}` : 'https://claude.ai/new';
      } else if (provider === 'gemini') {
        name = 'Gemini';
        url = 'https://gemini.google.com/app';
      }
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast(`プロンプトをコピーしました！${name}で関係整理を始められます`);
    });
  };

  const orgAnonChk = document.getElementById('org-anonymize-chk');
  const orgNoteInp = document.getElementById('org-user-note');
  const orgOutArea = document.getElementById('org-prompt-output');
  if (orgAnonChk) orgAnonChk.addEventListener('change', rebuildOrgPromptModal);
  if (orgNoteInp) orgNoteInp.addEventListener('input', rebuildOrgPromptModal);
  if (orgOutArea) orgOutArea.addEventListener('input', () => {
    const chars = document.getElementById('org-prompt-chars');
    if (chars) chars.textContent = `約 ${orgOutArea.value.length.toLocaleString('ja-JP')}文字`;
  });

  const scanFileInput = document.getElementById('task-scan-file-input');
  if (scanFileInput) {
    scanFileInput.addEventListener('change', () => {
      const f = scanFileInput.files && scanFileInput.files[0];
      if (!f || !pendingScanTarget) return;
      const { ballNo, stepIdx } = pendingScanTarget;
      pendingScanTarget = null;
      const b = B.find(x => x.no === ballNo);
      if (b && b.st[stepIdx]) {
        b.st[stepIdx][2] = true;
        b.st[stepIdx][3] = Date.now();
        renderAll();
        showToast(`「${f.name}」を読み込みました（${b.no} 完了チェック済）`);
      }
      scanFileInput.value = '';
    });
  }

  window.__exportBatchPrintPdf = exportBatchPrintPdf;

  const TASK_KIND_SHORT = {
    print: '印刷',
    sign: '捺印',
    scan: '読込',
    shot: 'スクショ',
    org: '整理',
  };

  function buildTaskActionButtons(kind, b, stepIdx) {
    if (kind === 'print') {
      return `<button type="button" class="task-act-btn" data-act="open-docs" data-no="${b.no}" data-i="${stepIdx}">書類</button>`;
    }
    if (kind === 'sign') {
      return `<button type="button" class="task-act-btn" data-act="open-docs" data-no="${b.no}" data-i="${stepIdx}">確認</button>`;
    }
    if (kind === 'scan') {
      return `<button type="button" class="task-act-btn" data-act="open-recv" data-no="${b.no}" data-i="${stepIdx}">資料</button><button type="button" class="task-act-btn accent" data-act="upload-scan" data-no="${b.no}" data-i="${stepIdx}">提出</button>`;
    }
    if (kind === 'shot') {
      return `<button type="button" class="task-act-btn accent" data-act="open-url" data-no="${b.no}" data-i="${stepIdx}">URL</button><button type="button" class="task-act-btn" data-act="capture-url" data-no="${b.no}" data-i="${stepIdx}">魚拓</button>`;
    }
    if (kind === 'org') {
      return `<button type="button" class="task-act-btn" data-act="open-rel" data-no="${b.no}" data-i="${stepIdx}">関係</button><button type="button" class="task-act-btn accent" data-act="org-prompt" data-no="${b.no}" data-i="${stepIdx}">AI整理</button>`;
    }
    return '';
  }

  function renderTasksInto(containerId, badgeId, isTaskTab) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const mine = B.filter(b => b.o === 'me' && !b._flying);
    const mode = getTaskHideMode();
    const hideDoneManual = mode === '12h' && getHideCompletedFlag();
    const expireMs = mode === '12h' ? 12 * 60 * 60 * 1000 : 10 * 1000;
    const now = Date.now();
    const isHiddenStep = s => {
      if (!s[2]) return false;
      if (hideDoneManual) return true;
      if (s[3] && (now - s[3]) >= expireMs) return true;
      return false;
    };
    let left = 0, total = 0, printRest = 0;
    const rows = [];
    TK.forEach(([k]) => {
      mine.forEach(b => b.st.forEach((x, i) => {
        if (x[0] !== k) return;
        total += 1;
        if (!x[2]) {
          left += 1;
          if (k === 'print') printRest += 1;
        }
        if (isHiddenStep(x)) return;
        rows.push({ kind: k, ball: b, stepIdx: i, step: x });
      }));
    });

    const batchBtn = document.getElementById('task-batch-pdf-btn');
    if (batchBtn) batchBtn.style.display = printRest > 0 ? 'inline-flex' : 'none';

    if (!rows.length) {
      el.innerHTML = `<div class="sr-tdone">${uiIcon('checkCircle', 'sm')}いまやることはありません</div>`;
    } else {
      el.innerHTML = `<table class="task-tbl">
        <thead><tr><th class="col-kind">種別</th><th class="col-main">タスク</th><th class="col-act">操作</th></tr></thead>
        <tbody>${rows.map(({ kind, ball: b, stepIdx: i, step }) => {
          const doneCls = step[2] ? ' is-done' : '';
          const acts = buildTaskActionButtons(kind, b, i);
          return `<tr class="task-row${doneCls}">
            <td class="col-kind"><span class="task-kind-pill k-${kind}">${TASK_KIND_SHORT[kind] || kind}</span></td>
            <td class="col-main">
              <div class="task-chk-cell sr-stp${step[2] ? ' done' : ''}" data-no="${b.no}" data-i="${i}">
                <span class="task-ck">✓</span>
                <span class="task-txt">
                  <span class="task-ttl">${step[1]}</span>
                  <small class="task-case">${b.no} ${b.nm}</small>
                </span>
              </div>
            </td>
            <td class="col-act"><div class="task-act-wrap">${acts}</div></td>
          </tr>`;
        }).join('')}</tbody>
      </table>`;
    }

    const badge = document.getElementById(badgeId);
    if (badge) badge.textContent = left;

    el.querySelectorAll('.task-act-btn').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const act = btn.dataset.act;
        const b = B.find(y => y.no === btn.dataset.no);
        const stepIdx = Number(btn.dataset.i);
        if (!b) return;
        const stepTitle = b.st[stepIdx] ? b.st[stepIdx][1] : b.t;
        if (act === 'open-docs') {
          openTaskCaseTab(b.caseNo, 'docs');
        } else if (act === 'open-recv') {
          openTaskCaseTab(b.caseNo, 'docs');
          showToast(`${b.no} の弁護士送付資料・URLを開きました`);
        } else if (act === 'upload-scan') {
          if (scanFileInput) {
            pendingScanTarget = { ballNo: b.no, stepIdx };
            scanFileInput.click();
          }
        } else if (act === 'open-url') {
          const allCases = window.__casesApi && typeof window.__casesApi.getCases === 'function' ? window.__casesApi.getCases() : [];
          const cObj = allCases.find(c => c.no === b.caseNo);
          const url = b.postUrl || (cObj && cObj.url) || 'https://x.com/';
          window.open(url, '_blank', 'noopener,noreferrer');
          showToast(`${b.no} の投稿URLを開きました`);
        } else if (act === 'capture-url') {
          const allCases = window.__casesApi && typeof window.__casesApi.getCases === 'function' ? window.__casesApi.getCases() : [];
          const cObj = allCases.find(c => c.no === b.caseNo);
          const url = b.postUrl || (cObj && cObj.url) || '';
          openUrlCaptureModal(url);
        } else if (act === 'open-rel') {
          openTaskCaseTab(b.caseNo, 'account');
        } else if (act === 'org-prompt') {
          openTaskOrgPromptModal(b, stepTitle);
        }
      };
    });

    el.querySelectorAll('.sr-stp').forEach(x => {
      x.onclick = () => {
        const b = B.find(y => y.no === x.dataset.no);
        const s = b.st[+x.dataset.i];
        s[2] = !s[2];
        s[3] = s[2] ? Date.now() : null;
        renderAll();
        if (s[2] && getTaskHideMode() === '10s') {
          setTimeout(() => { renderAll(); }, 10050);
        }
        if (b.st.every(z => z[2])) showToast(`${b.no} の作業がぜんぶ終わりました。ボールを渡せます`);
      };
    });
  }

  function renderAll() {
    syncTaskHideSettingsUi();
    window.__renderTasksAll = renderAll;
    courts.forEach(({ court, blist, softPass }) => {
      ['me', 'law'].forEach(o => {
        const el = court.querySelector('.sr-side.' + o);
        const n = B.filter(b => b.o === o && !b._flying).length;
        el.querySelector('.sr-pile').innerHTML = '<span class="sr-ball"></span>'.repeat(n);
        el.querySelector('.sr-cnt span').textContent = n;
        el.classList.toggle('sel', o === sel);
      });
      if (!blist) return;
      const L = B.filter(b => b.o === sel && !b._flying);
      blist.innerHTML = `<div class="sr-bl-cap"><span>${sel === 'me' ? 'あなたが持っているボール' : '弁護士が持っているボール'}（${L.length}）</span><span>${sel === 'me' ? '終わったら「渡す」' : 'あなたは待つだけ'}</span></div>` +
        (L.length ? L.map(b => `<div class="sr-row-item"><span class="sr-ball"></span><div class="sr-tx"><b>${b.t}</b><small>${b.no} ${b.nm} · ${b.d}</small></div>${sel === 'me' ? `<button type="button" class="sr-pass${softPass ? ' soft' : ''}" data-no="${b.no}">渡す</button>` : '<span class="sr-pass wait">待ち</span>'}</div>`).join('') : '<div class="sr-row-item"><div class="sr-tx"><small>いま持っているボールはありません</small></div></div>');
      blist.querySelectorAll('.sr-pass[data-no]').forEach(btn => {
        btn.onclick = e => { e.stopPropagation(); tryPass(court, btn.dataset.no); };
      });
    });

    renderTasksInto('home-tasks', 'home-tbadge', false);
    renderTasksInto('task-list', 'task-tbadge', true);
  }

  document.addEventListener('click', e => {
    if (Date.now() - (window.__skipClick || 0) < 400) { e.stopPropagation(); return; }
    if (!e.target.closest('.sr-pop')) {
      document.querySelectorAll('.sr-pop').forEach(p => p.remove());
    }
  }, true);

  renderAll();
}

/* ============================================================
   4. 分析グラフ ＆ ふりかえり（分析画面 ＆ ホーム画面共通）
   ============================================================ */
function initAnalyticsCharts() {
  const SER = [
    { k: 'start', name: '着手率', color: '#5A4E52' },
    { k: 'ok', name: '開示成功率', color: '#C2432A' },
    { k: 'pay', name: '回収率', color: '#A67C68' },
  ];
  const today = new Date(2026, 10, 19);
  const DATA = [];
  let sub = 8, st = 6, done = 4, ok = 2, known = 2, paid = 1;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const k = 89 - i;
    const late = k >= 60;
    const ns = rnd() < .75 ? 1 + (rnd() < .35 ? 1 : 0) : 0;
    for (let j = 0; j < ns; j++) { sub++; if (rnd() < (late ? .55 : .82)) st++; }
    if (rnd() < .45) { done++; if (rnd() < .72) { ok++; known++; } }
    if (known > paid && rnd() < (late ? .12 : .32)) paid++;
    DATA.push({ d, n: { start: [st, sub], ok: [ok, done], pay: [paid, known] }, start: st / sub * 100, ok: ok / done * 100, pay: paid / known * 100 });
  }

  const WHY = {
    start: {
      label: '見送り', tone: ['#5A4E52', '#82767A', '#AEA4A8', '#DCD6D8'],
      R: [
        ['権利侵害がはっきりしない', [['#12', 'とおりすがりC', 'ただの悪口で名誉毀損に当たりにくい'], ['#16', '匿名レス230', '意見・論評の範囲と判断'], ['#18', 'ぼやきD', '誰のことか特定しにくい']]],
        ['証拠が足りない', [['#14', '名無しE', 'URL・投稿日時が写っていない']]],
        ['記録の保存期間切れ', [['#08', '匿名レス512', '投稿から半年以上たっていた']]],
        ['同じ人の投稿と重複', [['#19', 'サブ垢F', '#04と同じ人・同じ内容']]]
      ],
      tip: '見送りの半分が「権利侵害がはっきりしない」です。単なる悪口より、うそで評判を下げる投稿（名誉毀損）を優先して渡すと、着手してもらいやすくなりそうです。'
    },
    ok: {
      label: '開示されなかった', tone: ['#C2432A', '#DC7A65', '#EEB2A5', '#F9DDD7'],
      R: [
        ['裁判所が却下', [['#12', 'とおりすがりC', '権利侵害が明らかとはいえない'], ['#15', '匿名レス61', '同上']]],
        ['VPN・海外経由で特定できず', [['#08', '匿名レス512', 'VPN経由']]],
        ['プロバイダが拒否', [['#17', '名無しG', '任意開示に応じず']]],
        ['記録の保存期間切れ', [['#13', '匿名レス9', 'ログ削除済み']]]
      ],
      tip: '却下が多めです。投稿から3か月以内に申し立てた案件ほど通りやすい傾向があります。'
    },
    pay: {
      label: '未回収', tone: ['#A67C68', '#BF9B89', '#D8BEB1', '#EFE3DC'],
      R: [
        ['相手に支払う資力がない', [['#09', '匿名レス95', '弁護士が資力なしと確認'], ['#11', '匿名レス702', '同上'], ['#20', 'くちわるH', '同上']]],
        ['連絡がつかない', [['#21', '名無しI', '書面が戻ってきた']]],
        ['分割払いの途中', [['#05', '匿名レス88', '月2万円・残り8回']]],
        ['まだ支払期日前', [['#04', 'ダミー次郎', '期日 11/30']]]
      ],
      tip: '未回収の半分が「支払う資力がない」です。開示を始める前に、回収できそうか（相手の資力）を弁護士と相談しておくと、費用倒れを防げそうです。'
    }
  };

  const instances = [
    { prefix: 'an', segKey: 'analytics', range: 30 },
    { prefix: 'hm', segKey: 'home', range: 30 }
  ];

  function drawOne(inst) {
    const chart = document.getElementById(inst.prefix + '-chart');
    const svg = document.getElementById(inst.prefix + '-svg');
    const tip = document.getElementById(inst.prefix + '-tip');
    const kpis = document.getElementById(inst.prefix + '-kpis');
    const legend = document.getElementById(inst.prefix + '-legend');
    const rev = document.getElementById(inst.prefix + '-rev');
    if (!chart || !svg) return;

    const W = chart.clientWidth || 320;
    const L = DATA.slice(-inst.range), H = 170, pl = 32, pr = 8, pt = 10, pb = 20;
    const x = i => pl + (W - pl - pr) * (i / (L.length - 1));
    const y = v => pt + (H - pt - pb) * (1 - v / 100);
    const fmt = d => `${d.getMonth() + 1}/${d.getDate()}`;
    const xl = [0, Math.floor((L.length - 1) / 2), L.length - 1];

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.height = H + 'px';
    svg.innerHTML = [0, 25, 50, 75, 100].map(v => `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(120,80,70,.12)"/><text x="${pl - 6}" y="${y(v) + 3}" text-anchor="end" font-size="11" fill="rgba(0,24,58,.64)">${v}%</text>`).join('')
      + xl.map(i => `<text x="${x(i)}" y="${H - 5}" text-anchor="${i === 0 ? 'start' : i === L.length - 1 ? 'end' : 'middle'}" font-size="11" fill="rgba(0,24,58,.64)">${fmt(L[i].d)}</text>`).join('')
      + SER.map(s => `<path d="${L.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p[s.k]).toFixed(1)}`).join('')}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(L.length - 1)}" cy="${y(L[L.length - 1][s.k])}" r="4" fill="${s.color}" stroke="#fff" stroke-width="2"/>`).join('')
      + `<line class="xh" y1="${pt}" y2="${H - pb}" stroke="rgba(0,24,58,.64)" stroke-dasharray="2 3" visibility="hidden"/>`
      + SER.map(s => `<circle class="xd" r="4.5" fill="${s.color}" stroke="#fff" stroke-width="2" visibility="hidden"/>`).join('');

    if (legend) {
      legend.innerHTML = SER.map(s => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('');
    }

    const last = L[L.length - 1], first = L[0];
    if (kpis) {
      kpis.innerHTML = SER.map(s => {
        const df = last[s.k] - first[s.k];
        return `<div style="--k:${s.color}"><small>${s.name}</small><b>${last[s.k].toFixed(0)}<i>%</i></b><span style="color:${df > 0 ? 'var(--sr-green)' : df < 0 ? 'var(--sr-tint)' : 'var(--sr-label2)'}">${df > 0 ? '▲' : df < 0 ? '▼' : '±'}${Math.abs(df).toFixed(1)}pt</span></div>`;
      }).join('');
    }

    const move = e => {
      const r = svg.getBoundingClientRect();
      const px = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      const i = Math.max(0, Math.min(L.length - 1, Math.round((px - pl) / (W - pl - pr) * (L.length - 1))));
      const p = L[i];
      const xh = svg.querySelector('.xh');
      xh.setAttribute('x1', x(i)); xh.setAttribute('x2', x(i)); xh.setAttribute('visibility', 'visible');
      svg.querySelectorAll('.xd').forEach((c, j) => { c.setAttribute('cx', x(i)); c.setAttribute('cy', y(p[SER[j].k])); c.setAttribute('visibility', 'visible'); });
      tip.style.display = 'block';
      tip.style.left = Math.max(80, Math.min(W - 80, x(i))) + 'px';
      tip.style.top = '-70px';
      tip.innerHTML = `<b>${fmt(p.d)}</b><br>` + SER.map(s => `<i style="background:${s.color}"></i>${s.name} <b>${p[s.k].toFixed(1)}%</b>（${p.n[s.k][0]}/${p.n[s.k][1]}件）`).join('<br>');
    };
    const out = () => {
      tip.style.display = 'none';
      const xh = svg.querySelector('.xh');
      if (xh) xh.setAttribute('visibility', 'hidden');
      svg.querySelectorAll('.xd').forEach(c => c.setAttribute('visibility', 'hidden'));
    };
    chart.onmousemove = move; chart.ontouchmove = move; chart.ontouchstart = move; chart.onmouseleave = out; chart.ontouchend = out;

    // ふりかえり描画
    if (rev) {
      const down = SER.map(s => ({ s, df: last[s.k] - first[s.k], n: last.n[s.k] })).filter(item => item.df < 0);
      let h = `<div class="sr-rev-rh"><b>ふりかえり</b><small>うまくいかなかった案件の理由から</small></div>`;
      if (!down.length) h += `<div class="sr-rev-ok2">${uiIcon('checkCircle', 'sm')}この期間に下がった指標はありません</div>`;
      down.forEach(({ s, df, n }) => {
        const Wd = WHY[s.k], tot = Wd.R.reduce((a, r) => a + r[1].length, 0);
        if (n[1] < 5) {
          h += `<div class="sr-rev-few">${s.name}：まだ件数が少ないため評価は出していません（${n[0]}/${n[1]}件）</div>`;
          return;
        }
        h += `<div class="sr-ins" style="--k:${s.color}"><div class="t">${s.name}が下がっています <span>▼${Math.abs(df).toFixed(1)}pt</span></div>
          <div class="why2">${Wd.R.map((r, i) => `<span style="flex:${r[1].length};background:${Wd.tone[i]}"></span>`).join('')}</div>
          <div class="ichips">${Wd.R.map((r, i) => `<span><i style="background:${Wd.tone[i]}"></i>${r[0]} <em>${r[1].length}件</em></span>`).join('')}</div>
          <div class="sg">${Wd.tip}</div>
          <div class="more">${Wd.label}の案件 ${tot}件を見る ›</div>
          <div class="cases">${Wd.R.map(r => r[1].map(([no, nm, d]) => `<div class="sr-row-item"><div class="sr-tx"><b>${no} ${nm}</b><small>${r[0]} · ${d}</small></div><span class="sr-chev">›</span></div>`).join('')).join('')}</div></div>`;
      });
      if (down.length) h += `<div class="sr-rev-few">理由は、弁護士から連絡があったときに選んで記録したものです。件数が少ないうちは参考程度に見てください。</div>`;
      rev.innerHTML = h;
      rev.querySelectorAll('.sr-ins').forEach(x => {
        const m = x.querySelector('.more'), origText = m.textContent;
        x.onclick = () => { x.classList.toggle('open'); m.textContent = x.classList.contains('open') ? '閉じる' : origText; };
      });
    }
  }

  instances.forEach(inst => {
    const seg = document.querySelector(`[data-analytics-seg="${inst.segKey}"]`);
    if (seg) {
      seg.querySelectorAll('span').forEach(sp => {
        sp.onclick = () => {
          seg.querySelectorAll('span').forEach(t => t.classList.toggle('on', t === sp));
          inst.range = +sp.dataset.d;
          drawOne(inst);
        };
      });
    }
  });

  window.redrawAnalytics = () => instances.forEach(drawOne);
  window.addEventListener('resize', window.redrawAnalytics);
  window.redrawAnalytics();
}

/* ============================================================
   5. Googleスプレッドシート ＆ Googleドライブ連携・フォーマット構築
   ============================================================ */
const GS_CONFIG_KEY = 'kaiji_google_sheets_drive_config_v1';
let currentGsSheetKey = 'bbs';

// スプレッドシートの列アルファベット生成 (A, B, ... Z, AA, AB...)
function colLetter(idx) {
  let s = '', n = idx + 1;
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - m) / 26);
  }
  return s;
}

// 全媒体（掲示板・X・他SNS）共通の統一カラムヘッダー（A〜AJ列・全36列）
// ・発信者情報は「氏名 / フリガナ / 郵便番号 / 住所 / 電話番号 / メール」に構造化＋S列にTEXTJOIN自動まとめ列（また1セル貼付からの自動分割にも対応）
// ・担当弁護士情報はU列に名前を入れるだけでV・W列が「担当弁護士マスタ」からVLOOKUP自動反映（手動書き換え不要）
const UNIFIED_POST_HEADERS = [
  // A〜L列：投稿・IP・プロバイダ・申立の基本12列
  '通し番号',                             // A
  'アカウント / レス番号',                 // B
  '閲覧用ＵＲＬ',                         // C
  '投稿日時',                             // D
  '投稿内容',                             // E
  '接続元ＩＰアドレス',                   // F
  '接続元ポート番号',                     // G
  '権利侵害の理由',                       // H
  'プロバイダ',                           // I
  '下位プロバイダ',                       // J
  '任意請求日',                           // K
  '申立日',                               // L
  // M〜S列：構造化した発信者情報（7列）
  '発信者氏名（事業者・結果）',           // M
  'フリガナ',                             // N
  '郵便番号',                             // O
  '発信者住所',                           // P
  '電話番号（キャリア）',                 // Q
  'メールアドレス',                       // R
  '【自動結合】発信者情報まとめ',         // S (=TEXTJOINでM〜Rを自動結合 / ここに1セル貼付で自動分割も可)
  '損害賠償請求日',                       // T
  // U〜W列：担当弁護士情報（担当弁護士マスタからVLOOKUP自動反映）
  '担当弁護士',                           // U
  '【自動】法律事務所名',                 // V (=VLOOKUP)
  '【自動】弁護士連絡先',                 // W (=VLOOKUP)
  // X〜AJ列：アプリ連携逆算列（13列）
  '案件No.',                              // X
  '媒体区分',                             // Y
  '進捗ステップ(1-12)',                   // Z
  'いまの状況',                           // AA
  '状態区分',                             // AB
  'ボール保持者',                         // AC
  '次回期日・期限',                       // AD
  '期日内容',                             // AE
  '魚拓ファイル名',                       // AF
  '魚拓Drive URL',                        // AG
  '魚拓保全日時(JST)',                    // AH
  'SHA-256ハッシュ',                      // AI
  '見送り・却下理由 / 手続メモ'           // AJ
];

// 添付1〜3枚目（実際の弁護士管理スプシ）＋ 構造化発信者情報 ＋ 担当弁護士マスタを含む全6シート定義
const GS_SHEETS_SCHEMA = {
  bbs: {
    name: '投稿記事目録_掲示板',
    titleBanner: '投稿記事目録（掲示板・X 全媒体共通列フォーマット）',
    lawyerColCount: 20, // A〜T列が弁護士管理項目、U〜Wが弁護士マスタ連動、X〜AJがアプリ連携
    redTextStyle: true,
    headers: UNIFIED_POST_HEADERS,
    rows: [
      ['1', '46785（とおりすがりC）', 'https://example-bbs.test/thread/10001/46785', '2025/6/28 8:15', '（サンプル投稿本文：名誉感情侵害の記載例）', '2001:db8:5293:e56e::ce0b', '45998', '名誉感情侵害', 'ＮＴＴドコモ', '', '2025/9/23', '', '却下', '', '', '', '', '', '却下', '', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#12', '好き嫌い.com', '5', '裁判所が却下（別投稿3件あり）', '止まった', '弁護士', '', '', '証拠_46785.png', 'https://drive.google.com/drive/folders/...', '2025-06-28 09:00:00 JST', '9e02a4f1...9971', '権利侵害がはっきりしない（同じ相手の別投稿3件で再挑戦候補）'],
      ['2', '50024（しつこい人A）', 'https://example-bbs.test/thread/10001/50024', '2025/7/2 21:10', '（サンプル投稿本文：誹謗中傷の記載例）', '203.0.113.70', '38494', '名誉感情侵害', 'オプテージ', '株式会社サンプル回線', '2025/9/23', '', '株式会社サンプル回線（中間事業者）担当：見本 太郎', 'カブシキガイシャサンプルカイセン', '150-0002', '東京都渋谷区渋谷1-2-3 サンプルビル7階', '03-0000-8400', 'support@sample-isp.example.com', '株式会社サンプル回線（中間事業者）\n〒150-0002 東京都渋谷区渋谷1-2-3 サンプルビル7階\n03-0000-8400 / support@sample-isp.example.com', '', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#03', '好き嫌い.com', '2', '弁護士が申立て準備中', '準備中', '弁護士', '', '', '証拠_50024.png', 'https://drive.google.com/drive/folders/...', '2025-07-02 22:00:00 JST', '7c81b3e0...412a', '下位プロバイダ（サンプル回線）へ照会進行'],
      ['3', '>>88（匿名レス88）', 'https://5ch.net/test/read.cgi/xxx/88', '2026/2/8 14:22', 'また同じこと書いてて草…', '126.152.88.14', '51200', '名誉毀損・侮辱', 'ＮＴＴドコモ', '', '2026/3/10', '2026/4/15', '山田 太郎', 'ヤマダ タロウ', '160-0022', '東京都新宿区新宿1-2-3', '090-1234-5678（ドコモ）', 'yamada.taro.dummy@example.com', '山田 太郎（ヤマダ タロウ）\n〒160-0022 東京都新宿区新宿1-2-3\n090-1234-5678（ドコモ）', '2026/9/10', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#05', '5ちゃんねる', '11', '示談了承→振込待ち（11/30）', '進行中', '弁護士', '2026/11/30', '振込予定（30万円）', '証拠_20020888.png', 'https://drive.google.com/drive/folders/...', '2026-02-08 15:00:00 JST', '3a91c4d2...8801', '分割払いの途中（#04と同じ山田太郎と判明・合算示談30万円）'],
      ['4', '>>512（匿名レス512）', 'https://5ch.net/test/read.cgi/xxx/512', '2026/4/11 02:19', '晒しとくわ…', '185.220.101.4', '44120', 'プライバシー侵害', 'VPN経由', '', '2026/5/01', '2026/6/10', '特定できず（保存期間切れ/VPN）', '', '', '', '', '', '特定できず（保存期間切れ/VPN）', '', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#08', '5ちゃんねる', '5', '個人特定不可で停止', '止まった', '弁護士', '', '', '証拠_200411512.png', 'https://drive.google.com/drive/folders/...', '2026-04-11 08:00:00 JST', '6f01d8a4...3319', '記録の保存期間切れ（同じ人の新しい投稿2件で再挑戦可能）']
    ]
  },
  x: {
    name: '投稿記事目録_X',
    titleBanner: '投稿記事目録（掲示板・X 全媒体共通列フォーマット）',
    lawyerColCount: 20, // A〜T列が掲示板と完全同一位置！
    redTextStyle: false,
    headers: UNIFIED_POST_HEADERS,
    rows: [
      ['1-1', 'アンチアカウントZ\n@anti_z99', 'https://x.com/anti_z99/status/1960328033933619288', '午後10:06 · 2025年8月26日', '（サンプル投稿本文：名誉毀損に該当する虚偽の記載）', '203.0.113.105', '', '名誉毀損・侮辱', 'ソフトバンク', '', '2025/09/10', '2025/10/15', '佐藤 花子', 'サトウ ハナコ', '150-0001', '東京都渋谷区神宮前1-2-3 サンプルハイツ201', '090-0000-1111', 'hanako.sample@example.com', 'hanako.sample@example.com\n090-0000-1111\n佐藤花子（サトウハナコ）\n〒150-0001 東京都渋谷区神宮前1-2-3 サンプルハイツ201', '2026/01/10', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#06', 'X (Twitter)', '12', '振込完了（40万円・解決）', '終了', '弁護士', '', '', '証拠_19603280.png', 'https://drive.google.com/drive/folders/...', '2025-08-26 22:30:00 JST', '5b71e2a9...1102', '示談成立・40万円の振込完了を確認'],
      ['1-2', '例のアカウント\n@example_acc', 'https://x.com/example_acc/status/1959106759424913845', '午後1:13 · 2025年8月23日', '（サンプル投稿本文：事実無根の誹謗中傷）', '198.51.100.24', '', '名誉毀損・プライバシー侵害', '朝日ネット', '', '2025/09/15', '2025/10/20', '（プロバイダ照会中）', '', '', '（住所開示待ち）', '', 'example.sender@example.com', 'example.sender@example.com（プロバイダ照会中）', '', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#02', 'X (Twitter)', '8', 'X側のIP開示待ち（次回期日 11/26）', '進行中', 'あなた', '2026/11/26', 'X側のIP開示 期日', '証拠_19591067.png', 'https://drive.google.com/drive/folders/...', '2025-08-23 14:00:00 JST', '4d12f8c3...9012', 'Xの回答書を読んで返信（ボール：あなた）'],
      ['2-1', 'ダミー次郎\n@dummy_jiro', 'https://x.com/dummy_jiro/status/1846000020081001', '午後8:10 · 2026年8月10日', '〇〇の経歴は全部嘘で犯罪歴もある。こいつのファンも詐欺グループと変わらんわ。店行くだけでもリスク。拡散希望。', '（X社開示待ち）', '', '名誉毀損・侮辱・名誉感情侵害', 'ソフトバンク（見込）', '', '2026/09/11', '2026/10/20', '（開示手続中）', '', '', '', '', '', '（開示手続中）', '', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#04', 'X (Twitter)', '8', 'X側IP開示待ち', '依頼者待ち', '弁護士', '2026/11/12 13:30', '次回期日 - 口頭弁論', '証拠_20081001.png', 'https://drive.google.com/drive/folders/...', '2026-08-10 21:18:24 JST', '8f4a3c10b7e289...d9a04ef12', '10/20 受領決定にてログ保存を要請。11/12までにX社からの開示予定。'],
      ['3-1', 'サンプル太郎\n@sample_user01', 'https://x.com/sample_user01/status/1845000020031401', '午後3:40 · 2026年3月14日', 'A・Bの件、まだ許せません…', '', '', '名誉毀損', '', '', '2026/03/20', '', '', '', '', '', '', '', '', '', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#01', 'X (Twitter)', '3', '私の書類発送待ち（期限あと2日）', '依頼者待ち', 'あなた', '2026/11/21', '訴訟委任状に署名・押印', '証拠_20031401.png', 'https://drive.google.com/drive/folders/...', '2026-03-14 16:00:00 JST', '1a88e4b0...7712', 'A・Bの委任状に押印して返送待ち'],
      ['4-1', 'wtp\n@wtpmjgd65924109', 'https://x.com/wtpmjgd65924109/status/2125261688933064998', '1:14 · 2026年11月25日', '⚠️【裁判について】⚠️ あなた、私たちを侮（あなど）ってますか？…', '', '', '名誉毀損・脅迫の疑い', '', '', '', '', '', '', '', '', '', '', '', '', '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp', '#12', 'X (Twitter)', '1', '魚拓保全済・弁護士へ共有待ち', '準備中', 'あなた', '', '', '証拠_2125261688933064998.png', 'https://drive.google.com/drive/folders/...', '2026-11-25 12:21:54 JST', '093b25be5119faee...0a5066f', 'X URLから自動取得（ID: 1280711048140517376 / 閲覧2.8万）']
    ]
  },
  cost: {
    name: '費用・入金管理',
    titleBanner: null,
    lawyerColCount: 7, // A〜G列が添付3枚目の弁護士必須列
    redTextStyle: false,
    headers: [
      // A〜G列：添付3枚目（費用管理）完全準拠
      '入金日', '相手方', '入金額', '内報酬（税込み55%）', '内着手金', '着手金残高', '備考',
      // H〜K列：ホーム収支＆見込み逆算列
      '案件No.', '合意示談金額（見込含む）', '支払期日', '回収ステータス'
    ],
    rows: [
      ['', '（初期着手金総額）', '', '', '', '¥1,980,000', '着手金ベース額（F2セル）', '', '', '', ''],
      ['2025/12/05', '佐藤 花子（サンプルA）', '200,000', '110,000', '90,000', '¥1,890,000', '数式: D=C*55%, E=C-D, F=前回F-E', '#06', '200,000', '2025/12/05', '入金済'],
      ['2025/11/25', '鈴木 一郎（サンプルB）', '100,000', '55,000', '45,000', '¥1,845,000', '', '#06', '100,000', '2025/11/25', '入金済'],
      ['', '高橋 美咲（サンプルC）', '100,000', '55,000', '45,000', '¥1,800,000', '', '#06', '100,000', '', '入金済'],
      ['2026/02/27', '田中 健太（サンプルD）', '150,000', '82,500', '67,500', '¥1,732,500', '', '#06', '150,000', '2026/02/27', '入金済'],
      ['2026/04/20', '伊藤 陽子（サンプルE）', '100,000', '55,000', '45,000', '¥1,687,500', '', '#06', '100,000', '2026/04/20', '入金済'],
      ['（振込予定）', '山田 太郎（#04・#05合算）', '0', '0', '0', '¥1,687,500', 'これから入金30万（見込み収支に計上）', '#05', '300,000', '2026/11/30', '振込待ち'],
      ['合計（31行目）', '', '650,000', '357,500', '292,500', '¥1,687,500', '=SUM(C3:C30) / =SUM(D3:D30) / =SUM(E3:E30)', '', '950,000', '', '累計回収 65万 / 見込込 95万']
    ]
  },
  tasks: {
    name: 'タスク・ボール管理',
    titleBanner: null,
    lawyerColCount: 0,
    redTextStyle: false,
    headers: ['案件No.', '案件名', 'ボール保持者', 'ボール件名', '期限・補足', '作業カテゴリ', '個別タスク名', '完了フラグ'],
    rows: [
      ['#01', 'サンプル太郎', 'me（あなた）', '訴訟委任状に署名・押印', '期限 11/21（金）', '印刷する', '委任状を印刷する', 'FALSE'],
      ['#01', 'サンプル太郎', 'me（あなた）', '訴訟委任状に署名・押印', '期限 11/21（金）', '捺印・署名', '署名して印鑑を押す', 'FALSE'],
      ['#01', 'サンプル太郎', 'me（あなた）', '訴訟委任状に署名・押印', '期限 11/21（金）', '読み込み', 'スキャンして読み込む', 'FALSE'],
      ['#02', '例のアカウント', 'me（あなた）', 'Xの回答書を読んで返信', '弁護士から新着', '関係整理', '回答書で分かった関係を整理する', 'FALSE'],
      ['#06', '新しい投稿', 'me（あなた）', '追加の投稿を証拠に出す', '弁護士から依頼', 'スクショ提出', '投稿のスクショを撮って提出', 'FALSE'],
      ['#06', '新しい投稿', 'me（あなた）', '追加の投稿を証拠に出す', '弁護士から依頼', '関係整理', '前の投稿との関係を整理する', 'FALSE'],
      ['#11', '匿名レス702', 'me（あなた）', '陳述書に署名', '期限 11/28（金）', '印刷する', '陳述書を印刷する', 'FALSE'],
      ['#11', '匿名レス702', 'me（あなた）', '陳述書に署名', '期限 11/28（金）', '捺印・署名', '署名・捺印', 'FALSE'],
      ['#11', '匿名レス702', 'me（あなた）', '陳述書に署名', '期限 11/28（金）', '読み込み', '読み込んで送る', 'FALSE']
    ]
  },
  docs: {
    name: '書類・証拠Drive・チャット管理',
    titleBanner: null,
    lawyerColCount: 0,
    redTextStyle: false,
    headers: ['案件No.', '種別', 'タイトル・ファイル名', 'ステータス', 'GoogleドライブFileID', 'Googleドライブ保管URL', 'サイズ・形式', '登録日時・チャット本文'],
    rows: [
      ['#04', '申立書PDF', '発信者情報開示命令申立書', '提出済', '1DriveDoc_Moshitate_04', 'https://drive.google.com/file/d/1DriveDoc_Moshitate_04/view', 'PDF・324KB', '2026-10-20 提出'],
      ['#04', '通知書PDF', '侵害情報通知書兼送信防止措置依頼書', '提出済', '1DriveDoc_Tsuchisho_04', 'https://drive.google.com/file/d/1DriveDoc_Tsuchisho_04/view', 'PDF・188KB', '2026-10-20 提出'],
      ['#04', '陳述書PDF', '陳述書（被害経緯・精神的苦痛）', '作成予定', '1DriveDoc_Chinjutsu_04', 'https://drive.google.com/file/d/1DriveDoc_Chinjutsu_04/view', 'PDF・ひな形', '依頼者確認待ち'],
      ['#04', '魚拓PNG', '証拠_20081001.png（魚拓画像）', '保全済み', '1DrivePng_Gyotaku_04', 'https://drive.google.com/file/d/1DrivePng_Gyotaku_04/view', 'PNG・1.2MB', '保全日時: 2026-08-10 21:18:24 JST / SHA-256: 8f4a3c10b7e289...d9a04ef12'],
      ['#04', 'チャット', '神田 敬一 弁護士（神田法律事務所）', '既読', '', '', '17:15', '東京地裁から仮処分決定を受領しました。来週にはXからのIP開示がされる見込みです。'],
      ['#12', '魚拓PNG', '証拠_2125261688933064998.png（魚拓画像）', '保全済み', '1DrivePng_Gyotaku_12', 'https://drive.google.com/file/d/1DrivePng_Gyotaku_12/view', 'PNG・751KB', '保全日時: 2026-11-25 12:21:54 JST / SHA-256: 093b25be5119faee...0a5066f']
    ]
  },
  lawyers: {
    name: '担当弁護士マスタ',
    titleBanner: null,
    lawyerColCount: 6,
    redTextStyle: false,
    headers: ['担当弁護士名（キー）', '法律事務所名', '電話番号', 'メールアドレス', '報酬割合（税込）', '初期着手金総額・備考'],
    rows: [
      ['神田 敬一', '神田法律事務所', '03-3500-1234', 'kanda@kanda-law.jp', '55%', '¥1,980,000（メイン依頼先・VLOOKUPで全案件に自動反映）'],
      ['佐藤 誠', '霞が関IT法律事務所', '03-3580-9999', 'sato@kasumi-it-law.jp', '55%', 'セカンドオピニオン・別案件用（プルダウン切替で自動反映）']
    ]
  }
};

// アプリで「＋」新規追加したX案件（localStorage）をマスター（投稿記事目録_X & 書類管理）へ自動連動
function syncAddedCasesToSheetSchema() {
  try {
    const saved = JSON.parse(localStorage.getItem('kaiji_added_cases_v1') || '[]');
    if (!Array.isArray(saved) || !saved.length) return;
    saved.forEach((item, idx) => {
      const caseNo = '#' + String(item.no).padStart(2, '0');
      if (!GS_SHEETS_SCHEMA.x.rows.some(r => r[23] === caseNo)) {
        const fname = `証拠_${item.statusId || item.no}.png`;
        GS_SHEETS_SCHEMA.x.rows.push([
          `新-${idx + 1}`,
          `${item.name}\n${item.id}`,
          item.url || '',
          item.timeLabel || item.date || '',
          (item.fullPost || item.post || '').slice(0, 120),
          '', '', '権利侵害（確認中）', '', '', '', '', '', '', '', '', '', '', '', '',
          '神田 敬一', '神田法律事務所', '03-3500-1234 / kanda@kanda-law.jp',
          caseNo, 'X (Twitter)', String(item.step || 1), item.ps || '魚拓保全済', item.st || '準備中', 'あなた', '', '',
          fname, 'https://drive.google.com/drive/folders/...', item.capturedAt || '', (item.sha256 || '').slice(0, 24),
          'アプリ「＋」から自動登録'
        ]);
      }
      if (!GS_SHEETS_SCHEMA.docs.rows.some(r => r[0] === caseNo && r[1] === '魚拓PNG')) {
        const fname = `証拠_${item.statusId || item.no}.png（魚拓画像）`;
        GS_SHEETS_SCHEMA.docs.rows.push([
          caseNo, '魚拓PNG', fname, '保全済み', `1DrivePng_Gyotaku_${item.no}`,
          `https://drive.google.com/file/d/1DrivePng_Gyotaku_${item.no}/view`, 'PNG・自動保全',
          `保全日時: ${item.capturedAt || ''} / SHA-256: ${(item.sha256 || '').slice(0, 24)}`
        ]);
      }
    });
  } catch {}
}
syncAddedCasesToSheetSchema();

// 1セルにまとまった発信者情報（プロバイダ回答書コピペ等）を
// 「氏名 / フリガナ / 郵便番号 / 住所 / 電話番号 / メールアドレス」に自動分解するパーサー
function parseCombinedSenderInfo(text) {
  const raw = String(text || '').trim();
  let email = '', phone = '', zip = '', name = '', kana = '', address = '';

  // 1. メールアドレス抽出
  const emailM = raw.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailM) email = emailM[0];

  // 2. 電話番号（＋キャリア表記）抽出
  const phoneM = raw.match(/(?:\+81|0)\d[\d-]{7,13}\d(?:[（(][^）)]+[）)])?/);
  if (phoneM) phone = phoneM[0];

  // 3. 郵便番号抽出 (〒123-4567 または 123-4567)
  const zipM = raw.match(/〒?\s*(\d{3}-\d{4})/);
  if (zipM) zip = zipM[1];

  // 4. 氏名（フリガナ）と住所を行ごとに判定
  const prefRegex = /(東京都|北海道|(?:京都|大阪)府|.{2,3}県)/;
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const addrLines = [];
  lines.forEach(line => {
    let clean = line;
    if (email) clean = clean.replace(email, '').trim();
    if (phone) clean = clean.replace(phone, '').trim();
    clean = clean.replace(/〒?\s*\d{3}-\d{4}/, '').trim();
    if (!clean) return;

    if (prefRegex.test(clean) || addrLines.length > 0) {
      addrLines.push(clean);
    } else if (!name) {
      const kanaM = clean.match(/^(.+?)[（(]([ァ-ヶー\s　]+)[）)]$/);
      if (kanaM) {
        name = kanaM[1].trim();
        kana = kanaM[2].trim();
      } else {
        name = clean;
      }
    }
  });
  address = addrLines.join(' ');
  return { name, kana, zip, address, phone, email };
}

function renderGsPreviewTable(sheetKey) {
  currentGsSheetKey = sheetKey;
  const wrap = document.getElementById('gs-preview-table-wrap');
  if (!wrap) return;
  const schema = GS_SHEETS_SCHEMA[sheetKey];
  if (!schema) return;

  document.querySelectorAll('#gs-sheet-tabs .gs-sheet-tab').forEach(el => {
    el.classList.toggle('on', el.getAttribute('data-sheet') === sheetKey);
  });

  const colCount = schema.headers.length;
  let html = '<table class="gs-table"><thead>';
  // アルファベット列ヘッダー (A, B, C...)
  html += '<tr class="gs-col-letters"><th style="width:24px">#</th>' +
    schema.headers.map((_, i) => `<th>${colLetter(i)}</th>`).join('') + '</tr>';

  // 1行目タイトルバナー（投稿記事目録）
  if (schema.titleBanner) {
    html += `<tr class="gs-title-row"><th>1</th><th colspan="${colCount}">${schema.titleBanner}</th></tr>`;
  }

  // カラム名ヘッダー
  const headerRowNum = schema.titleBanner ? 3 : 1;
  html += `<tr class="gs-header-row"><th>${headerRowNum}</th>` +
    schema.headers.map((h, i) => `<th class="${i >= schema.lawyerColCount ? 'ext-col' : ''}">${h}</th>`).join('') +
    '</tr></thead><tbody>';

  // データ行
  schema.rows.forEach((row, rIdx) => {
    const rowNum = headerRowNum + 1 + rIdx;
    const isSumRow = sheetKey === 'cost' && rIdx === schema.rows.length - 1;
    html += `<tr class="${isSumRow ? 'sum-row' : ''}"><td style="background:#F1F5F9;text-align:center;font-weight:700;color:#64748B;">${isSumRow ? 31 : rowNum}</td>` +
      row.map((cell, cIdx) => {
        const isRed = schema.redTextStyle && cIdx < schema.lawyerColCount;
        const isNum = sheetKey === 'cost' && (cIdx >= 2 && cIdx <= 5 || cIdx === 8);
        const cls = [isRed ? 'red-text' : '', isNum ? 'num-cell' : ''].filter(Boolean).join(' ');
        return `<td class="${cls}">${cell}</td>`;
      }).join('') + '</tr>';
  });

  html += '</tbody></table>';
  wrap.innerHTML = html;
}

function switchGsPreviewSheet(sheetKey) {
  renderGsPreviewTable(sheetKey);
}

function sheetToCsvString(sheetKey) {
  const schema = GS_SHEETS_SCHEMA[sheetKey];
  const lines = [];
  if (schema.titleBanner) {
    const titleRow = new Array(schema.headers.length).fill('');
    titleRow[0] = schema.titleBanner;
    lines.push(titleRow);
    lines.push(new Array(schema.headers.length).fill(''));
  }
  lines.push(schema.headers);
  schema.rows.forEach(r => lines.push(r));
  return '\uFEFF' + lines.map(row =>
    row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')
  ).join('\r\n');
}

function triggerCsvDownload(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 200);
}

function downloadCurrentSheetCsv() {
  const schema = GS_SHEETS_SCHEMA[currentGsSheetKey];
  if (!schema) return;
  triggerCsvDownload(`${schema.name}.csv`, sheetToCsvString(currentGsSheetKey));
  showToast(`「${schema.name}.csv」をダウンロードしました`);
}

function downloadAllSheetsCsv() {
  const keys = Object.keys(GS_SHEETS_SCHEMA);
  keys.forEach((k, i) => {
    setTimeout(() => {
      const schema = GS_SHEETS_SCHEMA[k];
      triggerCsvDownload(`0${i + 1}_${schema.name}.csv`, sheetToCsvString(k));
    }, i * 250);
  });
  showToast('全5シートのCSVを一括ダウンロードしました');
}

function toggleMoreAcc(btn) {
  const item = btn && btn.closest('.more-acc');
  if (item) item.classList.toggle('open');
}

function toggleGasGuide() {
  const el = document.getElementById('gs-gas-guide');
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

async function copyGasSetupScript() {
  try {
    const res = await fetch('scripts/gas_setup_and_sync.gs');
    const code = res.ok ? await res.text() : getFallbackGasScript();
    await navigator.clipboard.writeText(code);
    const g = document.getElementById('gs-gas-guide');
    if (g) g.style.display = 'block';
    showToast('自動構築GASコードをコピーしました！スプレッドシートのApps Scriptに貼り付けてください');
  } catch (e) {
    const code = getFallbackGasScript();
    const ta = document.createElement('textarea');
    ta.value = code;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    const g = document.getElementById('gs-gas-guide');
    if (g) g.style.display = 'block';
    showToast('自動構築GASコードをコピーしました！');
  }
}

function getFallbackGasScript() {
  // ローカルfile://等でfetchできない場合の完全内蔵GASコード
  const sheetsJson = JSON.stringify(GS_SHEETS_SCHEMA);
  return `function setupSpreadsheetAndDrive() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.rename('開示請求管理マスター（掲示板・X・費用・アプリ連携）');
  const rootName = '開示請求_証拠魚拓・書類保管庫';
  const it = DriveApp.getFoldersByName(rootName);
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder(rootName);
  const schema = ${sheetsJson};
  Object.keys(schema).forEach(k => {
    const s = schema[k];
    let sh = ss.getSheetByName(s.name) || ss.insertSheet(s.name);
    sh.clear();
    let r = 1;
    if (s.titleBanner) {
      sh.getRange(1, 1, 1, s.lawyerColCount || 10).merge().setValue(s.titleBanner).setHorizontalAlignment('center').setFontWeight('bold');
      r = 3;
    }
    sh.getRange(r, 1, 1, s.headers.length).setValues([s.headers]).setFontWeight('bold').setBackground('#E8F5E9');
    if (s.rows.length) sh.getRange(r + 1, 1, s.rows.length, s.headers.length).setValues(s.rows).setWrap(true);
    sh.setFrozenRows(r);
  });
}`;
}

function loadGsConfig() {
  try {
    const cfg = JSON.parse(localStorage.getItem(GS_CONFIG_KEY) || '{}');
    const sInp = document.getElementById('gs-sheet-url');
    const dInp = document.getElementById('gs-drive-url');
    const gInp = document.getElementById('gs-gas-url');
    if (sInp && cfg.sheetUrl) sInp.value = cfg.sheetUrl;
    if (dInp && cfg.driveUrl) dInp.value = cfg.driveUrl;
    if (gInp && cfg.gasUrl) gInp.value = cfg.gasUrl;
    updateGsStatusBadge(cfg);
  } catch (e) {}
}

function saveGsConfig() {
  const cfg = {
    sheetUrl: (document.getElementById('gs-sheet-url')?.value || '').trim(),
    driveUrl: (document.getElementById('gs-drive-url')?.value || '').trim(),
    gasUrl: (document.getElementById('gs-gas-url')?.value || '').trim()
  };
  try { localStorage.setItem(GS_CONFIG_KEY, JSON.stringify(cfg)); } catch (e) {}
  updateGsStatusBadge(cfg);
}

function updateGsStatusBadge(cfg) {
  const badge = document.getElementById('gs-conn-badge');
  if (!badge) return;
  if (cfg.sheetUrl || cfg.driveUrl || cfg.gasUrl) {
    badge.textContent = '連携設定済';
    badge.style.background = '#DCFCE7';
    badge.style.color = '#15803D';
  } else {
    badge.textContent = '全6シート';
  }
}

function openLinkedGoogleUrl(type) {
  const id = type === 'sheet' ? 'gs-sheet-url' : 'gs-drive-url';
  const raw = (document.getElementById(id)?.value || '').trim();
  if (!raw) {
    const createUrl = type === 'sheet' ? 'spreadsheet.html' : 'https://drive.google.com/drive/my-drive';
    window.open(createUrl, '_blank');
    showToast(type === 'sheet' ? '全5シートWebスプレッドシートを開きます' : 'Googleドライブを開きます');
    return;
  }
  const url = /^https?:\/\//i.test(raw)
    ? raw
    : (type === 'sheet' ? `https://docs.google.com/spreadsheets/d/${raw}/edit` : `https://drive.google.com/drive/folders/${raw}`);
  window.open(url, '_blank');
}

async function syncWithGoogleSheets() {
  saveGsConfig();
  const gasUrl = (document.getElementById('gs-gas-url')?.value || '').trim();
  const sheetUrl = (document.getElementById('gs-sheet-url')?.value || '').trim();
  if (!gasUrl && !sheetUrl) {
    const g = document.getElementById('gs-gas-guide');
    if (g) g.style.display = 'block';
    showToast('まず「自動構築GASをコピー」でスプレッドシートを作成するか、URLを入力してください');
    return;
  }
  if (!gasUrl) {
    showToast('スプレッドシート・ドライブURLを保存しました！');
    return;
  }
  try {
    showToast('スプレッドシートと同期中...');
    const res = await fetch(gasUrl);
    const data = await res.json();
    if (data && data.ok) {
      if (data.spreadsheetUrl && !sheetUrl) {
        document.getElementById('gs-sheet-url').value = data.spreadsheetUrl;
      }
      if (data.driveFolderId && !document.getElementById('gs-drive-url').value) {
        document.getElementById('gs-drive-url').value = `https://drive.google.com/drive/folders/${data.driveFolderId}`;
      }
      saveGsConfig();
      showToast('スプレッドシート全5シート＆Googleドライブとの同期が完了しました！');
    } else {
      showToast('同期レスポンスを確認してください');
    }
  } catch (err) {
    showToast('設定を保存しました（GAS公開URLでクラウド同期が有効になります）');
  }
}

/* ============================================================
   6. 未開示・却下案件のAI分析 ＆ 外部AI壁打ちプロンプト生成
   ============================================================ */
function collectUndisclosedCasesForStudio() {
  const baseRejected = [
    {
      id: '#08',
      name: '匿名レス512',
      handle: '〇〇スレ >>512',
      media: '5ちゃんねる',
      postDate: '2026/04/11',
      status: 'プロバイダ却下',
      rejectStage: 'provider',
      rejectReason: '通信ログの保存期間切れ・VPN経由',
      rightType: 'プライバシー侵害',
      provider: 'VPN',
      altPostsCount: 2,
      memo: '同じ人の新しい投稿2件あり（記録が残っている期間内）',
    },
    {
      id: '#12R',
      name: 'とおりすがりC',
      handle: '46785',
      media: '好き嫌い.com',
      postDate: '2025/06/28',
      status: '裁判所却下',
      rejectStage: 'court',
      rejectReason: '権利侵害の明白性が弱い（意見・論評の範囲内と判断）',
      rightType: '名誉感情侵害',
      provider: 'NTTドコモ',
      altPostsCount: 3,
      memo: '同じアカウントの別投稿3件を保存済み',
    },
    {
      id: '#09R',
      name: '見送り案件A',
      handle: '@sample_skip_a',
      media: 'X (Twitter)',
      postDate: '2026/06/10',
      status: '弁護士却下',
      rejectStage: 'lawyer',
      rejectReason: '権利侵害の明白性が弱い',
      rightType: '名誉感情',
      provider: '未判明',
      altPostsCount: 0,
      memo: '単体では悪口止まりで名誉毀損に当たりにくいと判断',
    },
    {
      id: '#10R',
      name: '見送り案件B',
      handle: '@sample_skip_b',
      media: 'X (Twitter)',
      postDate: '2026/07/01',
      status: '裁判所却下',
      rejectStage: 'court',
      rejectReason: '同定可能性（本人特定）が不十分',
      rightType: '名誉感情',
      provider: 'ソフトバンク',
      altPostsCount: 1,
      memo: '前後のリプライ文脈が添付不足だった可能性',
    },
    {
      id: '#11R',
      name: '特定不可案件C',
      handle: '掲示板レス',
      media: 'その他掲示板',
      postDate: '2026/08/05',
      status: 'IP止まり',
      rejectStage: 'ip',
      rejectReason: '海外プロバイダ・VPN経由',
      rightType: 'プライバシー',
      provider: 'VPN',
      altPostsCount: 0,
      memo: 'IP開示まで到達したが海外プロバイダで契約者特定できず',
    },
  ];

  // 実際の案件一覧（D）で「止まった」状態の案件を最新状態で取り込み・マージ
  const liveCases = window.__casesApi && typeof window.__casesApi.getCases === 'function'
    ? window.__casesApi.getCases()
    : [];
  const merged = [];
  const seenIds = new Set();

  liveCases.forEach(c => {
    if (c.k !== 'stop' && c.st !== '止まった') return;
    const id = '#' + String(c.no).padStart(2, '0');
    seenIds.add(id);
    const ms = (c.milestones && c.milestones[c.step]) || {};
    const reasonText = ms.memo || c.ps || '手続停止・見送り';
    let stage = 'lawyer';
    if (/vpn|海外|wi-?fi|ip止まり/i.test(reasonText + ' ' + (c.pv || ''))) stage = 'ip';
    else if (/プロバイダ|ログ|保存期間/.test(reasonText)) stage = 'provider';
    else if (/裁判所|仮処分|却下/.test(reasonText)) stage = 'court';
    const baseMatch = baseRejected.find(b => b.id === id);
    merged.push({
      id,
      name: c.name,
      handle: c.id || '',
      media: c.sv === 'X' ? 'X (Twitter)' : c.sv === '5ch' ? '5ちゃんねる' : (c.sv || 'その他'),
      postDate: String(c.date || '').replace(/-/g, '/'),
      status: c.ps || '手続停止',
      rejectStage: baseMatch ? baseMatch.rejectStage : stage,
      rejectReason: reasonText,
      rightType: c.reason || '確認中',
      provider: c.pv || '未判明',
      altPostsCount: baseMatch ? baseMatch.altPostsCount : 0,
      memo: baseMatch ? baseMatch.memo : (ms.memo || ''),
    });
  });

  baseRejected.forEach(b => {
    if (!seenIds.has(b.id)) merged.push(b);
  });

  return merged;
}

function initUndisclosedAiStudio() {
  const scopeSel = document.getElementById('ai-scope-select');
  const chipsWrap = document.getElementById('ai-goal-chips');
  const actionsWrap = document.getElementById('ai-quick-actions');
  const outArea = document.getElementById('ai-prompt-output');
  const charsEl = document.getElementById('ai-prompt-chars');
  const anonChk = document.getElementById('ai-anonymize-chk');
  const noteInp = document.getElementById('ai-user-note');
  if (!scopeSel || !chipsWrap || !actionsWrap || !outArea || !window.AkashiEngine) return;

  const engine = window.AkashiEngine;
  let currentGoal = 'next_win';
  let currentScope = 'all';

  function renderScopeOptions() {
    const list = collectUndisclosedCasesForStudio();
    const prev = currentScope;
    const stageLabels = engine.REJECT_STAGE_LABELS || {};
    scopeSel.innerHTML =
      `<option value="all">未開示すべてを横断分析（${list.length}件）</option>` +
      list.map(c => {
        const stLbl = stageLabels[c.rejectStage] || c.status;
        return `<option value="${escapeHtmlSafe(c.id)}">${escapeHtmlSafe(c.id)} ${escapeHtmlSafe(c.name)}（${escapeHtmlSafe(stLbl)}）</option>`;
      }).join('');
    if ([...scopeSel.options].some(o => o.value === prev)) {
      scopeSel.value = prev;
    } else {
      currentScope = 'all';
      scopeSel.value = 'all';
    }
  }

  function renderGoalChips() {
    const presets = engine.AI_PROMPT_PRESETS || [];
    chipsWrap.innerHTML = presets.map(p =>
      `<button type="button" class="hv2-studio-chip${p.id === currentGoal ? ' on' : ''}" data-goal="${p.id}">${escapeHtmlSafe(p.label)}</button>`
    ).join('');
    chipsWrap.querySelectorAll('.hv2-studio-chip').forEach(btn => {
      btn.onclick = () => {
        currentGoal = btn.dataset.goal;
        renderGoalChips();
        rebuildStudio();
      };
    });
  }

  function rebuildStudio() {
    const allList = collectUndisclosedCasesForStudio();
    const targetList = currentScope === 'all'
      ? allList
      : allList.filter(c => c.id === currentScope);

    const analysis = engine.analyzeUndisclosedCases(targetList, {
      expenses: engine.DEFAULT_EXPENSES,
    });

    actionsWrap.innerHTML = analysis.actions.map(act => `
      <div class="hv2-studio-act">
        <div class="hv2-studio-act-hd">
          <span class="hv2-studio-tag">${escapeHtmlSafe(act.tag)}</span>
          <span class="hv2-studio-act-title">${escapeHtmlSafe(act.title)}</span>
        </div>
        <div class="hv2-studio-act-desc">${escapeHtmlSafe(act.detail)}</div>
      </div>
    `).join('');

    const homeMetrics = engine.computeHomeMetrics(engine.DEFAULT_SAMPLE_CASES, engine.DEFAULT_EXPENSES);
    const prompt = engine.buildExternalAiPrompt(targetList, {
      goal: currentGoal,
      anonymize: anonChk ? anonChk.checked : true,
      userNote: noteInp ? noteInp.value : '',
      homeMetrics,
      expenses: engine.DEFAULT_EXPENSES,
    });

    outArea.value = prompt;
    if (charsEl) charsEl.textContent = `約 ${prompt.length.toLocaleString('ja-JP')}文字`;
  }

  scopeSel.addEventListener('change', () => {
    currentScope = scopeSel.value;
    rebuildStudio();
  });
  if (anonChk) anonChk.addEventListener('change', rebuildStudio);
  if (noteInp) noteInp.addEventListener('input', rebuildStudio);
  outArea.addEventListener('input', () => {
    if (charsEl) charsEl.textContent = `約 ${outArea.value.length.toLocaleString('ja-JP')}文字`;
  });

  window.__refreshUndisclosedAiStudio = (focusScope) => {
    if (focusScope) currentScope = focusScope;
    renderScopeOptions();
    renderGoalChips();
    rebuildStudio();
  };

  renderScopeOptions();
  renderGoalChips();
  rebuildStudio();
}

function copyTextSafe(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      ta.remove();
    });
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch {}
  ta.remove();
  return Promise.resolve();
}

window.openUndisclosedAiStudio = function(scopeId) {
  handleTabClick('analytics');
  if (typeof window.__refreshUndisclosedAiStudio === 'function') {
    window.__refreshUndisclosedAiStudio(scopeId || 'all');
  }
  setTimeout(() => {
    const el = document.getElementById('analytics-ai-studio');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 120);
};

window.copyExternalAiPrompt = function() {
  const outArea = document.getElementById('ai-prompt-output');
  const text = outArea ? outArea.value.trim() : '';
  if (!text) return;
  copyTextSafe(text).then(() => {
    showToast('壁打ち用プロンプトをコピーしました！外部AIに貼り付けて送信してください');
  });
};

window.launchExternalAi = function(provider) {
  const outArea = document.getElementById('ai-prompt-output');
  const text = outArea ? outArea.value.trim() : '';
  if (!text) return;

  copyTextSafe(text).then(() => {
    const encoded = encodeURIComponent(text);
    const useQuery = encoded.length < 3600;
    let url = 'https://chatgpt.com/';
    let name = 'ChatGPT';
    if (provider === 'chatgpt') {
      name = 'ChatGPT';
      url = useQuery ? `https://chatgpt.com/?q=${encoded}` : 'https://chatgpt.com/';
    } else if (provider === 'claude') {
      name = 'Claude';
      url = useQuery ? `https://claude.ai/new?q=${encoded}` : 'https://claude.ai/new';
    } else if (provider === 'gemini') {
      name = 'Gemini';
      url = 'https://gemini.google.com/app';
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(`プロンプトをコピーしました！${name}でそのまま壁打ちできます`);
  });
};

window.refreshGloomAiAdvice = function(btn) {
  const list = document.getElementById('gloom-ai-list');
  const meta = document.getElementById('gloom-ai-meta');
  if (!list) return;
  if (btn) btn.disabled = true;
  const span = btn ? btn.querySelector('span') : null;
  if (span) span.textContent = '分析中...';

  setTimeout(() => {
    const undisclosed = collectUndisclosedCasesForStudio();
    if (window.AkashiEngine && typeof window.AkashiEngine.analyzeUndisclosedCases === 'function') {
      const analysis = window.AkashiEngine.analyzeUndisclosedCases(undisclosed, {
        expenses: window.AkashiEngine.DEFAULT_EXPENSES,
      });
      list.innerHTML = analysis.actions.map(a =>
        `<li><strong>${escapeHtmlSafe(a.title)}：</strong>${escapeHtmlSafe(a.detail)}</li>`
      ).join('');
    }
    const d = new Date();
    const ts = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    if (meta) meta.textContent = `最終分析：${ts}（未開示 ${undisclosed.length}件をもとに再分析）`;
    if (span) span.textContent = '更新';
    if (btn) btn.disabled = false;
    showToast('未開示データをもとにAIアドバイスを更新しました');
  }, 350);
};

/* ============================================================
   7. ホーム2週間カレンダー ＆ カレンダー全画面（月間・予定一覧）
   ============================================================ */
function initCalendarViews() {
  const homeGrid = document.getElementById('home-cal-grid');
  const fullGrid = document.getElementById('full-cal-grid');
  if (!homeGrid && !fullGrid) return;

  const DOWS = ['日', '月', '火', '水', '木', '金', '土'];
  const toYmd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const parseYmd = s => {
    const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date();
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayYmd = toYmd(today);

  const CALENDAR_EVENTS = [
    { ymd: '2026-11-21', title: '訴訟委任状の署名・返送期限', sub: '#01 サンプル太郎', tag: '期限', urgent: true, caseNo: 1 },
    { ymd: '2026-11-26', title: 'X側IP開示 期日', sub: '#02 例のアカウント', tag: '期日', urgent: false, caseNo: 2 },
    { ymd: '2026-11-28', title: '陳述書に署名 期限', sub: '#11 匿名レス702', tag: '期限', urgent: false, caseNo: 11 },
    { ymd: '2026-12-02', title: 'X側IP開示 口頭弁論', sub: '#04 ダミー次郎 · 13:30', tag: '期日', urgent: true, caseNo: 4 },
    { ymd: '2026-12-10', title: '示談金 30万円 振込予定', sub: '#05 匿名レス88', tag: '入金', urgent: false, caseNo: 5 },
    { ymd: '2026-12-12', title: '仮処分 ウェブ期日', sub: '#07 通りすがりB · 14:00', tag: '期日', urgent: false, caseNo: 7 },
    { ymd: '2026-12-18', title: '示談条件 回答期限', sub: '#09 匿名レス95', tag: '期限', urgent: false, caseNo: 9 },
    { ymd: '2026-12-22', title: '申立書ドラフト確認', sub: '#10 くちわるガール', tag: '確認', urgent: false, caseNo: 10 },
    { ymd: '2027-01-14', title: '経由プロバイダ開示請求 回答目安', sub: '#02 例のアカウント', tag: '目安', urgent: false, caseNo: 2 },
  ];

  const eventsByYmd = new Map();
  CALENDAR_EVENTS.forEach(ev => {
    if (!eventsByYmd.has(ev.ymd)) eventsByYmd.set(ev.ymd, []);
    eventsByYmd.get(ev.ymd).push(ev);
  });

  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth(); // 0-indexed
  let selectedYmd = todayYmd;

  function buildEventTable(list, highlightSelected) {
    if (!list.length) return '';
    return `
      <table class="cal-tbl">
        <thead>
          <tr><th>日付</th><th>内容</th><th>案件</th><th>種別</th></tr>
        </thead>
        <tbody>
          ${list.map(ev => {
            const dt = parseYmd(ev.ymd);
            const dateStr = `${dt.getMonth() + 1}/${dt.getDate()}(${DOWS[dt.getDay()]})`;
            const caseCode = '#' + String(ev.caseNo).padStart(2, '0');
            const isSelRow = highlightSelected && ev.ymd === selectedYmd;
            return `<tr class="${isSelRow ? 'is-sel' : ''}" onclick="window.__casesApi ? window.__casesApi.openCaseByNo(${ev.caseNo}) : handleTabClick('cases')">
              <td class="c-dt${ev.urgent ? ' urgent' : ''}">${dateStr}</td>
              <td>${escapeHtmlSafe(ev.title)}</td>
              <td class="c-no">${caseCode}</td>
              <td class="c-tag${ev.urgent ? ' urgent' : ''}">${escapeHtmlSafe(ev.tag)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    `;
  }

  function renderHomeTwoWeeks() {
    if (!homeGrid) return;
    const monthLbl = document.getElementById('home-cal-month');
    const offsetMon = (today.getDay() + 6) % 7; // 月曜起点
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offsetMon);
    if (monthLbl) monthLbl.textContent = `${today.getFullYear()}年${today.getMonth() + 1}月`;

    const cells = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const ymd = toYmd(d);
      const isMuted = d.getMonth() !== today.getMonth();
      const isToday = ymd === todayYmd;
      const hasDot = eventsByYmd.has(ymd);
      const cls = ['hv2-day'];
      if (isMuted) cls.push('muted');
      if (isToday) cls.push('today');
      if (hasDot) cls.push('has-dot');
      cells.push(`<div class="${cls.join(' ')}" data-ymd="${ymd}" onclick="openCalendarPage('${ymd}')"><span>${d.getDate()}</span></div>`);
    }
    homeGrid.innerHTML = cells.join('');
  }

  function renderFullCalendar() {
    if (!fullGrid) return;
    const monthLbl = document.getElementById('full-cal-month');
    const dayHead = document.getElementById('cal-day-heading');
    const dayBox = document.getElementById('cal-day-events');
    const monthHead = document.getElementById('cal-month-heading');
    const monthBox = document.getElementById('cal-month-events');

    if (monthLbl) monthLbl.textContent = `${viewYear}年${viewMonth + 1}月`;

    const first = new Date(viewYear, viewMonth, 1);
    const last = new Date(viewYear, viewMonth + 1, 0);
    const startPad = (first.getDay() + 6) % 7;
    const totalCells = Math.ceil((startPad + last.getDate()) / 7) * 7;

    const cells = [];
    for (let i = 0; i < totalCells; i++) {
      const d = new Date(viewYear, viewMonth, 1 - startPad + i);
      const ymd = toYmd(d);
      const isMuted = d.getMonth() !== viewMonth;
      const isToday = ymd === todayYmd;
      const isSel = ymd === selectedYmd;
      const hasDot = eventsByYmd.has(ymd);
      const cls = ['hv2-day'];
      if (isMuted) cls.push('muted');
      if (isToday) cls.push('today');
      if (isSel) cls.push('selected');
      if (hasDot) cls.push('has-dot');
      cells.push(`<div class="${cls.join(' ')}" data-ymd="${ymd}"><span>${d.getDate()}</span></div>`);
    }
    fullGrid.innerHTML = cells.join('');
    fullGrid.querySelectorAll('.hv2-day').forEach(cell => {
      cell.onclick = () => {
        selectedYmd = cell.dataset.ymd;
        const dt = parseYmd(selectedYmd);
        viewYear = dt.getFullYear();
        viewMonth = dt.getMonth();
        renderFullCalendar();
      };
    });

    // 選択日の予定
    const selDate = parseYmd(selectedYmd);
    if (dayHead) {
      dayHead.textContent = `${selDate.getMonth() + 1}月${selDate.getDate()}日（${DOWS[selDate.getDay()]}）の予定`;
    }
    if (dayBox) {
      const list = eventsByYmd.get(selectedYmd) || [];
      dayBox.innerHTML = list.length
        ? buildEventTable(list, false)
        : '<div class="hv2-cal-empty">この日の期日・予定はありません</div>';
    }

    // 表示月の全予定
    const ymPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
    const monthEvents = CALENDAR_EVENTS.filter(ev => ev.ymd.startsWith(ymPrefix));
    if (monthHead) monthHead.textContent = `${viewMonth + 1}月の期日・予定（${monthEvents.length}件）`;
    if (monthBox) {
      monthBox.innerHTML = monthEvents.length
        ? buildEventTable(monthEvents, true)
        : '<div class="hv2-cal-empty">この月に登録されている期日・予定はありません</div>';
    }
  }

  window.openCalendarPage = function(ymd) {
    const target = ymd ? parseYmd(ymd) : today;
    selectedYmd = toYmd(target);
    viewYear = target.getFullYear();
    viewMonth = target.getMonth();
    renderFullCalendar();
    handleTabClick('tasks');
    setTimeout(() => {
      const sec = document.getElementById('task-calendar-section');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  window.shiftCalendarMonth = function(delta) {
    const d = new Date(viewYear, viewMonth + delta, 1);
    viewYear = d.getFullYear();
    viewMonth = d.getMonth();
    renderFullCalendar();
  };

  window.jumpCalendarToday = function() {
    selectedYmd = todayYmd;
    viewYear = today.getFullYear();
    viewMonth = today.getMonth();
    renderFullCalendar();
  };

  renderHomeTwoWeeks();
  renderFullCalendar();
}

document.addEventListener('DOMContentLoaded', () => {
  // Supabase初期化 & 認証セッション復元
  SupabaseStore.init();

  // 新5タブ各画面の初期化
  initCasesView();
  initHomeWidgets();
  initBallsAndTasks();
  initAnalyticsCharts();
  initUndisclosedAiStudio();
  initCalendarViews();
  initSwipeBackGesture();

  // スプレッドシート連携＆フォーマットプレビュー初期化
  loadGsConfig();
  renderGsPreviewTable('bbs');

  // アカウント行のタップでアカウント詳細へ
  document.querySelectorAll('#view-accounts *').forEach(el => {
    if (el.textContent && (el.textContent.includes('@dummy_jiro') || el.textContent.includes('サンプル太郎'))) {
      const card = el.closest('div[style*="border"], tr') || el;
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        switchView('view-account-detail');
      });
    }
  });

  // 発信者行のタップで発信者詳細へ
  document.querySelectorAll('#view-senders *').forEach(el => {
    if (el.textContent && (el.textContent.includes('特定') || el.textContent.includes('山田') || el.textContent.includes('未特定'))) {
      const card = el.closest('div[style*="border"], tr') || el;
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        switchView('view-sender-detail');
      });
    }
  });

  // カルテ風タブ切り替え（onclick="switchKarteTab(...)" で直接処理するため重複リスナーなし）

  // クイックハブの2x2ボタン
  document.querySelectorAll('#quick-modal .quick-hub-tile, #quick-modal .card, #quick-modal button, #quick-modal div[style*="cursor"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const label = btn.textContent.trim().split('\n')[0];
      closeQuickModal();
      if (label.includes('証拠URL') || label.includes('URL')) {
        openUrlCaptureModal();
      } else {
        showToast('「' + label.substring(0, 10) + '」を開きました');
      }
    });
  });

  // Q&Aアコーディオン
  document.querySelectorAll('#view-qa details, #view-qa .qa-item, #view-qa .qa-box-card, #view-qa div[style*="cursor:pointer"]').forEach(qa => {
    qa.addEventListener('click', () => {
      qa.classList.toggle('open');
    });
  });
});


/* ==========================================================================
   開示検討リスト（タスクページ内）
   ========================================================================== */
(function () {
  const REVIEW_STORAGE_KEY = "kaiji_review_list_v1";
  let currentReviewTab = "all";

  const DEFAULT_REVIEW_ITEMS = [
    {
      id: "rv_1",
      category: "target",
      url: "https://x.com/example_target_acc",
      title: "@example_target_acc（粘着アカウント）",
      reason: "数ヶ月にわたり虚偽の噂をリプライ・引用で拡散し続けており、絶対に開示して損害賠償請求したい。",
      sub: "過去投稿をさらってアウト投稿を探す",
      memo: "過去の削除済み投稿も含めて魚拓を確認予定",
      createdAt: "2026-11-26"
    },
    {
      id: "rv_2",
      category: "evidence",
      url: "https://x.com/example_target_acc/status/1900000000000000001",
      title: "高級腕時計・勤務先匂わせ投稿",
      reason: "",
      sub: "資力・年齢の推測に役立ちそう",
      memo: "正社員・30代前後と推測できる内容。損害賠償の回収見込み資料に使える",
      createdAt: "2026-11-26"
    },
    {
      id: "rv_3",
      category: "disclosable",
      url: "https://x.com/example_target_acc/status/1900000000000000002",
      title: "「詐欺師・犯罪歴あり」との断定投稿",
      reason: "",
      sub: "弁護士に相談予定",
      memo: "名誉毀損（事実摘示）に該当する可能性が高い。次回打合せで優先相談",
      createdAt: "2026-11-26"
    }
  ];

  function loadReviewItems() {
    try {
      const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return DEFAULT_REVIEW_ITEMS.slice();
  }

  function saveReviewItems(items) {
    try {
      localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCategoryMeta(cat) {
    if (cat === "target") return { label: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg> やっつけたい垢', cls: "cat-target" };
    if (cat === "evidence") return { label: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg> 証拠に使えそう', cls: "cat-evidence" };
    return { label: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg> 開示できそう', cls: "cat-disclosable" };
  }

  function getStatusOptions(cat) {
    if (cat === "target") {
      return [
        "過去投稿をさらってアウト投稿を探す",
        "今後注視してアウト投稿を待つ",
        "アウト投稿発見・開示検討へ"
      ];
    }
    if (cat === "evidence") {
      return [
        "資力・年齢の推測に役立ちそう",
        "継続的な嫌がらせの証明",
        "経緯の説明",
        "その他"
      ];
    }
    return ["弁護士に相談予定", "魚拓保全済み", "見送り"];
  }

  function renderReviewList() {
    const listEl = document.getElementById("review-list");
    const badgeEl = document.getElementById("review-count-badge");
    if (!listEl) return;

    const allItems = loadReviewItems();
    if (badgeEl) badgeEl.textContent = String(allItems.length);

    const filtered =
      currentReviewTab === "all"
        ? allItems
        : allItems.filter((it) => it.category === currentReviewTab);

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="review-empty">この分類の検討アイテムはまだありません。「＋ 追加」から登録できます。</div>';
      return;
    }

    listEl.innerHTML = filtered
      .map((it) => {
        const meta = getCategoryMeta(it.category);
        const opts = getStatusOptions(it.category)
          .map(
            (opt) =>
              `<option value="${escHtml(opt)}"${opt === it.sub ? " selected" : ""}>${escHtml(opt)}</option>`
          )
          .join("");

        return `
          <div class="review-item">
            <div class="review-item-top">
              <span class="review-pill ${meta.cls}">${meta.label}</span>
              ${it.sub ? `<span class="review-pill sub">${escHtml(it.sub)}</span>` : ""}
            </div>
            ${it.title ? `<div class="review-item-title">${escHtml(it.title)}</div>` : ""}
            <a class="review-item-url" href="${escHtml(it.url)}" target="_blank" rel="noopener noreferrer">${escHtml(it.url)}</a>
            ${
              it.category === "target" && it.reason
                ? `<div class="review-item-reason"><b>やっつけたい理由：</b>${escHtml(it.reason)}</div>`
                : ""
            }
            ${
              it.memo
                ? `<div class="review-item-reason"><b>メモ：</b>${escHtml(it.memo)}</div>`
                : ""
            }
            <div class="review-item-foot">
              <select class="review-status-select" onchange="updateReviewItemSub('${escHtml(it.id)}', this.value)">
                ${opts}
              </select>
              <button type="button" class="review-del-btn" onclick="deleteReviewItem('${escHtml(it.id)}')">削除</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  window.switchReviewTab = function (cat) {
    currentReviewTab = cat;
    document.querySelectorAll("#review-tabs .review-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-rcat") === cat);
    });
    renderReviewList();
  };

  window.toggleReviewForm = function (forceOpen) {
    const form = document.getElementById("review-add-form");
    if (!form) return;
    const shouldOpen =
      typeof forceOpen === "boolean" ? forceOpen : !form.classList.contains("open");
    form.classList.toggle("open", shouldOpen);
    if (shouldOpen) {
      window.updateReviewFormFields();
    }
  };

  window.updateReviewFormFields = function () {
    const cat = (document.getElementById("review-inp-cat") || {}).value || "target";
    const fTarget = document.getElementById("review-fields-target");
    const fEvidence = document.getElementById("review-fields-evidence");
    const fDisclosable = document.getElementById("review-fields-disclosable");
    if (fTarget) fTarget.style.display = cat === "target" ? "flex" : "none";
    if (fEvidence) fEvidence.style.display = cat === "evidence" ? "flex" : "none";
    if (fDisclosable) fDisclosable.style.display = cat === "disclosable" ? "flex" : "none";
  };

  window.submitReviewItem = function (e) {
    e.preventDefault();
    const cat = document.getElementById("review-inp-cat").value;
    const url = document.getElementById("review-inp-url").value.trim();
    if (!url) return;

    const title = document.getElementById("review-inp-title").value.trim();
    const memo = document.getElementById("review-inp-memo").value.trim();
    let reason = "";
    let sub = "";

    if (cat === "target") {
      reason = document.getElementById("review-inp-reason").value.trim();
      sub = document.getElementById("review-inp-strategy").value;
    } else if (cat === "evidence") {
      sub = document.getElementById("review-inp-evtype").value;
    } else {
      sub = document.getElementById("review-inp-dstatus").value;
    }

    const items = loadReviewItems();
    items.unshift({
      id: "rv_" + Date.now(),
      category: cat,
      url,
      title,
      reason,
      sub,
      memo,
      createdAt: new Date().toISOString().slice(0, 10)
    });
    saveReviewItems(items);

    document.getElementById("review-add-form").reset();
    window.toggleReviewForm(false);
    renderReviewList();
    if (typeof showToast === "function") {
      showToast("開示検討リストに追加しました");
    }
  };

  window.updateReviewItemSub = function (id, newSub) {
    const items = loadReviewItems();
    const target = items.find((it) => it.id === id);
    if (!target) return;
    target.sub = newSub;
    saveReviewItems(items);
    renderReviewList();
  };

  window.deleteReviewItem = function (id) {
    const items = loadReviewItems().filter((it) => it.id !== id);
    saveReviewItems(items);
    renderReviewList();
    if (typeof showToast === "function") {
      showToast("リストから削除しました");
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderReviewList);
  } else {
    renderReviewList();
  }
})();

/* ============================================================================
 * かんたん初期セットアップ（Googleログイン→自動構築）＆ 弁護士共有・権限管理
 * ============================================================================ */
(function () {
  const LAWYER_SHARE_KEY = "kaiji_lawyer_shares_v1";
  const DEFAULT_LAWYER_SHARES = [
    {
      id: "L001",
      name: "神田 敬一 弁護士",
      firm: "神田法律事務所",
      email: "kanda@kanda-law.jp",
      scope: "assigned",
      role: "editor",
      active: true,
      token: "kanda-2026-share",
    },
  ];

  function loadLawyerShares() {
    try {
      const raw = localStorage.getItem(LAWYER_SHARE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return DEFAULT_LAWYER_SHARES.slice();
  }

  function saveLawyerShares(list) {
    try {
      localStorage.setItem(LAWYER_SHARE_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderLawyerShares() {
    const list = loadLawyerShares();
    const activeCount = list.filter((x) => x.active).length;

    const badge = document.getElementById("lawyer-share-count-badge");
    if (badge) {
      badge.textContent = activeCount > 0 ? activeCount + "名共有中" : "共有なし";
      badge.className = "more-acc-tag" + (activeCount > 0 ? " green" : "");
    }

    const inlineEl = document.getElementById("lawyer-share-inline-list");
    if (inlineEl) {
      inlineEl.innerHTML = list
        .map((item) => {
          const statusBadge = item.active
            ? '<span style="font-size:10.5px;font-weight:700;color:#15803D;background:#DCFCE7;padding:2px 7px;border-radius:999px;">共有中</span>'
            : '<span style="font-size:10.5px;font-weight:700;color:#64748B;background:#E2E8F0;padding:2px 7px;border-radius:999px;">解除済み</span>';
          const scopeLabel = item.scope === "all" ? "全案件" : "担当案件のみ";
          const roleLabel = item.role === "viewer" ? "閲覧のみ" : "編集可";
          return `
            <div style="border:1px solid #E2E8F0; border-radius:10px; padding:10px 12px; background:${item.active ? "#FFFFFF" : "#F8FAFC"}; opacity:${item.active ? "1" : "0.75"};">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div style="font-size:12.5px; font-weight:800; color:#1E293B;">${escapeHtml(item.name)}</div>
                ${statusBadge}
              </div>
              <div style="font-size:11px; color:#64748B; margin-top:2px;">${escapeHtml(item.firm)} · ${scopeLabel} · ${roleLabel}</div>
              <div style="display:flex; gap:6px; margin-top:8px;">
                ${
                  item.active
                    ? `<button type="button" onclick="copyLawyerShareLink('${escapeHtml(item.id)}')" style="flex:1; padding:6px 8px; border:1px solid #CBD5E1; background:#fff; border-radius:8px; font-size:11px; font-weight:700; color:#0F172A; cursor:pointer;">${uiIcon("link", "xs")}共有リンクをコピー</button>
                       <button type="button" onclick="toggleLawyerShareStatus('${escapeHtml(item.id)}')" style="padding:6px 10px; border:1px solid #FECACA; background:#FEF2F2; border-radius:8px; font-size:11px; font-weight:700; color:#DC2626; cursor:pointer;">共有解除</button>`
                    : `<button type="button" onclick="toggleLawyerShareStatus('${escapeHtml(item.id)}')" style="flex:1; padding:6px 8px; border:1px solid #BBF7D0; background:#F0FDF4; border-radius:8px; font-size:11px; font-weight:700; color:#15803D; cursor:pointer;">共有を再開する</button>`
                }
              </div>
            </div>
          `;
        })
        .join("");
    }

    const modalEl = document.getElementById("lawyer-share-modal-list");
    if (modalEl) {
      modalEl.innerHTML = list
        .map((item) => {
          const statusBadge = item.active
            ? '<span style="font-size:10.5px;font-weight:700;color:#15803D;background:#DCFCE7;padding:2px 8px;border-radius:999px;">共有中</span>'
            : '<span style="font-size:10.5px;font-weight:700;color:#64748B;background:#E2E8F0;padding:2px 8px;border-radius:999px;">解除済み</span>';
          return `
            <div style="border:1px solid #E2E8F0; border-radius:12px; padding:12px; background:${item.active ? "#FFFFFF" : "#F8FAFC"};">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div>
                  <div style="font-size:13.5px; font-weight:800; color:#0F172A;">${escapeHtml(item.name)}</div>
                  <div style="font-size:11.5px; color:#64748B; margin-top:2px;">${escapeHtml(item.firm)}（${escapeHtml(item.email)}）</div>
                </div>
                ${statusBadge}
              </div>
              <div style="display:flex; gap:6px; margin-top:10px;">
                <select onchange="updateLawyerShareOption('${escapeHtml(item.id)}', 'scope', this.value)" style="flex:1; padding:6px 8px; border-radius:8px; border:1px solid #CBD5E1; font-size:11.5px; background:#fff;">
                  <option value="assigned" ${item.scope !== "all" ? "selected" : ""}>範囲：担当案件のみ</option>
                  <option value="all" ${item.scope === "all" ? "selected" : ""}>範囲：全案件</option>
                </select>
                <select onchange="updateLawyerShareOption('${escapeHtml(item.id)}', 'role', this.value)" style="flex:1; padding:6px 8px; border-radius:8px; border:1px solid #CBD5E1; font-size:11.5px; background:#fff;">
                  <option value="editor" ${item.role !== "viewer" ? "selected" : ""}>権限：編集可</option>
                  <option value="viewer" ${item.role === "viewer" ? "selected" : ""}>権限：閲覧のみ</option>
                </select>
              </div>
              <div style="display:flex; gap:8px; margin-top:10px;">
                ${
                  item.active
                    ? `<button type="button" onclick="copyLawyerShareLink('${escapeHtml(item.id)}')" style="flex:1; padding:8px; border:1px solid #CBD5E1; background:#fff; border-radius:8px; font-size:12px; font-weight:700; color:#0F172A; cursor:pointer;">${uiIcon("link", "xs")}無料共有リンクをコピー</button>
                       <button type="button" onclick="toggleLawyerShareStatus('${escapeHtml(item.id)}')" style="padding:8px 12px; border:1px solid #FECACA; background:#FEF2F2; border-radius:8px; font-size:12px; font-weight:700; color:#DC2626; cursor:pointer;">共有解除</button>`
                    : `<button type="button" onclick="toggleLawyerShareStatus('${escapeHtml(item.id)}')" style="flex:1; padding:8px; border:1px solid #BBF7D0; background:#F0FDF4; border-radius:8px; font-size:12px; font-weight:700; color:#15803D; cursor:pointer;">共有を再開する</button>`
                }
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  window.openLawyerShareModal = function () {
    renderLawyerShares();
    const el = document.getElementById("lawyer-share-modal");
    if (el) el.classList.add("active");
  };

  window.closeLawyerShareModal = function () {
    const el = document.getElementById("lawyer-share-modal");
    if (el) el.classList.remove("active");
  };

  window.addLawyerShare = function () {
    const nameEl = document.getElementById("ls-input-name");
    const firmEl = document.getElementById("ls-input-firm");
    const emailEl = document.getElementById("ls-input-email");
    const scopeEl = document.getElementById("ls-input-scope");
    const roleEl = document.getElementById("ls-input-role");

    const name = (nameEl?.value || "").trim();
    const firm = (firmEl?.value || "").trim() || "法律事務所";
    const email = (emailEl?.value || "").trim();
    if (!name || !email) {
      if (typeof showToast === "function") showToast("弁護士名とメールアドレスを入力してください");
      return;
    }

    const list = loadLawyerShares();
    const id = "L" + String(list.length + 1).padStart(3, "0");
    list.push({
      id,
      name,
      firm,
      email,
      scope: scopeEl?.value || "assigned",
      role: roleEl?.value || "editor",
      active: true,
      token: id.toLowerCase() + "-" + Math.random().toString(36).slice(2, 8),
    });
    saveLawyerShares(list);
    if (nameEl) nameEl.value = "";
    if (firmEl) firmEl.value = "";
    if (emailEl) emailEl.value = "";
    renderLawyerShares();
    if (typeof showToast === "function") showToast(name + " への共有リンクを発行しました");
  };

  window.updateLawyerShareOption = function (id, key, val) {
    const list = loadLawyerShares();
    const target = list.find((x) => x.id === id);
    if (!target) return;
    target[key] = val;
    saveLawyerShares(list);
    renderLawyerShares();
    if (typeof showToast === "function") showToast("共有設定を更新しました");
  };

  window.toggleLawyerShareStatus = function (id) {
    const list = loadLawyerShares();
    const target = list.find((x) => x.id === id);
    if (!target) return;
    if (target.active) {
      const ok = window.confirm(
        target.name +
          "（" +
          target.firm +
          "）への共有を解除しますか？\n※解除しても、ご自身のGoogleドライブ上の証拠やスプレッドシートは消えません。"
      );
      if (!ok) return;
      target.active = false;
      saveLawyerShares(list);
      renderLawyerShares();
      if (typeof showToast === "function") showToast(target.name + " への共有を解除しました");
    } else {
      target.active = true;
      saveLawyerShares(list);
      renderLawyerShares();
      if (typeof showToast === "function") showToast(target.name + " への共有を再開しました");
    }
  };

  window.copyLawyerShareLink = function (id) {
    const list = loadLawyerShares();
    const target = list.find((x) => x.id === id);
    if (!target) return;
    const base = window.location.href.replace(/[^/]*$/, "");
    const url = base + "lawyer-share.html?lawyer=" + encodeURIComponent(target.id) + "&scope=" + encodeURIComponent(target.scope) + "&token=" + encodeURIComponent(target.token);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    if (typeof showToast === "function") {
      showToast(target.name + " 用の無料共有リンクをコピーしました");
    }
  };

  // --- Googleログイン → 自動セットアップ（フォルダ＆全6シートマスタ自動作成） ---
  let setupTimers = [];

  window.openGoogleSetupModal = function () {
    setupTimers.forEach((t) => clearTimeout(t));
    setupTimers = [];
    const s1 = document.getElementById("gsetup-step-1");
    const s2 = document.getElementById("gsetup-step-2");
    const s3 = document.getElementById("gsetup-step-3");
    if (s1) s1.style.display = "block";
    if (s2) s2.style.display = "none";
    if (s3) s3.style.display = "none";
    const modal = document.getElementById("google-setup-modal");
    if (modal) modal.classList.add("active");
  };

  window.closeGoogleSetupModal = function () {
    setupTimers.forEach((t) => clearTimeout(t));
    setupTimers = [];
    const modal = document.getElementById("google-setup-modal");
    if (modal) modal.classList.remove("active");
  };

  window.startGoogleAutoSetup = function () {
    const s1 = document.getElementById("gsetup-step-1");
    const s2 = document.getElementById("gsetup-step-2");
    const s3 = document.getElementById("gsetup-step-3");
    const bar = document.getElementById("gsetup-progress-bar");
    const statusEl = document.getElementById("gsetup-bg-status");
    const pctEl = document.getElementById("gsetup-bg-pct");

    if (s1) s1.style.display = "none";
    if (s2) s2.style.display = "block";
    if (s3) s3.style.display = "none";

    // スタイル初期化
    document.querySelectorAll("#gsetup-step-2 .qa-chip").forEach((btn) => {
      btn.style.cssText =
        "padding:7px 11px; border-radius:999px; border:1px solid #CBD5E1; background:#fff; color:#334155; font-size:11.5px; font-weight:700; cursor:pointer;";
      btn.dataset.selected = "0";
    });

    const steps = [
      { pct: 35, text: "専用フォルダ「開示請求_証拠管理」を作成中…", delay: 700 },
      { pct: 70, text: "全6シートのマスタスプレッドシートを生成中…", delay: 1700 },
      { pct: 100, text: "フォルダ＆マスタの自動作成が完了しました！", delay: 2800 },
    ];
    if (bar) bar.style.width = "15%";
    if (pctEl) pctEl.textContent = "15%";
    if (statusEl) statusEl.innerHTML = uiIcon("clock", "sm") + "Googleアカウント認証中…";

    steps.forEach((st) => {
      const t = setTimeout(() => {
        if (bar) bar.style.width = st.pct + "%";
        if (pctEl) pctEl.textContent = st.pct + "%";
        if (statusEl) statusEl.innerHTML = uiIcon(st.pct >= 100 ? "checkCircle" : "clock", "sm") + st.text;
      }, st.delay);
      setupTimers.push(t);
    });
  };

  function styleQaChip(btn, selected) {
    btn.dataset.selected = selected ? "1" : "0";
    btn.style.background = selected ? "#EFF6FF" : "#FFFFFF";
    btn.style.borderColor = selected ? "#2563EB" : "#CBD5E1";
    btn.style.color = selected ? "#1D4ED8" : "#334155";
  }

  window.selectQaSingle = function (btn, group) {
    document.querySelectorAll('#gsetup-step-2 .qa-chip[data-q="' + group + '"]').forEach((b) => {
      styleQaChip(b, b === btn);
    });
    if (group === "lawyer") {
      const box = document.getElementById("qa-lawyer-reg-box");
      const val = btn.dataset.val;
      if (box) box.style.display = val === "hired_one" || val === "hired_multi" ? "block" : "none";
    }
  };

  window.toggleQaMulti = function (btn) {
    styleQaChip(btn, btn.dataset.selected !== "1");
  };

  window.switchLawyerRegMode = function (mode) {
    const mArea = document.getElementById("lreg-manual-area");
    const sArea = document.getElementById("lreg-ss-area");
    const mBtn = document.getElementById("btn-lreg-manual");
    const sBtn = document.getElementById("btn-lreg-ss");
    const isManual = mode === "manual";
    if (mArea) mArea.style.display = isManual ? "flex" : "none";
    if (sArea) sArea.style.display = isManual ? "none" : "block";
    if (mBtn) {
      mBtn.style.border = isManual ? "1.5px solid #2563EB" : "1px solid #CBD5E1";
      mBtn.style.background = isManual ? "#EFF6FF" : "#fff";
      mBtn.style.color = isManual ? "#1D4ED8" : "#334155";
    }
    if (sBtn) {
      sBtn.style.border = !isManual ? "1.5px solid #2563EB" : "1px solid #CBD5E1";
      sBtn.style.background = !isManual ? "#EFF6FF" : "#fff";
      sBtn.style.color = !isManual ? "#1D4ED8" : "#334155";
    }
  };

  window.handleLawyerScreenshotUpload = function (input) {
    const preview = document.getElementById("lreg-ss-preview");
    if (!input.files || !input.files[0] || !preview) return;
    const fname = input.files[0].name;
    preview.style.display = "block";
    preview.innerHTML =
      uiIcon("checkCircle", "sm") + "<b>" +
      escapeHtml(fname) +
      "</b> から読み取りました：<br>事務所名：神田法律事務所 / 住所：東京都千代田区… / 弁護士：神田 敬一（マスタへ自動反映されます）";
  };

  window.toggleLineImportBox = function (btn) {
    const box = document.getElementById("qa-line-import-box");
    if (box) box.style.display = btn.dataset.selected === "1" ? "block" : "none";
  };

  window.handleLineHistoryUpload = function (input) {
    const res = document.getElementById("qa-line-import-result");
    if (!input.files || !input.files[0] || !res) return;
    const fname = input.files[0].name;
    res.style.display = "block";
    res.innerHTML =
      uiIcon("checkCircle", "sm") + "「" +
      escapeHtml(fname) +
      "」からURL・期日・金額メモを抽出し、マスタ登録を予約しました。<br>" + uiIcon("trash", "xs") + "元のLINEトークデータは即座に破棄しました。";
    input.value = "";
  };

  window.finishGoogleAutoSetup = function (skipped) {
    setupTimers.forEach((t) => clearTimeout(t));
    setupTimers = [];
    const s2 = document.getElementById("gsetup-step-2");
    const s3 = document.getElementById("gsetup-step-3");
    if (s2) s2.style.display = "none";
    if (s3) s3.style.display = "block";

    const nick = (document.getElementById("qa-nickname")?.value || "").trim();
    const nickEl = document.getElementById("gsetup-done-nick");
    if (nickEl) nickEl.textContent = nick || "未設定（あとから変更できます）";

    const sheetInput = document.getElementById("gs-sheet-url");
    const driveInput = document.getElementById("gs-drive-url");
    if (sheetInput && !sheetInput.value) {
      sheetInput.value = "https://docs.google.com/spreadsheets/d/auto-generated-kaiji-master-6sheets/edit";
    }
    if (driveInput && !driveInput.value) {
      driveInput.value = "https://drive.google.com/drive/folders/auto-generated-kaiji-evidence-folder";
    }
    if (typeof saveGsConfig === "function") {
      try { saveGsConfig(); } catch (_) {}
    }
    if (typeof showToast === "function") {
      showToast(skipped ? "自動セットアップが完了しました！" : "回答内容を反映し、マスタを作成しました！");
    }
  };

  // --- 30秒チュートリアル ---
  const TUTORIAL_STEPS = [
    {
      icon: uiIcon("compass", "lg solo"),
      title: "ホーム画面の見方",
      body: "ホーム画面では、すべての開示請求の進捗が一目でわかります。<b>「あなたの番（赤）」</b>と<b>「弁護士の番（緑）」</b>でボールの所在が色分けされるので、今やるべきことが迷わずわかります。",
    },
    {
      icon: uiIcon("camera", "lg solo"),
      title: "最初の証拠・案件を登録しよう",
      body: "投稿のURLを貼るだけで、改ざん防止ハッシュ付きの魚拓（スクリーンショット）と案件マスタが自動作成されます。すでにある書類やLINEトーク履歴（読み取り後即削除）からもまとめて取り込めます。",
    },
    {
      icon: uiIcon("users", "lg solo"),
      title: "何から手をつけようか困ったときは…",
      body: "<b>何から手をつけようか困ったときは、あなたのボールを弁護士にわたしてみてください！</b><br><br>アプリが今の進捗に合わせて「今できそうなタスク」を提案してくれるので、ひとつずつ進めるだけで大丈夫です。",
    },
    {
      icon: uiIcon("scale", "lg solo"),
      title: "弁護士への共有は無料でワンタップ",
      body: "右上の「共有」または設定の「弁護士への共有・権限管理」から専用リンクを送るだけで共有完了です。<b>弁護士側のアプリ課金は一切不要</b>で、複数事務所への分離や共有解除もいつでも行えます。",
    },
  ];
  let tutIndex = 0;

  function renderTutorialStep() {
    const st = TUTORIAL_STEPS[tutIndex] || TUTORIAL_STEPS[0];
    const badge = document.getElementById("tut-step-badge");
    const icon = document.getElementById("tut-icon");
    const title = document.getElementById("tut-title");
    const body = document.getElementById("tut-body");
    const prevBtn = document.getElementById("tut-prev-btn");
    const nextBtn = document.getElementById("tut-next-btn");
    if (badge) badge.textContent = "ステップ " + (tutIndex + 1) + " / " + TUTORIAL_STEPS.length;
    if (icon) icon.innerHTML = st.icon;
    if (title) title.textContent = st.title;
    if (body) body.innerHTML = st.body;
    if (prevBtn) prevBtn.style.display = tutIndex === 0 ? "none" : "inline-block";
    if (nextBtn) nextBtn.textContent = tutIndex === TUTORIAL_STEPS.length - 1 ? "はじめる" : "次へ";
  }

  window.openTutorialModal = function () {
    tutIndex = 0;
    renderTutorialStep();
    const el = document.getElementById("tutorial-modal");
    if (el) el.classList.add("active");
  };

  window.closeTutorialModal = function () {
    const el = document.getElementById("tutorial-modal");
    if (el) el.classList.remove("active");
  };

  window.moveTutorialStep = function (delta) {
    const next = tutIndex + delta;
    if (next < 0) return;
    if (next >= TUTORIAL_STEPS.length) {
      window.closeTutorialModal();
      return;
    }
    tutIndex = next;
    renderTutorialStep();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderLawyerShares);
  } else {
    renderLawyerShares();
  }
})();

// --- ホーム＆分析画面共通：媒体別開示件数（横1本内訳バー＋数値） ---
(function initHomeMediaGroupedChart() {
  function renderHomeMediaGroupedChart() {
    const hosts = [
      document.getElementById("home-media-grouped-chart"),
      document.getElementById("analytics-media-grouped-chart"),
    ].filter(Boolean);
    const engine = window.AkashiEngine;
    if (!hosts.length || !engine || typeof engine.computeMediaGroupedStats !== "function") return;
    const cases = window.__casesApi && typeof window.__casesApi.getCases === "function"
      ? window.__casesApi.getCases()
      : (engine.DEFAULT_SAMPLE_CASES || []);
    const { groups } = engine.computeMediaGroupedStats(cases);
    const html = !groups.length
      ? '<div style="font-size:12px; color:#9B8FB2; padding:12px 0; text-align:center;">データがありません</div>'
      : groups.map((g) => {
          const base = g.requested || 1;
          const inProg = Math.max(0, g.requested - g.disclosed - g.failed);
          const okPct = Math.round((g.disclosed / base) * 100);
          const failPct = Math.round((g.failed / base) * 100);
          const recPct = Math.round((g.recovered / base) * 100);
          const ingPct = Math.max(0, 100 - okPct - failPct);
          const segs = [
            { cls: "ok", pct: okPct, cnt: g.disclosed },
            { cls: "ing", pct: ingPct, cnt: inProg },
            { cls: "fail", pct: failPct, cnt: g.failed },
          ].filter((s) => s.cnt > 0 && s.pct > 0);

          return `<div class="hv2-mstack-item" onclick="handleTabClick('analytics')">
            <div class="hv2-mstack-top">
              <span class="hv2-mstack-name">${escapeHtmlSafe(g.media)}</span>
              <span class="hv2-mstack-total">依頼 <strong>${g.requested}件</strong></span>
            </div>
            <div class="hv2-mstack-bar" aria-label="${escapeHtmlSafe(g.media)} 内訳">
              ${segs.map((s) => `<span class="hv2-mstack-seg ${s.cls}" style="width:${s.pct}%;">${s.pct >= 14 ? s.pct + "%" : ""}</span>`).join("")}
            </div>
            <div class="hv2-mstack-stats">
              <span class="hv2-mstack-stat ok"><i class="hv2-mstack-dot ok"></i>成功 <b>${g.disclosed}件</b>(${okPct}%)</span>
              <span class="hv2-mstack-stat"><i class="hv2-mstack-dot fail"></i>失敗 <b>${g.failed}件</b>(${failPct}%)</span>
              <span class="hv2-mstack-stat rec"><i class="hv2-mstack-dot rec"></i>回収 <b>${g.recovered}件</b>(${recPct}%)</span>
            </div>
          </div>`;
        }).join("");
    hosts.forEach((h) => { h.innerHTML = html; });
  }

  window.__refreshHomeMediaGroupedChart = renderHomeMediaGroupedChart;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderHomeMediaGroupedChart);
  } else {
    renderHomeMediaGroupedChart();
  }
})();

// --- 分析ページ：媒体別の依頼〜開示までにかかる平均スケジュール感 ＋ 詳細ポップアップ ---
(function initAnalyticsMediaSchedule() {
  let latestItems = [];
  const SHORT_STAGE_LABEL = { prep: "準備・申立て", site: "サイトIP開示", pv: "プロバイダ" };

  function buildFlowHtml(stages) {
    return `<div class="an-sched-flow">${stages.map((st, idx) => `
      <div class="an-sched-node ${st.key}">
        <span class="an-sched-node-lbl">${SHORT_STAGE_LABEL[st.key] || escapeHtmlSafe(st.label)}</span>
        <span class="an-sched-node-val">${escapeHtmlSafe(st.range.replace(/^約/, ""))}</span>
      </div>${idx < stages.length - 1 ? '<span class="an-sched-arr" aria-hidden="true">→</span>' : ""}
    `).join("")}</div>`;
  }

  function renderAnalyticsMediaSchedule() {
    const host = document.getElementById("analytics-media-schedule-list");
    const engine = window.AkashiEngine;
    if (!host || !engine || typeof engine.computeMediaScheduleStats !== "function") return;
    const cases = window.__casesApi && typeof window.__casesApi.getCases === "function"
      ? window.__casesApi.getCases()
      : (engine.DEFAULT_SAMPLE_CASES || []);
    latestItems = engine.computeMediaScheduleStats(cases);

    host.innerHTML = latestItems.map((it) => {
      const countText = it.requested > 0
        ? `登録案件：依頼${it.requested}件・開示成功${it.disclosed}件`
        : "一般的な実務目安";
      return `<div class="an-sched-row" onclick="openMediaScheduleModal('${escapeHtmlSafe(it.key)}')" role="button" tabindex="0">
        <div class="an-sched-row-top">
          <span class="an-sched-media">${escapeHtmlSafe(it.media)}</span>
          <span class="an-sched-dur-wrap">
            <span class="an-sched-dur">計 ${escapeHtmlSafe(it.totalLabel)}</span>
            <span class="an-sched-more">詳細 ›</span>
          </span>
        </div>
        ${buildFlowHtml(it.stages)}
        <div class="an-sched-foot">
          <span>${escapeHtmlSafe(countText)}</span>
        </div>
      </div>`;
    }).join("");
  }

  window.openMediaScheduleModal = function (mediaKey) {
    if (!latestItems.length) renderAnalyticsMediaSchedule();
    const item = latestItems.find((x) => x.key === mediaKey) || latestItems[0];
    if (!item) return;
    const titleEl = document.getElementById("media-sched-modal-title");
    const bodyEl = document.getElementById("media-sched-modal-body");
    const modal = document.getElementById("media-schedule-modal");
    if (titleEl) titleEl.textContent = `${item.media} の平均スケジュール`;
    if (bodyEl) {
      const statsLine = item.requested > 0
        ? `依頼 ${item.requested}件<br>開示成功 ${item.disclosed}件 / 失敗 ${item.failed}件`
        : "登録案件 0件<br>（実務目安）";
      bodyEl.innerHTML = `
        <div class="an-sched-m-head">
          <div>
            <small>依頼〜発信者特定までの目安</small>
            <b>${escapeHtmlSafe(item.totalLabel)}</b>
          </div>
          <div class="an-sched-m-stats">${statsLine}</div>
        </div>
        ${buildFlowHtml(item.stages)}
        <div class="an-sched-steps">
          ${item.stages.map((st, idx) => `
            <div class="an-sched-step">
              <div class="an-sched-step-hd">
                <span class="an-sched-step-name"><i class="an-sched-step-dot ${st.key}"></i>${idx + 1}. ${escapeHtmlSafe(st.label)}</span>
                <span class="an-sched-step-days">${escapeHtmlSafe(st.range)}</span>
              </div>
              <div class="an-sched-step-note">${escapeHtmlSafe(st.note)}</div>
            </div>
          `).join("")}
        </div>
        <div class="an-sched-postnote">${escapeHtmlSafe(item.postNote)}</div>
        <div class="an-sched-tip">
          <b>この媒体で早く・確実に進めるコツ</b>
          ${escapeHtmlSafe(item.tip)}
        </div>
      `;
    }
    if (modal) modal.classList.add("active");
  };

  window.closeMediaScheduleModal = function () {
    const modal = document.getElementById("media-schedule-modal");
    if (modal) modal.classList.remove("active");
  };

  window.openCasesByStatus = function (statusName) {
    if (window.__casesApi && typeof window.__casesApi.openStatusGroup === 'function') {
      window.__casesApi.openStatusGroup(statusName);
    } else {
      handleTabClick('cases');
    }
  };

  window.openTaskRetryList = function () {
    handleTabClick('tasks');
    setTimeout(() => {
      const btn = document.querySelector('#view-tasks .page-subtabs-bar .c33-tab[data-target="task-retry-card"]');
      if (btn && typeof window.jumpPageSubtab === 'function') {
        window.jumpPageSubtab(btn, 'view-tasks', 'task-retry-card');
      } else {
        const el = document.getElementById('task-retry-card');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  window.__refreshAnalyticsMediaSchedule = renderAnalyticsMediaSchedule;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAnalyticsMediaSchedule);
  } else {
    renderAnalyticsMediaSchedule();
  }
})();

// --- 全メインページ共通：ヘッダータブ（ジャンプ＆スクロール連動） ---
(function initPageSubtabs() {
  const scrollLockUntil = new Map();

  window.jumpPageSubtab = function (btn, viewId, targetId) {
    const bar = btn ? btn.closest(".page-subtabs-bar") : null;
    const tabs = bar ? Array.from(bar.querySelectorAll(".c33-tab[data-target]")) : [];
    const isFirst = tabs.length > 0 && tabs[0] === btn;
    if (bar) {
      tabs.forEach((t) => t.classList.toggle("on", t === btn));
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
    const view = document.getElementById(viewId);
    const target = document.getElementById(targetId);
    if (!view || !target) return;

    scrollLockUntil.set(viewId, Date.now() + 650);

    if (isFirst) {
      view.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const hdr = view.querySelector(".main-page-header");
    const sub = view.querySelector(".page-subtabs-bar");
    const offset = (hdr ? hdr.offsetHeight : 48) + (sub ? sub.offsetHeight : 40) + 6;
    const top = Math.max(0, target.getBoundingClientRect().top - view.getBoundingClientRect().top + view.scrollTop - offset);

    if (view.scrollHeight > view.clientHeight + 2) {
      view.scrollTo({ top, behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  function bindScrollSync() {
    document.querySelectorAll(".page-subtabs-bar[data-subtabs-view]").forEach((bar) => {
      const viewId = bar.getAttribute("data-subtabs-view");
      const view = document.getElementById(viewId);
      if (!view) return;
      const tabs = Array.from(bar.querySelectorAll(".c33-tab[data-target]"));
      let rafId = 0;
      view.addEventListener("scroll", () => {
        if (Date.now() < (scrollLockUntil.get(viewId) || 0)) return;
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (view.scrollTop <= 10) {
            tabs.forEach((t, i) => t.classList.toggle("on", i === 0));
            return;
          }
          if (view.scrollTop + view.clientHeight >= view.scrollHeight - 8) {
            tabs.forEach((t, i) => t.classList.toggle("on", i === tabs.length - 1));
            return;
          }
          const hdr = view.querySelector(".main-page-header");
          const offset = (hdr ? hdr.offsetHeight : 48) + bar.offsetHeight + 28;
          const vTop = view.getBoundingClientRect().top;
          let activeBtn = tabs[0];
          let bestTop = -Infinity;
          for (const t of tabs) {
            const sec = document.getElementById(t.getAttribute("data-target"));
            if (!sec) continue;
            const relTop = sec.getBoundingClientRect().top - vTop;
            if (relTop <= offset && relTop > bestTop) {
              bestTop = relTop;
              activeBtn = t;
            }
          }
          if (activeBtn) {
            tabs.forEach((t) => t.classList.toggle("on", t === activeBtn));
          }
        });
      }, { passive: true });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindScrollSync);
  } else {
    bindScrollSync();
  }
})();
