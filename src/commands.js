export function registerCommands(bot) {
  // 1. BURAYA KENDİ MESAJLARINIZI YAZIN (Her biri tırnak içinde ve virgülle ayrılmış olmalı)
  const mesajlar = [
    "Birinci mesajınızı buraya yazın.",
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

  // /start komutu verildiğinde hoş geldin mesajı atar
  bot.command("start", async (ctx) => {
    await ctx.reply("Bot aktif! Kendi belirlediğim mesajları göndermek için /gonder yazabilirsiniz.");
  });

  // /gonder komutu verildiğinde listedeki tüm mesajları sırayla atar
  bot.command("gonder", async (ctx) => {
    for (const mesaj of mesajlar) {
      await ctx.reply(mesaj);
      // Telegram spam engeline takılmamak için mesajlar arası 8.5 saniye bekler
      await new Promise((resolve) => setTimeout(resolve, 8500));
    }
  });
         }
