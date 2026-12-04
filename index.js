 const TelegramBot = require('node-telegram-bot-api');

// Buraya BotFather'dan aldığınız tokeni tırnak işaretleri arasına yapıştırın
const token = '9125553958:AAFHOSoKoFUiNpPL9Qq6_2N8f0-_RUB0txk';

const bot = new TelegramBot(token, { polling: true });

// 20 saniye arayla sırayla atılacak mesajlarınız
const mesajlar = [
  "1. Otomatik mesaj buraya gelecek",
  "2. Otomatik mesaj buraya gelecek",
  "Biz ile inat vs girmen1z1n s0nucu bilekleriniz1n kır1lmasın4 & beynin1z1n patlamas1n4 sebep olacakt1r inatlaş1n bakal1m n0noşlar xd ?#nobody❤",
  "eziq ve vardiyacı or-ospu evlatları #777 sü-lalenizi #kılıçtan geçireceğim uyuyan dev #𝚈𝚎𝚗𝚒𝚕𝚐𝚒𝚜𝚒𝚣 Heix uykusundan uyandı #gazabımdan kurtulmak için delik arayacaksınız,bu nedir diyeceksiniz ,macro diyeceksiniz ,pro diyeceksiniz,kısa ömrünüzün geri kalanında size #zuzula cin leri gibi musallat olacağım,kaçamayacaksınız,korkudan küçücük dilinizi yutacaksınız, #Cehennem buz tutana kadar size ve çevrenizde ne kadar #eziq ve-let varsa hepsine kene gibi yapışacağım #inatillah online #kimselooooooo xd❤️^^?",
"#TERA ADL1 S1-K3 DOYMA-YAN FAH1Ş3C3ĞİM SERT YARRA-ĞA T0SLAD1N İBRETLİK ŞEK-İLDE A-NAN KAPANA KISTIRILDI İNATLAŞ N0-N0Ş KAR1C1Ğ1m',
'BİZİMLE İNATLAŞARAK KENDİ RUH SAĞLIĞINIZI SİKMİŞ BULUNMAKTASINIZ ASIRLARCA CHATE MÜHÜRLENDİNİZ N0NOŞ VELEDLER XD ^+",
"ananın amına",
    "ateş topu",
    " atayım xd",
" ananın kafa derisini",
"soyup üstüne",
" tuz ve tuz tuhu",
" dökeyim",
" ananı memelerinden",
" tavana asarım",
" ananın yüzüne",
" kızgın yağ",
" dökerim xd",
" ananı kılıçtan",
" geçireceğim",
" ananın amına",
" delici kesici",
" alet çakayım",
" ananın göz bebeklerine",
" şiş saplarım",
"anana zuzula',
" cinlerini musallat",
" ettiririm xd",
" yenen00",
" ananın diline",
" kanca geçirip",
" havaya kaldırırım",
" ananın omurgacık",
"kemiğini kırarım",
" ananın ciğerine",
" hançer saplarım",
" ananın amına",
"ateşli mızrak",
" fırlatayım",
"ananın soluk",
" borusunu keseyim",
"ananı cin",
" tarikatının içine",
"tıkayım xd",
" ananın id-am",
"sehpasına tekme",
" atarım",
"ananın kafasına",
" levye fırlatayım",
"anana g atışı",
" yapayım xd",
"anana ci-n",
" gibi musallat",
"olurum",
"yenebilen00",
"#yenen00",
];

// Aktif döngüleri hafızada tutmak için liste
const aktifDonguler = {};

// Herhangi bir sohbette /baslat yazıldığında döngüyü o sohbet için başlatır
bot.onText(/\/baslat/, (msg) => {
  const chatId = msg.chat.id;

  // Eğer o sohbette zaten çalışan bir döngü varsa yenisini açmaz
  if (aktifDonguler[chatId]) {
    bot.sendMessage(chatId, "Döngü zaten bu sohbette aktif.");
    return;
  }

  bot.sendMessage(chatId, "Sonsuz döngü başlatıldı! Her 20 saniyede bir mesaj atılacak.");

  let sira = 0;

  // İlk mesajı beklemeden hemen atar
  bot.sendMessage(chatId, mesajlar[sira]);
  sira = (sira + 1) % mesajlar.length;

  // 20 saniyede (20.000 ms) bir tekrar eden sonsuz döngü
  aktifDonguler[chatId] = setInterval(() => {
    bot.sendMessage(chatId, mesajlar[sira])
      .catch((err) => console.error("Gönderim hatası:", err.message));

    sira = (sira + 1) % mesajlar.length;
  }, 20000);
});

// İsterseniz /durdur komutuyla döngüyü durdurabilirsiniz
bot.onText(/\/durdur/, (msg) => {
  const chatId = msg.chat.id;

  if (aktifDonguler[chatId]) {
    clearInterval(aktifDonguler[chatId]);
    delete aktifDonguler[chatId];
    bot.sendMessage(chatId, "Mesaj döngüsü durduruldu.");
  }
});

console.log("Bot başarıyla başlatıldı ve komut bekliyor...");
