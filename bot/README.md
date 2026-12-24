# Telegram buyurtma boti

Sayt buyurtmasi Google Apps Script orqali Telegram botga yuboriladi. Token saytda emas, skript ichida saqlanadi.

## 1. Bot yaratish
1. Telegram’da @BotFather ga kiring va `/newbot` yuboring.
2. Bot nomi va username’ni kiriting. BotFather sizga **token** beradi. Uni hech kimga ko‘rsatmang.

## 2. Chat ID topish
1. Yaratilgan botingizga `/start` deb yozing.
2. Apps Script’da `findChatId` funksiyasini ishga tushiring (Run), so‘ng **Execution log** dan `"chat":{"id": ...}` raqamini toping.
3. Buyurtmalar guruhga kelishi kerak bo‘lsa, botni guruhga qo‘shing va guruh ID sini oling (manfiy raqam bo‘ladi).

## 3. Skriptni sozlash
Yuqoridagi `Code.gs` ni script.google.com’ga joylang, so‘ng Script Properties’ga `BOT_TOKEN` va `CHAT_ID` ni qo‘shing.
Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone. Chiqqan URL ni `index.html` dagi `ORDER_ENDPOINT` ga yozing.
