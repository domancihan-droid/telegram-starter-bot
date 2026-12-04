   let donguAktif = false; // Döngünün çalışıp çalışmadığını kontrol eder

// Komutun yazıldığı grupta döngüyü başlatır
bot.onText(/\/baslat/, async (msg) => {
  const hedefSohbetId = msg.chat.id; // Komutun yazıldığı grubun ID'sini otomatik alır

  if (donguAktif) {
    return bot.sendMessage(hedefSohbetId, '⚠️ Döngü zaten çalışıyor!');
  }

  // Sürekli döngüde 7 saniye arayla atılacak mesajlar
  const mesajlar = [
    'Biz ile inat vs girmen1z1n s0nucu bilekleriniz1n kır1lmasın4 & beynin1z1n patlamas1n4 sebep olacakt1r inatlaş1n bakal1m n0noşlar xd ?#nobody❤',

    'eziq ve vardiyacı or-ospu evlatları #777 sü-lalenizi #kılıçtan geçireceğim uyuyan dev #𝚈𝚎𝚗𝚒𝚕𝚐𝚒𝚜𝚒𝚣 Heix uykusundan uyandı #gazabımdan kurtulmak için delik arayacaksınız,bu nedir diyeceksiniz ,macro diyeceksiniz ,pro diyeceksiniz,kısa ömrünüzün geri kalanında size #zuzula cin leri gibi musallat olacağım,kaçamayacaksınız,korkudan küçücük dilinizi yutacaksınız, #Cehennem buz tutana kadar size ve çevrenizde ne kadar #eziq ve-let varsa hepsine kene gibi yapışacağım #inatillah online #kimselooooooo xd❤️^^?',
'#TERA ADL1 S1-K3 DOYMA-YAN FAH1Ş3C3ĞİM SERT YARRA-ĞA T0SLAD1N İBRETLİK ŞEK-İLDE A-NAN KAPANA KISTIRILDI İNATLAŞ N0-N0Ş KAR1C1Ğ1m',
'BİZİMLE İNATLAŞARAK KENDİ RUH SAĞLIĞINIZI SİKMİŞ BULUNMAKTASINIZ ASIRLARCA CHATE MÜHÜRLENDİNİZ N0NOŞ VELEDLER XD ^+',
'ananın amına',
    'ateş topu',
    'atayım xd',
' ananın kafa derisini',
'soyup üstüne',
' tuz ve tuz tuhu',
'dökeyim',
'ananı memelerinden',
'tavana asarım',
' ananın yüzüne',
'kızgın yağ',
' dökerim xd',
'ananı kılıçtan',
' geçireceğim',
'ananın amına',
' delici kesici',
' alet çakayım',
'ananın göz bebeklerine',
' şiş saplarım',
'anana zuzula',
' cinlerini musallat',
'ettiririm xd',
' yenen00',
'ananın diline',
' kanca geçirip',
'havaya kaldırırım',
' ananın omurgacık',
'kemiğini kırarım',
' ananın ciğerine',
'hançer saplarım',
' ananın amına',
'ateşli mızrak',
' fırlatayım',
'ananın soluk',
' borusunu keseyim',
'ananı cin',
' tarikatının içine',
'tıkayım xd',
' ananın id-am',
'sehpasına tekme',
' atarım',
'ananın kafasına',
' levye fırlatayım',
'anana g atışı',
' yapayım xd',
'anana ci-n',
' gibi musallat",
'olurum',
'yenebilen00',
'#yenen00',
  ];

  donguAktif = true;
  bot.sendMessage(hedefSohbetId, '🔄 Mesaj döngüsü 7 saniye aralıkla başlatıldı! Durdurmak için /durdur yazın.');

  while (donguAktif) {
    try {
      for (const metin of mesajlar) {
        if (!donguAktif) break; // Durdurma komutu gelirse döngüden hemen çık
        
        await bot.sendMessage(hedefSohbetId, metin);
        
        // Her mesaj arası tam 7 saniye (7000 ms) bekle
        await new Promise(resolve => setTimeout(resolve, 7000));
      }
    } catch (err) {
      bot.sendMessage(hedefSohbetId, '❌ Hata oluştu, döngü durduruldu: ' + err.message);
      donguAktif = false;
    }
  }
});

// Döngüyü durdurma komutu
bot.onText(/\/durdur/, (msg) => {
  if (!donguAktif) {
    return bot.sendMessage(msg.chat.id, 'ℹ️ Şu an çalışan bir döngü yok.');
  }
  donguAktif = false;
  bot.sendMessage(msg.chat.id, '🛑 Mesaj döngüsü durduruldu.');
});
