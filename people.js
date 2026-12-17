// City centres [longitude, latitude], bilingual city and present-day country.
const cities = {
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
const people=[
 ["Sadeq Hedayat|صادق هدایت",1951,0,"Novelist and author of The Blind Owl|نویسندهٔ رمان بوف کور","paris","Paris|پاریس","Père Lachaise Cemetery|گورستان پرلاشز","hedayat-sadeq-i"],
 ["Hayedeh|هایده",1990,1,"Singer of Persian classical and popular music|خوانندهٔ موسیقی سنتی و پاپ ایران","la","San Jose, California|سن‌خوزه، کالیفرنیا","Westwood Village Memorial Park|گورستان وست‌وود","hayeda"],
 ["Mohammad Reza Pahlavi|محمدرضا پهلوی",1980,2,"Last shah of Iran|آخرین شاه ایران","cairo","Cairo|قاهره","","chronology-of-iranian-history-part-4"],
 ["Mohammad Ali Jamalzadeh|محمدعلی جمال‌زاده",1997,0,"Pioneer of the modern Persian short story|از پیشگامان داستان کوتاه فارسی","geneva","Geneva|ژنو","","jamalzadeh-i"],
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
 ["Habib Esfahani|میرزا حبیب اصفهانی",1893,0,"Poet, translator and Persian grammarian|شاعر، مترجم و دستورنویس فارسی","bursa","Bursa|بورسا","","habib-esfahani"],
 ["Vahid Behbahani|وحید بهبهانی",1791,3,"Shiʿi jurist. Sources give 1791–92 or 1793–94 for his death.|فقیه شیعه. سال درگذشت او را ۱۷۹۱–۹۲ یا ۱۷۹۳–۹۴ میلادی نوشته‌اند.","karbala","Karbala|کربلا","Near the tomb of Imam Husayn|نزدیک آرامگاه امام حسین","behbahani-aqa-sayyed-mohmmad-baqer"]
]
