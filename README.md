# cattivole.github.io

Страницы поддержки и политики конфиденциальности моих приложений.
Support pages and privacy policies for my apps.

**https://cattivole.github.io/**

| Приложение / App | Страницы / Pages |
| --- | --- |
| **ATEM Control** — пульт для видеомикшеров Blackmagic ATEM / a control surface for Blackmagic ATEM switchers. iPhone | [О приложении / About](https://cattivole.github.io/atemcontrol/) · [Поддержка / Support](https://cattivole.github.io/atemcontrol/support.html) · [Политика / Privacy](https://cattivole.github.io/atemcontrol/privacy.html) |
| **ATEM Tally** — сигнал эфира для операторов камер / a tally light for camera operators. iPhone, Apple Watch | [О приложении / About](https://cattivole.github.io/atemtally/) · [Поддержка / Support](https://cattivole.github.io/atemtally/support.html) · [Политика / Privacy](https://cattivole.github.io/atemtally/privacy.html) |
| **CoverCast** — Now Playing для винила / for vinyl. iPhone, iPad, Apple TV, Android TV | [О приложении / About](https://cattivole.github.io/covercast/) · [Поддержка / Support](https://cattivole.github.io/covercast/support.html) · [Политика / Privacy](https://cattivole.github.io/covercast/privacy.html) · [Политика Apple TV / Apple TV privacy](https://cattivole.github.io/covercast/privacy-tv.html) |
| **Learn Notes** («Учить Ноты») — ноты на стане, пианино, слух и гитара / reading music: staff, piano, ear and guitar. iPhone, iPad | [О приложении / About](https://cattivole.github.io/learnnotes/) · [Поддержка / Support](https://cattivole.github.io/learnnotes/support.html) · [Политика / Privacy](https://cattivole.github.io/learnnotes/privacy.html) |
| **Фото Логгер / Film Photo Logger** — журнал плёночной съёмки и таймер проявки / a film shooting log and development timer. iPhone, iPad | [О приложении / About](https://cattivole.github.io/photologger/) · [Поддержка / Support](https://cattivole.github.io/photologger/support.html) · [Политика / Privacy](https://cattivole.github.io/photologger/privacy.html) |
| **Plexis** (Plexis Graph) — граф связей сети и угроз / a link graph of networks and threats. iPhone, Mac | [О приложении / About](https://cattivole.github.io/plexis/) · [Поддержка / Support](https://cattivole.github.io/plexis/support.html) · [Политика / Privacy](https://cattivole.github.io/plexis/privacy.html) |
| **Probe Lab** — карманная лаборатория цифровой безопасности / a pocket digital-security lab. iPhone | [Поддержка / Support](https://cattivole.github.io/probelab/) · [Политика / Privacy](https://cattivole.github.io/probelab/privacy.html) |
| **Spectra** — проверка сети, Bluetooth и ссылок; до версии 2.0 Probe Lab / network, Bluetooth and link checks; Probe Lab until version 2.0. iPhone ([исходный код / source](https://github.com/CattivoLe/Spectra)) | [Поддержка / Support](https://cattivole.github.io/spectra/) · [Политика / Privacy](https://cattivole.github.io/spectra/privacy.html) |
| **Veilix** — секреты внутри обычных фотографий / secrets inside ordinary photos. iPhone, iPad, Android ([исходный код / source](https://github.com/CattivoLe/Veilix)) | [О приложении / About](https://cattivole.github.io/veilix/) · [Поддержка / Support](https://cattivole.github.io/veilix/support.html) · [Политика / Privacy](https://cattivole.github.io/veilix/privacy.html) |
| **VideoHub Control** — пульт для Blackmagic Videohub и AJA KUMO / a remote for Blackmagic Videohub and AJA KUMO routers. iPhone, iPad | [О приложении / About](https://cattivole.github.io/videohubcontrol/) · [Поддержка / Support](https://cattivole.github.io/videohubcontrol/support.html) · [Политика / Privacy](https://cattivole.github.io/videohubcontrol/privacy.html) |

## Вопросы и ошибки / Questions and bugs

Создайте обращение в [Issues](https://github.com/CattivoLe/CattivoLe.github.io/issues/new)
и укажите приложение в заголовке: `[ATEM Control] …`, `[ATEM Tally] …`,
`[CoverCast] …`, `[Film Photo Logger] …`, `[Learn Notes] …`, `[Spectra] …` или `[VideoHub Control] …`.
Вопросы по Veilix — в [его репозитории](https://github.com/CattivoLe/Veilix/issues).
Напишите модель устройства, версию системы и что происходило.

Open an [issue](https://github.com/CattivoLe/CattivoLe.github.io/issues/new) with
the app's name in the title — `[CoverCast] …`, `[Film Photo Logger] …`, `[Learn Notes] …`, `[Spectra] …` or
`[VideoHub Control] …` — and include
your device model, system version and what happened.
Veilix questions go to [its own repository](https://github.com/CattivoLe/Veilix/issues).

---

## Для себя: как устроен сайт

Обычные статические страницы, без сборки. GitHub Pages публикует ветку `main`
из корня; `.nojekyll` отключает Jekyll, файлы отдаются как есть.

**Одно место для всех страниц.** Локальная копия этого репозитория одна —
`~/Develop/PrivacyPolicies`, рядом с проектами приложений. Внутрь проектов сайт
не клонируется: они ссылаются на него как на `../PrivacyPolicies`
(`Tools/site_images.py` CoverCast пишет картинки в `../PrivacyPolicies/covercast/img/`).
Все правки страниц, коммиты и `git push` — отсюда. Коммиты — с личного адреса:
`git config user.email 42239507+CattivoLe@users.noreply.github.com`.

```
├── index.html            список приложений
├── style.css             общий стиль (светлая и тёмная тема)
├── lang.js               выбор раздела по языку браузера
├── 404.html
├── covercast/
│   ├── index.html        о приложении      → Marketing URL
│   ├── support.html      поддержка         → Support URL
│   ├── privacy.html      политика          → Privacy Policy URL (и Google Play)
│   ├── privacy-tv.html   политика Apple TV → Apple TV Privacy Policy, тот же текст
│   ├── page.css          свой акцент и стили картинок поверх ../style.css
│   ├── icon.png
│   └── img/              скриншоты; делает Tools/site_images.py в репозитории CoverCast (пишет сюда)
├── learnnotes/
│   ├── index.html        о приложении      → Marketing URL
│   ├── support.html      поддержка         → Support URL
│   ├── privacy.html      политика          → Privacy Policy URL (и ссылка в Настройках приложения)
│   ├── page.css          индиго поверх ../style.css
│   ├── icon.png
│   └── img/              скриншоты из StoreAssets/Release-2.2/_raw/iphone репозитория NotesTrainer
├── photologger/
│   ├── index.html        о приложении      → Marketing URL
│   ├── support.html      поддержка         → Support URL
│   ├── privacy.html      политика          → Privacy Policy URL (и ссылка на экране покупки)
│   ├── page.css          оранжевый акцент (#c25400 / #ff9f0a) поверх ../style.css
│   ├── icon.png
│   └── img/              скриншоты из ScreenShots/6.5 {RUS,ENG} репозитория PhotoLogger, свой язык в каждом разделе
├── plexis/
│   ├── index.html        о приложении      → Marketing URL
│   ├── support.html      поддержка         → Support URL (и ссылка в «О приложении»)
│   ├── privacy.html      политика          → Privacy Policy URL (и ссылка в «О приложении»)
│   ├── page.css          фиолетовый акцент (#5b3fd6 / #a08bff) поверх ../style.css
│   └── icon.png
├── probelab/             прежнее имя Spectra: на эти адреса ссылаются версии до 2.0
│   ├── index.html        поддержка         → Support URL
│   ├── privacy.html      политика          → Privacy Policy URL
│   └── icon.png
├── spectra/
│   ├── index.html        о приложении и поддержка → Marketing URL и Support URL
│   ├── privacy.html      политика          → Privacy Policy URL (и ссылка в «О Spectra»)
│   ├── page.css          коралловый акцент (#c23a26 / #ff8069) поверх ../style.css
│   ├── icon.png
│   └── img/              скриншоты из ios/fastlane/screenshots репозитория Spectra
├── atemcontrol/
│   ├── index.html        о приложении      → Marketing URL
│   ├── support.html      поддержка         → Support URL
│   ├── privacy.html      политика          → Privacy Policy URL
│   ├── page.css          синий акцент и стили картинок поверх ../style.css
│   ├── icon.png
│   └── img/              скриншоты из AppStore/Screenshots репозитория ATEMControl
├── atemtally/
│   ├── index.html        о приложении      → Marketing URL
│   ├── support.html      поддержка         → Support URL
│   ├── privacy.html      политика          → Privacy Policy URL
│   ├── page.css          красный акцент и стили картинок поверх ../style.css
│   ├── icon.png
│   └── img/              скриншоты из AppStore/raw репозитория ATEMTally
├── veilix/
│   ├── index.html        о приложении      → Marketing URL
│   ├── support.html      поддержка         → Support URL
│   ├── privacy.html      политика          → Privacy Policy URL
│   ├── page.css          фиолетовый акцент поверх ../style.css
│   ├── icon.png
│   └── img/              скриншоты: iPhone из store/ репозитория iOS, Android из docs/images Veilix
└── videohubcontrol/
    ├── index.html        о приложении      → Marketing URL
    ├── support.html      поддержка         → Support URL
    ├── privacy.html      политика          → Privacy Policy URL
    ├── page.css          оранжевый акцент и стили картинок поверх ../style.css
    ├── icon.png
    └── img/              скриншоты из AppStore/screenshots репозитория VideoHubControl
```

Каждая страница двуязычная: секции `#en` и `#ru` на одной странице, английская
первой, `<title>` и описание тоже на английском. Ссылки внутри раздела ведут на
`…#en` или `…#ru`. Без якоря `lang.js` отправляет русскоязычный браузер к `#ru`.
Страницы «О приложении» ссылаются на https://veilixlab.com/.

Адреса вписаны в самих приложениях и в `fastlane/metadata/*/` их репозиториев
(у Spectra ещё в `ios/Editions/Store/AppLinks.swift`). **Не переименовывайте файлы
и папки** — сломаются ссылки в App Store и Google Play.

Политика Apple TV повторяет текст из поля Apple TV Privacy Policy в App Store
Connect: меняете одно — меняйте и другое, вместе с датой «Действует с…».

### Новое приложение

1. Скопируйте `probelab/` в папку с коротким именем, например `myapp/`;
   замените тексты, иконку и `<title>`. Общий стиль подключается как
   `../style.css`, свой акцент — отдельным `page.css`, как у CoverCast.
2. Добавьте строку в таблицу в корневом `index.html` и в этот README.
3. В приложении ссылайтесь на `https://cattivole.github.io/myapp/`,
   `…/myapp/privacy.html`, а обращения —
   `https://github.com/CattivoLe/CattivoLe.github.io/issues/new?title=%5BMyApp%5D%20`.
4. Закоммитьте и запушьте в `main` — страница появится через минуту-две.

Не создавайте отдельный репозиторий с включёнными Pages под тем же именем, что
и папка: он займёт адрес `cattivole.github.io/<имя>/` вместо неё.

### Проверить локально

```bash
python3 -m http.server 8000
```

и открыть http://localhost:8000/.
