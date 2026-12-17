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
