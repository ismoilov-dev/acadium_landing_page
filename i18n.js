/* =========================================================
   Acadium — i18n (uz / ru / en)
   Matnlar HTML'da data-i18n="kalit" orqali belgilanadi:
     data-i18n              -> element.textContent
     data-i18n-placeholder  -> input placeholder
     data-i18n-aria-label   -> aria-label
     data-i18n-content      -> <meta content="...">
   ========================================================= */
(function () {
  "use strict";

  const DICT = {
    /* ================= O'ZBEKCHA ================= */
    uz: {
      "meta.title": "Acadium — o‘quv markazlari va maktablar uchun ta’lim platformasi",
      "meta.description": "Acadium — o‘quv markazi va maktab uchun ta’lim platformasi: imtihon, Arena, uy vazifasi, baho, jadval va davomat. Ota-ona natijani telefonida ko‘radi.",

      "nav.features": "Xususiyatlar",
      "nav.how": "Qanday ishlaydi",
      "nav.pricing": "Narxlar",
      "nav.contact": "Aloqa",
      "try.hint": "Bosib ko‘ring",
      "try.grade": "5 qo‘yish",
      "try.hw": "Vazifa berish",
      "try.app": "Ota-ona ilovasi",
      "try.today": "Bugungi dars",
      "try.wait": "Kutilmoqda",
      "try.present": "Keldi",
      "try.late": "Kechikdi",
      "try.absent": "Kelmadi",
      "try.nGrade": "Yangi baho: 5",
      "try.nHw": "Yangi uy vazifasi",
      "try.subj": "Matematika",
      "try.due": "Ertaga 18:00 gacha",
      "try.empty": "Baho va vazifalar shu yerda chiqadi",
      "problem.with": "Acadium bilan",
      "problem.c1f": "Har bir vazifaning muddati va kim topshirgani ko‘rinib turadi.",
      "problem.c2f": "O‘quvchi, guruh va jadval hamma uchun bitta ro‘yxatda.",
      "problem.c3f": "Davomat darsda belgilanadi, kunlik hisob tayyor turadi.",
      "problem.c4f": "Ota-ona ilovani ochadi va javobni o‘zi ko‘radi.",
      "features.zone": "Markaz hududi",
      "features.exam": "Matematika",
      "roles.s_ring": "imtihon",
      "faq.h2": "Ko‘p so‘raladigan savollar",
      "faq.q0": "Acadium nima?",
      "faq.a0": "Acadium — O‘zbekistondagi o‘quv markazlari va maktablar uchun ta’lim platformasi. O‘quvchi darsini, vazifasini va bahosini ilovada ko‘radi, imtihonni telefonida topshiradi, guruhdoshlari bilan Arena’da jonli munozara qiladi. O‘qituvchi va rahbar hammasini veb-panelda boshqaradi, ota-ona natijani telefonida kuzatadi.",
      "faq.q6": "Acadium oddiy CRM’dan nimasi bilan farq qiladi?",
      "faq.a6": "CRM asosan mijozlar va to‘lovlar hisobini yuritadi. Acadium esa darsning o‘zi bilan ishlaydi: o‘quvchi testni telefonida topshiradi, tizim uni tekshiradi, ota-ona natijani darhol ko‘radi. Pro tarifida o‘quvchilar uchun Arena (jonli munozara) va markaz uchun moliya bo‘limi ham bor.",
      "footer.about": "Acadium haqida",
      "faq.q1": "Narxi qancha?",
      "faq.a1": "Narx muassasa hajmiga qarab belgilanadi. Demo davomida siz uchun hisoblab beramiz.",
      "faq.q2": "Demo qanday o‘tadi?",
      "faq.a2": "Raqamingizni qoldirasiz, 24 soat ichida bog‘lanamiz va tizimni sizning maktabingiz yoki markazingiz misolida ko‘rsatamiz.",
      "faq.q3": "O‘quvchi uydan turib o‘zini belgilab qo‘ya oladimi?",
      "faq.a3": "Yo‘q. Joylashuv markaz hududidan tashqarida bo‘lsa, server belgilashni qabul qilmaydi. Hudud radiusini o‘zingiz belgilaysiz.",
      "faq.q4": "iPhone’da ishlaydimi?",
      "faq.a4": "Ilova hozircha Android uchun, iPhone versiyasi tez orada. Ungacha iPhone’i bor o‘quvchi brauzer orqali kira oladi.",
      "faq.q5": "Ikki farzandim bo‘lsa-chi?",
      "faq.a5": "Ikkalasi ham bitta ota-ona ilovasida turadi, tepadan bittasini tanlaysiz.",
      "cta.s1": "Tizimni sizning misolingizda ko‘rsatamiz",
      "cta.s2": "Narxni hisoblab beramiz",
      "cta.s3": "Savollaringizga javob beramiz",
      "cta.tg": "Telegram orqali yozish",
      "nav.cta": "Demo so‘rash",
      "nav.ariaHome": "Acadium bosh sahifa",
      "nav.ariaNav": "Asosiy navigatsiya",
      "nav.ariaLang": "Til tanlash",
      "nav.ariaTheme": "Tungi rejim",
      "nav.ariaMenuOpen": "Menyuni ochish",
      "nav.ariaMenuClose": "Menyuni yopish",

      "hero.tag": "O‘quv markazlari va maktablar uchun platforma",
      "hero.title": "“Bolam darsga keldimi?”\nJavobi endi ilovada",
      "hero.lead": "Acadium davomat, dars jadvali, uy vazifasi, baho va imtihonlarni bitta joyga yig‘adi. O‘qituvchi bir marta belgilaydi, ota-ona o‘z telefonida ko‘radi.",
      "hero.demo": "Demo so‘rash",
      "hero.more": "Ko‘proq bilish",
      "hero.p1": "Admin paneli",
      "hero.p2": "O‘quvchi ilovasi",
      "hero.p3": "Ota-ona ilovasi",

      "dash.title": "Matematika, 14:00",
      "dash.present": "Kelgan",
      "dash.late": "Kechikkan",
      "dash.absent": "Kelmagan",
      "dash.row1": "Ingliz tili, B1",
      "dash.row2": "Matematika, 9-sinf",
      "dash.row3": "Python asoslari",

      "phone.head": "Ota-ona",
      "phone.child": "Aziz, 9-sinf",
      "phone.n1t": "Muassasaga keldi",
      "phone.n1s": "14:02, Chilonzor filiali",
      "phone.n2t": "Yangi uy vazifasi",
      "phone.n2s": "Matematika, ertaga 18:00 gacha",
      "phone.n3t": "Baho qo‘yildi: 5",
      "phone.n3s": "Ingliz tili, nazorat ishi",

      "problem.h2": "Har kuni nimaga vaqt ketadi?",
      "problem.lead": "Yuqorida hozirgi holat, pastda Acadium bilan qanday bo‘lishi.",
      "problem.c1t": "Telegram guruhlar",
      "problem.c1p": "Uy vazifasi va e’lonlar chat ichida yo‘qolib ketadi. Kim ko‘rdi, kim topshirdi — noma’lum.",
      "problem.c2t": "Excel jadvallar",
      "problem.c2p": "Guruhlar qo‘lda yangilanadi. Har bir admin o‘z faylini yuritadi.",
      "problem.c3t": "Qog‘oz davomat",
      "problem.c3p": "Jurnal sinfda qoladi. Statistika yig‘ish uchun soatlab qayta yozish kerak.",
      "problem.c4t": "Ota-onaning qo‘ng‘iroqlari",
      "problem.c4p": "“Farzandim bugun keldimi?” degan savolga javob berish uchun admin har safar qidiradi.",

      "features.h2": "Bir marta kiritiladi, hammaga ko‘rinadi",
      "features.lead": "Admin, o‘qituvchi, o‘quvchi va ota-ona bitta ma’lumot bilan ishlaydi.",
      "features.f1t": "Davomat o‘zi belgilanadi",
      "features.f1p": "Dars boshlangach, o‘quvchi markaz hududida bo‘lsa, telefonidagi ilova uni belgilaydi. Masofani server ham tekshiradi. O‘qituvchi qo‘lda ham belgilashi mumkin.",
      "features.f2t": "Ota-ona ilovasi",
      "features.f2p": "Bugun darsda bormi, qanday baho oldi, qaysi vazifa qoldi. Bir nechta farzand bitta ilovada.",
      "features.f3t": "Uy vazifasi",
      "features.f3p": "O‘qituvchi muddat qo‘yadi, o‘quvchi ilovadan topshiradi, baho ham shu yerda.",
      "features.f4t": "Imtihonni tizim tekshiradi",
      "features.f4p": "O‘quvchi testni telefonda yechadi, ball darhol chiqadi. Natija ota-onaning ilovasida ham ko‘rinadi.",
      "features.f5t": "O‘qituvchi paneli",
      "features.f5p": "Guruhlar, jadval, davomat va baholar bitta ekranda.",
      "features.f6t": "Kunlik hisobot",
      "features.f6p": "Bugun nechta o‘quvchi keldi, kechikdi yoki kelmadi. Panelni ochsangiz bas.",

      "how.h2": "Qanday ishlaydi",
      "how.lead": "Birinchi o‘quvchidan ota-onaning ekranigacha to‘rt qadam.",
      "how.s1t": "Muassasa o‘quvchi qo‘shadi",
      "how.s1p": "Admin yoki sinf rahbari o‘quvchini sinf/guruhga biriktiradi, ota-onaning telefon raqamini kiritadi.",
      "how.s2t": "O‘qituvchi darsni o‘tkazadi",
      "how.s2p": "Jadval bo‘yicha dars boshlanadi, o‘qituvchi panelda guruh yoki sinfni ochadi.",
      "how.s3t": "Davomat va uy vazifasi qayd etiladi",
      "how.s3p": "Davomat belgilanadi, o‘qituvchi vazifa va baholarni qo‘shadi.",
      "how.s4t": "Ota-ona ilovada ko‘radi",
      "how.s4p": "Bugungi davomat, yangi vazifa, baho va imtihon natijasi.",

      "roles.h2": "Har bir rol uchun o‘z ekrani",
      "roles.lead": "Bitta ma’lumotlar bazasi, uch xil ko‘rinish.",
      "roles.ariaTabs": "Foydalanuvchi rollari",
      "roles.tab1": "Ta’lim muassasasi va o‘qituvchi",
      "roles.tab2": "O‘quvchi",
      "roles.tab3": "Ota-ona",
      "roles.a_h3": "Veb-panel: ta’lim muassasasini to‘liq boshqarish",
      "roles.a_p": "Ma’muriyat va o‘qituvchilar o‘quvchilar, guruhlar, jadval, davomat va baholarni bitta joyda yuritadi.",
      "roles.a_c1": "O‘quvchi, sinf va guruhlar ro‘yxati",
      "roles.a_c2": "Dars jadvali",
      "roles.a_c3": "Davomat va uy vazifasi nazorati",
      "roles.a_c4": "Imtihonlar va natijalar",
      "roles.s_h3": "Mobil ilova: o‘qish tartibga tushadi",
      "roles.s_p": "O‘quvchi bugun qaysi dars borligini, nimani topshirish kerakligini va qanday baho olganini ko‘radi.",
      "roles.s_c1": "Bugungi darslar va muddatlar",
      "roles.s_c2": "Uy vazifasini ilovadan topshirish",
      "roles.s_c3": "Baholar va o‘qituvchi izohi",
      "roles.s_c4": "Imtihonni telefonda topshirish",
      "roles.s_you": "Siz",
      "roles.p_h3": "Mobil ilova: xotirjamlik",
      "roles.p_p": "Ota-ona maktab yoki markazga qo‘ng‘iroq qilmasdan farzandining davomati, topshiriqlari va natijalarini kuzatadi.",
      "roles.p_c1": "Bugun darsga kelgani va vaqti",
      "roles.p_c2": "Berilgan va topshirilgan uy vazifalari",
      "roles.p_c3": "Baholar va o‘rtacha ko‘rsatkich",
      "roles.p_c4": "Imtihon natijalari",
      "roles.month": "Sentyabr davomati: 88%",

      "stats.s1": "o‘quvchi",
      "stats.s2": "o‘qituvchi",
      "stats.s3": "ta’lim muassasasi",
      "stats.s4": "davomat avtomatik belgilanadi",
      "stats.note": "Narxlar muassasa va maktab hajmiga qarab belgilanadi — demo davomida hisoblab beramiz.",

      "cta.h2": "Acadium’ni o‘z markazingizda ko‘ring",
      "cta.lead": "Raqamingizni qoldiring, 24 soat ichida bog‘lanamiz.",
      "cta.name": "Ismingiz",
      "cta.namePh": "Masalan, Dilshod",
      "cta.phone": "Telefon raqam",
      "cta.center": "Muassasa yoki maktab nomi",
      "cta.centerPh": "Masalan, Bilim Maktabi yoki Target",
      "cta.submit": "Demo so‘rash",
      "cta.sending": "Yuborilmoqda…",
      "cta.invalid": "Barcha maydonlarni to‘ldiring: telefon raqam kamida 9 ta raqamdan iborat bo‘lsin.",
      "cta.success": "Rahmat, {name}! So‘rovingiz qabul qilindi — tez orada bog‘lanamiz.",
      "cta.error": "Kechirasiz, so‘rov yuborilmadi. Iltimos, qayta urinib ko‘ring yoki Telegram orqali yozing.",

      "footer.desc": "O‘quv markazlari va maktablar uchun ta’lim platformasi: imtihon, Arena, uy vazifasi, davomat va ota-ona ilovasi bitta joyda.",
      "footer.ariaLinks": "Huquqiy havolalar",
      "footer.privacy": "Maxfiylik siyosati",
      "footer.terms": "Foydalanish shartlari",
      "footer.contact": "Aloqa",
      "footer.rights": "Barcha huquqlar himoyalangan.",

      "nav.download": "Ilova",
      "hero.download": "Ilovani yuklab olish",
      "dl.tag": "Android ilova",
      "dl.h2": "O‘quvchi va ota-ona ilovasini yuklab oling",
      "dl.lead": "Dars jadvali, uy vazifasi, baholar va imtihonlar telefoningizda. Yuklab oling va o‘quv markazingiz bergan login bilan kiring.",
      "dl.btnSmall": "Android uchun",
      "dl.btn": "APK yuklab olish",
      "dl.version": "Versiya",
      "dl.size": "Hajmi",
      "dl.req": "Talab",
      "dl.s1t": "Yuklab oling",
      "dl.s1p": "Tugmani bosing — Acadium.apk telefoningizga tushadi.",
      "dl.s2t": "Ruxsat bering",
      "dl.s2p": "Faylni oching va “Noma’lum manbalardan o‘rnatish”ga ruxsat bering.",
      "dl.s3t": "O‘rnating va kiring",
      "dl.s3p": "“O‘rnatish”ni bosing, so‘ng login va parolingiz bilan kiring.",
      "dl.note": "Hozircha faqat Android uchun. iPhone versiyasi tez orada.",
      "dl.appSub": "O‘quvchi va ota-ona uchun",
      "dl.status": "O‘rnatilmoqda…",
      "dl.qr": "Telefon kamerasi bilan skanerlang",

      "float.title": "Acadium ilovasi",
      "float.btn": "Yuklab olish",
      "float.close": "Yopish"
    },

    /* ================= РУССКИЙ ================= */
    ru: {
      "meta.title": "Acadium — платформа для учебных центров и школ",
      "meta.description": "Acadium — образовательная платформа для учебного центра и школы: экзамены, Арена, задания, оценки и посещаемость. Родитель видит результат в телефоне.",

      "nav.features": "Возможности",
      "nav.how": "Как это работает",
      "nav.pricing": "Цены",
      "nav.contact": "Контакты",
      "try.hint": "Попробуйте",
      "try.grade": "Поставить 5",
      "try.hw": "Дать задание",
      "try.app": "Приложение родителя",
      "try.today": "Урок сегодня",
      "try.wait": "Ожидается",
      "try.present": "Пришёл",
      "try.late": "Опоздал",
      "try.absent": "Не пришёл",
      "try.nGrade": "Новая оценка: 5",
      "try.nHw": "Новое домашнее задание",
      "try.subj": "Математика",
      "try.due": "До завтра, 18:00",
      "try.empty": "Здесь появятся оценки и задания",
      "problem.with": "С Acadium",
      "problem.c1f": "У каждого задания есть срок и видно, кто его сдал.",
      "problem.c2f": "Ученики, группы и расписание — один список для всех.",
      "problem.c3f": "Отметка ставится на уроке, сводка за день уже готова.",
      "problem.c4f": "Родитель открывает приложение и сам видит ответ.",
      "features.zone": "Территория центра",
      "features.exam": "Математика",
      "roles.s_ring": "экзамен",
      "faq.h2": "Частые вопросы",
      "faq.q0": "Что такое Acadium?",
      "faq.a0": "Acadium — образовательная платформа для учебных центров и школ Узбекистана. Ученик видит в приложении уроки, задания и оценки, сдаёт экзамены в телефоне и участвует в живых дискуссиях на Арене. Учитель и руководитель управляют всем в веб-панели, а родитель следит за результатом в телефоне.",
      "faq.q6": "Чем Acadium отличается от обычной CRM?",
      "faq.a6": "CRM в основном ведёт учёт клиентов и оплат. Acadium работает с самим обучением: ученик сдаёт тест в телефоне, система его проверяет, родитель сразу видит результат. На тарифе Pro есть и Арена (живые дискуссии) для учеников, и финансы для центра.",
      "footer.about": "Об Acadium",
      "faq.q1": "Сколько это стоит?",
      "faq.a1": "Цена зависит от размера учреждения. Рассчитаем её для вас во время демо.",
      "faq.q2": "Как проходит демо?",
      "faq.a2": "Вы оставляете номер, мы связываемся в течение 24 часов и показываем систему на примере вашей школы или центра.",
      "faq.q3": "Может ли ученик отметиться из дома?",
      "faq.a3": "Нет. Если геопозиция вне территории центра, сервер не примет отметку. Радиус вы задаёте сами.",
      "faq.q4": "Работает ли на iPhone?",
      "faq.a4": "Приложение пока для Android, версия для iPhone скоро. До этого ученик с iPhone может войти через браузер.",
      "faq.q5": "А если у меня двое детей?",
      "faq.a5": "Оба будут в одном приложении, нужного выбираете сверху.",
      "cta.s1": "Покажем систему на вашем примере",
      "cta.s2": "Рассчитаем стоимость",
      "cta.s3": "Ответим на вопросы",
      "cta.tg": "Написать в Telegram",
      "nav.cta": "Запросить демо",
      "nav.ariaHome": "Acadium — на главную",
      "nav.ariaNav": "Основная навигация",
      "nav.ariaLang": "Выбор языка",
      "nav.ariaTheme": "Тёмная тема",
      "nav.ariaMenuOpen": "Открыть меню",
      "nav.ariaMenuClose": "Закрыть меню",

      "hero.tag": "Платформа для учебных центров и школ",
      "hero.title": "«Мой ребёнок пришёл на урок?»\nОтвет уже в приложении",
      "hero.lead": "Acadium собирает посещаемость, расписание, домашние задания, оценки и экзамены в одном месте. Учитель отмечает один раз, родитель видит у себя в телефоне.",
      "hero.demo": "Запросить демо",
      "hero.more": "Узнать больше",
      "hero.p1": "Админ-панель",
      "hero.p2": "Приложение для ученика",
      "hero.p3": "Приложение для родителя",

      "dash.title": "Математика, 14:00",
      "dash.present": "Пришли",
      "dash.late": "Опоздали",
      "dash.absent": "Отсутствуют",
      "dash.row1": "Английский, B1",
      "dash.row2": "Математика, 9 класс",
      "dash.row3": "Основы Python",

      "phone.head": "Родитель",
      "phone.child": "Азиз, 9 класс",
      "phone.n1t": "Пришёл в учреждение",
      "phone.n1s": "14:02, филиал Чиланзар",
      "phone.n2t": "Новое домашнее задание",
      "phone.n2s": "Математика, до завтра 18:00",
      "phone.n3t": "Выставлена оценка: 5",
      "phone.n3s": "Английский, контрольная работа",

      "problem.h2": "На что уходит каждый день?",
      "problem.lead": "Сверху — как сейчас, снизу — как с Acadium.",
      "problem.c1t": "Telegram-группы",
      "problem.c1p": "Задания и объявления теряются в чате. Кто прочитал, кто сдал — неизвестно.",
      "problem.c2t": "Excel-таблицы",
      "problem.c2p": "Группы обновляются вручную. У каждого администратора свой файл.",
      "problem.c3t": "Бумажный журнал",
      "problem.c3p": "Журнал остаётся в аудитории. Чтобы собрать статистику, нужно часами всё переписывать.",
      "problem.c4t": "Звонки родителей",
      "problem.c4p": "Чтобы ответить на вопрос «мой ребёнок сегодня пришёл?», администратор каждый раз ищет вручную.",

      "features.h2": "Вносится один раз, видно всем",
      "features.lead": "Администратор, учитель, ученик и родитель работают с одними данными.",
      "features.f1t": "Посещаемость отмечается сама",
      "features.f1p": "После начала урока приложение отмечает ученика, если он на территории центра. Расстояние проверяет и сервер. Учитель может отметить и вручную.",
      "features.f2t": "Приложение для родителей",
      "features.f2p": "Был ли на уроке, какая оценка, что осталось сделать. Несколько детей в одном приложении.",
      "features.f3t": "Домашние задания",
      "features.f3p": "Учитель ставит срок, ученик сдаёт в приложении, оценка там же.",
      "features.f4t": "Экзамен проверяет система",
      "features.f4p": "Ученик решает тест в телефоне и сразу видит балл. Результат появляется и у родителя.",
      "features.f5t": "Панель преподавателя",
      "features.f5p": "Группы, расписание, посещаемость и оценки на одном экране.",
      "features.f6t": "Сводка за день",
      "features.f6p": "Сколько учеников пришли, опоздали или отсутствуют. Просто откройте панель.",

      "how.h2": "Как это работает",
      "how.lead": "Четыре шага от первого ученика до экрана родителя.",
      "how.s1t": "Учреждение добавляет ученика",
      "how.s1p": "Администратор или куратор прикрепляет ученика к классу или группе и вводит контакты родителя.",
      "how.s2t": "Преподаватель ведёт урок",
      "how.s2p": "Урок начинается по расписанию, преподаватель открывает класс или группу в панели.",
      "how.s3t": "Посещаемость и задания фиксируются",
      "how.s3p": "Посещаемость отмечена, учитель добавляет задания и оценки.",
      "how.s4t": "Родитель видит в приложении",
      "how.s4p": "Посещаемость, новые задания, оценки и результаты экзаменов.",

      "roles.h2": "Свой экран для каждой роли",
      "roles.lead": "Одна база данных, три разных представления.",
      "roles.ariaTabs": "Роли пользователей",
      "roles.tab1": "Учреждение и преподаватель",
      "roles.tab2": "Ученик",
      "roles.tab3": "Родитель",
      "roles.a_h3": "Веб-панель: полное управление учебным процессом",
      "roles.a_p": "Администрация и учителя ведут учеников, группы, расписание, посещаемость и оценки в одном месте.",
      "roles.a_c1": "Списки учеников, классов и групп",
      "roles.a_c2": "Расписание уроков",
      "roles.a_c3": "Контроль посещаемости и заданий",
      "roles.a_c4": "Экзамены и результаты",
      "roles.s_h3": "Мобильное приложение: учёба в порядке",
      "roles.s_p": "Ученик видит уроки на сегодня, что нужно сдать и какие оценки он получил.",
      "roles.s_c1": "Сегодняшние уроки и дедлайны",
      "roles.s_c2": "Сдача заданий прямо в приложении",
      "roles.s_c3": "Оценки и комментарии учителя",
      "roles.s_c4": "Экзамены прямо в телефоне",
      "roles.s_you": "Вы",
      "roles.p_h3": "Мобильное приложение: спокойствие",
      "roles.p_p": "Родитель следит за посещаемостью, заданиями и результатами ребёнка прямо в приложении, не отвлекая звонками.",
      "roles.p_c1": "Пришёл ли сегодня и во сколько",
      "roles.p_c2": "Выданные и сданные задания",
      "roles.p_c3": "Оценки и средний результат",
      "roles.p_c4": "Результаты экзаменов",
      "roles.month": "Посещаемость за сентябрь: 88%",

      "stats.s1": "учеников",
      "stats.s2": "преподавателей",
      "stats.s3": "образовательных учреждений",
      "stats.s4": "посещаемости отмечается автоматически",
      "stats.note": "Тарифы рассчитываются исходя из масштаба вашей школы или центра — покажем на бесплатном демо.",

      "cta.h2": "Посмотрите Acadium на примере вашего центра",
      "cta.lead": "Оставьте номер, свяжемся в течение 24 часов.",
      "cta.name": "Ваше имя",
      "cta.namePh": "Например, Дильшод",
      "cta.phone": "Номер телефона",
      "cta.center": "Название учреждения или школы",
      "cta.centerPh": "Например, Smart School или Bilim Plus",
      "cta.submit": "Запросить демо",
      "cta.sending": "Отправляем…",
      "cta.invalid": "Заполните все поля: номер телефона должен содержать минимум 9 цифр.",
      "cta.success": "Спасибо, {name}! Заявка принята — скоро свяжемся.",
      "cta.error": "Извините, заявка не отправилась. Попробуйте ещё раз или напишите нам в Telegram.",

      "footer.desc": "Образовательная платформа для учебных центров и школ: экзамены, Арена, задания, посещаемость и приложение для родителей.",
      "footer.ariaLinks": "Правовые ссылки",
      "footer.privacy": "Политика конфиденциальности",
      "footer.terms": "Условия использования",
      "footer.contact": "Контакты",
      "footer.rights": "Все права защищены.",

      "nav.download": "Приложение",
      "hero.download": "Скачать приложение",
      "dl.tag": "Приложение для Android",
      "dl.h2": "Скачайте приложение для ученика и родителя",
      "dl.lead": "Расписание, домашние задания, оценки и экзамены в вашем телефоне. Скачайте и войдите с логином от учебного центра.",
      "dl.btnSmall": "Для Android",
      "dl.btn": "Скачать APK",
      "dl.version": "Версия",
      "dl.size": "Размер",
      "dl.req": "Требуется",
      "dl.s1t": "Скачайте",
      "dl.s1p": "Нажмите кнопку — файл Acadium.apk загрузится на телефон.",
      "dl.s2t": "Разрешите установку",
      "dl.s2p": "Откройте файл и разрешите «Установку из неизвестных источников».",
      "dl.s3t": "Установите и войдите",
      "dl.s3p": "Нажмите «Установить», затем войдите с логином и паролем.",
      "dl.note": "Пока только для Android. Версия для iPhone скоро.",
      "dl.appSub": "Для ученика и родителя",
      "dl.status": "Установка…",
      "dl.qr": "Отсканируйте камерой телефона",

      "float.title": "Приложение Acadium",
      "float.btn": "Скачать",
      "float.close": "Закрыть"
    },

    /* ================= ENGLISH ================= */
    en: {
      "meta.title": "Acadium — platform for learning centers and schools",
      "meta.description": "Acadium is a learning platform for centers and schools in Uzbekistan: exams, live debates, homework, grades and attendance, with a parent app.",

      "nav.features": "Features",
      "nav.how": "How it works",
      "nav.pricing": "Pricing",
      "nav.contact": "Contact",
      "try.hint": "Try it",
      "try.grade": "Give a 5",
      "try.hw": "Set homework",
      "try.app": "Parent app",
      "try.today": "Today’s class",
      "try.wait": "Waiting",
      "try.present": "Present",
      "try.late": "Late",
      "try.absent": "Absent",
      "try.nGrade": "New grade: 5",
      "try.nHw": "New homework",
      "try.subj": "Math",
      "try.due": "Due tomorrow, 18:00",
      "try.empty": "Grades and homework show up here",
      "problem.with": "With Acadium",
      "problem.c1f": "Every task has a deadline, and you can see who handed it in.",
      "problem.c2f": "Students, groups and schedule in one list for everyone.",
      "problem.c3f": "It is marked in class, and the daily summary is ready.",
      "problem.c4f": "The parent opens the app and sees the answer.",
      "features.zone": "Center area",
      "features.exam": "Math",
      "roles.s_ring": "exam",
      "faq.h2": "Common questions",
      "faq.q0": "What is Acadium?",
      "faq.a0": "Acadium is a learning platform for learning centers and schools in Uzbekistan. Students see their lessons, homework and grades in the app, take exams on their phone and join live debates in the Arena. Teachers and directors run everything from a web panel, and parents follow the results on their phone.",
      "faq.q6": "How is Acadium different from a regular CRM?",
      "faq.a6": "A CRM mainly keeps track of clients and payments. Acadium works with the learning itself: students take tests on their phone, the system checks them and parents see the result right away. The Pro plan also adds the Arena (live debates) for students and finance for the center.",
      "footer.about": "About Acadium",
      "faq.q1": "How much does it cost?",
      "faq.a1": "It depends on the size of your institution. We work it out for you during the demo.",
      "faq.q2": "How does the demo work?",
      "faq.a2": "Leave your number, we get in touch within 24 hours and show the system using your own school or center as the example.",
      "faq.q3": "Can a student check in from home?",
      "faq.a3": "No. If the location is outside your premises, the server rejects the check-in. You set the radius yourself.",
      "faq.q4": "Does it work on iPhone?",
      "faq.a4": "The app is on Android for now, with iPhone coming soon. Until then, students with an iPhone can sign in through the browser.",
      "faq.q5": "What if I have two children?",
      "faq.a5": "Both are in one parent app; you switch between them at the top.",
      "cta.s1": "We show the system using your case",
      "cta.s2": "We work out the price",
      "cta.s3": "We answer your questions",
      "cta.tg": "Message us on Telegram",
      "nav.cta": "Request a demo",
      "nav.ariaHome": "Acadium home",
      "nav.ariaNav": "Main navigation",
      "nav.ariaLang": "Choose language",
      "nav.ariaTheme": "Dark mode",
      "nav.ariaMenuOpen": "Open menu",
      "nav.ariaMenuClose": "Close menu",

      "hero.tag": "Platform for learning centers and schools",
      "hero.title": "“Did my child make it to class?”\nThe answer is in the app",
      "hero.lead": "Acadium brings attendance, schedule, homework, grades and exams together. The teacher marks it once, the parent sees it on their phone.",
      "hero.demo": "Request a demo",
      "hero.more": "Learn more",
      "hero.p1": "Admin panel",
      "hero.p2": "Student app",
      "hero.p3": "Parent app",

      "dash.title": "Math, 14:00",
      "dash.present": "Present",
      "dash.late": "Late",
      "dash.absent": "Absent",
      "dash.row1": "English, B1",
      "dash.row2": "Math, grade 9",
      "dash.row3": "Python basics",

      "phone.head": "Parent",
      "phone.child": "Aziz, grade 9",
      "phone.n1t": "Arrived at institution",
      "phone.n1s": "2:02 PM, Chilanzar branch",
      "phone.n2t": "New homework",
      "phone.n2s": "Math, due tomorrow 6:00 PM",
      "phone.n3t": "Grade posted: 5",
      "phone.n3s": "English, test paper",

      "problem.h2": "Where does the day go?",
      "problem.lead": "How it is now on top, how it works with Acadium below.",
      "problem.c1t": "Telegram groups",
      "problem.c1p": "Homework and announcements get lost in the chat. Who saw it, who submitted — nobody knows.",
      "problem.c2t": "Excel spreadsheets",
      "problem.c2p": "Groups are updated by hand. Every admin keeps their own file.",
      "problem.c3t": "Paper attendance",
      "problem.c3p": "The register stays in the classroom. Collecting statistics means hours of re-typing.",
      "problem.c4t": "Calls from parents",
      "problem.c4p": "To answer “did my child come today?”, the admin has to look it up every single time.",

      "features.h2": "Entered once, visible to everyone",
      "features.lead": "Admins, teachers, students and parents all work with the same data.",
      "features.f1t": "Attendance marks itself",
      "features.f1p": "Once class starts, the app marks a student who is on the premises. The server checks the distance too. Teachers can also mark by hand.",
      "features.f2t": "Parent app",
      "features.f2p": "Was he in class, what grade, what is left to do. Several children in one app.",
      "features.f3t": "Homework",
      "features.f3p": "The teacher sets a deadline, the student submits in the app, the grade lands there too.",
      "features.f4t": "Exams grade themselves",
      "features.f4p": "Students take the test on their phone and get the score right away. Parents see the result too.",
      "features.f5t": "Teacher panel",
      "features.f5p": "Groups, schedule, attendance and grades on one screen.",
      "features.f6t": "Daily summary",
      "features.f6p": "How many came, were late or missed class. Just open the panel.",

      "how.h2": "How it works",
      "how.lead": "Four steps from the first student to the parent’s screen.",
      "how.s1t": "The institution adds a student",
      "how.s1p": "Admins or class teachers assign the student to a class or group and enter the parent's phone number.",
      "how.s2t": "The teacher runs the lesson",
      "how.s2p": "The lesson starts on schedule and the teacher opens the group or class in the panel.",
      "how.s3t": "Attendance and homework are recorded",
      "how.s3p": "Attendance is marked, and the teacher adds homework and grades.",
      "how.s4t": "The parent sees it in the app",
      "how.s4p": "Today’s attendance, new homework, grades and exam results.",

      "roles.h2": "A screen for every role",
      "roles.lead": "One database, three different views.",
      "roles.ariaTabs": "User roles",
      "roles.tab1": "Institution and teacher",
      "roles.tab2": "Student",
      "roles.tab3": "Parent",
      "roles.a_h3": "Web panel: full control of the institution",
      "roles.a_p": "Admins and teachers run students, groups, schedule, attendance and grades in one place.",
      "roles.a_c1": "Student, class and group lists",
      "roles.a_c2": "Lesson schedule",
      "roles.a_c3": "Attendance and homework control",
      "roles.a_c4": "Exams and results",
      "roles.s_h3": "Mobile app: studying in order",
      "roles.s_p": "Students see today’s classes, what is due and the grades they got.",
      "roles.s_c1": "Today's lessons and deadlines",
      "roles.s_c2": "Submitting homework from the app",
      "roles.s_c3": "Grades and teacher comments",
      "roles.s_c4": "Taking exams on the phone",
      "roles.s_you": "You",
      "roles.p_h3": "Mobile app: peace of mind",
      "roles.p_p": "Parents follow their child's attendance, assignments and results without calling the institution.",
      "roles.p_c1": "Whether they came today, and when",
      "roles.p_c2": "Assigned and submitted homework",
      "roles.p_c3": "Grades and the average",
      "roles.p_c4": "Exam results",
      "roles.month": "September attendance: 88%",

      "stats.s1": "students",
      "stats.s2": "teachers",
      "stats.s3": "educational institutions",
      "stats.s4": "of attendance marked automatically",
      "stats.note": "Pricing depends on the size of your school or institution — we will calculate it during the demo.",

      "cta.h2": "See Acadium with your own center",
      "cta.lead": "Leave your number and we will get in touch within 24 hours.",
      "cta.name": "Your name",
      "cta.namePh": "e.g. Dilshod",
      "cta.phone": "Phone number",
      "cta.center": "Institution or school name",
      "cta.centerPh": "e.g. Bilim Academy or Target School",
      "cta.submit": "Request a demo",
      "cta.sending": "Sending…",
      "cta.invalid": "Please fill in every field: the phone number needs at least 9 digits.",
      "cta.success": "Thank you, {name}! Your request has been received — we will contact you shortly.",
      "cta.error": "Sorry, the request was not sent. Please try again or write to us on Telegram.",

      "footer.desc": "A learning platform for centers and schools: exams, live debates, homework, attendance and a parent app in one place.",
      "footer.ariaLinks": "Legal links",
      "footer.privacy": "Privacy policy",
      "footer.terms": "Terms of use",
      "footer.contact": "Contact",
      "footer.rights": "All rights reserved.",

      "nav.download": "App",
      "hero.download": "Download the app",
      "dl.tag": "Android app",
      "dl.h2": "Get the student and parent app",
      "dl.lead": "Schedule, homework, grades and exams on your phone. Download it and sign in with the login your school gave you.",
      "dl.btnSmall": "For Android",
      "dl.btn": "Download APK",
      "dl.version": "Version",
      "dl.size": "Size",
      "dl.req": "Requires",
      "dl.s1t": "Download",
      "dl.s1p": "Tap the button — Acadium.apk will be saved to your phone.",
      "dl.s2t": "Allow install",
      "dl.s2p": "Open the file and allow “Install from unknown sources”.",
      "dl.s3t": "Install and sign in",
      "dl.s3p": "Tap “Install”, then sign in with your login and password.",
      "dl.note": "Android only for now. iPhone version coming soon.",
      "dl.appSub": "For students and parents",
      "dl.status": "Installing…",
      "dl.qr": "Scan with your phone camera",

      "float.title": "Acadium app",
      "float.btn": "Download",
      "float.close": "Close"
    }
  };

  const SUPPORTED = Object.keys(DICT);   // ["uz", "ru", "en"]
  const DEFAULT_LANG = "uz";
  const STORAGE_KEY = "acadium-lang";

  let current = DEFAULT_LANG;

  /* ---------- Tarjima olish: t("cta.success", { name: "Dilshod" }) ---------- */
  function t(key, vars) {
    const str = (DICT[current] && DICT[current][key]) || DICT[DEFAULT_LANG][key] || key;
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m));
  }

  /* ---------- Tilni sahifa manzili belgilaydi: / = uz, /ru/, /en/ (build-pages.mjs yasaydi) ---------- */
  const pageLang = () => document.documentElement.lang;

  /* ---------- Sahifadagi barcha matnlarni almashtirish ---------- */
  function apply(lang) {
    current = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;

    document.documentElement.lang = current;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-i18n-content]").forEach((el) => {
      el.setAttribute("content", t(el.dataset.i18nContent));
    });

    // Custom select holati: tugmadagi matn va ro'yxatdagi belgilangan variant
    document.querySelectorAll(".lang-option").forEach((opt) => {
      const active = opt.dataset.lang === current;
      opt.classList.toggle("is-active", active);
      opt.setAttribute("aria-selected", String(active));
      if (active) {
        const code = document.getElementById("langCode");
        const name = document.getElementById("langName");
        if (code) code.textContent = opt.dataset.code || current.toUpperCase();
        if (name) name.textContent = opt.querySelector(".lang-label").textContent;
      }
    });

    // Formaning email sarlavhasi va til belgisi
    const leadLang = document.getElementById("leadLang");
    if (leadLang) leadLang.value = current;

    // Boshqa skriptlar uchun signal (masalan, burger aria-label yoki forma xabari)
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: current } }));
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang) || lang === current) return;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    location.assign((lang === DEFAULT_LANG ? "/" : `/${lang}/`) + location.hash);
  }

  /* ---------- Custom select (dropdown) ---------- */
  function initDropdown() {
    const root = document.getElementById("langSelect");
    if (!root) return;

    const trigger = document.getElementById("langTrigger");
    const list = document.getElementById("langList");
    const options = Array.from(list.querySelectorAll(".lang-option"));

    const isOpen = () => root.classList.contains("is-open");

    function open() {
      root.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      const active = options.find((o) => o.dataset.lang === current) || options[0];
      active.focus();
    }

    function close(focusTrigger) {
      root.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      if (focusTrigger) trigger.focus();
    }

    function choose(opt) {
      setLang(opt.dataset.lang);
      close(true);
    }

    // Faqat fokusdagi variantni almashtirish (hali tanlanmaydi)
    function move(from, step) {
      const i = options.indexOf(from);
      options[(i + step + options.length) % options.length].focus();
    }

    trigger.addEventListener("click", () => (isOpen() ? close(false) : open()));

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    options.forEach((opt) => {
      opt.addEventListener("click", () => choose(opt));
      opt.addEventListener("keydown", (e) => {
        switch (e.key) {
          case "ArrowDown": e.preventDefault(); move(opt, 1); break;
          case "ArrowUp":   e.preventDefault(); move(opt, -1); break;
          case "Home":      e.preventDefault(); options[0].focus(); break;
          case "End":       e.preventDefault(); options[options.length - 1].focus(); break;
          case "Enter":
          case " ":         e.preventDefault(); choose(opt); break;
          case "Escape":    e.preventDefault(); close(true); break;
          case "Tab":       close(false); break;
        }
      });
    });

    // Tashqariga bosilsa yoki fokus chiqib ketsa — yopamiz
    document.addEventListener("click", (e) => {
      if (isOpen() && !root.contains(e.target)) close(false);
    });
    document.addEventListener("focusin", (e) => {
      if (isOpen() && !root.contains(e.target)) close(false);
    });
    window.addEventListener("scroll", () => { if (isOpen()) close(false); }, { passive: true });
  }

  function init() {
    initDropdown();
    apply(pageLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Tashqi API — scripts.js shu orqali tarjima oladi
  window.I18N = { t, setLang, get lang() { return current; }, supported: SUPPORTED, dict: DICT };
})();
