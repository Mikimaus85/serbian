/* =========================================================
   Srpski sa tatom – Kultur: Geschichte, Kirche, Berühmte Serben
   quiz: [Frage, richtige Antwort, [falsch, falsch, falsch]]
   ========================================================= */
const CULTURE = [
{
  id: "hist", title: "Serbische Geschichte", icon: "🏰", color: "#C6363C",
  chapters: [
  {
    id: "h1", icon: "🛶", title: "Die Slawen kommen", era: "6.–9. Jahrhundert",
    text: [
      "Im 6. und 7. Jahrhundert wanderten slawische Stämme aus dem Norden auf den Balkan. Unter ihnen waren auch die <b>Serben</b>. Sie ließen sich im Gebiet des heutigen Serbiens, Montenegros, Bosniens und der Herzegowina nieder.",
      "Damals bestanden die Serben aus vielen kleinen Gebieten, den <b>župe</b>. An ihrer Spitze stand ein <b>župan</b>. Später wurde der mächtigste von ihnen <b>Großžupan</b> (veliki župan).",
      "Im 9. Jahrhundert wurden die Serben <b>Christen</b> – unter dem Einfluss von Byzanz (Konstantinopel). Die Brüder <b>Kyrill und Method</b> hatten für die Slawen eine eigene Schrift erfunden. Ihre Schüler entwickelten daraus die <b>Kyrilliza</b>, benannt nach Kyrill.",
      "Eines der ältesten und schönsten serbischen Bücher ist das <b>Miroslav-Evangelium</b> (Miroslavljevo jevanđelje) um 1180 – benannt nach Fürst Miroslav. Es gehört heute zum UNESCO-Weltdokumentenerbe. 📜"
    ],
    words: [["župan","Gaufürst","district ruler"],["Sloveni","die Slawen","the Slavs"],["hrišćanstvo","Christentum","Christianity"]],
    quiz: [
      ["Wann kamen die Slawen auf den Balkan?","Im 6./7. Jahrhundert",["Im 1. Jahrhundert","Im 12. Jahrhundert","Im 15. Jahrhundert"]],
      ["Nach wem ist die Kyrilliza benannt?","Nach Kyrill",["Nach Zar Dušan","Nach Vuk Karadžić","Nach Sveti Sava"]],
      ["Wie hieß der Anführer eines Gebiets?","župan",["kralj","car","patrijarh"]],
      ["Welches alte Buch trägt den Namen eines Fürsten Miroslav?","Das Miroslav-Evangelium",["Die Bibel von Belgrad","Das Buch der Könige","Das Dušan-Gesetzbuch"]]
    ]
  },
  {
    id: "h2", icon: "👑", title: "Die Nemanjići", era: "1166–1371",
    text: [
      "Um 1166 wurde <b>Stefan Nemanja</b> Großžupan. Er vereinte die serbischen Gebiete und gründete die <b>Nemanjić-Dynastie</b>, die über 200 Jahre herrschte.",
      "Sein jüngster Sohn <b>Rastko</b> wurde Mönch auf dem heiligen Berg Athos und nahm den Namen <b>Sava</b> an. Gemeinsam mit seinem Vater gründete er 1198 das Kloster <b>Hilandar</b>. Nemanja selbst wurde ebenfalls Mönch – mit dem Namen Simeon.",
      "Nemanjas Sohn <b>Stefan</b> wurde 1217 zum König gekrönt – er heißt deshalb <b>Stefan Prvovenčani</b> („der Erstgekrönte“). 1219 erreichte Sava, dass die serbische Kirche <b>selbstständig</b> (autokephal) wurde. Er wurde ihr erster Erzbischof.",
      "Die Nemanjići bauten wunderschöne Klöster wie <b>Studenica</b>, <b>Žiča</b>, <b>Mileševa</b> und <b>Dečani</b>. Viele davon gehören heute zum UNESCO-Welterbe. ⛪"
    ],
    words: [["kralj","König","king"],["manastir","Kloster","monastery"],["kruna","Krone","crown"]],
    quiz: [
      ["Wer gründete die Nemanjić-Dynastie?","Stefan Nemanja",["Zar Dušan","Karađorđe","Fürst Lazar"]],
      ["Wie hieß Sveti Sava vor seiner Zeit als Mönch?","Rastko",["Stefan","Miloš","Lazar"]],
      ["Was bedeutet „Prvovenčani“?","Der Erstgekrönte",["Der Starke","Der Heilige","Der Letzte"]],
      ["Seit wann ist die serbische Kirche selbstständig?","1219",["1389","1804","1918"]]
    ]
  },
  {
    id: "h3", icon: "⚔️", title: "Zar Dušan", era: "1331–1355",
    text: [
      "Unter <b>Stefan Dušan</b> wurde Serbien so groß wie nie zuvor. Sein Reich reichte von der Donau bis nach Griechenland.",
      "1346 ließ er sich in Skopje zum <b>Zaren</b> (car) krönen – „Zar der Serben und Griechen“. Im selben Jahr wurde das serbische Erzbistum zum <b>Patriarchat</b> erhoben.",
      "Berühmt ist sein Gesetzbuch, der <b>Dušanov zakonik</b> von 1349. Darin standen Regeln für das ganze Reich – sogar für Richter und Händler. ⚖️",
      "Nach Dušans Tod 1355 zerfiel das große Reich langsam in viele kleine Herrschaften."
    ],
    words: [["car","Zar / Kaiser","tsar / emperor"],["carstvo","Kaiserreich","empire"],["zakon","Gesetz","law"]],
    quiz: [
      ["Wo wurde Dušan zum Zaren gekrönt?","In Skopje",["In Belgrad","In Wien","In Athen"]],
      ["In welchem Jahr wurde Dušan Zar?","1346",["1166","1459","1878"]],
      ["Wofür ist der „Dušanov zakonik“ bekannt?","Ein Gesetzbuch",["Ein Kloster","Ein Schwert","Ein Lied"]],
      ["Was passierte nach Dušans Tod?","Das Reich zerfiel",["Serbien wurde größer","Er wurde Papst","Die Türken flohen"]]
    ]
  },
  {
    id: "h4", icon: "🛡️", title: "Die Schlacht auf dem Amselfeld", era: "1389",
    text: [
      "Am <b>Vidovdan</b> 1389 (heute am 28. Juni gefeiert) kämpfte das serbische Heer unter <b>Fürst Lazar</b> auf dem <b>Kosovo polje</b> (Amselfeld) gegen die Osmanen unter Sultan <b>Murad I.</b>",
      "Beide Anführer starben in der Schlacht. Der Legende nach tötete der Ritter <b>Miloš Obilić</b> den Sultan.",
      "Die Schlacht wurde zum wichtigsten Mythos der serbischen Geschichte: Lazar soll das „himmlische Reich“ dem irdischen vorgezogen haben. Unzählige <b>epische Lieder</b> erzählen davon.",
      "Bis heute ist der Vidovdan ein besonderer Gedenktag für alle Serben. 🕯️"
    ],
    words: [["bitka","Schlacht","battle"],["knez","Fürst","prince"],["vitez","Ritter","knight"]],
    quiz: [
      ["Wer führte das serbische Heer 1389?","Fürst Lazar",["Zar Dušan","Karađorđe","Stefan Nemanja"]],
      ["Wie heißt der Gedenktag der Schlacht?","Vidovdan",["Božić","Savindan","Đurđevdan"]],
      ["Wer soll laut Legende den Sultan getötet haben?","Miloš Obilić",["Marko Kraljević","Vuk Karadžić","Nikola Tesla"]],
      ["Was bedeutet „Kosovo polje“?","Amselfeld",["Adlerberg","Donautal","Rosengarten"]]
    ]
  },
  {
    id: "h5", icon: "🌙", title: "Unter den Osmanen", era: "1459–1804",
    text: [
      "1459 fiel die Festung <b>Smederevo</b>. Damit stand Serbien für fast 350 Jahre unter <b>osmanischer Herrschaft</b>.",
      "In dieser schweren Zeit bewahrte vor allem die <b>Kirche</b> die serbische Sprache, den Glauben und die Geschichte. 1557 wurde das <b>Patriarchat von Peć</b> wiederhergestellt.",
      "Die Menschen erzählten ihre Geschichte in Liedern, begleitet von der <b>Gusle</b> – einem einsaitigen Streichinstrument. 🎻 So blieben Helden wie <b>Marko Kraljević</b> lebendig.",
      "1594 ließ der Osmane Sinan-Pascha die Reliquien des heiligen Sava in Belgrad auf dem Vračar verbrennen. Genau dort steht heute der riesige <b>Hram Svetog Save</b>."
    ],
    words: [["gusle","Gusle (Instrument)","gusle (instrument)"],["pesma","Lied / Gedicht","song / poem"],["junak","Held","hero"]],
    quiz: [
      ["Welche Festung fiel 1459?","Smederevo",["Kalemegdan","Petrovaradin","Golubac"]],
      ["Was bewahrte die serbische Identität in dieser Zeit?","Die Kirche",["Die Armee","Das Internet","Die Universität"]],
      ["Was ist eine Gusle?","Ein Saiteninstrument",["Ein Schwert","Ein Gericht","Ein Tanz"]],
      ["Was steht heute dort, wo Savas Reliquien verbrannt wurden?","Der Hram Svetog Save",["Das Parlament","Ein Fußballstadion","Der Bahnhof"]]
    ]
  },
  {
    id: "h6", icon: "🔥", title: "Die serbischen Aufstände", era: "1804–1882",
    text: [
      "Am <b>15. Februar 1804</b> (Sretenje) begann in <b>Orašac</b> der <b>Erste Serbische Aufstand</b> unter <b>Karađorđe</b> („Schwarzer Georg“). Deshalb ist der 15. Februar heute Serbiens Nationalfeiertag.",
      "1815 folgte der <b>Zweite Aufstand</b> unter <b>Miloš Obrenović</b>. Serbien wurde danach Schritt für Schritt freier: 1830 bekam es die Selbstverwaltung als Fürstentum.",
      "Auf dem <b>Berliner Kongress 1878</b> wurde Serbien endgültig <b>unabhängig</b>. 1882 wurde es ein <b>Königreich</b>.",
      "Lustiges Detail: Die beiden Familien <b>Karađorđević</b> und <b>Obrenović</b> stritten sich fast 100 Jahre lang darum, wer Serbien regieren darf. 👑"
    ],
    words: [["ustanak","Aufstand","uprising"],["sloboda","Freiheit","freedom"],["nezavisnost","Unabhängigkeit","independence"]],
    quiz: [
      ["Wer führte den Ersten Serbischen Aufstand?","Karađorđe",["Miloš Obrenović","Fürst Lazar","Tito"]],
      ["Warum ist der 15. Februar ein Feiertag?","Beginn des Aufstands 1804",["Geburtstag von Tesla","Ende des Krieges","Krönung von Dušan"]],
      ["Wann wurde Serbien unabhängig?","1878",["1389","1804","2006"]],
      ["Was bedeutet „ustanak“?","Aufstand",["Unabhängigkeit","König","Kirche"]]
    ]
  },
  {
    id: "h7", icon: "✍️", title: "Vuk Karadžić und die Sprache", era: "1787–1864",
    text: [
      "<b>Vuk Stefanović Karadžić</b> wurde 1787 in Tršić geboren. Er ist der Grund, warum Serbisch heute so einfach zu lesen ist!",
      "Er reformierte die Sprache nach dem Prinzip <b>„Piši kao što govoriš, čitaj kako je napisano“</b> – „Schreib, wie du sprichst, lies, wie es geschrieben steht.“ Jeder Laut bekommt genau einen Buchstaben.",
      "So entstand die moderne <b>Kyrilliza mit 30 Buchstaben</b> – mit neuen Zeichen wie <b>Ј, Љ, Њ, Ћ, Ђ, Џ</b>. 1818 veröffentlichte er sein großes <b>Wörterbuch</b> (Srpski rječnik).",
      "Vuk sammelte außerdem Volkslieder, Märchen und Sprichwörter. Dadurch wurde die serbische Volksdichtung in ganz Europa bekannt – sogar <b>Goethe</b> und <b>Jacob Grimm</b> bewunderten sie. 📚"
    ],
    words: [["azbuka","Alphabet (kyrillisch)","alphabet (Cyrillic)"],["rečnik","Wörterbuch","dictionary"],["jezik","Sprache","language"]],
    quiz: [
      ["Wie viele Buchstaben hat Vuks Kyrilliza?","30",["26","33","24"]],
      ["Was ist Vuks berühmtes Prinzip?","Schreib, wie du sprichst",["Sprich wenig, denk viel","Lies jeden Tag","Lerne von den Alten"]],
      ["Was veröffentlichte Vuk 1818?","Ein Wörterbuch",["Eine Zeitung","Ein Gesetzbuch","Eine Landkarte"]],
      ["Welcher deutsche Dichter bewunderte die serbischen Volkslieder?","Goethe",["Schiller","Heine","Brecht"]]
    ]
  },
  {
    id: "h8", icon: "🎖️", title: "Der Erste Weltkrieg", era: "1914–1918",
    text: [
      "Am 28. Juni 1914 – an <b>Vidovdan</b> – wurde in Sarajevo der österreichische Thronfolger Franz Ferdinand erschossen. Österreich-Ungarn erklärte Serbien daraufhin den Krieg.",
      "Im August 1914 errang die serbische Armee in der <b>Schlacht am Cer</b> den ersten Sieg der Alliierten im ganzen Krieg. Im Winter folgte der Sieg an der <b>Kolubara</b>.",
      "1915 wurde Serbien von mehreren Seiten angegriffen. Armee, König und viele Menschen flohen im Winter über die Berge <b>Albaniens</b> bis auf die griechische Insel <b>Korfu</b>. Viele starben unterwegs.",
      "1918 durchbrach die serbische Armee die <b>Saloniki-Front</b> und befreite ihr Land. Das Lied <b>„Tamo daleko“</b> erinnert bis heute an diese Zeit. 🎶"
    ],
    words: [["rat","Krieg","war"],["vojska","Armee","army"],["pobeda","Sieg","victory"]],
    quiz: [
      ["Welche Schlacht war der erste Sieg der Alliierten im Ersten Weltkrieg?","Die Schlacht am Cer",["Die Schlacht bei Verdun","Die Kosovo-Schlacht","Die Schlacht bei Wien"]],
      ["Wohin flohen die Serben 1915 über Albanien?","Auf die Insel Korfu",["Nach Malta","Nach Sizilien","Nach Kreta"]],
      ["Welches Lied erinnert an diese Zeit?","Tamo daleko",["Kalinka","Bella Ciao","Ode an die Freude"]],
      ["An welchem besonderen Tag geschah das Attentat 1914?","Vidovdan",["Božić","Uskrs","Sretenje"]]
    ]
  },
  {
    id: "h9", icon: "🇷🇸", title: "Jugoslawien und heute", era: "1918–heute",
    text: [
      "Am 1. Dezember 1918 entstand das <b>Königreich der Serben, Kroaten und Slowenen</b>, das ab 1929 <b>Jugoslawien</b> hieß – „Land der Südslawen“.",
      "Nach dem Zweiten Weltkrieg wurde Jugoslawien ein sozialistischer Staat unter <b>Josip Broz Tito</b>. Nach Titos Tod 1980 wuchsen die Spannungen zwischen den Völkern.",
      "In den 1990er-Jahren zerfiel Jugoslawien in mehreren Kriegen. 2006 trennten sich Serbien und Montenegro friedlich – seitdem ist die <b>Republik Serbien</b> wieder ein eigener Staat.",
      "Heute hat Serbien rund 6,6 Millionen Einwohner, die Hauptstadt ist <b>Beograd</b>. Viele Serben leben im Ausland – auch in Deutschland gibt es eine große serbische Gemeinschaft (die <b>dijaspora</b>). 🌍"
    ],
    words: [["država","Staat","state"],["glavni grad","Hauptstadt","capital"],["dijaspora","Diaspora","diaspora"]],
    quiz: [
      ["Was bedeutet „Jugoslawien“?","Land der Südslawen",["Land der Berge","Großes Königreich","Land an der Donau"]],
      ["Seit wann ist Serbien wieder ein eigener Staat?","2006",["1918","1945","1980"]],
      ["Wie heißt die Hauptstadt Serbiens?","Beograd",["Novi Sad","Niš","Kragujevac"]],
      ["Wer führte das sozialistische Jugoslawien?","Josip Broz Tito",["Karađorđe","Nikola Tesla","Fürst Lazar"]]
    ]
  }]
},
{
  id: "church", title: "Orthodoxe Kirche", icon: "☦️", color: "#0C4076",
  chapters: [
  {
    id: "c1", icon: "☦️", title: "Was ist Orthodoxie?", era: "Grundlagen",
    text: [
      "„Orthodox“ kommt aus dem Griechischen und bedeutet <b>„rechtgläubig“</b>. 1054 trennten sich die Kirche im Westen (Rom, katholisch) und die Kirche im Osten (Konstantinopel, orthodox).",
      "Die <b>Serbische Orthodoxe Kirche</b> (Srpska pravoslavna crkva, SPC) ist seit 1219 selbstständig. Ihr Oberhaupt ist der <b>Patriarch</b>, sein Sitz ist in Belgrad.",
      "Das Kreuzzeichen macht man mit <b>drei Fingern</b> (Daumen, Zeige- und Mittelfinger – für die Dreifaltigkeit): Stirn, Brust, <b>rechte</b> Schulter, dann linke Schulter.",
      "Ein Gottesdienst heißt <b>liturgija</b>. Die Gläubigen stehen meist, es wird viel gesungen, und es duftet nach Weihrauch (tamjan)."
    ],
    words: [["pravoslavlje","Orthodoxie","Orthodoxy"],["crkva","Kirche","church"],["sveštenik","Priester","priest"],["krst","Kreuz","cross"]],
    quiz: [
      ["Was bedeutet „orthodox“?","rechtgläubig",["alt","östlich","heilig"]],
      ["Mit wie vielen Fingern macht man das orthodoxe Kreuzzeichen?","Mit drei",["Mit einem","Mit zwei","Mit fünf"]],
      ["Welche Schulter berührt man zuerst?","Die rechte",["Die linke","Beide gleichzeitig","Keine"]],
      ["Wie heißt der orthodoxe Gottesdienst?","liturgija",["slava","post","ikona"]]
    ]
  },
  {
    id: "c2", icon: "📖", title: "Sveti Sava", era: "um 1174–1236",
    text: [
      "<b>Sveti Sava</b> (der heilige Sava) ist der wichtigste Heilige der Serben. Als Prinz Rastko verließ er den Königshof und wurde Mönch auf dem Athos.",
      "Er gründete mit seinem Vater das Kloster <b>Hilandar</b>, wurde 1219 erster Erzbischof der selbstständigen serbischen Kirche und gründete Schulen. Er gilt als <b>erster Lehrer</b> der Serben.",
      "Sein Feiertag, der <b>Savindan</b> am <b>27. Januar</b>, ist ein Schulfeiertag – die Slava aller Schulen in Serbien. Kinder singen dann die Hymne „Uskliknimo s ljubavlju“.",
      "Ihm zu Ehren steht in Belgrad der <b>Hram Svetog Save</b> – eine der größten orthodoxen Kirchen der Welt. Und: Sava hat denselben Namen wie er! 😉"
    ],
    words: [["svetac","Heiliger","saint"],["hram","Gotteshaus / Tempel","temple / cathedral"],["učitelj","Lehrer","teacher"]],
    quiz: [
      ["Wann ist Savindan?","Am 27. Januar",["Am 7. Januar","Am 28. Juni","Am 19. Dezember"]],
      ["Welches Kloster gründete Sava mit seinem Vater?","Hilandar",["Ostrog","Studenica","Gračanica"]],
      ["Als was gilt Sveti Sava auch?","Als erster Lehrer der Serben",["Als erster König","Als Erfinder der Gusle","Als Feldherr"]],
      ["Wessen Slava ist der Savindan?","Die Slava der Schulen",["Die Slava der Bauern","Die Slava der Armee","Die Slava der Ärzte"]]
    ]
  },
  {
    id: "c3", icon: "🕯️", title: "Krsna slava", era: "Typisch serbisch",
    text: [
      "Die <b>Krsna slava</b> gibt es nur bei den Serben! Jede Familie feiert einmal im Jahr ihren eigenen <b>Schutzheiligen</b>. Die Slava wird vom Vater an die Söhne weitergegeben.",
      "Seit 2014 gehört die Slava zum <b>immateriellen Kulturerbe der UNESCO</b>. 🏅",
      "Zur Slava gehören: der <b>slavski kolač</b> (verziertes Brot), das <b>žito</b> (gekochter Weizen mit Nüssen und Zucker), eine <b>Slava-Kerze</b> und Rotwein. Der Priester segnet alles, und der Kolač wird gedreht und gebrochen.",
      "Die häufigsten Slavas sind <b>Nikoljdan</b> (19.12.), <b>Đurđevdan</b> (6.5.), <b>Sveti Jovan</b> (20.1.) und <b>Aranđelovdan</b> (21.11.). Frag Papa: Welche Slava hat unsere Familie? 🤔"
    ],
    words: [["slavski kolač","Slava-Brot","slava bread"],["žito","gekochter Weizen","boiled wheat"],["sveća","Kerze","candle"],["svetitelj","Schutzheiliger","patron saint"]],
    quiz: [
      ["Bei welchem Volk gibt es die Krsna slava?","Nur bei den Serben",["Bei allen Christen","Bei den Griechen","Bei den Russen"]],
      ["Was ist „žito“?","Gekochter Weizen mit Nüssen",["Ein Rotwein","Eine Suppe","Ein Kuchen mit Käse"]],
      ["Wie wird die Slava weitergegeben?","Vom Vater an die Söhne",["Von der Oma an die Enkel","Vom Priester","Gar nicht"]],
      ["Was ist die häufigste Slava?","Nikoljdan",["Vidovdan","Sretenje","Božić"]]
    ]
  },
  {
    id: "c4", icon: "🌲", title: "Božić – Weihnachten", era: "7. Januar",
    text: [
      "Die serbische Kirche nutzt den alten <b>julianischen Kalender</b>. Deshalb ist Weihnachten am <b>7. Januar</b> – 13 Tage nach dem 25. Dezember.",
      "Am <b>Badnji dan</b> (6. Januar) holt man den <b>badnjak</b> – einen jungen Eichenzweig – und verbrennt ihn am Abend. Stroh auf dem Boden erinnert an den Stall von Bethlehem.",
      "Am Weihnachtsmorgen kommt der <b>položajnik</b> – der erste Gast, der Glück bringen soll. Die Familie bricht die <b>česnica</b>, ein Brot mit einer versteckten Münze. Wer sie findet, hat das ganze Jahr Glück! 🪙",
      "Man grüßt sich mit <b>„Hristos se rodi!“</b> (Christus ist geboren!) und antwortet <b>„Vaistinu se rodi!“</b> (Er ist wahrhaftig geboren!). Vorher wird 40 Tage gefastet."
    ],
    words: [["Božić","Weihnachten","Christmas"],["badnjak","Eichenzweig (Badnjak)","Yule log"],["česnica","Weihnachtsbrot","Christmas bread"],["Hristos se rodi!","Christus ist geboren!","Christ is born!"]],
    quiz: [
      ["Wann feiern orthodoxe Serben Weihnachten?","Am 7. Januar",["Am 24. Dezember","Am 25. Dezember","Am 6. Dezember"]],
      ["Was ist der „badnjak“?","Ein Eichenzweig",["Ein Kuchen","Ein Geschenk","Eine Kerze"]],
      ["Was ist in der česnica versteckt?","Eine Münze",["Ein Ring","Eine Nuss","Ein Zettel"]],
      ["Was antwortet man auf „Hristos se rodi!“?","Vaistinu se rodi!",["Hvala lepo!","Srećna slava!","Laku noć!"]]
    ]
  },
  {
    id: "c5", icon: "🥚", title: "Vaskrs – Ostern", era: "Wechselndes Datum",
    text: [
      "<b>Vaskrs</b> (auch Uskrs) ist das wichtigste Fest der Orthodoxie: die Auferstehung Christi. Das Datum wird nach dem julianischen Kalender berechnet und liegt deshalb oft später als das katholische Ostern.",
      "Vorher kommt die lange <b>Fastenzeit</b> (Veliki post) von sieben Wochen. Am <b>Veliki petak</b> (Karfreitag) werden die Eier gefärbt – vor allem <b>rot</b>.",
      "Das erste rote Ei heißt <b>čuvarkuća</b> („Hausbeschützer“) und wird bis zum nächsten Ostern aufbewahrt.",
      "Beim <b>tucanje</b> schlägt man Eier gegeneinander – wessen Ei heil bleibt, gewinnt! 🥚💥 Man grüßt sich mit <b>„Hristos vaskrse!“</b> – Antwort: <b>„Vaistinu vaskrse!“</b>"
    ],
    words: [["Vaskrs","Ostern","Easter"],["jaje","Ei","egg"],["post","Fastenzeit","fast"],["Hristos vaskrse!","Christus ist auferstanden!","Christ is risen!"]],
    quiz: [
      ["Wie heißt das erste rote Osterei?","čuvarkuća",["česnica","badnjak","kolač"]],
      ["Was macht man beim „tucanje“?","Eier gegeneinanderschlagen",["Eier verstecken","Eier essen","Eier bemalen"]],
      ["Was antwortet man auf „Hristos vaskrse!“?","Vaistinu vaskrse!",["Vaistinu se rodi!","Živeli!","Dobar dan!"]],
      ["An welchem Tag werden die Eier gefärbt?","Am Karfreitag",["Am Ostersonntag","Am Heiligabend","Am Neujahr"]]
    ]
  },
  {
    id: "c6", icon: "🖼️", title: "Ikonen & Kirche", era: "Im Gotteshaus",
    text: [
      "Eine <b>Ikone</b> ist ein heiliges Bild von Christus, der Gottesmutter oder einem Heiligen. Orthodoxe Christen nennen sie „Fenster zum Himmel“. Fast jede serbische Familie hat zu Hause eine Ikone ihres Slava-Heiligen.",
      "In der Kirche trennt die <b>Ikonostase</b> – eine Wand voller Ikonen – den Altarraum vom Raum der Gläubigen.",
      "Beim Betreten zündet man <b>Kerzen</b> an: <b>oben</b> für die Lebenden, <b>unten</b> (im Sand) für die Verstorbenen.",
      "Berühmt ist das Fresko <b>„Beli anđeo“</b> (Der weiße Engel) im Kloster Mileševa aus dem 13. Jahrhundert. Es wurde sogar als Satellitensignal ins All geschickt! 👼"
    ],
    words: [["ikona","Ikone","icon"],["ikonostas","Ikonostase","iconostasis"],["anđeo","Engel","angel"],["molitva","Gebet","prayer"]],
    quiz: [
      ["Was ist eine Ikonostase?","Eine Wand mit Ikonen",["Ein Kerzenständer","Ein Gebetbuch","Ein Glockenturm"]],
      ["Wo zündet man Kerzen für die Lebenden an?","Oben",["Unten im Sand","Draußen","Auf dem Altar"]],
      ["In welchem Kloster ist der „Weiße Engel“?","Mileševa",["Hilandar","Ostrog","Studenica"]],
      ["Was bedeutet „anđeo“?","Engel",["Kirche","Gebet","Heiliger"]]
    ]
  },
  {
    id: "c7", icon: "⛪", title: "Berühmte Klöster", era: "Schätze des Glaubens",
    text: [
      "<b>Studenica</b> wurde von Stefan Nemanja gegründet und ist die „Mutter der serbischen Kirchen“ – UNESCO-Welterbe.",
      "<b>Žiča</b> war der erste Sitz des serbischen Erzbischofs. Hier wurde 1217 Stefan Prvovenčani gekrönt. Die Kirche ist <b>rot</b> angestrichen.",
      "<b>Hilandar</b> liegt auf dem heiligen Berg Athos in Griechenland. Dort leben bis heute serbische Mönche. Frauen dürfen den Athos nicht betreten.",
      "Die mittelalterlichen Klöster im Kosovo – <b>Dečani</b>, <b>Gračanica</b> und das <b>Patriarchat von Peć</b> – gehören ebenfalls zum UNESCO-Welterbe. Und das Kloster <b>Ostrog</b> in Montenegro, hoch in den Felsen gebaut, ist ein beliebter Pilgerort. 🏔️"
    ],
    words: [["manastir","Kloster","monastery"],["monah","Mönch","monk"],["freska","Fresko","fresco"]],
    quiz: [
      ["Welches Kloster nennt man „Mutter der serbischen Kirchen“?","Studenica",["Ostrog","Hilandar","Žiča"]],
      ["Wo liegt Hilandar?","Auf dem Athos in Griechenland",["In Belgrad","In Montenegro","In Wien"]],
      ["Welche Farbe hat die Kirche von Žiča?","Rot",["Weiß","Blau","Gold"]],
      ["Welches Kloster ist hoch in die Felsen gebaut?","Ostrog",["Gračanica","Studenica","Dečani"]]
    ]
  }]
},
{
  id: "famous", title: "Berühmte Serben", icon: "⭐", color: "#B8860B",
  chapters: [
  {
    id: "f1", icon: "⚡", title: "Nikola Tesla", era: "1856–1943",
    text: [
      "<b>Nikola Tesla</b> wurde 1856 in Smiljan (heute Kroatien) geboren. Sein Vater war ein serbisch-orthodoxer Priester.",
      "Tesla entwickelte den <b>Wechselstrom</b> (AC), mit dem heute fast die ganze Welt mit Strom versorgt wird. Er arbeitete in den USA und hatte hunderte Patente.",
      "Nach ihm sind die Maßeinheit für Magnetfelder (<b>Tesla</b>), der Flughafen Belgrad und eine bekannte Automarke benannt. ⚡",
      "Sein Museum steht in Belgrad. Und: Ohne Tesla gäbe es keinen Strom aus Papas Solaranlage im Haus! ☀️"
    ],
    words: [["struja","Strom","electricity"],["pronalazač","Erfinder","inventor"],["naučnik","Wissenschaftler","scientist"]],
    quiz: [
      ["Was entwickelte Tesla?","Den Wechselstrom",["Das Telefon","Das Auto","Das Flugzeug"]],
      ["Was war Teslas Vater von Beruf?","Priester",["Lehrer","Soldat","Bauer"]],
      ["Was ist nach Tesla benannt?","Der Flughafen Belgrad",["Die Donau","Ein Fußballverein","Ein Kloster"]],
      ["Was heißt „struja“?","Strom",["Licht","Wasser","Erfindung"]]
    ]
  },
  {
    id: "f2", icon: "🔬", title: "Pupin, Milanković, Andrić", era: "Wissenschaft & Literatur",
    text: [
      "<b>Mihajlo Pupin</b> (1858–1935) aus Idvor ging als armer Junge nach Amerika und wurde Professor. Seine Erfindungen machten Ferngespräche über große Entfernungen möglich. Für seine Autobiografie bekam er den Pulitzer-Preis.",
      "<b>Milutin Milanković</b> (1879–1958) berechnete, wie die Erdbahn das Klima und die Eiszeiten beeinflusst – die <b>Milanković-Zyklen</b>. Ein Krater auf dem Mond und einer auf dem Mars tragen seinen Namen. 🌍",
      "<b>Ivo Andrić</b> (1892–1975) bekam 1961 den <b>Nobelpreis für Literatur</b>. Sein berühmtester Roman heißt <i>Na Drini ćuprija</i> – „Die Brücke über die Drina“. 🌉"
    ],
    words: [["nagrada","Preis / Auszeichnung","award"],["most / ćuprija","Brücke","bridge"],["profesor","Professor","professor"]],
    quiz: [
      ["Wer bekam den Literatur-Nobelpreis 1961?","Ivo Andrić",["Mihajlo Pupin","Nikola Tesla","Vuk Karadžić"]],
      ["Womit beschäftigte sich Milanković?","Mit Klima und Eiszeiten",["Mit Medizin","Mit Musik","Mit Fußball"]],
      ["Wie heißt Andrićs berühmter Roman?","Die Brücke über die Drina",["Krieg und Frieden","Der Weiße Engel","Tamo daleko"]],
      ["Wo wurde Pupin Professor?","In Amerika",["In Belgrad","In Paris","In Moskau"]]
    ]
  },
  {
    id: "f3", icon: "🏆", title: "Sportlegenden", era: "Heute",
    text: [
      "<b>Novak Đoković</b> aus Belgrad ist einer der besten Tennisspieler aller Zeiten. Er hält den Rekord an Grand-Slam-Titeln bei den Herren und gewann 2024 in Paris endlich auch <b>Olympia-Gold</b>. 🎾",
      "<b>Nikola Jokić</b> aus Sombor spielt für die Denver Nuggets in der NBA. Er wurde mehrfach zum <b>MVP</b> (wertvollster Spieler) gewählt und gewann 2023 die NBA-Meisterschaft. Dabei wurde er erst an 41. Stelle gedraftet! 🏀",
      "Serbien ist ein echtes <b>Basketball-Land</b> – die Nationalmannschaft gewann viele Welt- und Europameistertitel (früher als Jugoslawien).",
      "Die Fußball-Nationalmannschaft heißt <b>„Orlovi“</b> – die Adler. 🦅 Und im Wasserball gehört Serbien seit Jahren zu den besten Teams der Welt."
    ],
    words: [["prvak","Meister / Champion","champion"],["reprezentacija","Nationalmannschaft","national team"],["Orlovi","die Adler","the Eagles"]],
    quiz: [
      ["Für welches NBA-Team spielt Jokić?","Denver Nuggets",["Los Angeles Lakers","Chicago Bulls","Boston Celtics"]],
      ["Wann gewann Đoković Olympia-Gold?","2024 in Paris",["2008 in Peking","2012 in London","Nie"]],
      ["Wie heißt die serbische Fußball-Nationalmannschaft?","Orlovi",["Vukovi","Medvedi","Sokolovi"]],
      ["An welcher Stelle wurde Jokić gedraftet?","41",["1","10","3"]]
    ]
  }]
}];
