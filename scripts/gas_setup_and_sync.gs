/**
 * ============================================================================
 * 開示請求管理アプリ × Googleスプレッドシート ＆ Googleドライブ 自動構築・連携GAS
 * （全6シート・発信者情報構造化＋1セル自動分解トリガー＋担当弁護士マスタVLOOKUP連動版）
 * ============================================================================
 */

const UNIFIED_POST_HEADERS = [
  '通し番号', 'アカウント / レス番号', '閲覧用ＵＲＬ', '投稿日時', '投稿内容',
  '接続元ＩＰアドレス', '接続元ポート番号', '権利侵害の理由', 'プロバイダ', '下位プロバイダ',
  '任意請求日', '申立日',
  // M〜S列：構造化した発信者情報
  '発信者氏名（事業者・結果）', 'フリガナ', '郵便番号', '発信者住所', '電話番号（キャリア）', 'メールアドレス', '【自動結合】発信者情報まとめ',
  '損害賠償請求日',
  // U〜W列：担当弁護士マスタVLOOKUP自動反映
  '担当弁護士', '【自動】法律事務所名', '【自動】弁護士連絡先',
  // X〜AJ列：アプリ連携逆算列
  '案件No.', '媒体区分', '進捗ステップ(1-12)', 'いまの状況', '状態区分', 'ボール保持者',
  '次回期日・期限', '期日内容', '魚拓ファイル名', '魚拓Drive URL', '魚拓保全日時(JST)', 'SHA-256ハッシュ', '見送り・却下理由 / 手続メモ'
];

function setupSpreadsheetAndDrive() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.rename('開示請求管理マスター（全媒体共通列・発信者構造化・弁護士マスタ連動）');

  // 1. Googleドライブ保管フォルダ構築
  const rootFolderName = '開示請求_証拠魚拓・書類保管庫';
  const folders = DriveApp.getFoldersByName(rootFolderName);
  const rootFolder = folders.hasNext() ? folders.next() : DriveApp.createFolder(rootFolderName);
  const folderUrl = rootFolder.getUrl();
  PropertiesService.getScriptProperties().setProperty('DRIVE_FOLDER_ID', rootFolder.getId());

  // 2. 担当弁護士マスタシート（全案件からVLOOKUP参照）
  let shLaw = ss.getSheetByName('担当弁護士マスタ') || ss.insertSheet('担当弁護士マスタ');
  shLaw.clear();
  const lawHeaders = ['担当弁護士名（キー）', '法律事務所名', '電話番号', 'メールアドレス', '報酬割合（税込）', '初期着手金総額・備考'];
  shLaw.getRange(1, 1, 1, lawHeaders.length).setValues([lawHeaders]).setFontWeight('bold').setBackground('#E8F5E9');
  shLaw.getRange(2, 1, 2, lawHeaders.length).setValues([
    ['神田 敬一', '神田法律事務所', '03-3500-1234', 'kanda@kanda-law.jp', '55%', '¥1,980,000（メイン依頼先）'],
    ['佐藤 誠', '霞が関IT法律事務所', '03-3580-9999', 'sato@kasumi-it-law.jp', '55%', 'サブ依頼先']
  ]);
  shLaw.setFrozenRows(1);

  // 共通関数：投稿記事目録シート（掲示板・X）のセットアップとS列・V列・W列の数式注入
  function buildPostSheet(sheetName, rows, isRed) {
    let sh = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
    sh.clear();
    sh.getRange('A1:T1').merge().setValue('投稿記事目録（掲示板・X 全媒体共通列フォーマット）').setHorizontalAlignment('center').setFontWeight('bold');
    sh.getRange(3, 1, 1, UNIFIED_POST_HEADERS.length).setValues([UNIFIED_POST_HEADERS]).setFontWeight('bold').setBorder(true, true, true, true, true, true);
    sh.getRange(3, 1, 1, 20).setBackground('#E8F5E9');
    sh.getRange(3, 21, 1, 16).setBackground('#FEF3C7');
    sh.getRange(4, 1, rows.length, UNIFIED_POST_HEADERS.length).setValues(rows).setWrap(true);
    if (isRed) sh.getRange(4, 1, rows.length, 20).setFontColor('#D93025');
    for (let i = 0; i < rows.length; i++) {
      const r = 4 + i;
      sh.getRange(r, 19).setFormula(`=TEXTJOIN(CHAR(10),TRUE,M${r},N${r},IF(O${r}="","","〒"&O${r}),P${r},Q${r},R${r})`);
      sh.getRange(r, 22).setFormula(`=IFERROR(VLOOKUP(U${r},'担当弁護士マスタ'!$A$2:$F$20,2,FALSE),"")`);
      sh.getRange(r, 23).setFormula(`=IFERROR(VLOOKUP(U${r},'担当弁護士マスタ'!$A$2:$F$20,3,FALSE)&" / "&VLOOKUP(U${r},'担当弁護士マスタ'!$A$2:$F$20,4,FALSE),"")`);
    }
    sh.setFrozenRows(3);
  }

  buildPostSheet('投稿記事目録_掲示板', [
    [1, '46785（とおりすがりC）', 'https://example-bbs.test/thread/10001/46785', '2025/6/28 8:15', '（サンプル投稿本文：名誉感情侵害の記載例）', '2001:db8:5293:e56e::ce0b', '45998', '名誉感情侵害', 'ＮＴＴドコモ', '', '2025/9/23', '', '却下', '', '', '', '', '', '', '', '神田 敬一', '', '', '#12', '好き嫌い.com', 5, '裁判所が却下（別投稿3件あり）', '止まった', '弁護士', '', '', '証拠_46785.png', folderUrl, '2025-06-28 09:00:00 JST', '9e02a4f1...9971', '権利侵害がはっきりしない'],
    [2, '50024（しつこい人A）', 'https://example-bbs.test/thread/10001/50024', '2025/7/2 21:10', '（サンプル投稿本文：誹謗中傷の記載例）', '203.0.113.70', '38494', '名誉感情侵害', 'オプテージ', '株式会社サンプル回線', '2025/9/23', '', '株式会社サンプル回線（中間事業者）担当：見本 太郎', 'カブシキガイシャサンプルカイセン', '150-0002', '東京都渋谷区渋谷1-2-3 サンプルビル7階', '03-0000-8400', 'support@sample-isp.example.com', '', '', '神田 敬一', '', '', '#03', '好き嫌い.com', 2, '弁護士が申立て準備中', '準備中', '弁護士', '', '', '証拠_50024.png', folderUrl, '2025-07-02 22:00:00 JST', '7c81b3e0...412a', '下位プロバイダ照会進行'],
    [3, '>>88（匿名レス88）', 'https://5ch.net/test/read.cgi/xxx/88', '2026/2/8 14:22', 'また同じこと書いてて草…', '126.152.88.14', '51200', '名誉毀損・侮辱', 'ＮＴＴドコモ', '', '2026/3/10', '2026/4/15', '山田 太郎', 'ヤマダ タロウ', '160-0022', '東京都新宿区新宿1-2-3', '090-1234-5678（ドコモ）', 'yamada.taro.dummy@example.com', '', '2026/9/10', '神田 敬一', '', '', '#05', '5ちゃんねる', 11, '示談了承→振込待ち（11/30）', '進行中', '弁護士', '2026/11/30', '振込予定（30万円）', '証拠_20020888.png', folderUrl, '2026-02-08 15:00:00 JST', '3a91c4d2...8801', '#04と合算示談30万円']
  ], true);

  buildPostSheet('投稿記事目録_X', [
    ['1-1', 'アンチアカウントZ\n@anti_z99', 'https://x.com/anti_z99/status/1960328033933619288', '午後10:06 · 2025年8月26日', '（サンプル投稿本文：名誉毀損に該当する虚偽の記載）', '203.0.113.105', '', '名誉毀損・侮辱', 'ソフトバンク', '', '2025/09/10', '2025/10/15', '佐藤 花子', 'サトウ ハナコ', '150-0001', '東京都渋谷区神宮前1-2-3 サンプルハイツ201', '090-0000-1111', 'hanako.sample@example.com', '', '2026/01/10', '神田 敬一', '', '', '#06', 'X (Twitter)', 12, '振込完了（40万円・解決）', '終了', '弁護士', '', '', '証拠_19603280.png', folderUrl, '2025-08-26 22:30:00 JST', '5b71e2a9...1102', '40万円振込完了'],
    ['1-2', '例のアカウント\n@example_acc', 'https://x.com/example_acc/status/1959106759424913845', '午後1:13 · 2025年8月23日', '（サンプル投稿本文：事実無根の誹謗中傷）', '198.51.100.24', '', '名誉毀損・プライバシー侵害', '朝日ネット', '', '2025/09/15', '2025/10/20', '（プロバイダ照会中）', '', '', '（開示待ち）', '', 'example.sender@example.com', '', '', '神田 敬一', '', '', '#02', 'X (Twitter)', 8, 'X側のIP開示待ち（次回期日 11/26）', '進行中', 'あなた', '2026/11/26', 'X側のIP開示 期日', '証拠_19591067.png', folderUrl, '2025-08-23 14:00:00 JST', '4d12f8c3...9012', 'Xの回答書を読んで返信'],
    ['2-1', 'ダミー次郎\n@dummy_jiro', 'https://x.com/dummy_jiro/status/1846000020081001', '午後8:10 · 2026年8月10日', '〇〇の経歴は全部嘘で犯罪歴もある。こいつのファンも詐欺グループと変わらんわ。店行くだけでもリスク。拡散希望。', '（X社開示待ち）', '', '名誉毀損・侮辱・名誉感情侵害', 'ソフトバンク（見込）', '', '2026/09/11', '2026/10/20', '（開示手続中）', '', '', '', '', '', '', '', '神田 敬一', '', '', '#04', 'X (Twitter)', 8, 'X側IP開示待ち', '依頼者待ち', '弁護士', '2026/11/12 13:30', '次回期日 - 口頭弁論', '証拠_20081001.png', folderUrl, '2026-08-10 21:18:24 JST', '8f4a3c10b7e289...d9a04ef12', '10/20受領決定・ログ保存要請']
  ], false);
}

/**
 * 【手入力の手間ゼロ機能】
 * S列（19列目：発信者情報まとめ）に1セル塊のテキストをコピペした際、
 * 自動的にM列（氏名）・N列（フリガナ）・O列（郵便番号）・P列（住所）・Q列（電話）・R列（メール）へ自動分解し、
 * S列には再びTEXTJOIN数式をセットする onEdit トリガー
 */
function onEdit(e) {
  if (!e || !e.range) return;
  const sh = e.range.getSheet();
  const name = sh.getName();
  if (name !== '投稿記事目録_掲示板' && name !== '投稿記事目録_X') return;
  const row = e.range.getRow();
  const col = e.range.getColumn();
  if (row < 4 || col !== 19) return;
  const raw = String(e.value || '').trim();
  if (!raw || raw.startsWith('=')) return;

  let email = '', phone = '', zip = '', person = '', kana = '', addr = '';
  const em = raw.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (em) email = em[0];
  const ph = raw.match(/(?:\+81|0)\d[\d-]{7,13}\d(?:[（(][^）)]+[）)])?/);
  if (ph) phone = ph[0];
  const zp = raw.match(/〒?\s*(\d{3}-\d{4})/);
  if (zp) zip = zp[1];

  const prefRe = /(東京都|北海道|(?:京都|大阪)府|.{2,3}県)/;
  const addrLines = [];
  raw.split(/\r?\n/).forEach(l => {
    let c = l.trim();
    if (email) c = c.replace(email, '').trim();
    if (phone) c = c.replace(phone, '').trim();
    c = c.replace(/〒?\s*\d{3}-\d{4}/, '').trim();
    if (!c) return;
    if (prefRe.test(c) || addrLines.length > 0) addrLines.push(c);
    else if (!person) {
      const km = c.match(/^(.+?)[（(]([ァ-ヶー\s　]+)[）)]$/);
      if (km) { person = km[1].trim(); kana = km[2].trim(); }
      else person = c;
    }
  });
  addr = addrLines.join(' ');
  sh.getRange(row, 13, 1, 6).setValues([[person, kana, zip, addr, phone, email]]);
  sh.getRange(row, 19).setFormula(`=TEXTJOIN(CHAR(10),TRUE,M${row},N${row},IF(O${row}="","","〒"&O${row}),P${row},Q${row},R${row})`);
}

/**
 * ============================================================================
 * 撮影ツール（kaiji-gyotaku）からの証拠魚拓＆添付画像原本を Googleドライブへ保存する Web API
 * デプロイ手順: GASエディタ右上「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *   実行ユーザー: 自分 / アクセスできるユーザー: 全員
 *   発行されたURLを Cloud Run の環境変数 GDRIVE_GAS_URL に設定してください。
 * ============================================================================
 */
function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // 任意トークン検証（スクリプトプロパティ GDRIVE_GAS_TOKEN が設定されている場合のみ）
    const props = PropertiesService.getScriptProperties();
    const expectedToken = props.getProperty('GDRIVE_GAS_TOKEN') || '';
    if (expectedToken && body.token !== expectedToken) {
      return jsonOut({ ok: false, error: 'unauthorized' });
    }

    if (body.action !== 'save_evidence') {
      return jsonOut({ ok: false, error: 'unsupported_action' });
    }

    // ルートフォルダ（開示請求_証拠魚拓・書類保管庫）を取得または作成
    let rootFolder = null;
    const savedFolderId = props.getProperty('DRIVE_FOLDER_ID');
    if (savedFolderId) {
      try { rootFolder = DriveApp.getFolderById(savedFolderId); } catch (_) {}
    }
    if (!rootFolder) {
      const rootName = '開示請求_証拠魚拓・書類保管庫';
      const it = DriveApp.getFoldersByName(rootName);
      rootFolder = it.hasNext() ? it.next() : DriveApp.createFolder(rootName);
      props.setProperty('DRIVE_FOLDER_ID', rootFolder.getId());
    }

    // 案件別サブフォルダを作成・取得（caseId があれば案件フォルダ、なければ「未分類」）
    const safeCase = String(body.caseId || '未分類').replace(/[\\/:*?"<>|]/g, '_').trim() || '未分類';
    const subIt = rootFolder.getFoldersByName(safeCase);
    const targetFolder = subIt.hasNext() ? subIt.next() : rootFolder.createFolder(safeCase);

    // 1. 帯付きPNGを保存
    let savedMain = null;
    if (body.mainFile && body.mainFile.dataBase64) {
      const mainBytes = Utilities.base64Decode(body.mainFile.dataBase64);
      const mainBlob = Utilities.newBlob(
        mainBytes,
        body.mainFile.mimeType || 'image/png',
        body.mainFile.fileName || ('gyotaku_' + Date.now() + '.png')
      );
      const mainFile = targetFolder.createFile(mainBlob);
      mainFile.setDescription(
        'URL: ' + (body.url || '') + '\n' +
        '取得日時: ' + (body.captured || '') + '\n' +
        'SHA-256: ' + (body.mainFile.sha256 || '')
      );
      savedMain = {
        fileId: mainFile.getId(),
        fileName: mainFile.getName(),
        fileUrl: mainFile.getUrl(),
        sha256: body.mainFile.sha256 || ''
      };
    }

    // 2. 添付画像の原本を個別に保存
    const savedAttachments = [];
    const attachments = Array.isArray(body.attachments) ? body.attachments : [];
    for (let i = 0; i < attachments.length; i++) {
      const att = attachments[i];
      if (!att || !att.dataBase64) continue;
      const attBytes = Utilities.base64Decode(att.dataBase64);
      const attBlob = Utilities.newBlob(
        attBytes,
        att.mimeType || 'image/jpeg',
        att.fileName || ('gyotaku_orig_' + (i + 1) + '.jpg')
      );
      const attFile = targetFolder.createFile(attBlob);
      attFile.setDescription(
        '添付原本 #' + (att.index || (i + 1)) + '\n' +
        '投稿URL: ' + (body.url || '') + '\n' +
        '原本URL: ' + (att.originalUrl || '') + '\n' +
        '取得日時: ' + (body.captured || '') + '\n' +
        'SHA-256: ' + (att.sha256 || '')
      );
      savedAttachments.push({
        index: att.index || (i + 1),
        fileId: attFile.getId(),
        fileName: attFile.getName(),
        fileUrl: attFile.getUrl(),
        originalUrl: att.originalUrl || '',
        sha256: att.sha256 || ''
      });
    }

    return jsonOut({
      ok: true,
      folderId: targetFolder.getId(),
      folderUrl: targetFolder.getUrl(),
      mainFile: savedMain,
      attachmentFiles: savedAttachments
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}


/**
 * ============================================================================
 * 拡張シート自動構築（開示検討リスト・費用管理・LINE受信ログ・料金体系マスタ）
 * setupSpreadsheetAndDrive() のあとに実行するか、初回セットアップから呼び出す
 * ============================================================================
 */
function setupExtendedSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. 開示検討リストシート
  let shRev = ss.getSheetByName('開示検討リスト') || ss.insertSheet('開示検討リスト');
  if (shRev.getLastRow() === 0) {
    shRev.appendRow(['ID', '登録日', '種類', 'URL', 'アカウント名/タイトル', 'やっつけたい理由', '調査方針/証拠分類/ステータス', 'メモ']);
    shRev.getRange(1, 1, 1, 8).setFontWeight('bold').setBackground('#FAF5F2');
    shRev.setFrozenRows(1);
  }

  // 2. 費用・回収管理シート（着手金・実費・回収金・充当計算）
  let shCost = ss.getSheetByName('費用・回収管理') || ss.insertSheet('費用・回収管理');
  if (shCost.getLastRow() === 0) {
    shCost.appendRow(['日付', '区分（着手金/実費/回収金）', '案件No.', '担当弁護士', '金額（円）', '着手金充当対象', 'メモ']);
    shCost.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#E8F5E9');
    shCost.setFrozenRows(1);
  }

  // 3. LINE受信ログシート
  let shLine = ss.getSheetByName('LINE受信ログ') || ss.insertSheet('LINE受信ログ');
  if (shLine.getLastRow() === 0) {
    shLine.appendRow(['受信日時', '送信者ID', 'メッセージ内容', 'URL判定', '魚拓Drive URL']);
    shLine.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#E8F3FF');
    shLine.setFrozenRows(1);
  }

  // 4. 担当弁護士マスタに料金体系（回収金の着手金充当ルール）列がなければ追記
  const shLaw = ss.getSheetByName('担当弁護士マスタ');
  if (shLaw && shLaw.getLastColumn() < 7) {
    shLaw.getRange(1, 7).setValue('回収金の着手金充当ルール').setFontWeight('bold').setBackground('#E8F5E9');
  }
}

/**
 * ============================================================================
 * Webアプリ API：GET（アプリ画面へスプレッドシートの全データをJSONで返す）
 * 運営者サーバーを経由せず、利用者本人のブラウザと直接通信する
 * ============================================================================
 */
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const readSheet = (name, headerRow) => {
    const sh = ss.getSheetByName(name);
    if (!sh || sh.getLastRow() <= headerRow) return [];
    const values = sh.getDataRange().getValues();
    const headers = values[headerRow - 1];
    return values.slice(headerRow).filter(r => r.some(c => c !== '')).map(row => {
      const obj = {};
      headers.forEach((h, i) => { obj[String(h || ('col_' + i))] = row[i]; });
      return obj;
    });
  };

  const payload = {
    ok: true,
    syncedAt: new Date().toISOString(),
    driveFolderId: PropertiesService.getScriptProperties().getProperty('DRIVE_FOLDER_ID') || '',
    postsX: readSheet('投稿記事目録_X', 3),
    postsBbs: readSheet('投稿記事目録_掲示板', 3),
    reviewList: readSheet('開示検討リスト', 1),
    lawyers: readSheet('担当弁護士マスタ', 1),
    costs: readSheet('費用・回収管理', 1),
  };

  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * ============================================================================
 * Webアプリ API：POST（アプリからの直接保存 ＆ LINE Bot Webhook 両対応）
 * ============================================================================
 */
function doPost(e) {
  const raw = e && e.postData ? e.postData.contents : '{}';
  const body = JSON.parse(raw || '{}');

  // A. LINE Bot Webhook の場合
  if (Array.isArray(body.events)) {
    return handleLineWebhook_(body.events);
  }

  // B. アプリ（ブラウザ）からの直接保存リクエストの場合
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const action = body.action || '';

  if (action === 'add_review') {
    setupExtendedSheets();
    const sh = ss.getSheetByName('開示検討リスト');
    const it = body.item || {};
    sh.appendRow([
      it.id || ('rv_' + Date.now()),
      it.createdAt || Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd'),
      it.category || 'target',
      it.url || '',
      it.title || '',
      it.reason || '',
      it.sub || '',
      it.memo || ''
    ]);
    return jsonResponse_({ ok: true, action: 'add_review' });
  }

  if (action === 'add_cost') {
    setupExtendedSheets();
    const sh = ss.getSheetByName('費用・回収管理');
    const c = body.cost || {};
    sh.appendRow([
      c.date || Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd'),
      c.type || '実費',
      c.caseNo || '',
      c.lawyer || '',
      Number(c.amount) || 0,
      c.applyToRetainer ? 'はい' : 'いいえ',
      c.memo || ''
    ]);
    return jsonResponse_({ ok: true, action: 'add_cost' });
  }

  return jsonResponse_({ ok: false, error: 'unknown_action' });
}

function handleLineWebhook_(events) {
  setupExtendedSheets();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName('LINE受信ログ');
  const props = PropertiesService.getScriptProperties();
  const lineToken = props.getProperty('LINE_CHANNEL_ACCESS_TOKEN') || '';

  events.forEach(ev => {
    if (ev.type !== 'message' || !ev.message || ev.message.type !== 'text') return;
    const text = ev.message.text || '';
    const userId = (ev.source && ev.source.userId) || '';
    const now = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm:ss');
    const urlMatch = text.match(/https?:\/\/\S+/);
    const isUrl = !!urlMatch;
    sh.appendRow([now, userId, text, isUrl ? 'URLあり（魚拓対象）' : 'メモ', '']);

    if (lineToken && ev.replyToken) {
      const replyText = isUrl
        ? `✅ URLを受け取り、スプレッドシートに記録しました！\n日時：${now}\nURL：${urlMatch[0]}`
        : `📝 メモとしてスプレッドシートに記録しました！\n日時：${now}`;
      UrlFetchApp.fetch('https://api.line.me/v2/bot/message/reply', {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + lineToken
        },
        payload: JSON.stringify({
          replyToken: ev.replyToken,
          messages: [{ type: 'text', text: replyText }]
        })
      });
    }
  });
  return ContentService.createTextOutput('OK');
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
