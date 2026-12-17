// City centres [longitude, latitude], bilingual city and present-day country.
const cities = {
 berlin:[13.405,52.52,"Berlin|برلین","Germany|آلمان"],
 bonn:[7.1,50.74,"Bonn|بن","Germany|آلمان"],
 paris:[2.35,48.86,"Paris|پاریس","France|فرانسه"],
 la:[-118.24,34.05,"Los Angeles|لس‌آنجلس","United States|آمریکا"],
 sf:[-122.46,37.68,"Colma|کولما","United States|آمریکا"],
 ny:[-74,40.71,"New York|نیویورک","United States|آمریکا"],
 cairo:[31.24,30.04,"Cairo|قاهره","Egypt|مصر"],
 geneva:[6.14,46.2,"Geneva|ژنو","Switzerland|سوئیس"],
 munich:[11.58,48.14,"Munich|مونیخ","Germany|آلمان"],
 bursa:[29.06,40.19,"Bursa|بورسا","Türkiye|ترکیه"],
 acre:[35.08,32.93,"Acre|عکا","Israel|اسرائیل"],
 mumbai:[72.84,18.96,"Mumbai|بمبئی","India|هند"],
 karbala:[44.02,32.61,"Karbala|کربلا","Iraq|عراق"],
 damascus:[36.31,33.51,"Damascus|دمشق","Syria|سوریه"]
}
const fields=["Literature|ادبیات","Arts|هنر","Public life|زندگی عمومی","Religion|دین"]
// Name, death year, field, role, burial city, died in, site, sources
const diplomats="Şehitlik Cemetery, Neukölln|گورستان دیپلمات‌ها، نوی‌کلن"
const friedrich="Zentralfriedhof Friedrichsfelde|گورستان مرکزی فریدریش‌فلده"
const euro="https://parsi.euronews.com/2019/04/27/history-of-iran-at-the-heart-of-the-cemetery-in-berlin"
const memorial="https://www.iranrights.org/memorial/story/"
const pere="Père Lachaise Cemetery|گورستان پرلاشز"
const mont="Montparnasse Cemetery|گورستان مونپارناس"
const viennaReport="https://www.institutkurde.org/publications/bulletins/pdf/speciaux/nsp_ghassemlou.pdf#page=122"
const people=[
 ["Bozorg Alavi|بزرگ علوی",1997,0,"Novelist, translator and author of Her Eyes|داستان‌نویس، مترجم و نویسندهٔ چشم‌هایش","berlin","Berlin|برلین","Friedhof Columbiadamm|گورستان کلمبیادام","alavi-bozorg","https://edoc.hu-berlin.de/server/api/core/bitstreams/1026ba5e-fc6d-41ea-a1d3-1431a559b151/content#page=6"],
 ["Abbas Maroufi|عباس معروفی",2022,0,"Publisher and author of Symphony of the Dead|ناشر و نویسندهٔ سمفونی مردگان","berlin","Berlin|برلین","Waldfriedhof Heerstraße|گورستان جنگلی هیرشتراسه","https://kayhan.london/1401/07/05/300206/","https://de.wikipedia.org/wiki/Abbas_Maroufi"],
 ["Fereydoun Farrokhzad|فریدون فرخزاد",1992,1,"Singer, poet and television presenter|خواننده، شاعر و مجری تلویزیون","bonn","Bonn|بن","Nordfriedhof|گورستان شمالی بن","https://www.iranrights.org/library/document/4100","https://ir.voanews.com/a/a-31-2007-09-12-voa24-62485307/603164.html","https://commons.wikimedia.org/wiki/File:Fereydoun_Farokhzads_Grab.jpg"],
 ["Mirza Fazl Ali Agha Mojtahed Tabrizi|میرزا فضل‌علی آقا مجتهد تبریزی",1921,2,"Scholar and representative of Tabriz in Iran’s first parliament|پژوهشگر و نمایندهٔ تبریز در نخستین مجلس شورای ملی","berlin","Berlin|برلین",diplomats,euro],
 ["Abbas Mirza Farmanfarmaian|عباس میرزا فرمانفرماییان",1935,2,"Salar Lashkar, justice minister and MP for Maragheh|سالار لشکر، وزیر عدلیه و نمایندهٔ مراغه","berlin","Berlin|برلین",diplomats,euro],
 ["Mirza Ali Mohammad Mahlooji|میرزا علی‌محمد محلوجی",1934,2,"Merchant and MP for Natanz and Kashan|بازرگان و نمایندهٔ نطنز و کاشان در مجلس نهم","berlin","Berlin|برلین",diplomats,euro],
 ["Nouri Dehkordi|نوری دهکردی",1992,2,"Nourallah Mohammadpour Dehkordi, interpreter killed in the Mykonos attack|نورالله محمدپور دهکردی، مترجم و از قربانیان ترور میکونوس","berlin","Berlin|برلین",friedrich,memorial+"-9540/nurollah-nuri-mohammad-pur-dehkordi","https://www.gedenktafeln-in-berlin.de/gedenktafeln/detail/mord-an-kurdischen-politikern/1356"],
 ["Ali Khavari|علی خاوری",2021,2,"First secretary of the Tudeh Party of Iran|دبیر اول حزب تودهٔ ایران","berlin","Berlin|برلین",friedrich,"https://www.sozialistenfriedhof.de/index.php?id=100","https://www.iran-archive.com/sites/default/files/2023-09/ketabe-bozorgdashte-ali-khavari-1400-zemestan.pdf#page=26"],
 ["Sadegh Sharafkandi|صادق شرفکندی",1992,2,"Secretary general of the Democratic Party of Iranian Kurdistan|دبیرکل حزب دموکرات کردستان ایران","paris","Berlin|برلین",pere,memorial+"-9542/mohammad-sadeq-said-sharafkandi"],
 ["Homayoun Ardalan|همایون اردلان",1992,2,"German representative of the Democratic Party of Iranian Kurdistan|نمایندهٔ حزب دموکرات کردستان ایران در آلمان","paris","Berlin|برلین",pere,memorial+"-9541/homayun-ardalan"],
 ["Fattah Abdoli|فتاح عبدلی",1992,2,"European representative of the Democratic Party of Iranian Kurdistan|نمایندهٔ حزب دموکرات کردستان ایران در اروپا","paris","Berlin|برلین",pere,memorial+"-9088/fattah-abdoli",memorial+"-9541/homayun-ardalan"],
 ["Shapour Bakhtiar|شاپور بختیار",1991,2,"Last prime minister of Iran under the monarchy|آخرین نخست‌وزیر ایران در دوران پادشاهی","paris","Suresnes, France|سورن، فرانسه",mont,memorial+"-8733/shapur-bakhtiar"],
 ["Soroush Katibeh|سروش کتیبه",1991,2,"Secretary to Shapour Bakhtiar|منشی شاپور بختیار","paris","Suresnes, France|سورن، فرانسه",mont,memorial+"28401/sorush-katibeh"],
 ["Abdorrahman Boroumand|عبدالرحمن برومند",1991,2,"Executive committee chair of the National Movement of Iranian Resistance|رئیس هیئت اجرایی نهضت مقاومت ملی ایران","paris","Paris|پاریس",mont,memorial+"-3822/abdorrahman-borumand-boroumand"],
 ["Abdul Rahman Ghassemlou|عبدالرحمن قاسملو",1989,2,"Secretary general of the Democratic Party of Iranian Kurdistan|دبیرکل حزب دموکرات کردستان ایران","paris","Vienna|وین",pere,viennaReport],
 ["Abdullah Ghaderi Azar|عبدالله قادری آذر",1989,2,"European representative of the Democratic Party of Iranian Kurdistan|نمایندهٔ حزب دموکرات کردستان ایران در اروپا","paris","Vienna|وین",pere,viennaReport],
 ["Sadeq Hedayat|صادق هدایت",1951,0,"Novelist and author of The Blind Owl|نویسندهٔ رمان بوف کور","paris","Paris|پاریس","Père Lachaise Cemetery|گورستان پرلاشز","hedayat-sadeq-i"],
 ["Hayedeh|هایده",1990,1,"Singer of Persian classical and popular music|خوانندهٔ موسیقی سنتی و پاپ ایران","la","San Jose, California|سن‌خوزه، کالیفرنیا","Westwood Village Memorial Park|گورستان وست‌وود","hayeda"],
 ["Mohammad Reza Pahlavi|محمدرضا پهلوی",1980,2,"Last shah of Iran|آخرین شاه ایران","cairo","Cairo|قاهره","Al-Rifai Mosque|مسجد الرفاعی","chronology-of-iranian-history-part-4","https://egymonuments.gov.eg/media/8993/mosque-of-sultan-hasan-en.pdf#page=1"],
 ["Mohammad Ali Jamalzadeh|محمدعلی جمال‌زاده",1997,0,"Pioneer of the modern Persian short story|از پیشگامان داستان کوتاه فارسی","geneva","Geneva|ژنو","Cimetière du Petit-Saconnex, section 22|گورستان پتی‌ساکونه، قطعهٔ ۲۲","jamalzadeh-i","https://centipedia.org/articles/mohammad-ali-jamalzadeh"],
 ["Ardeshir Mohassess|اردشیر محصص",2008,1,"Satirical artist and illustrator|کاریکاتوریست و تصویرگر","ny","New York|نیویورک","Green-Wood Cemetery, Brooklyn|گورستان گرین‌وود، بروکلین","mohassess-ardeshir"],
 ["Soraya Esfandiary-Bakhtiary|ثریا اسفندیاری بختیاری",2001,2,"Former queen of Iran|ملکهٔ پیشین ایران","munich","Paris|پاریس","Westfriedhof|گورستان غربی مونیخ","https://www.deutsche-biographie.de/118531123.html?language=en"],
 ["Gholamhossein Saedi|غلامحسین ساعدی",1985,0,"Playwright and short story writer|نمایشنامه‌نویس و داستان‌نویس","paris","Paris|پاریس","Père Lachaise Cemetery|گورستان پرلاشز","saedi-gholam-hosayn"],
 ["Bahá’u’lláh|بهاءالله",1892,3,"Founder of the Bahá’í Faith|بنیان‌گذار آیین بهائی","acre","Near Acre|نزدیک عکا","Shrine of Bahá’u’lláh, Bahjí|آرامگاه بهاءالله، بهجی","chronology-of-iranian-history-part-2","https://news.bahai.org/media-information/bahai-world-centre"],
 ["Reza Daneshvar|رضا دانشور",2015,0,"Novelist and playwright|رمان‌نویس و نمایشنامه‌نویس","paris","Paris|پاریس","Père Lachaise Cemetery, ashes interred|گورستان پرلاشز، محل دفن خاکستر","daneshvar-reza"],
 ["Qasem Ghani|قاسم غنی",1952,2,"Diplomat, physician and scholar of Hafez|دیپلمات، پزشک و حافظ‌پژوه","sf","San Francisco|سان‌فرانسیسکو","Woodlawn Memorial Park|گورستان وودلاون","gani"],
 ["Aga Khan I|آقاخان اول",1881,3,"Hasan Ali Shah, Nizari Ismaili imam|حسنعلی‌شاه، امام اسماعیلیان نزاری","mumbai","Bombay|بمبئی","Hasanabad, Mazagon|حسن‌آباد، مازاگون","aqa-khan/aqa-khan-i-aqa-khan-i-ma%E1%B8%A5allati"],
 ["Ali Shariati|علی شریعتی",1977,2,"Sociologist and religious thinker|جامعه‌شناس و روشنفکر دینی","damascus","England|انگلستان","Near the shrine of Sayyida Zaynab|نزدیک حرم حضرت زینب","https://www.islam.museum/en/person/ali-shariati/"],
 ["Nader Naderpour|نادر نادرپور",2000,0,"Poet and literary critic|شاعر و منتقد ادبی","la","Los Angeles|لس‌آنجلس","Westwood Village Memorial Park|گورستان وست‌وود","naderpour-nader"],
 ["Leila Pahlavi|لیلا پهلوی",2001,2,"Youngest daughter of Iran’s last shah|کوچک‌ترین دختر آخرین شاه ایران","paris","London|لندن","Passy Cemetery|گورستان پاسی","https://farahpahlavi.org/princess-leila-pahlavi/"],
 ["Habib Esfahani|میرزا حبیب اصفهانی",1893,0,"Poet, translator and Persian grammarian|شاعر، مترجم و دستورنویس فارسی","bursa","Bursa|بورسا","Iranian cemetery in Çekirge|گورستان ایرانیان در محلهٔ چکیرگه","habib-esfahani","https://dergipark.org.tr/tr/download/article-file/760063#page=9"],
 ["Vahid Behbahani|وحید بهبهانی",1791,3,"Shiʿi jurist. Sources give 1791–92 or 1793–94 for his death.|فقیه شیعه. سال درگذشت او را ۱۷۹۱–۹۲ یا ۱۷۹۳–۹۴ میلادی نوشته‌اند.","karbala","Karbala|کربلا","Near the tomb of Imam Husayn|نزدیک آرامگاه امام حسین","behbahani-aqa-sayyed-mohmmad-baqer"]
]
// Coordinates are latitude, longitude. Only pins explicitly identifying the
// grave or its dedicated tomb building belong here. Never use map viewport centres.
const commonsGrave=(name,division,site='Père-Lachaise')=>'https://commons.wikimedia.org/wiki/Category:Grave_of_'+name+'_('+site+',_division_'+division+')'
const div42='Division 42, chemin des Anglais, row 1|قطعهٔ ۴۲، مسیر انگلیسی‌ها، ردیف ۱'
const div76='Division 76|قطعهٔ ۷۶'
const graves={
 'Bozorg Alavi':{pin:[52.4817754,13.4078965],ref:'https://commons.wikimedia.org/wiki/File:Alavi_Bozorg.jpg'},
 'Abbas Maroufi':{pin:[52.5134229,13.2475909],ref:'https://commons.wikimedia.org/wiki/File:Grabstelle_Abbas_Maroufi-1.jpeg'},
 'Fereydoun Farrokhzad':{pin:[50.753247,7.069825],ref:'https://commons.wikimedia.org/wiki/Category:Grave_of_Fereydoun_Farrokhzad'},
 'Sadegh Sharafkandi':{pin:[48.860789,2.395579],note:div42,ref:commonsGrave('Sharafkandi',42)},
 'Homayoun Ardalan':{pin:[48.860776,2.395588],note:div42,ref:commonsGrave('Ardalan',42)},
 'Fattah Abdoli':{pin:[48.860802,2.395573],note:div42,ref:commonsGrave('Abdoli',42)},
 'Shapour Bakhtiar':{pin:[48.8393304,2.330491],note:'Division 8|قطعهٔ ۸',ref:'https://parisrevolutionnaire.org/tombe-de-chapour-bakhtiar/'},
 'Soroush Katibeh':{pin:[48.8393304,2.330491],kind:'adjacent',note:'Division 8, beside Shapour Bakhtiar|قطعهٔ ۸، کنار شاپور بختیار',ref:'https://commons.wikimedia.org/wiki/File:Tombe_Shapour_Bakhtiar,_Cimetière_du_Montparnasse.jpg'},
 'Abdul Rahman Ghassemlou':{pin:[48.8586011,2.3981009],note:div76,ref:commonsGrave('Ghassemlou',76)},
 'Abdullah Ghaderi Azar':{note:div76,ref:commonsGrave('Ghaderi',76)},
 'Sadeq Hedayat':{pin:[48.863134,2.395191],note:'Division 85|قطعهٔ ۸۵',ref:commonsGrave('Hedayat',85)},
 'Soraya Esfandiary-Bakhtiary':{pin:[48.1731551,11.5184931],note:'Plot 143-A-017|شمارهٔ مزار ۱۴۳-A-۰۱۷',ref:'https://stadtgeschichte-muenchen.de/friedhof/d_grab.php?id=1769'},
 'Gholamhossein Saedi':{pin:[48.863304,2.394733],note:'Division 85, avenue transversale n°2, row 1|قطعهٔ ۸۵، خیابان عرضی شمارهٔ ۲، ردیف ۱',ref:commonsGrave('Sā%27edi',85)},
 'Reza Daneshvar':{note:'Division 49, section 1, row 2|قطعهٔ ۴۹، بخش ۱، ردیف ۲',ref:commonsGrave('Daneshvar_Tehranzadeh',49)},
 'Ali Shariati':{pin:[33.4448337,36.3420278],ref:'https://commons.wikimedia.org/wiki/Category:Grave_of_Ali_Shariati'},
 'Nader Naderpour':{ref:'https://www.naderpour.com/gravesite/'},
 'Leila Pahlavi':{pin:[48.862715,2.284638],note:'Division 2, avenue principale, row 1|قطعهٔ ۲، خیابان اصلی، ردیف ۱',ref:commonsGrave('Pahlavi',2,'Passy')},
 'Vahid Behbahani':{note:'Eastern portico of the Imam Husayn Shrine|رواق شرقی حرم امام حسین',ref:'https://eheyat.com/نقشه-کربلا-به-همراه-معرفی-شهر-كربلا/'},
 'Mohammad Reza Pahlavi':{pin:[30.0329221,31.2565987],note:'Royal burial chamber inside the mosque|اتاق مقبره در داخل مسجد'},
 'Hayedeh':{pin:[34.058398,-118.4409475],kind:'reported',note:'Two Maps listings disagree. This one names Hayedeh (1942–1990). The other uses the cemetery pin.|دو نشان گوگل مپس متفاوت‌اند. این نشان نام و سال‌های زندگی هایده را دارد. نشان دیگر با نشان عمومی گورستان یکی است.'},
 'Ardeshir Mohassess':{note:'Section 72, lot 45182, grave code PREM|قطعهٔ ۷۲، محل دفن شمارهٔ ۴۵۱۸۲، کد مزار PREM',ref:'https://www.green-wood.com/burial_search'},
 'Bahá’u’lláh':{pin:[32.94333,35.09222],kind:'shrine',ref:'https://en.wikipedia.org/wiki/Shrine_of_Bah%C3%A1%CA%BCu%27ll%C3%A1h'},
 'Aga Khan I':{pin:[18.97338,72.83938],kind:'tomb',ref:'https://en.wikipedia.org/wiki/Aga_Khan%27s_Maqbara'},

}
