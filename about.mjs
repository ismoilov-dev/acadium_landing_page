// "Acadium haqida" sahifasi (uz / ru / en). build-pages.mjs shu yerdan about/ sahifalarini yasaydi.
export const ABOUT = {
  uz: {
    title: "Acadium nima? — o‘quv markazi va maktab uchun ta’lim platformasi",
    desc: "Acadium nima, kimlar uchun va qanday ishlaydi: o‘quv markazi va maktab uchun ta’lim platformasi, imtihon, Arena, vazifa, davomat va ota-ona ilovasi.",
    h1: "Acadium nima?", home: "Bosh sahifa", demo: "Demo so‘rash", login: "Panelga kirish", theme: "Tillar",
    notCom: "O‘zbekistondagi acadium.uz loyihasi. Chet eldagi acadium.com onlayn ta’lim platformasi bilan bog‘liq emas.",
    sections: [
      ["Acadium kimlar uchun?", ["O‘quv markazlari va maktablar uchun. Har kimning o‘z ekrani bor:"],
        ["Markaz rahbari va admin: veb-panelda butun markazni boshqaradi.", "O‘qituvchi: guruhlari, davomati, vazifa va baholarini yuritadi.", "O‘quvchi: jadvali, vazifasi va baholarini ko‘radi, imtihon topshiradi.", "Ota-ona: farzandining davomati, bahosi va imtihon natijasini telefonida kuzatadi."]],
      ["Acadium nima qila oladi?", [],
        ["Imtihon: test tuzish, javoblarni tizim o‘zi tekshiradi.", "Arena (Pro va undan yuqori): o‘quvchilar uchun jonli munozaralar.", "Uy vazifasi: muddat qo‘yish va kim topshirganini kuzatish.", "Baholash: ballar o‘quvchi va ota-onaga ko‘rinadi.", "Dars jadvali: guruhlar bo‘yicha haftalik jadval.", "Davomat: kim keldi, kim kechikdi, kim kelmadi.", "Moliya (Pro va undan yuqori): to‘lov, qarzdorlik, xarajat va oyliklar."]],
      ["Acadium oddiy CRM’dan nimasi bilan farq qiladi?", ["CRM asosan mijozlar va to‘lovlar hisobini yuritadi. Acadium esa darsning o‘zi bilan ishlaydi: o‘quvchi testni telefonida topshiradi, tizim uni tekshiradi, ota-ona natijani darhol ko‘radi. Pro tarifida o‘quvchilar uchun Arena (jonli munozara) va markaz uchun moliya bo‘limi ham bor."]],
      ["Davomat qanday avtomatik belgilanadi?", ["Markaz xaritada o‘z hududini belgilaydi. Dars boshlangach, o‘quvchi shu hududda bo‘lsa, telefonidagi ilova uni belgilaydi, masofani server ham tekshiradi. O‘qituvchi yoki admin qo‘lda ham belgilay oladi. Avtomatik belgilash Pro va undan yuqori tarifda ishlaydi."]],
      ["Acadium qayerda ishlaydi?", ["Boshqaruv paneli brauzerda ochiladi, hech narsa o‘rnatish shart emas. O‘quvchi va ota-ona ilovasi Android 7.0 va undan yangi telefonlar uchun. Sayt o‘zbek, rus va ingliz tillarida."]],
      ["Acadium narxi qancha?", ["Narx muassasa hajmi va tarifga bog‘liq. Demo davomida sizning markazingiz uchun hisoblab beramiz."]],
      ["Acadium.uz va acadium.com bitta narsami?", ["Yo‘q. Acadium.uz — O‘zbekistondagi o‘quv markazlari va maktablar uchun ta’lim platformasi. Chet eldagi acadium.com bilan bog‘liq emas."]],
    ],
  },
  ru: {
    title: "Что такое Acadium? — платформа для учебных центров и школ",
    desc: "Что такое Acadium, для кого он и как работает: платформа для учебных центров и школ, экзамены, Арена, задания, посещаемость и приложение родителя.",
    h1: "Что такое Acadium?", home: "Главная", demo: "Запросить демо", login: "Войти в панель", theme: "Языки",
    notCom: "Проект acadium.uz из Узбекистана. Не связан с зарубежной онлайн-платформой acadium.com.",
    sections: [
      ["Для кого Acadium?", ["Для учебных центров и школ. У каждого свой экран:"],
        ["Руководитель и администратор управляют всем центром в веб-панели.", "Учитель ведёт свои группы, посещаемость, задания и оценки.", "Ученик видит расписание, задания и оценки, сдаёт экзамены.", "Родитель следит за посещаемостью, оценками и результатами экзаменов в телефоне."]],
      ["Что умеет Acadium?", [],
        ["Экзамены: тест проверяет сама система.", "Арена (Pro и выше): живые дискуссии для учеников.", "Домашние задания: срок и список сдавших.", "Оценки: их видят ученик и родитель.", "Расписание: недельная сетка по группам.", "Посещаемость: кто пришёл, опоздал или отсутствует.", "Финансы (Pro и выше): оплаты, долги, расходы и зарплаты."]],
      ["Чем Acadium отличается от обычной CRM?", ["CRM в основном ведёт учёт клиентов и оплат. Acadium работает с самим обучением: ученик сдаёт тест в телефоне, система его проверяет, родитель сразу видит результат. На тарифе Pro есть и Арена (живые дискуссии) для учеников, и финансы для центра."]],
      ["Как работает автоматическая посещаемость?", ["Центр отмечает свою территорию на карте. После начала урока приложение отмечает ученика, если он на этой территории, расстояние проверяет и сервер. Учитель или администратор может отметить и вручную. Автоматическая отметка доступна на тарифе Pro и выше."]],
      ["Где работает Acadium?", ["Панель управления открывается в браузере, устанавливать ничего не нужно. Приложение ученика и родителя работает на Android 7.0 и новее. Сайт доступен на узбекском, русском и английском."]],
      ["Сколько стоит Acadium?", ["Цена зависит от размера учреждения и тарифа. Рассчитаем её для вашего центра во время демо."]],
      ["Acadium.uz и acadium.com — это одно и то же?", ["Нет. Acadium.uz — это образовательная платформа для учебных центров и школ Узбекистана. С зарубежным acadium.com он не связан."]],
    ],
  },
  en: {
    title: "What is Acadium? — platform for learning centers and schools",
    desc: "What Acadium is, who it is for and how it works: a platform for learning centers and schools in Uzbekistan with exams, live debates, grades and a parent app.",
    h1: "What is Acadium?", home: "Home", demo: "Request a demo", login: "Sign in to the panel", theme: "Languages",
    notCom: "The acadium.uz project from Uzbekistan. Not affiliated with the online learning platform acadium.com.",
    sections: [
      ["Who is Acadium for?", ["Learning centers and schools. Everyone gets their own screen:"],
        ["Directors and admins run the whole center from a web panel.", "Teachers manage their groups, attendance, homework and grades.", "Students see their schedule, homework and grades, and take exams.", "Parents follow attendance, grades and exam results on their phone."]],
      ["What can Acadium do?", [],
        ["Exams: tests are checked by the system.", "Arena (Pro and above): live debates for students.", "Homework: deadlines and who has submitted.", "Grades: visible to the student and the parent.", "Schedule: a weekly timetable by group.", "Attendance: who is present, late or absent.", "Finance (Pro and above): payments, debts, expenses and salaries."]],
      ["How is Acadium different from a regular CRM?", ["A CRM mainly keeps track of clients and payments. Acadium works with the learning itself: students take tests on their phone, the system checks them and parents see the result right away. The Pro plan also adds the Arena (live debates) for students and finance for the center."]],
      ["How does automatic attendance work?", ["The center marks its area on a map. Once class starts, the app marks a student who is inside that area, and the server checks the distance too. A teacher or admin can also mark by hand. Automatic marking is available on the Pro plan and above."]],
      ["Where does Acadium run?", ["The management panel opens in a browser with nothing to install. The student and parent app runs on Android 7.0 and newer. The website is in Uzbek, Russian and English."]],
      ["How much does Acadium cost?", ["It depends on the size of the institution and the plan. We work it out for your center during the demo."]],
      ["Is acadium.uz the same as acadium.com?", ["No. Acadium.uz is a learning platform for learning centers and schools in Uzbekistan. It is not affiliated with acadium.com."]],
    ],
  },
};

export function aboutPage({ lang, LANGS, SITE, word, attr, text }) {
  const a = ABOUT[lang], home = LANGS[lang].path, url = `${SITE}${home}about/`;
  const org = { "@id": `${SITE}/#org` };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", ...org, name: "Acadium", url: `${SITE}/`, logo: `${SITE}/logo-mark.png`, email: "demo@acadium.uz", description: word(lang, "faq.a0"), disambiguatingDescription: a.notCom },
      { "@type": "AboutPage", url, name: a.title, description: a.desc, inLanguage: lang, about: org, publisher: org },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Acadium", item: SITE + home }, { "@type": "ListItem", position: 2, name: a.h1, item: url }] },
    ],
  };
  const og = (p, c) => `  <meta property="og:${p}" content="${attr(c)}" />`;
  const names = { uz: "O‘zbekcha", ru: "Русский", en: "English" };
  return `<!DOCTYPE html>
<!-- build-pages.mjs yasagan: qo'lda tahrirlamang, matn about.mjs da -->
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${text(a.title)}</title>
  <meta name="description" content="${attr(a.desc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#f5f6fa" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="512x512" href="/logo-mark.png" />
  <link rel="apple-touch-icon" href="/logo-mark.png" />
  <link rel="canonical" href="${url}" />
${[...Object.entries(LANGS), ["x-default", LANGS.uz]].map(([l, { path }]) => `  <link rel="alternate" hreflang="${l}" href="${SITE}${path}about/" />`).join("\n")}
${[og("type", "article"), og("site_name", "Acadium"), og("url", url), og("title", a.title), og("description", a.desc), og("image", `${SITE}/og-${lang}.png`), og("locale", LANGS[lang].locale)].join("\n")}
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script>
    (function () {
      var t; try { t = localStorage.getItem("acadium-theme"); } catch (e) {}
      if (t !== "dark" && t !== "light") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      document.documentElement.dataset.theme = t;
    })();
  </script>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-wrap">
      <a href="${home}" class="logo"><img class="logo-mark" src="/glass-mark.webp" alt="" width="40" height="40" /> Acadium</a>
      <a href="${home}#contact" class="btn btn-primary about-cta">${text(a.demo)}</a>
    </div>
  </header>
  <main class="about">
    <article class="container">
      <h1>${text(a.h1)}</h1>
      <p class="about-lead">${text(word(lang, "faq.a0"))}</p>
${a.sections.map(([h, ps, list]) => `      <section>\n        <h2>${text(h)}</h2>\n${ps.map((p) => `        <p>${text(p)}</p>\n`).join("")}${list ? `        <ul>\n${list.map((l) => `          <li>${text(l)}</li>`).join("\n")}\n        </ul>\n` : ""}      </section>`).join("\n")}
      <p class="about-actions"><a class="btn btn-primary" href="${home}#contact">${text(a.demo)}</a> <a class="btn btn-ghost" href="https://app.acadium.uz/login">${text(a.login)}</a></p>
    </article>
  </main>
  <footer class="site-footer">
    <div class="container about-foot">
      <nav aria-label="${attr(a.theme)}">${Object.keys(LANGS).map((l) => l === lang ? `<b>${names[l]}</b>` : `<a href="${LANGS[l].path}about/" hreflang="${l}" lang="${l}">${names[l]}</a>`).join(" ")}</nav>
      <a href="${home}">${text(a.home)}</a>
      <a href="mailto:demo@acadium.uz">demo@acadium.uz</a>
    </div>
  </footer>
  <script src="/visit.js" defer></script>
</body>
</html>
`;
}
