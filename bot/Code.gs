/**
 * ILMIY HUB — buyurtmalarni Telegram botga yuboruvchi skript (Google Apps Script).
 *
 * Sozlash (bir marta):
 *  1. script.google.com da yangi loyiha yarating, shu kodni joylang.
 *  2. Project Settings -> Script Properties bo‘limiga ikkita qiymat qo‘shing:
 *       BOT_TOKEN = @BotFather bergan token
 *       CHAT_ID   = buyurtmalar kelishi kerak bo‘lgan chat ID (quyida qanday topish yozilgan)
 *  3. Deploy -> New deployment -> Web app:
 *       Execute as: Me, Who has access: Anyone
 *     Chiqqan URL ni index.html dagi ORDER_ENDPOINT ga qo‘ying.
 */

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('BOT_TOKEN');
  const chatId = props.getProperty('CHAT_ID');
  if (!token || !chatId) {
    return json({ ok: false, error: 'BOT_TOKEN yoki CHAT_ID sozlanmagan' });
  }

  let o = {};
  try { o = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: 'JSON xato' }); }

  const text = [
    '🆕 Yangi buyurtma: ' + (o.num || ''),
    '👤 Mijoz: ' + (o.name || '—'),
    '📞 Telefon: ' + (o.phone || '—'),
    '✉️ Email: ' + (o.email || '—'),
    '🧩 Xizmat: ' + (o.service || '—'),
    '📝 Mavzu: ' + (o.topic || '—'),
    '📐 Hajmi: ' + (o.size || '—'),
    '⏱ Muddat: ' + (o.deadline || '—'),
    '💬 Izoh: ' + (o.note || '—'),
    '🕒 Vaqt: ' + (o.date || '')
  ].join('\n');

  const res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ chat_id: chatId, text: text }),
    muteHttpExceptions: true
  });

  return json({ ok: res.getResponseCode() === 200 });
}

/** Chat ID ni topish uchun: botga /start yozing, so‘ng bu funksiyani ishga tushiring va Logs ga qarang. */
function findChatId() {
  const token = PropertiesService.getScriptProperties().getProperty('BOT_TOKEN');
  const res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/getUpdates');
  Logger.log(res.getContentText());
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
