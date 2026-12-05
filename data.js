/* =========================================================
   Srpski sa tatom – Lerninhalte (Sprachkurs A1–B2)
   Wort:  [serbisch, deutsch, englisch]
   Satz:  [serbisch mit ___, Lösung, [Falsch1, Falsch2], deutsch, englisch]
   ========================================================= */
const LEVELS = [
{
  id: "A1", title: "Anfänger", sub: "Die ersten Schritte", color: "#C6363C", icon: "🌱",
  lessons: [
  {
    id: "a1-1", icon: "👋", title: "Pozdravi", de: "Begrüßung", en: "Greetings",
    tip: "<b>Aussprache – das Wichtigste zuerst:</b> Im Serbischen liest man jeden Buchstaben immer gleich. <i>Piši kao što govoriš</i> – schreib, wie du sprichst!<br>• <b>c</b> = „ts“ wie in <i>Zeit</i> &nbsp;• <b>č</b> = hartes „tsch“ &nbsp;• <b>ć</b> = weiches „tj“<br>• <b>š</b> = „sch“ &nbsp;• <b>ž</b> = „j“ wie in <i>Journal</i> &nbsp;• <b>đ</b> = weiches „dj“ &nbsp;• <b>dž</b> = hartes „dsch“<br>• <b>lj</b> = „lj“ wie in <i>Familie</i> &nbsp;• <b>nj</b> = „nj“ wie in <i>Champagner</i><br>• <b>h</b> = „ch“ wie in <i>Bach</i> &nbsp;• <b>s</b> = scharfes s &nbsp;• <b>z</b> = weiches s &nbsp;• <b>v</b> = w",
    words: [
      ["zdravo","hallo","hello"],["ćao","hi / tschüss","hi / bye"],["dobro jutro","guten Morgen","good morning"],
      ["dobar dan","guten Tag","good afternoon"],["dobro veče","guten Abend","good evening"],["laku noć","gute Nacht","good night"],
      ["doviđenja","auf Wiedersehen","goodbye"],["hvala","danke","thank you"],["molim","bitte","please"],
      ["izvini","Entschuldigung","sorry"],["da","ja","yes"],["ne","nein","no"],
      ["kako si?","wie geht's dir?","how are you?"],["dobro","gut","good / fine"]
    ],
    sentences: [
      ["Dobro ___, tata!","jutro",["noć","dan"],"Guten Morgen, Papa!","Good morning, Dad!"],
      ["Laku ___!","noć",["jutro","veče"],"Gute Nacht!","Good night!"],
      ["Kako ___?","si",["ja","hvala"],"Wie geht es dir?","How are you?"],
      ["Dobro sam, ___!","hvala",["laku","ne"],"Mir geht's gut, danke!","I'm fine, thanks!"],
      ["___ dan!","Dobar",["Dobro","Laku"],"Guten Tag!","Good day!"]
    ]
  },
  {
    id: "a1-2", icon: "🙋", title: "Ja sam…", de: "Sich vorstellen", en: "Introducing yourself",
    tip: "<b>Das Verb „biti“ (sein):</b><br>ja <b>sam</b> · ti <b>si</b> · on/ona/ono <b>je</b><br>mi <b>smo</b> · vi <b>ste</b> · oni <b>su</b><br>„Ja“ kann man oft weglassen: <i>Ja sam Luka</i> = <i>Luka sam</i>. „Vi“ ist auch die Höflichkeitsform (Sie).",
    words: [
      ["ja","ich","I"],["ti","du","you"],["on","er","he"],["ona","sie (eine Person)","she"],
      ["mi","wir","we"],["vi","ihr / Sie","you (plural / polite)"],["oni","sie (mehrere)","they"],
      ["ja sam","ich bin","I am"],["ti si","du bist","you are"],["zovem se","ich heiße","my name is"],
      ["ime","Name","name"],["godina","Jahr","year"],["imam","ich habe","I have"],
      ["odakle si?","woher kommst du?","where are you from?"],["iz Nemačke","aus Deutschland","from Germany"]
    ],
    sentences: [
      ["Ja ___ Luka.","sam",["si","su"],"Ich bin Luka.","I am Luka."],
      ["Ja se ___ Sava.","zovem",["imam","sam"],"Ich heiße Sava.","My name is Sava."],
      ["Imam četrnaest ___.","godina",["ime","iz"],"Ich bin vierzehn Jahre alt.","I am fourteen years old."],
      ["Mi ___ braća.","smo",["sam","je"],"Wir sind Brüder.","We are brothers."],
      ["Ja sam iz ___.","Nemačke",["Nemačka","ime"],"Ich komme aus Deutschland.","I am from Germany."]
    ]
  },
  {
    id: "a1-3", icon: "👨‍👩‍👦‍👦", title: "Porodica", de: "Familie", en: "Family",
    tip: "<b>Männlich, weiblich, sächlich:</b><br>• Endet auf Konsonant → meist <b>männlich</b>: brat, sin, otac<br>• Endet auf <b>-a</b> → meist <b>weiblich</b>: mama, sestra<br>• Endet auf <b>-o / -e</b> → <b>sächlich</b>: selo, more<br>⚠️ Ausnahmen: <b>tata</b> und <b>deda</b> sind männlich!<br>„mein“: <b>moj</b> brat · <b>moja</b> sestra · <b>moje</b> ime",
    words: [
      ["porodica","Familie","family"],["mama","Mama","mom"],["tata","Papa","dad"],["majka","Mutter","mother"],
      ["otac","Vater","father"],["brat","Bruder","brother"],["sestra","Schwester","sister"],["sin","Sohn","son"],
      ["ćerka","Tochter","daughter"],["deda","Opa","grandpa"],["baka","Oma","grandma"],["braća","Brüder","brothers"],
      ["ujak","Onkel (Bruder der Mutter)","uncle (mother's brother)"],["stric","Onkel (Bruder des Vaters)","uncle (father's brother)"],["tetka","Tante","aunt"]
    ],
    sentences: [
      ["Ovo je moj ___.","brat",["sestra","mama"],"Das ist mein Bruder.","This is my brother."],
      ["Moj ___ se zove Miroslav.","tata",["sestra","baka"],"Mein Papa heißt Miroslav.","My dad's name is Miroslav."],
      ["Luka i Sava su ___.","braća",["sestra","ćerka"],"Luka und Sava sind Brüder.","Luka and Sava are brothers."],
      ["Imam jednog ___.","brata",["sestra","baka"],"Ich habe einen Bruder.","I have one brother."],
      ["Ovo je moja ___.","baka",["brat","otac"],"Das ist meine Oma.","This is my grandma."]
    ]
  },
  {
    id: "a1-4", icon: "🔢", title: "Brojevi", de: "Zahlen", en: "Numbers",
    tip: "<b>Zahlen 11–19:</b> Zahl + <b>-naest</b>: jedanaest, dvanaest, trinaest, <b>četrnaest</b>, petnaest, <b>šesnaest</b>, sedamnaest, osamnaest, devetnaest.<br><b>Zehner:</b> dvadeset, trideset, četrdeset, pedeset …<br><b>Alter:</b> 1 godina · 2–4 godine · ab 5 godina → <i>Imam četrnaest godina.</i>",
    words: [
      ["nula","null (0)","zero (0)"],["jedan","eins (1)","one (1)"],["dva","zwei (2)","two (2)"],["tri","drei (3)","three (3)"],
      ["četiri","vier (4)","four (4)"],["pet","fünf (5)","five (5)"],["šest","sechs (6)","six (6)"],["sedam","sieben (7)","seven (7)"],
      ["osam","acht (8)","eight (8)"],["devet","neun (9)","nine (9)"],["deset","zehn (10)","ten (10)"],["jedanaest","elf (11)","eleven (11)"],
      ["dvanaest","zwölf (12)","twelve (12)"],["četrnaest","vierzehn (14)","fourteen (14)"],["petnaest","fünfzehn (15)","fifteen (15)"],
      ["dvadeset","zwanzig (20)","twenty (20)"],["sto","hundert (100)","one hundred (100)"]
    ],
    sentences: [
      ["Luka ima ___ godina.","četrnaest",["četiri","dva"],"Luka ist vierzehn Jahre alt.","Luka is fourteen years old."],
      ["Sava ima ___ godina.","petnaest",["pet","tri"],"Sava ist fünfzehn Jahre alt.","Sava is fifteen years old."],
      ["Dva plus tri je ___.","pet",["šest","sedam"],"Zwei plus drei ist fünf.","Two plus three is five."],
      ["Deset minus ___ je osam.","dva",["tri","jedan"],"Zehn minus zwei ist acht.","Ten minus two is eight."]
    ]
  },
  {
    id: "a1-5", icon: "🎨", title: "Boje", de: "Farben", en: "Colours",
    tip: "<b>Adjektive passen sich an:</b><br>crven (m) · crven<b>a</b> (f) · crven<b>o</b> (n)<br><i>crveni auto · crvena jabuka · crveno more</i><br>beo → bela → belo (weiß). <b>braon</b> und <b>roze</b> ändern sich nie.<br>🇷🇸 Die serbische Flagge: <i>crveno-plavo-bela</i>.",
    words: [
      ["boja","Farbe","colour"],["crven","rot","red"],["plav","blau","blue"],["zelen","grün","green"],
      ["žut","gelb","yellow"],["crn","schwarz","black"],["beo","weiß","white"],["siv","grau","grey"],
      ["braon","braun","brown"],["narandžast","orange","orange"],["ljubičast","lila","purple"],["roze","rosa","pink"],
      ["zastava","Flagge","flag"]
    ],
    sentences: [
      ["Srpska zastava je crvena, ___ i bela.","plava",["plav","zelena"],"Die serbische Flagge ist rot, blau und weiß.","The Serbian flag is red, blue and white."],
      ["Trava je ___.","zelena",["zelen","žuta"],"Das Gras ist grün.","The grass is green."],
      ["Nebo je ___.","plavo",["plava","crn"],"Der Himmel ist blau.","The sky is blue."],
      ["Moj auto je ___.","crn",["crna","crno"],"Mein Auto ist schwarz.","My car is black."]
    ]
  },
  {
    id: "a1-6", icon: "🍞", title: "Hrana i piće", de: "Essen & Trinken", en: "Food & drinks",
    tip: "<b>Akkusativ (wen/was?):</b> Weibliche Wörter auf -a bekommen <b>-u</b>:<br>voda → <i>Pijem vod<b>u</b>.</i> · jabuka → <i>Jedem jabuk<b>u</b>.</i><br>Männliche Dinge bleiben gleich: <i>Jedem hleb.</i><br><b>Volim</b> = ich mag / liebe · <b>Hoću</b> = ich will / möchte",
    words: [
      ["hleb","Brot","bread"],["voda","Wasser","water"],["mleko","Milch","milk"],["sok","Saft","juice"],
      ["sir","Käse","cheese"],["jaje","Ei","egg"],["meso","Fleisch","meat"],["jabuka","Apfel","apple"],
      ["čaj","Tee","tea"],["supa","Suppe","soup"],["ćevapi","Ćevapi (Hackfleischröllchen)","ćevapi (grilled minced meat)"],
      ["doručak","Frühstück","breakfast"],["ručak","Mittagessen","lunch"],["večera","Abendessen","dinner"],
      ["gladan","hungrig","hungry"],["volim","ich mag / liebe","I like / love"]
    ],
    sentences: [
      ["Volim ___.","vodu",["voda","vode"],"Ich mag Wasser.","I like water."],
      ["Hoću jednu ___, molim.","jabuku",["jabuka","hleb"],"Ich möchte einen Apfel, bitte.","I'd like an apple, please."],
      ["Za doručak jedem hleb i ___.","sir",["supa","gladan"],"Zum Frühstück esse ich Brot und Käse.","For breakfast I eat bread and cheese."],
      ["Gladan ___!","sam",["mleko","volim"],"Ich habe Hunger!","I'm hungry!"]
    ]
  },
  {
    id: "a1-7", icon: "🏫", title: "Škola", de: "Schule", en: "School",
    tip: "<b>Haben / nicht haben:</b><br>imam · imaš · ima · imamo · imate · imaju<br>Verneinung mit <b>ne-</b> zusammen: <b>nemam</b>, nemaš, nema …<br><i>Imam knjigu. – Nemam olovku.</i><br><b>Volim da + Verb:</b> <i>Volim da čitam.</i> = Ich lese gern.",
    words: [
      ["škola","Schule","school"],["učitelj","Lehrer","teacher (m)"],["učiteljica","Lehrerin","teacher (f)"],["knjiga","Buch","book"],
      ["sveska","Heft","notebook"],["olovka","Stift","pencil"],["torba","Tasche","bag"],["klupa","Schulbank","school desk"],
      ["stolica","Stuhl","chair"],["tabla","Tafel","board"],["čas","Unterrichtsstunde","lesson / class"],
      ["domaći zadatak","Hausaufgabe","homework"],["učiti","lernen","to learn"],["pisati","schreiben","to write"],["čitati","lesen","to read"]
    ],
    sentences: [
      ["U torbi imam knjigu i ___.","svesku",["sveska","klupa"],"In der Tasche habe ich ein Buch und ein Heft.","In my bag I have a book and a notebook."],
      ["Nemam ___.","olovku",["olovka","čitati"],"Ich habe keinen Stift.","I don't have a pencil."],
      ["Učiteljica piše na ___.","tabli",["tabla","torba"],"Die Lehrerin schreibt an die Tafel.","The teacher writes on the board."],
      ["Volim da ___ knjige.","čitam",["čitati","sveska"],"Ich lese gern Bücher.","I like reading books."]
    ]
  }]
},
{
  id: "A2", title: "Grundlagen", sub: "Alltag meistern", color: "#0C4076", icon: "🌿",
  lessons: [
  {
    id: "a2-1", icon: "📅", title: "Dani i meseci", de: "Tage & Monate", en: "Days & months",
    tip: "Wochentage und Monate schreibt man <b>klein</b>.<br><b>Am Montag</b> = <i>u ponedeljak</i>, am Samstag = <i>u subotu</i> (u + Akkusativ).<br><b>Im Januar</b> = <i>u januaru</i> (u + Lokativ).<br>⚠️ <b>nedelja</b> heißt Sonntag <u>und</u> Woche!",
    words: [
      ["ponedeljak","Montag","Monday"],["utorak","Dienstag","Tuesday"],["sreda","Mittwoch","Wednesday"],["četvrtak","Donnerstag","Thursday"],
      ["petak","Freitag","Friday"],["subota","Samstag","Saturday"],["nedelja","Sonntag","Sunday"],["danas","heute","today"],
      ["sutra","morgen","tomorrow"],["juče","gestern","yesterday"],["vikend","Wochenende","weekend"],["mesec","Monat","month"],
      ["januar","Januar","January"],["avgust","August","August"]
    ],
    sentences: [
      ["Danas je ___.","subota",["subotu","sutra"],"Heute ist Samstag.","Today is Saturday."],
      ["U ___ idem u školu.","ponedeljak",["ponedeljka","juče"],"Am Montag gehe ich in die Schule.","On Monday I go to school."],
      ["Luka ima rođendan u ___.","januaru",["januar","petak"],"Luka hat im Januar Geburtstag.","Luka's birthday is in January."],
      ["Sava ima rođendan u ___.","avgustu",["avgust","sreda"],"Sava hat im August Geburtstag.","Sava's birthday is in August."],
      ["Sutra je ___.","nedelja",["nedelju","juče"],"Morgen ist Sonntag.","Tomorrow is Sunday."]
    ]
  },
  {
    id: "a2-2", icon: "🌦️", title: "Vreme", de: "Wetter & Jahreszeiten", en: "Weather & seasons",
    tip: "Beim Wetter gibt es kein „es“: <i>Hladno je.</i> = Es ist kalt. <i>Pada kiša.</i> = Es regnet (wörtl. „Regen fällt“).<br><b>Jahreszeiten:</b> zimi (im Winter) · leti (im Sommer) · u proleće · na jesen<br>⚠️ <b>vreme</b> = Wetter <u>und</u> Zeit.",
    words: [
      ["vreme","Wetter / Zeit","weather / time"],["sunce","Sonne","sun"],["kiša","Regen","rain"],["sneg","Schnee","snow"],
      ["vetar","Wind","wind"],["oblak","Wolke","cloud"],["hladno","kalt","cold"],["toplo","warm","warm"],
      ["vruće","heiß","hot"],["proleće","Frühling","spring"],["leto","Sommer","summer"],["jesen","Herbst","autumn"],
      ["zima","Winter","winter"],["pada kiša","es regnet","it's raining"]
    ],
    sentences: [
      ["Danas pada ___.","kiša",["kišu","sunce"],"Heute regnet es.","It's raining today."],
      ["Zimi je ___.","hladno",["hladan","vruće"],"Im Winter ist es kalt.","In winter it's cold."],
      ["Leti je ___.","vruće",["vruća","sneg"],"Im Sommer ist es heiß.","In summer it's hot."],
      ["Kakvo je ___ danas?","vreme",["vremena","oblak"],"Wie ist das Wetter heute?","What's the weather like today?"]
    ]
  },
  {
    id: "a2-3", icon: "🏙️", title: "Grad", de: "In der Stadt", en: "In the city",
    tip: "<b>Wo?</b> → u + Lokativ: <i>u gradu, u školi, u crkvi</i><br><b>Wohin?</b> → u + Akkusativ: <i>u grad, u školu, u crkvu</i><br><b>Womit?</b> → Instrumental: <i>autobusom, vozom</i> (mit dem Bus/Zug)<br><b>Bis zu</b> → do + Genitiv: <i>do stanice</i>",
    words: [
      ["grad","Stadt","city"],["ulica","Straße","street"],["prodavnica","Laden","shop"],["bolnica","Krankenhaus","hospital"],
      ["apoteka","Apotheke","pharmacy"],["autobus","Bus","bus"],["voz","Zug","train"],["stanica","Haltestelle / Bahnhof","stop / station"],
      ["levo","links","left"],["desno","rechts","right"],["pravo","geradeaus","straight on"],["most","Brücke","bridge"],
      ["crkva","Kirche","church"],["trg","Platz","square"],["pekara","Bäckerei","bakery"]
    ],
    sentences: [
      ["Gde je ___?","apoteka",["apoteku","levo"],"Wo ist die Apotheke?","Where is the pharmacy?"],
      ["Idem u ___.","grad",["gradu","desno"],"Ich gehe in die Stadt.","I'm going into town."],
      ["Živim u ___.","gradu",["grad","pravo"],"Ich wohne in der Stadt.","I live in the city."],
      ["Skrenite ___, pa idite pravo.","levo",["ulica","most"],"Biegen Sie links ab, dann geradeaus.","Turn left, then go straight on."],
      ["Idem autobusom do ___.","stanice",["stanica","crkva"],"Ich fahre mit dem Bus bis zum Bahnhof.","I take the bus to the station."]
    ]
  },
  {
    id: "a2-4", icon: "🩺", title: "Telo i zdravlje", de: "Körper & Gesundheit", en: "Body & health",
    tip: "<b>Schmerzen:</b> <i>Boli me glava.</i> = Mir tut der Kopf weh. Mehrere: <i>Bole me noge.</i><br><b>Unregelmäßige Mehrzahl:</b> oko → <b>oči</b> · uvo → <b>uši</b> · čovek → <b>ljudi</b><br><b>Zum Arzt</b> = kod lekara (kod + Genitiv).",
    words: [
      ["glava","Kopf","head"],["ruka","Hand / Arm","hand / arm"],["noga","Bein / Fuß","leg / foot"],["oko","Auge","eye"],
      ["oči","Augen","eyes"],["uvo","Ohr","ear"],["nos","Nase","nose"],["usta","Mund","mouth"],
      ["zub","Zahn","tooth"],["stomak","Bauch","stomach"],["leđa","Rücken","back"],["lekar","Arzt","doctor"],
      ["bolestan","krank","ill / sick"],["zdrav","gesund","healthy"],["boli me","es tut mir weh","it hurts"]
    ],
    sentences: [
      ["Boli me ___.","glava",["glavu","lekar"],"Mir tut der Kopf weh.","My head hurts."],
      ["Bolestan sam, idem kod ___.","lekara",["lekar","zdrav"],"Ich bin krank, ich gehe zum Arzt.","I'm ill, I'm going to the doctor."],
      ["Imam plave ___.","oči",["oko","nos"],"Ich habe blaue Augen.","I have blue eyes."],
      ["Peremo ___ dva puta dnevno.","zube",["zub","stomak"],"Wir putzen zweimal täglich die Zähne.","We brush our teeth twice a day."]
    ]
  },
  {
    id: "a2-5", icon: "🏀", title: "Sport", de: "Sport & Freizeit", en: "Sport & free time",
    tip: "<b>Präsens der a-Verben</b> (igrati = spielen):<br>igr<b>am</b> · igr<b>aš</b> · igr<b>a</b> · igr<b>amo</b> · igr<b>ate</b> · igr<b>aju</b><br>Sportarten im Akkusativ: <i>Igram fudbal. Igram košarku.</i>",
    words: [
      ["fudbal","Fußball","football"],["košarka","Basketball","basketball"],["igrati","spielen","to play"],["plivati","schwimmen","to swim"],
      ["trčati","laufen / rennen","to run"],["utakmica","Spiel / Match","match / game"],["tim","Mannschaft","team"],["pobediti","gewinnen","to win"],
      ["izgubiti","verlieren","to lose"],["lopta","Ball","ball"],["igrica","Videospiel","video game"],["trening","Training","training"],
      ["gol","Tor","goal"],["navijač","Fan","fan / supporter"]
    ],
    sentences: [
      ["Ja ___ košarku.","igram",["igrati","igraju"],"Ich spiele Basketball.","I play basketball."],
      ["Oni ___ fudbal svaki dan.","igraju",["igram","igraš"],"Sie spielen jeden Tag Fußball.","They play football every day."],
      ["Jokić igra ___.","košarku",["košarka","lopta"],"Jokić spielt Basketball.","Jokić plays basketball."],
      ["Naš tim je ___!","pobedio",["pobediti","lopta"],"Unsere Mannschaft hat gewonnen!","Our team won!"],
      ["Idem na ___ u šest.","trening",["treningu","gol"],"Ich gehe um sechs zum Training.","I'm going to training at six."]
    ]
  },
  {
    id: "a2-6", icon: "🛍️", title: "Kupovina", de: "Kleidung & Einkaufen", en: "Clothes & shopping",
    tip: "<b>Wie viel kostet …?</b><br>eins: <i>Koliko <b>košta</b> majica?</i> · mehrere: <i>Koliko <b>koštaju</b> patike?</i><br>pantalone, cipele, patike sind immer Mehrzahl.<br><b>Hoću da + Präsens:</b> <i>Hoću da kupim jaknu.</i>",
    words: [
      ["majica","T-Shirt","T-shirt"],["pantalone","Hose","trousers"],["cipele","Schuhe","shoes"],["patike","Turnschuhe","trainers / sneakers"],
      ["jakna","Jacke","jacket"],["kapa","Mütze","cap / hat"],["haljina","Kleid","dress"],["koliko košta?","was kostet …?","how much is …?"],
      ["skupo","teuer","expensive"],["jeftino","billig","cheap"],["novac","Geld","money"],["kupiti","kaufen","to buy"],
      ["prodavac","Verkäufer","shop assistant"],["veličina","Größe","size"]
    ],
    sentences: [
      ["Koliko ___ ova majica?","košta",["koštaju","kupiti"],"Wie viel kostet dieses T-Shirt?","How much is this T-shirt?"],
      ["Koliko ___ ove patike?","koštaju",["košta","skupo"],"Wie viel kosten diese Turnschuhe?","How much are these trainers?"],
      ["To je previše ___!","skupo",["skup","novac"],"Das ist zu teuer!","That's too expensive!"],
      ["Hoću da kupim novu ___.","jaknu",["jakna","cipele"],"Ich will eine neue Jacke kaufen.","I want to buy a new jacket."]
    ]
  }]
},
{
  id: "B1", title: "Mittelstufe", sub: "Erzählen & planen", color: "#7A4FB5", icon: "🌳",
  lessons: [
  {
    id: "b1-1", icon: "✈️", title: "Putovanje", de: "Reisen (Perfekt)", en: "Travel (past tense)",
    tip: "<b>Vergangenheit (Perfekt)</b> = biti + Partizip:<br>männlich <b>-o</b>: <i>bio sam, igrao sam, video sam</i><br>weiblich <b>-la</b>: <i>bila sam, igrala sam</i><br>Mehrzahl <b>-li</b>: <i>bili smo, putovali smo</i><br>⚠️ ići → <b>išao / išla</b>",
    words: [
      ["putovati","reisen","to travel"],["putovanje","Reise","journey / trip"],["more","Meer","sea"],["planina","Berg / Gebirge","mountain"],
      ["letovanje","Sommerurlaub","summer holiday"],["avion","Flugzeug","plane"],["pasoš","Reisepass","passport"],["kofer","Koffer","suitcase"],
      ["plaža","Strand","beach"],["granica","Grenze","border"],["karta","Fahrkarte","ticket"],["obići","besichtigen","to visit / tour"],
      ["bio sam","ich war","I was"],["išao sam","ich bin gegangen / gefahren","I went"],["video sam","ich habe gesehen","I saw"]
    ],
    sentences: [
      ["Prošlog leta ___ sam na moru.","bio",["biti","budem"],"Letzten Sommer war ich am Meer.","Last summer I was at the seaside."],
      ["Mi smo ___ avionom.","putovali",["putovao","putovati"],"Wir sind mit dem Flugzeug gereist.","We travelled by plane."],
      ["Sava je ___ planine.","video",["videla","videti"],"Sava hat die Berge gesehen.","Sava saw the mountains."],
      ["Na granici su tražili ___.","pasoš",["plaža","kofer"],"An der Grenze wollten sie den Pass sehen.","At the border they asked for the passport."],
      ["Mama je ___ u Beograd.","išla",["išao","ići"],"Mama ist nach Belgrad gefahren.","Mom went to Belgrade."]
    ]
  },
  {
    id: "b1-2", icon: "🚀", title: "Budućnost", de: "Zukunft (Futur)", en: "Future tense",
    tip: "<b>Futur</b> = ću · ćeš · će · ćemo · ćete · će + Infinitiv<br><i>Ja ću igrati.</i> – Ohne Pronomen verschmilzt es: <i><b>Igraću.</b> Učićeš.</i><br>Verben auf -ći: <i>Ići ću.</i><br><b>Želim da postanem …</b> = Ich möchte … werden.",
    words: [
      ["budućnost","Zukunft","future"],["plan","Plan","plan"],["želeti","wünschen","to wish / want"],["nadati se","hoffen","to hope"],
      ["postati","werden","to become"],["posao","Arbeit / Job","job"],["inženjer","Ingenieur","engineer"],["programer","Programmierer","programmer"],
      ["uspeh","Erfolg","success"],["studirati","studieren","to study (at uni)"],["sanjati","träumen","to dream"],["ću","ich werde","I will"],
      ["jednog dana","eines Tages","one day"]
    ],
    sentences: [
      ["Sutra ___ igrati košarku.","ću",["ćemo","ćete"],"Morgen werde ich Basketball spielen.","Tomorrow I will play basketball."],
      ["Šta ___ biti kad porasteš?","ćeš",["ću","ćemo"],"Was wirst du werden, wenn du groß bist?","What will you be when you grow up?"],
      ["Želim da ___ programer.","postanem",["postati","posao"],"Ich möchte Programmierer werden.","I want to become a programmer."],
      ["Nadam ___ da ćemo pobediti.","se",["sam","će"],"Ich hoffe, dass wir gewinnen.","I hope we will win."]
    ]
  },
  {
    id: "b1-3", icon: "😊", title: "Osećanja", de: "Gefühle", en: "Feelings",
    tip: "Adjektive richten sich nach der Person:<br><i>Luka je srećan.</i> · <i>Mama je srećn<b>a</b>.</i><br><b>Osećam se dobro / loše.</b> = Ich fühle mich gut / schlecht.<br><b>Dosadno mi je.</b> = Mir ist langweilig (wörtl. „mir ist es langweilig“).",
    words: [
      ["srećan","glücklich","happy"],["tužan","traurig","sad"],["ljut","wütend","angry"],["umoran","müde","tired"],
      ["uplašen","verängstigt","scared"],["ponosan","stolz","proud"],["zabrinut","besorgt","worried"],["iznenađen","überrascht","surprised"],
      ["nervozan","nervös","nervous"],["dosadno mi je","mir ist langweilig","I'm bored"],["osećati se","sich fühlen","to feel"],
      ["smejati se","lachen","to laugh"],["plakati","weinen","to cry"]
    ],
    sentences: [
      ["Danas sam veoma ___ jer smo pobedili.","srećan",["tužan","umoran"],"Heute bin ich sehr glücklich, weil wir gewonnen haben.","Today I'm very happy because we won."],
      ["Tata je ___ na nas.","ponosan",["ponosna","plakati"],"Papa ist stolz auf uns.","Dad is proud of us."],
      ["Mama je ___ jer kasnimo.","zabrinuta",["zabrinut","srećan"],"Mama ist besorgt, weil wir zu spät sind.","Mom is worried because we're late."],
      ["Ovaj film je ___.","dosadan",["dosadno","smejati se"],"Dieser Film ist langweilig.","This film is boring."]
    ]
  },
  {
    id: "b1-4", icon: "🦅", title: "Priroda", de: "Natur & Tiere", en: "Nature & animals",
    tip: "<b>Mehrzahl:</b> pas → psi · mačka → mačke · konj → konji<br><b>Nach 2, 3, 4</b> kommt eine besondere Form: <i>dva psa, tri konja, četiri mačke</i><br>🦅 Im serbischen Wappen: der weiße <b>dvoglavi orao</b> (Doppeladler).",
    words: [
      ["priroda","Natur","nature"],["šuma","Wald","forest"],["reka","Fluss","river"],["jezero","See","lake"],
      ["drvo","Baum","tree"],["cvet","Blume","flower"],["pas","Hund","dog"],["mačka","Katze","cat"],
      ["konj","Pferd","horse"],["krava","Kuh","cow"],["ptica","Vogel","bird"],["medved","Bär","bear"],
      ["vuk","Wolf","wolf"],["lisica","Fuchs","fox"],["orao","Adler","eagle"]
    ],
    sentences: [
      ["U šumi živi ___.","medved",["medveda","reka"],"Im Wald lebt ein Bär.","A bear lives in the forest."],
      ["Dunav je velika ___.","reka",["jezero","šuma"],"Die Donau ist ein großer Fluss.","The Danube is a big river."],
      ["Na srpskom grbu je dvoglavi ___.","orao",["orla","vuk"],"Auf dem serbischen Wappen ist ein Doppeladler.","There is a double-headed eagle on the Serbian coat of arms."],
      ["Imamo dva ___.","psa",["pas","psi"],"Wir haben zwei Hunde.","We have two dogs."]
    ]
  },
  {
    id: "b1-5", icon: "📱", title: "Tehnologija", de: "Technik & Internet", en: "Technology",
    tip: "<b>Befehlsform (Imperativ):</b><br><i>pošalji!</i> (schick!) · <i>pogledaj!</i> (schau!) · <i>preuzmi!</i> (lade herunter!) · <i>probaj!</i> (probier!)<br>Mehrere Personen / höflich mit <b>-te</b>: <i>pošaljite, pogledajte</i>",
    words: [
      ["telefon","Handy / Telefon","phone"],["računar","Computer","computer"],["poruka","Nachricht","message"],["poslati","schicken","to send"],
      ["preuzeti","herunterladen","to download"],["lozinka","Passwort","password"],["mreža","Netz(werk)","network"],["ekran","Bildschirm","screen"],
      ["punjač","Ladegerät","charger"],["aplikacija","App","app"],["tastatura","Tastatur","keyboard"],["snimak","Aufnahme / Video","recording / video"],
      ["pretraga","Suche","search"]
    ],
    sentences: [
      ["Pošalji mi ___!","poruku",["poruka","ekran"],"Schick mir eine Nachricht!","Send me a message!"],
      ["Zaboravio sam ___.","lozinku",["lozinka","mreža"],"Ich habe das Passwort vergessen.","I forgot the password."],
      ["Telefon mi je prazan, gde je ___?","punjač",["punjača","poruka"],"Mein Handy ist leer, wo ist das Ladegerät?","My phone is dead, where's the charger?"],
      ["___ aplikaciju i probaj!","Preuzmi",["Preuzeti","Lozinka"],"Lade die App herunter und probier sie aus!","Download the app and try it!"]
    ]
  },
  {
    id: "b1-6", icon: "🕯️", title: "Slava i proslave", de: "Feste & Slava", en: "Celebrations",
    tip: "<b>Dativ (wem?):</b> brat → brat<b>u</b> · sestra → sestr<b>i</b> · mama → mam<b>i</b><br><i>Dajem poklon bratu.</i> = Ich gebe meinem Bruder ein Geschenk.<br><b>Glückwünsche:</b> Srećan rođendan! · Srećna slava! · Srećna Nova godina!",
    words: [
      ["slava","Slava (Familienfest)","slava (family saint's day)"],["gost","Gast","guest"],["domaćin","Gastgeber","host"],["poklon","Geschenk","present"],
      ["čestitati","gratulieren","to congratulate"],["proslaviti","feiern","to celebrate"],["pozvati","einladen","to invite"],["prijatelj","Freund","friend"],
      ["sarma","Sarma (Kohlrouladen)","sarma (cabbage rolls)"],["pasulj","Bohneneintopf","bean stew"],["gibanica","Gibanica (Käsestrudel)","gibanica (cheese pie)"],
      ["kajmak","Kajmak (Rahmkäse)","kajmak (clotted cream)"],["sveća","Kerze","candle"],["Živeli!","Prost!","Cheers!"]
    ],
    sentences: [
      ["Dajem poklon ___.","bratu",["brat","brata"],"Ich gebe meinem Bruder ein Geschenk.","I'm giving my brother a present."],
      ["Za slavu dolaze ___.","gosti",["gost","gostima"],"Zur Slava kommen Gäste.","Guests come for the slava."],
      ["___ slava!","Srećna",["Srećan","Srećno"],"Frohe Slava!","Happy slava!"],
      ["Pozvali smo ___ na rođendan.","prijatelje",["prijatelji","sarma"],"Wir haben Freunde zum Geburtstag eingeladen.","We invited friends to the birthday party."],
      ["Baka pravi ___ za Božić.","sarmu",["sarma","gost"],"Oma macht Sarma zu Weihnachten.","Grandma makes sarma for Christmas."]
    ]
  }]
},
{
  id: "B2", title: "Fortgeschritten", sub: "Diskutieren wie ein Profi", color: "#B8860B", icon: "🦅",
  lessons: [
  {
    id: "b2-1", icon: "💬", title: "Mišljenje", de: "Meinung & Diskussion", en: "Opinions",
    tip: "<b>Verbindungswörter:</b> zato što (weil) · iako (obwohl) · međutim (jedoch) · ipak (trotzdem) · dakle (also)<br><b>Mislim da …</b> = Ich denke, dass …<br>Merke: Kleine Wörter wie <i>sam, se, mi, je</i> stehen fast immer an <b>2. Stelle</b> im Satz.",
    words: [
      ["mislim da","ich denke, dass","I think that"],["slažem se","ich stimme zu","I agree"],["ne slažem se","ich stimme nicht zu","I disagree"],
      ["po mom mišljenju","meiner Meinung nach","in my opinion"],["međutim","jedoch","however"],["zato što","weil","because"],["iako","obwohl","although"],
      ["dakle","also","so / therefore"],["ipak","trotzdem","still / nevertheless"],["razlog","Grund","reason"],["dokaz","Beweis","proof"],
      ["tvrditi","behaupten","to claim"],["pre svega","vor allem","above all"]
    ],
    sentences: [
      ["___ se s tobom, u pravu si.","Slažem",["Slaže","Mislim"],"Ich stimme dir zu, du hast recht.","I agree with you, you're right."],
      ["Učim srpski ___ je moj tata Srbin.","zato što",["iako","međutim"],"Ich lerne Serbisch, weil mein Papa Serbe ist.","I'm learning Serbian because my dad is Serbian."],
      ["___ je kasno, još učimo.","Iako",["Zato što","Dakle"],"Obwohl es spät ist, lernen wir noch.","Although it's late, we're still studying."],
      ["Pada kiša, ali se utakmica ___ igra.","ipak",["zato što","iako"],"Es regnet, aber das Spiel wird trotzdem gespielt.","It's raining, but the match is still being played."]
    ]
  },
  {
    id: "b2-2", icon: "🤔", title: "Kad bih…", de: "Konditional", en: "Conditional",
    tip: "<b>Konditional</b> (würde): bih · bi · bi · bismo · biste · bi + Partizip<br><i>Voleo bih …</i> (Ich hätte gern …) · <i>Išli bismo …</i> (Wir würden gehen …)<br><b>Wenn-Sätze:</b> <i>Kad bih imao vremena, učio bih više.</i>",
    words: [
      ["bih","ich würde","I would"],["voleo bih","ich hätte gern","I would like"],["mogao bih","ich könnte","I could"],
      ["trebalo bi","man sollte","one should"],["kad bih","wenn ich … würde","if I were to"],["želja","Wunsch","wish"],["možda","vielleicht","maybe"],
      ["verovatno","wahrscheinlich","probably"],["svakako","auf jeden Fall","definitely"],["savet","Rat(schlag)","advice"],["odluka","Entscheidung","decision"],
      ["mogućnost","Möglichkeit","possibility"]
    ],
    sentences: [
      ["Kad ___ imao više vremena, učio bih više.","bih",["bi","bismo"],"Wenn ich mehr Zeit hätte, würde ich mehr lernen.","If I had more time, I would study more."],
      ["Mi ___ voleli da posetimo Beograd.","bismo",["bih","biste"],"Wir würden gern Belgrad besuchen.","We would like to visit Belgrade."],
      ["___ bi da učiš svaki dan.","Trebalo",["Treba","Odluka"],"Du solltest jeden Tag lernen.","You should study every day."],
      ["___ ćemo leti ići u Srbiju.","Verovatno",["Savet","Želja"],"Wahrscheinlich fahren wir im Sommer nach Serbien.","We'll probably go to Serbia in the summer."]
    ]
  },
  {
    id: "b2-3", icon: "🎓", title: "Društvo", de: "Gesellschaft & Bildung", en: "Society & education",
    tip: "<b>Abstrakte Wörter erkennen:</b><br>• <b>-ost</b> → weiblich: odgovorn<b>ost</b>, jednak<b>ost</b>, mogućn<b>ost</b><br>• <b>-nje</b> → sächlich: zna<b>nje</b>, obrazova<b>nje</b>, istraživa<b>nje</b><br><i>Velika odgovornost. Dobro obrazovanje.</i>",
    words: [
      ["društvo","Gesellschaft","society"],["obrazovanje","Bildung","education"],["fakultet","Fakultät / Uni","faculty / university"],["ispit","Prüfung","exam"],
      ["diploma","Abschluss / Diplom","diploma / degree"],["znanje","Wissen","knowledge"],["nauka","Wissenschaft","science"],["istraživanje","Forschung","research"],
      ["odgovornost","Verantwortung","responsibility"],["sloboda","Freiheit","freedom"],["zakon","Gesetz","law"],["jednakost","Gleichheit","equality"],
      ["zajednica","Gemeinschaft","community"],["vlada","Regierung","government"],["građanin","Bürger","citizen"]
    ],
    sentences: [
      ["Sutra imam težak ___.","ispit",["ispita","sloboda"],"Morgen habe ich eine schwere Prüfung.","Tomorrow I have a difficult exam."],
      ["___ je moć.","Znanje",["Znanja","Zakon"],"Wissen ist Macht.","Knowledge is power."],
      ["Svi građani su jednaki pred ___.","zakonom",["zakon","vlada"],"Alle Bürger sind vor dem Gesetz gleich.","All citizens are equal before the law."],
      ["Upisao je ___ u Beogradu.","fakultet",["fakultetu","nauka"],"Er hat sich an der Uni in Belgrad eingeschrieben.","He enrolled at university in Belgrade."]
    ]
  },
  {
    id: "b2-4", icon: "📰", title: "Mediji i kultura", de: "Medien & Kultur", en: "Media & culture",
    tip: "<b>novine</b> (Zeitung) ist immer Mehrzahl: <i>Novine su objavile članak.</i><br>Perfekt Mehrzahl weiblich endet auf <b>-le</b>, männlich auf <b>-li</b>.<br>📚 Ivo Andrić bekam 1961 den Literaturnobelpreis.",
    words: [
      ["vesti","Nachrichten","news"],["novine","Zeitung","newspaper"],["članak","Artikel","article"],["emisija","Sendung","TV / radio show"],
      ["pisac","Schriftsteller","writer"],["pesnik","Dichter","poet"],["roman","Roman","novel"],["pozorište","Theater","theatre"],
      ["izložba","Ausstellung","exhibition"],["umetnost","Kunst","art"],["kritika","Kritik","criticism / review"],["objaviti","veröffentlichen","to publish"],
      ["književnost","Literatur","literature"],["čitalac","Leser","reader"]
    ],
    sentences: [
      ["Ivo Andrić je dobio Nobelovu nagradu za ___.","književnost",["pozorište","vesti"],"Ivo Andrić bekam den Nobelpreis für Literatur.","Ivo Andrić won the Nobel Prize in Literature."],
      ["Gledamo ___ na televiziji.","vesti",["vest","pisac"],"Wir schauen die Nachrichten im Fernsehen.","We watch the news on TV."],
      ["Novine su ___ članak o Jokiću.","objavile",["objavio","objaviti"],"Die Zeitung hat einen Artikel über Jokić veröffentlicht.","The newspaper published an article about Jokić."],
      ["Idemo u ___ večeras.","pozorište",["pozorištu","roman"],"Wir gehen heute Abend ins Theater.","We're going to the theatre tonight."]
    ]
  },
  {
    id: "b2-5", icon: "🪓", title: "Izrazi", de: "Redewendungen", en: "Idioms",
    tip: "Redewendungen kann man nicht Wort für Wort übersetzen!<br><i>Pala mi je sekira u med</i> heißt wörtlich „Mir ist die Axt in den Honig gefallen“ – gemeint ist: <b>Da hab ich Glück gehabt!</b><br>Mit diesen Sätzen klingst du wie ein echter Muttersprachler. 😎",
    words: [
      ["pala mi je sekira u med","Glück gehabt!","I struck lucky"],["kao od šale","kinderleicht","easy as pie"],
      ["ići nekome na živce","jdm. auf die Nerven gehen","to get on someone's nerves"],["biti na sedmom nebu","im siebten Himmel sein","to be on cloud nine"],
      ["praviti se lud","sich dumm stellen","to play dumb"],["ni luk jeo, ni luk mirisao","mit nichts etwas zu tun haben","to be completely innocent"],
      ["bacati pare kroz prozor","Geld zum Fenster rauswerfen","to throw money away"],["imati putera na glavi","Dreck am Stecken haben","to have a guilty conscience"],
      ["gledati kroz prste","ein Auge zudrücken","to turn a blind eye"],["kad na vrbi rodi grožđe","am Sankt-Nimmerleins-Tag","when pigs fly"],
      ["uzeti zdravo za gotovo","als selbstverständlich ansehen","to take for granted"],["trla baba lan da joj prođe dan","Zeit totschlagen","to kill time"]
    ],
    sentences: [
      ["Pala mi je sekira u ___!","med",["mleko","vodu"],"Da hab ich Glück gehabt!","I struck lucky!"],
      ["Ovaj zadatak je kao od ___.","šale",["šala","meda"],"Diese Aufgabe ist kinderleicht.","This task is easy as pie."],
      ["Ne bacaj pare kroz ___!","prozor",["vrata","glavu"],"Wirf das Geld nicht zum Fenster raus!","Don't throw your money away!"],
      ["Ne idi mi na ___!","živce",["živci","nebo"],"Geh mir nicht auf die Nerven!","Don't get on my nerves!"]
    ]
  },
  {
    id: "b2-6", icon: "🌍", title: "Životna sredina", de: "Umwelt & Energie", en: "Environment",
    tip: "<b>Passiv mit „se“:</b><br><i>Plastika se reciklira.</i> = Plastik wird recycelt.<br><i>Struja se štedi.</i> = Strom wird gespart.<br><b>Moramo da + Präsens:</b> <i>Moramo da zaštitimo prirodu.</i>",
    words: [
      ["životna sredina","Umwelt","environment"],["zagađenje","Verschmutzung","pollution"],["klima","Klima","climate"],["energija","Energie","energy"],
      ["obnovljiv","erneuerbar","renewable"],["otpad","Müll / Abfall","waste"],["reciklirati","recyceln","to recycle"],["zaštititi","schützen","to protect"],
      ["posledica","Folge","consequence"],["uzrok","Ursache","cause"],["rešenje","Lösung","solution"],["vazduh","Luft","air"],
      ["štedeti","sparen","to save"],["solarni panel","Solarmodul","solar panel"]
    ],
    sentences: [
      ["Moramo da ___ prirodu.","zaštitimo",["zaštititi","otpad"],"Wir müssen die Natur schützen.","We must protect nature."],
      ["Plastika se ___.","reciklira",["reciklirati","klima"],"Plastik wird recycelt.","Plastic is recycled."],
      ["Zagađenje ___ je veliki problem.","vazduha",["vazduh","rešenje"],"Luftverschmutzung ist ein großes Problem.","Air pollution is a big problem."],
      ["Na krovu imamo solarne ___.","panele",["panel","energija"],"Auf dem Dach haben wir Solarmodule.","We have solar panels on the roof."]
    ]
  }]
}];

/* ---------- Kyrillisch-Kurs: 5 Gruppen, Schritt für Schritt ---------- */
const CYR_GROUPS = [
  { id: "k1", title: "Alte Bekannte", info: "Diese 7 Buchstaben sehen aus wie bei uns und klingen auch so. Leichter Start! 😎",
    letters: [["А","а","a"],["Е","е","e"],["О","о","o"],["К","к","k"],["М","м","m"],["Т","т","t"],["Ј","ј","j"]],
    words: ["mama","tata","oko","mak","tako","moja","jak"] },
  { id: "k2", title: "Falsche Freunde", info: "Achtung, Falle! Diese Buchstaben kennst du – aber sie klingen anders: <b>В</b> = v, <b>Н</b> = n, <b>Р</b> = r, <b>С</b> = s, <b>Х</b> = h, <b>У</b> = u.",
    letters: [["В","в","v"],["Н","н","n"],["Р","р","r"],["С","с","s"],["Х","х","h"],["У","у","u"]],
    words: ["nos","sok","ruka","hor","san","sestra","uvo","metro","nova"] },
  { id: "k3", title: "Neue Zeichen", info: "Jetzt kommen neue Formen: <b>Б</b> = b, <b>Г</b> = g, <b>Д</b> = d, <b>З</b> = z, <b>И</b> = i, <b>Л</b> = l, <b>П</b> = p.",
    letters: [["Б","б","b"],["Г","г","g"],["Д","д","d"],["З","з","z"],["И","и","i"],["Л","л","l"],["П","п","p"]],
    words: ["voda","hleb","zima","lopta","pas","dan","grad","brat","baka","Beograd"] },
  { id: "k4", title: "Zisch-Laute", info: "Ein Zeichen = ein Laut: <b>Ф</b> = f, <b>Ц</b> = c (ts), <b>Ч</b> = č, <b>Ћ</b> = ć, <b>Ш</b> = š, <b>Ж</b> = ž.",
    letters: [["Ф","ф","f"],["Ц","ц","c"],["Ч","ч","č"],["Ћ","ћ","ć"],["Ш","ш","š"],["Ж","ж","ž"]],
    words: ["čaj","šuma","žaba","kuća","cvet","kafa","ćerka","fudbal","škola"] },
  { id: "k5", title: "Die Besonderen", info: "Die Superkraft der Kyrilliza: Was in Latein zwei Buchstaben braucht, ist hier nur einer! <b>Ђ</b> = đ, <b>Џ</b> = dž, <b>Љ</b> = lj, <b>Њ</b> = nj.",
    letters: [["Ђ","ђ","đ"],["Џ","џ","dž"],["Љ","љ","lj"],["Њ","њ","nj"]],
    words: ["ljubav","džem","đak","konj","prijatelj","Đorđe","džep","njiva","Srbija"] }
];

/* ---------- Sprichwörter (Poslovice) ---------- */
const PROVERBS = [
  ["Ko rano rani, dve sreće grabi.","Wer früh aufsteht, schnappt sich zwei Glücke. (≈ Morgenstund hat Gold im Mund)","The early bird catches the worm."],
  ["Bez muke nema nauke.","Ohne Mühe kein Wissen. (≈ Ohne Fleiß kein Preis)","No pain, no gain."],
  ["Ko drugome jamu kopa, sam u nju pada.","Wer anderen eine Grube gräbt, fällt selbst hinein.","He who digs a pit for others falls into it himself."],
  ["Tiha voda breg roni.","Stilles Wasser untergräbt das Ufer. (≈ Stille Wasser sind tief)","Still waters run deep."],
  ["Bolje vrabac u ruci nego golub na grani.","Besser der Spatz in der Hand als die Taube auf dem Ast.","A bird in the hand is worth two in the bush."],
  ["Nema dima bez vatre.","Kein Rauch ohne Feuer.","There's no smoke without fire."],
  ["Ko se poslednji smeje, najslađe se smeje.","Wer zuletzt lacht, lacht am süßesten.","He who laughs last laughs best."],
  ["Sit gladnom ne veruje.","Der Satte glaubt dem Hungrigen nicht.","The well-fed don't understand the hungry."],
  ["Daleko od očiju, daleko od srca.","Aus den Augen, aus dem Sinn.","Out of sight, out of mind."],
  ["Svaka ptica svome jatu leti.","Jeder Vogel fliegt zu seinem Schwarm. (≈ Gleich und Gleich gesellt sich gern)","Birds of a feather flock together."],
  ["Ko pita, ne skita.","Wer fragt, irrt nicht herum.","He who asks doesn't get lost."],
  ["Pametnom je i jedna reč dosta.","Dem Klugen genügt ein Wort.","A word to the wise is enough."]
];

/* ---------- Serbische Feiertage (fest, nach heutigem Kalender) ---------- */
const HOLIDAYS = [
  { m: 1, d: 6, name: "Badnji dan", de: "Heiligabend – der Badnjak (Eichenzweig) wird verbrannt" },
  { m: 1, d: 7, name: "Božić", de: "Orthodoxes Weihnachten – „Hristos se rodi!“" },
  { m: 1, d: 14, name: "Srpska Nova godina", de: "Serbisches (julianisches) Neujahr" },
  { m: 1, d: 27, name: "Savindan", de: "Tag des heiligen Sava – Schulfeiertag" },
  { m: 2, d: 15, name: "Sretenje", de: "Tag der Staatlichkeit Serbiens (Aufstand 1804)" },
  { m: 5, d: 6, name: "Đurđevdan", de: "Tag des heiligen Georg – häufige Slava" },
  { m: 6, d: 28, name: "Vidovdan", de: "Gedenktag der Kosovo-Schlacht 1389" },
  { m: 11, d: 8, name: "Mitrovdan", de: "Tag des heiligen Demetrios – häufige Slava" },
  { m: 11, d: 21, name: "Aranđelovdan", de: "Erzengel Michael – häufige Slava" },
  { m: 12, d: 19, name: "Nikoljdan", de: "Tag des heiligen Nikolaus – die häufigste Slava" }
];
