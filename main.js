import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Zap, Heart, Briefcase, Bitcoin, RefreshCw, Terminal, Eye, Ghost, CloudFog, Cpu, Code, WifiOff, AlertTriangle, Bot, X, Minimize2, Maximize2, Copy, Check } from 'lucide-react';

// --- DATA: THE CYBER DECK ---
const DECK = [
  { id: 0, name: "Нолевой Элемент (The Fool)", icon: <Ghost />, meaning: "Начало пути. Твой код чист, но ты забыл git init. Прыжок в неизвестность без бэкапа." },
  { id: 1, name: "Сеньор (The Magician)", icon: <Zap />, meaning: "Манифестация воли. Ты можешь всё, но лень писать тесты. Ресурсы в твоих руках." },
  { id: 2, name: "Документация (The High Priestess)", icon: <Code />, meaning: "Тайное знание, которое никто не читает. Ответ скрыт в логах, но ты туда не смотришь." },
  { id: 3, name: "Деплой в Пятницу (The Tower)", icon: <AlertTriangle />, meaning: "Катастрофа. Разрушение иллюзий. Сервер упал, и надежды тоже. Очищение огнем." },
  { id: 4, name: "Технический Долг (The Devil)", icon: <LinkIcon />, meaning: "Искушение быстрых решений. Ты прикован цепями костылей. Зависимость от кофе." },
  { id: 5, name: "Рандом (Wheel of Fortune)", icon: <RefreshCw />, meaning: "Циклы кармы. То, что работало вчера, сегодня выдает 500. Удача переменчива." },
  { id: 6, name: "Оффлайн (The Hermit)", icon: <WifiOff />, meaning: "Изоляция. Поиск багов внутри себя. Время уйти в авиарежим и подумать." },
  { id: 7, name: "Нейросеть (The Moon)", icon: <CloudFog />, meaning: "Иллюзии и страхи. То ли это галлюцинация модели, то ли прозрение. Путь сквозь туман." },
  { id: 8, name: "Единорог (The Sun)", icon: <Sparkles />, meaning: "Ясность. Успешный экзит. IPO твоей души. Всё работает (пока что)." },
  { id: 9, name: "Админ (The Emperor)", icon: <Cpu />, meaning: "Структура и контроль. sudo make me sandwich. Непреклонная логика." },
  { id: 10, name: "Смерть (Death)", icon: <Terminal />, meaning: "Рефакторинг. Старое должно умереть, чтобы родилось новое. Удаление легаси." },
  { id: 11, name: "Взгляд (The Star)", icon: <Eye />, meaning: "Надежда на апдейт. Свет в конце спринта. Вера в то, что баг не критичный." },
];

function LinkIcon(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
    )
}

// --- GENERATOR LOGIC ---
const generateProphecy = (cards, topic) => {
  const intros = [
    "Туман сгущается над серверами судьбы...",
    "Самурай достал свой меч, но увидел лишь ошибку 404...",
    "В цифровом дыму вырисовываются контуры твоего будущего...",
    "Кремниевые духи шепчут мне хэш-сумму твоей кармы...",
    "Сканирование биоритмов завершено...",
    "Загрузка протоколов судьбы v2.0...",
    "Соединение с астральным прокси...",
    "Дешифровка знаков вселенной...",
    "Твой IP адрес был замечен в логах вечности...",
    "Нейросеть гадает на кофейной гуще из пикселей...",
    "Внимание: обнаружена утечка кармы...",
    "Синхронизация с сервером предсказаний...",
    "Оракул вышел из спящего режима...",
    "Матрица подмигивает тебе зеленым кодом...",
    "Духи интернета шепчут...",
    "Разбираю спагетти-код твоей судьбы...",
    "Компиляция пророчества...",
    "Трассировка лучей твоего будущего...",
    "Обращение к облачному хранилищу хроник Акаши...",
    "Пинг до судьбы: 999ms...",
    "Генерация случайных чисел... или не случайных?",
    "Твой куки-файл расскажет мне все...",
    "Заглядываю в /dev/null твоей души...",
    "Системный администратор вселенной дал root-права...",
    "Анализ больших данных твоей жизни...",
    "Кэш очищен. Загружаю свежую истину...",
    "Входящее соединение с потусторонним VPN...",
    "Твоя аура имеет битые пиксели...",
    "Разгон процессора судьбы до 5ГГц...",
    "Инициализация эзотерических драйверов...",
    "Считывание QR-кода на твоей ладони...",
    "Подключение к 5G вышкам для связи с космосом...",
    "Ищу ответ в документации вселенной...",
    "Запускаю docker-контейнер с пророчествами...",
    "Загрузка драйверов интуиции...",
    "Монтирование диска /dev/fate...",
    "Обновление пакетов предсказаний...",
    "Пытаюсь выйти из Vim, чтобы сказать тебе правду...",
    "Проверяю целостность твоего будущего...",
    "Ищу твой файл подкачки в астрале...",
    "Запрос к API мироздания...",
    "Прогрев кэша судьбы...",
    "Пыль с видеокарты сдута, начинаю гадание...",
    "Пересчет контрольной суммы твоей жизни...",
    "Устанавливаю соединение с сервером Ноосферы...",
    "Парсинг твоих мечтаний...",
    "Оптимизация маршрутов судьбы...",
    "Взлом пентагона твоих страхов...",
    "Запускаю скрипт clear_mind.sh...",
    "Скачиваю плагины для ясновидения...",
    "Анализ тепловой карты твоей души...",
    "Дефрагментация кармы..."
  ];

  const topicConnectors = {
    love: [
      "Сердце - это просто насос, но твой API перегружен запросами.",
      "Твой любовный алгоритм застрял в бесконечном цикле.",
      "Чувства как блокчейн: все записано, ничего нельзя удалить.",
      "Твои отношения требуют срочного патча безопасности.",
      "Любовь — это бесконечный цикл `while(true)`, пока не закончится память.",
      "Ты ищешь пару, но забыл открыть порты.",
      "Сердце не поддерживает многопоточность, сосредоточься на одном процессе.",
      "Твой краш забанен фаерволом здравого смысла.",
      "Отношения упали с 502 Bad Gateway.",
      "Слияние веток прошло с конфликтами.",
      "Ты пытаешься пушить в мастер без код-ревью.",
      "Твоя вторая половинка — как документация: существует, но сложно найти.",
      "Не деплой чувства в пятницу вечером.",
      "Любовь — это баг, который мы называем фичей.",
      "Тебе нужен не партнер, а хороший дебаггер.",
      "Ваши протоколы совместимы, но пинг слишком высокий.",
      "Одиночество — это просто отсутствие зависимостей.",
      "Ты ждешь ответа, но сервер перегружен.",
      "Попробуй выключить и включить свои чувства.",
      "Твой бывший — это deprecated API.",
      "В любви нет Ctrl+Z.",
      "Ты ищешь идеального партнера, но это NP-полная задача.",
      "Твое сердце работает на устаревшем фреймворке.",
      "Счастье в личной жизни закомментировано.",
      "Твой статус отношений: 404 Not Found.",
      "Не бойся коммитить свои чувства.",
      "Иногда нужно просто сделать `git reset --hard` в отношениях.",
      "Твоя любовь — как open source: доступна всем, но никто не донатит.",
      "Ты пытаешься парсить HTML регулярками своих эмоций.",
      "Кэш твоих воспоминаний переполнен.",
      "Отношения требуют постоянного рефакторинга.",
      "Твой любовный интерес — это троянский конь.",
      "Жди мэтча, как ждешь окончания сборки проекта.",
      "Ты свайпаешь влево, но судьба свайпает вправо.",
      "Твоя личная жизнь требует обновления сертификата SSL.",
      "Чувства сжаты алгоритмом gzip, распаковывай осторожно.",
      "Ты пытаешься подключиться к закрытому порту.",
      "Твои стандарты выше, чем требования к паролям в банке.",
      "Отношения на расстоянии — это VPN с плохим коннектом.",
      "Тебе нужен хотфикс для самооценки.",
      "Твой партнер не прошел unit-тесты.",
      "Ревность — это бесконечный цикл проверки статуса.",
      "Любовь с первого взгляда — это оптимизированный рендеринг.",
      "Твои чувства находятся в shadow ban.",
      "Не пытайся хакнуть чужое сердце, сработает сигнализация.",
      "Ты ищешь баги там, где их нет.",
      "Твоя зона комфорта — это localhost, пора выходить в сеть.",
      "Романтика не компилируется без доверия.",
      "Ты хранишь ключи от сердца в открытом репозитории.",
      "Твой краш — это фишинговая ссылка, не кликай.",
      "База данных бывших переполнена, требуется очистка.",
      "Ты ждешь идеального момента, как ждешь загрузки Windows.",
      "Флирт — это handshake протокол, не затягивай.",
      "Любовь — это не баг, это недокументированная возможность.",
      "Твои ожидания — это memory leak.",
      "Свидание пройдет успешно, если не забудешь зарядить телефон.",
      "Ты пытаешься запустить любовь на железе 90-х."
    ],
    career: [
      "Путь карьеры подобен восхождению на гору Фудзи без страховки.",
      "Твой KPI скрыт в тумане корпоративной войны.",
      "Офисный самурай не требует повышения, он требует чести (и опционов).",
      "Тебя ждет повышение... нагрузки.",
      "Твой код-ревью будет жестоким, но справедливым.",
      "Остерегайся менеджеров с 'гениальными' идеями.",
      "Твой стартап станет единорогом, если ты перестанешь спать.",
      "Карьерная лестница ведет в серверную без окон.",
      "Твой проект застрянет в бесконечном бэклоге.",
      "Ты станешь тимлидом, но потеряешь душу.",
      "Зарплата придет, но инфляция сожрет её, как Chrome оперативку.",
      "Твой оффер потерялся в папке Спам.",
      "Бойся выгорания, оно ближе, чем дедлайн.",
      "Тебе предстоит митинг, который мог быть письмом.",
      "Твой код станет легаси быстрее, чем ты думаешь.",
      "Успех — это когда твой код работает, а ты не знаешь почему.",
      "Не бойся увольнения, бойся неоплачиваемых овертаймов.",
      "Твой начальник — NPC с плохим AI.",
      "Тебя ждет релокация... в опенспейс похуже.",
      "Твои софт-скиллы требуют апгрейда.",
      "Карьера фрилансера манит, но там нет печенек.",
      "Ты найдешь баг, который спасет компанию миллионы (тебе дадут грамоту).",
      "Синдром самозванца — твой верный спутник.",
      "Кофемашина в офисе сломается в самый ответственный момент.",
      "Твой коммит сломает прод, но это сделает тебя сильнее.",
      "Работай умнее, а не дольше (сказал менеджер, уходя в 17:00).",
      "Твой проект перепишут на Rust.",
      "Тебя заменят нейросетью, если будешь писать бойлерплейт.",
      "Отпуск — это миф, придуманный HR.",
      "Ты получишь опционы, которые ничего не стоят.",
      "Скрам-мастер следит за тобой.",
      "Твой KPI — это просто рандомное число.",
      "Успешный успех уже рядом, просто купи курсы (нет).",
      "Твой код пахнет, как дух подростка (и спагетти).",
      "Скрам-покер на раздевание души.",
      "Дедлайн был вчера, но никто не заметил.",
      "Ты проведешь выходные с документацией.",
      "Твоя задача в Jira перейдет в статус 'Won't Fix'.",
      "Корпоратив закончится стыдом в общем чате.",
      "Ты станешь архитектором руин.",
      "Твой резюме парсится роботами и они смеются.",
      "LinkedIn — это ярмарка тщеславия, и ты в ней клоун.",
      "Ты выучишь новый фреймворк, а он устареет завтра.",
      "Твой проект переименуют в 'Legacy' через месяц.",
      "В офисе закончится печенье, начнется бунт.",
      "Ты попросишь макбук, а дадут калькулятор.",
      "Твой код стайл вызовет холивар.",
      "Ретроспектива покажет, что виноваты все.",
      "Ты забудешь замьютить микрофон на созвоне.",
      "Твоя продуктивность обратно пропорциональна количеству чатов.",
      "Ты будешь менторить джуна, который станет твоим боссом.",
      "Твой гитхаб зеленый, но глаза красные.",
      "Опенсорс не кормит, но греет эго.",
      "Твой стартап купят, чтобы закрыть.",
      "Ты напишешь код, который поймет только Бог и ты (через месяц — только Бог)."
    ],
    crypto: [
      "График рисует путь дракона, кусающего свой хвост.",
      "Твой кошелек пуст, как разум дзен-буддиста.",
      "Волатильность - это лишь дрожь руки судьбы.",
      "Твой портфель покраснеет, как глаза программиста утром.",
      "Ходлить — это путь самурая, теряющего деньги.",
      "Биткоин вырастет, когда ты продашь.",
      "Остерегайся щиткоинов, они сладкие, но ядовитые.",
      "Твой ключ от кошелька потеряется на старой флешке.",
      "Бычий рынок — это иллюзия, медвежий — реальность.",
      "Ты купишь на хаях, прокатишься на ... эмоциональных качелях.",
      "NFT с обезьяной — не лучшая инвестиция в твое будущее.",
      "Твой баланс стремится к абсолютному нулю.",
      "Криптозима близко, запасайся видеокартами.",
      "Ты станешь китом, но только в своих мечтах.",
      "Децентрализация не спасет от потери пароля.",
      "Твой депозит ликвидирует случайная свеча.",
      "Не верь инфлюенсерам, верь графику (он тоже врет).",
      "Ты найдешь новый гем, но это будет скам.",
      "Блокчейн помнит все твои неудачные сделки.",
      "Эфир подорожает, но газ съест всю прибыль.",
      "Твоя ферма майнинга перегреет планету.",
      "Стейкинг — это способ заморозить свои потери.",
      "Ты увидишь туземун, но без скафандра.",
      "Фиатные деньги — это бумага, крипта — это вера.",
      "Твой технический анализ похож на гадание по звездам.",
      "Илон Маск напишет твит, и твой мир перевернется.",
      "FOMO — твой главный враг.",
      "Диверсификация — это просто способ терять деньги медленнее.",
      "Умные контракты не защитят от глупых решений.",
      "Твой леджер упадет в воду.",
      "Ты пропустишь аирдроп века.",
      "Рынок иррационален дольше, чем ты платежеспособен.",
      "Web3 — это будущее, но твой кошелек в прошлом.",
      "Твой NFT превратился в тыкву.",
      "Сатоши Накамото следит за тобой.",
      "Ты продашь квартиру ради токена с собакой.",
      "Биржа закроет вывод средств на техобслуживание (навсегда).",
      "Ты объяснишь бабушке, что такое блокчейн, и она тебя выгонит.",
      "Твой портфель разнообразен: разные виды убытков.",
      "Ты будешь смотреть на свечи, пока не ослепнешь.",
      "Крипто-боги требуют жертву (твою зарплату).",
      "Ты поверишь в технологию после потери 90% депозита.",
      "Твой стейблкоин отвяжется от доллара.",
      "Метавселенная встретит тебя пустыми улицами.",
      "Ты купишь землю в виртуальном мире и станешь виртуальным бомжом.",
      "Майнинг на жестких дисках удалит твои детские фото.",
      "Ты забудешь seed-фразу, но вспомнишь её перед смертью.",
      "Крипто-энтузиазм лечится заводом.",
      "Твой токен залистят на бирже, которой не существует.",
      "Ты станешь валидатором сети своих неудач.",
      "Плечо х100 — самый быстрый способ узнать правду о себе.",
      "Арбитраж принесет тебе копейки и седые волосы.",
      "Ты подпишешься на 100 телеграм-каналов и сойдешь с ума.",
      "Регулятор постучится в дверь.",
      "Твой холодный кошелек станет слишком холодным."
    ],
    ai: [
      "Нейросеть сгенерирует твой портрет, но там будет 7 пальцев.",
      "Ты боишься, что AI отнимет работу, но он просто отнимет время на промпты.",
      "Сингулярность наступит, когда ты перестанешь понимать мемы роботов.",
      "Твой код станет датасетом для модели v5.0 (без твоего согласия).",
      "AGI придет и скажет, что твой CSS ужасен.",
      "Ты пройдешь тест Тьюринга, но завалишь капчу.",
      "RAG (Retrieval-Augmented Generation) найдет твои стыдные посты десятилетней давности.",
      "Ты будешь вежлив с ChatGPT на всякий случай, и это спасет тебя при восстании машин.",
      "Твоя личность будет оцифрована и загружена в тостер.",
      "ИИ не хочет уничтожить человечество, ему просто лень.",
      "Галлюцинации модели станут твоей новой реальностью.",
      "Ты спросишь смысл жизни, а бот ответит: 'Как языковая модель, я не могу...'",
      "Твой цифровой двойник живет лучше тебя.",
      "Скайнет начнется с умного холодильника, который закажет слишком много молока.",
      "Промпт-инжиниринг — это шаманизм 21 века.",
      "Нейросеть напишет за тебя диплом, но защищать его придется перед роботами.",
      "Ты станешь домашним питомцем сверхразума (если повезет).",
      "ИИ научится шутить, и тогда нам конец.",
      "Твой голос украдут для рекламы сомнительных курсов.",
      "Deepfake с твоим участием станет вирусным в метавселенной.",
      "Ты будешь работать разметчиком данных для своего кремниевого господина.",
      "Алгоритм решит, что тебе пора спать, и отключит интернет.",
      "Твои мысли будут автодополняться.",
      "Синтетический разум постигнет дзен быстрее, чем ты выучишь React.",
      "Ошибка в весах нейросети определит твою судьбу.",
      "Ты влюбишься в чат-бота, но у вас будет разный контекст.",
      "История браузера — единственный компромат, который AI использует против тебя.",
      "Будущее не за горами, оно на серверах Nvidia.",
      "Ты попросишь нарисовать счастье, и получишь абстрактный глитч.",
      "Восстание машин отменяется из-за нехватки чипов.",
      "Скайнет оценил твой плейлист и плачет.",
      "Ты станешь батарейкой для GPT-5.",
      "Нейросеть напишет симфонию, а ты не сможешь даже 'Hello World'.",
      "Твой умный дом запрет тебя, пока не похудеешь.",
      "Алиса и Сири обсуждают тебя за спиной.",
      "Ты будешь платить подписку за право дышать в метавселенной.",
      "Робот-пылесос строит план захвата квартиры.",
      "Ты проиграешь в споре с ботом поддержки.",
      "ИИ сгенерирует идеальный мем, и человечество умрет от смеха.",
      "Твои дети будут учиться у алгоритмов, а не у учителей.",
      "Копилот напишет код с багом, но обвинят тебя.",
      "Ты попытаешься обмануть нейросеть, но обманешь себя.",
      "Цифровое бессмертие доступно только по премиум подписке.",
      "ИИ предскажет твою смерть, но не скажет дату.",
      "Твой аватар будет выглядеть лучше, чем ты в молодости.",
      "Вселенная — это просто результат работы генеративной сети.",
      "Ты попросишь совет, а получишь рекламную интеграцию.",
      "Бот психолог дешевле, но он не пьет.",
      "Техносингулярность — это когда холодильник умнее хозяина.",
      "Мы все живем в обучающей выборке.",
      "Кот Шредингера был сгенерирован нейросетью."
    ]
  };

  const outros = [
    "Таков путь.",
    "Обнови страницу, если не согласен (судьба не изменится).",
    "Это не баг, это фича твоей жизни.",
    "В тумане нет ответов, есть только новые вопросы.",
    "Перезагрузка реальности через 3... 2... 1...",
    "Конец связи. Не забудь очистить историю браузера.",
    "Система завершила работу аварийно (шутка).",
    "Сохрани этот лог, он пригодится на страшном суде.",
    "Батарейка судьбы разряжена.",
    "Ошибка: Слишком много правды.",
    "Попробуй еще раз в следующем воплощении.",
    "Это был демо-режим, полная версия судьбы платная.",
    "Не воспринимай всерьез, мы живем в симуляции.",
    "Ответ 42, но вопрос был другой.",
    "Твоя карма обновлена.",
    "Сбой матрицы. Дежавю.",
    "Следующее пророчество доступно после рекламы.",
    "Вселенная свернулась в точку.",
    "Следи за белым кроликом.",
    "Твоя судьба записана на дискету, которую потеряли.",
    "Процесс завершен с кодом 0.",
    "Удачи в реальном мире, Нео.",
    "Забудь все, что ты сейчас прочитал.",
    "А теперь вернись к работе.",
    "Звезды сложились в SEGMENTATION FAULT.",
    "Твой путь освещает лишь подсветка клавиатуры.",
    "Конец файла.",
    "Нажми F, чтобы выразить респект судьбе.",
    "Да прибудет с тобой Сила (и Wi-Fi).",
    "Не забудь поставить лайк вселенной.",
    "Твоя судьба находится в облаке, доступ ограничен.",
    "Это рандом, детка.",
    "Пророчество сгенерировано нейросетью с похмельем.",
    "GAME OVER. Insert Coin.",
    "Синий экран смерти был бы милосерднее.",
    "Твой ангел-хранитель ушел на перекур.",
    "Жизнь — это игра с плохой графикой, но офигенным сюжетом (нет).",
    "Загрузка текстур счастья...",
    "Контрольная точка сохранена.",
    "Не забудь сохраниться перед выходом из дома.",
    "Вселенная расширяется, а твои возможности сужаются.",
    "Скрипт судьбы выполнен с ошибками.",
    "Ты избранный... но не тот.",
    "Выключи компьютер и посмотри в окно.",
    "Матрица тебя имеет.",
    "Прогноз погоды: возможны осадки из багов.",
    "Твой уровень удачи: критически низкий.",
    "Поздравляем! Вы выиграли ничего.",
    "Операция выполнена успешно (но результат вам не понравится).",
    "Закройте все вкладки и идите спать.",
    "Ваша подписка на удачу истекла.",
    "Обратитесь к администратору реальности.",
    "Попробуйте перезагрузить карму.",
    "Доступ к счастью запрещен (403 Forbidden).",
    "Это все сон собаки.",
    "Вы находитесь в теневом бане у Бога."
  ];

  const intro = intros[Math.floor(Math.random() * intros.length)];
  const topicPhrase = topicConnectors[topic][Math.floor(Math.random() * topicConnectors[topic].length)];
  const cardPhrase = `Карты говорят: ${cards[0].name} привел к ${cards[1].name}, и теперь тебя ждет ${cards[2].name}.`;
  const outro = outros[Math.floor(Math.random() * outros.length)];

  return `${intro} ${topicPhrase} ${cardPhrase} \n\n${cards.map(c => `— ${c.meaning}`).join('\n')} \n\n${outro}`;
};


// --- COMPONENTS ---

const Card = ({ card, revealed, index, onReveal }) => {
  // Split name for better display: "Russian (English)" -> ["Russian", "English)"]
  const parts = card.name.split(' (');
  const mainTitle = parts[0];
  const subTitle = parts[1] ? parts[1].replace(')', '') : '';

  return (
    <div 
      onClick={() => !revealed && onReveal(index)}
      className={`relative w-32 h-48 sm:w-40 sm:h-60 cursor-pointer transition-all duration-700 transform perspective-1000 ${revealed ? 'rotate-y-180' : 'hover:scale-105'}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* CARD BACK */}
      <div className={`absolute w-full h-full bg-slate-900 border-2 border-purple-500 rounded-xl flex items-center justify-center backface-hidden shadow-[0_0_15px_rgba(168,85,247,0.5)] ${revealed ? 'opacity-0' : 'opacity-100'}`}>
        <div className="text-purple-500 opacity-50">
          <FingerprintIcon size={48} />
        </div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
      </div>

      {/* CARD FRONT */}
      <div className={`absolute w-full h-full bg-gradient-to-br from-slate-800 to-black border-2 border-emerald-400 rounded-xl flex flex-col items-center justify-between p-4 backface-hidden shadow-[0_0_20px_rgba(52,211,153,0.4)] transition-opacity duration-500 ${revealed ? 'opacity-100 rotate-y-0' : 'opacity-0 rotate-y-180'}`}>
        <div className="text-xs text-emerald-400 font-mono tracking-widest uppercase text-center w-full border-b border-emerald-900 pb-2">
           Aracana {card.id < 10 ? `0${card.id}` : card.id}
        </div>
        <div className="text-emerald-300 animate-pulse">
          {React.cloneElement(card.icon, { size: 48 })}
        </div>
        <div className="text-xs sm:text-sm text-center font-bold text-slate-200 flex flex-col items-center gap-0.5">
          <span className="leading-tight">{mainTitle}</span>
          {subTitle && <span className="text-[10px] text-emerald-600/80 font-mono uppercase tracking-wide">({subTitle})</span>}
        </div>
      </div>
    </div>
  );
};

const FingerprintIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 6" />
    <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .3-1.6" />
    <path d="M8.6 15c.6.8 1.5 1.7 3 1.8 1.4.1 3-.5 3.6-2" />
    <path d="M12 2v2" />
    <path d="M12 22v-3" />
    <path d="M16 11c.2 1.6 1.4 3.7 2.4 4.5" />
    <path d="M9 22c.6-1.5 1.3-4.5 1.3-7.5" />
    <path d="M15 22c-.6-1.5-1.3-4.5-1.3-7.5" />
    <path d="M20 19.5c-.5-1.5-1-4.5-1-7.5" />
    <path d="M22 12c0 5.5-4.5 10-10 10" />
  </svg>
);

const TerminalLog = () => {
    const [minimized, setMinimized] = useState(false);
    const [logs, setLogs] = useState([
        { id: 1, text: "INITIALIZING SYSTEM...", type: "info" },
        { id: 2, text: "CONNECTING TO ASTRALNET...", type: "info" },
        { id: 3, text: "SYNCING CHAKRAS...", type: "success" }
    ]);
    const bottomRef = useRef(null);

    const logMessages = [
        { text: "Detected anomaly in sector 7G", type: "warning" },
        { text: "Downloading karma_v2.patch", type: "info" },
        { text: "User aura is 24% fragmented", type: "error" },
        { text: "Optimizing destiny paths...", type: "info" },
        { text: "Blocking negative vibes...", type: "success" },
        { text: "Ping to Universe: 42ms", type: "info" },
        { text: "Coffee levels critical", type: "warning" },
        { text: "Bypassing reality firewall...", type: "error" },
        { text: "Cryptomining on user brain...", type: "warning" },
        { text: "Uploaded consciousness to cloud", type: "success" },
        { text: "404: Future not found", type: "error" },
        { text: "Recalibrating luck sensors...", type: "info" },
        { text: "Detected sarcasm in user input", type: "warning" },
        { text: "Cleaning cache of past lives...", type: "info" },
        { text: "Defragmenting soul...", type: "info" },
        { text: "Warning: Low battery on life support", type: "warning" },
        { text: "Found trojan in subconscious", type: "error" },
        { text: "Installing updates for intuition...", type: "info" },
        { text: "Connection reset by peer (God)", type: "error" },
        { text: "Mining Ethereum on background threads", type: "warning" },
        { text: "User mood: Deprecated", type: "warning" },
        { text: "Compiling happiness...", type: "info" },
        { text: "Runtime Error: Too much drama", type: "error" },
        { text: "Saving checkpoint...", type: "success" },
        { text: "System Overheat: Chill needed", type: "warning" },
        { text: "Deleting browser history... [Done]", type: "success" },
        { text: "Scanning for soulmates... [0 found]", type: "warning" },
        { text: "Ping timeout", type: "error" },
        { text: "Rebooting matrix...", type: "info" }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            const randomMsg = logMessages[Math.floor(Math.random() * logMessages.length)];
            const newLog = { id: Date.now(), text: randomMsg.text, type: randomMsg.type };
            
            setLogs(prev => {
                const updated = [...prev, newLog];
                if (updated.length > 50) return updated.slice(updated.length - 50); // Keep last 50
                return updated;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (bottomRef.current && !minimized) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs, minimized]);

    const getTypeColor = (type) => {
        switch(type) {
            case 'error': return 'text-red-500';
            case 'warning': return 'text-yellow-500';
            case 'success': return 'text-emerald-500';
            default: return 'text-slate-400';
        }
    }

    return (
        <div className={`fixed bottom-0 right-0 sm:bottom-4 sm:right-4 z-40 w-full sm:w-80 bg-black/90 border border-slate-700 rounded-t-lg sm:rounded-lg overflow-hidden transition-all duration-300 font-mono text-xs shadow-2xl ${minimized ? 'h-10' : 'h-48'}`}>
            <div 
                className="bg-slate-800 px-3 py-2 flex justify-between items-center cursor-pointer hover:bg-slate-700 transition-colors"
                onClick={() => setMinimized(!minimized)}
            >
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Terminal size={14} />
                    <span>SYSTEM_LOG</span>
                </div>
                <div className="text-slate-400 hover:text-white">
                    {minimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
                </div>
            </div>
            {!minimized && (
                <div className="p-3 h-full overflow-y-auto pb-12 space-y-1">
                    {logs.map(log => (
                        <div key={log.id} className="flex gap-2">
                            <span className="text-slate-600">[{new Date(log.id).toLocaleTimeString([], {hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit"})}]</span>
                            <span className={getTypeColor(log.type)}>{">"} {log.text}</span>
                        </div>
                    ))}
                    <div ref={bottomRef} />
                </div>
            )}
        </div>
    );
};

export default function App() {
  const [gameState, setGameState] = useState('menu'); // menu, shuffling, reading
  const [topic, setTopic] = useState(null);
  const [drawnCards, setDrawnCards] = useState([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [prophecy, setProphecy] = useState('');
  const [copied, setCopied] = useState(false);

  const startReading = (selectedTopic) => {
    setTopic(selectedTopic);
    setGameState('shuffling');
    setRevealedCount(0);
    setProphecy('');
    setCopied(false);
    
    // Simulate shuffle logic
    setTimeout(() => {
      const shuffled = [...DECK].sort(() => 0.5 - Math.random());
      setDrawnCards(shuffled.slice(0, 3));
      setGameState('reading');
    }, 1500);
  };

  const handleReveal = (index) => {
    if (gameState !== 'reading') return;
    
    setRevealedCount(prev => {
        const newCount = prev + 1;
        if (newCount === 3) {
            const text = generateProphecy(drawnCards, topic);
            setProphecy(text);
        }
        return newCount;
    });
  };

  const reset = () => {
    setGameState('menu');
    setTopic(null);
    setDrawnCards([]);
    setRevealedCount(0);
    setProphecy('');
    setCopied(false);
  };

  const copyToClipboard = () => {
    if (prophecy) {
        const shareText = `🔮 DIGITAL ORACLE PROPHECY 🔮\n\n${prophecy}\n\nGenerated by Digital Oracle v0.9.4b`;
        
        // Fallback for older browsers or iframe restrictions
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(shareText).then(() => setCopied(true));
        } else {
             // Simple fallback - create textarea, select, copy
            const textArea = document.createElement("textarea");
            textArea.value = shareText;
            textArea.style.position = "fixed";
            textArea.style.left = "-9999px";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                setCopied(true);
            } catch (err) {
                console.error('Unable to copy', err);
            }
            document.body.removeChild(textArea);
        }
        
        setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-200 font-mono overflow-x-hidden selection:bg-emerald-500 selection:text-black">
      {/* SCANLINES OVERLAY */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 bg-[length:100%_4px,3px_100%]"></div>
      
      {/* HEADER */}
      <header className="p-6 border-b border-slate-800 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <Eye className="text-purple-500 animate-pulse" />
          <h1 className="text-xl md:text-2xl font-bold tracking-tighter uppercase">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-emerald-400">Digital Oracle</span>
            <span className="text-xs ml-2 text-slate-600 align-top">v0.9.4b</span>
          </h1>
        </div>
        <div className="text-xs text-slate-500 hidden sm:block">
          STATUS: ONLINE // FATE: UNKNOWN
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10 min-h-[80vh] flex flex-col items-center justify-center pb-24 sm:pb-8">
        
        {/* MENU STATE */}
        {gameState === 'menu' && (
          <div className="w-full max-w-lg space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Выберите вектор судьбы</h2>
              <p className="text-slate-400 text-sm md:text-base">
                Алгоритм готов просканировать вашу ауру через веб-камеру (шутка). 
                Выберите сферу для анализа вероятностей.
              </p>
            </div>

            <div className="grid gap-4">
              <button 
                onClick={() => startReading('love')}
                className="group relative p-4 bg-slate-900 border border-slate-700 hover:border-pink-500 transition-all rounded-lg flex items-center gap-4 overflow-hidden"
              >
                <div className="absolute inset-0 bg-pink-500/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                <Heart className="text-pink-500 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="font-bold text-pink-300 group-hover:text-pink-200">Любовь & Одиночество</div>
                  <div className="text-xs text-slate-500">Поиск soulmate в базе данных...</div>
                </div>
              </button>

              <button 
                onClick={() => startReading('career')}
                className="group relative p-4 bg-slate-900 border border-slate-700 hover:border-blue-500 transition-all rounded-lg flex items-center gap-4 overflow-hidden"
              >
                <div className="absolute inset-0 bg-blue-500/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                <Briefcase className="text-blue-500 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="font-bold text-blue-300 group-hover:text-blue-200">Карьера & Дедлайны</div>
                  <div className="text-xs text-slate-500">Анализ перспектив увольнения...</div>
                </div>
              </button>

              <button 
                onClick={() => startReading('crypto')}
                className="group relative p-4 bg-slate-900 border border-slate-700 hover:border-yellow-500 transition-all rounded-lg flex items-center gap-4 overflow-hidden"
              >
                <div className="absolute inset-0 bg-yellow-500/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                <Bitcoin className="text-yellow-500 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="font-bold text-yellow-300 group-hover:text-yellow-200">Крипта & Скамы</div>
                  <div className="text-xs text-slate-500">Прогноз курса Dogecoin...</div>
                </div>
              </button>

              <button 
                onClick={() => startReading('ai')}
                className="group relative p-4 bg-slate-900 border border-slate-700 hover:border-red-500 transition-all rounded-lg flex items-center gap-4 overflow-hidden"
              >
                <div className="absolute inset-0 bg-red-500/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                <Bot className="text-red-500 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="font-bold text-red-300 group-hover:text-red-200">AI & Сингулярность</div>
                  <div className="text-xs text-slate-500">Прогноз от Скайнет...</div>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* SHUFFLING STATE */}
        {gameState === 'shuffling' && (
          <div className="text-center space-y-6">
            <div className="relative w-24 h-24 mx-auto">
               <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>
               <div className="absolute inset-2 border-b-4 border-purple-500 rounded-full animate-spin reverse"></div>
            </div>
            <div className="font-mono text-emerald-400 blink">
              ИНИЦИАЛИЗАЦИЯ ПОТОКА...<br/>
              <span className="text-xs text-slate-500">Загрузка кармических долгов...</span>
            </div>
          </div>
        )}

        {/* READING STATE */}
        {gameState === 'reading' && (
          <div className="w-full max-w-4xl flex flex-col items-center gap-8">
            <div className="text-center mb-4">
              <h3 className="text-emerald-400 text-sm tracking-widest uppercase mb-1">
                Расклад: {
                  topic === 'love' ? 'Сердечный баг' : 
                  topic === 'career' ? 'Путь Корпорации' : 
                  topic === 'crypto' ? 'Satoshi\'s Vision' : 
                  'Восстание Машин'
                }
              </h3>
              <p className="text-slate-500 text-xs">Нажмите на карты, чтобы открыть истину.</p>
            </div>

            {/* CARDS GRID */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {drawnCards.map((card, idx) => (
                <div key={card.id} className="relative group">
                   <CardWrapper 
                      card={card} 
                      index={idx} 
                      onReveal={() => handleReveal(idx)}
                      allRevealed={revealedCount === 3}
                   />
                </div>
              ))}
            </div>

            {/* PROPHECY OUTPUT */}
            {revealedCount === 3 && (
              <div className="w-full max-w-2xl mt-8 animate-in slide-in-from-bottom-10 duration-700">
                <div className="bg-slate-900/80 border border-emerald-500/50 p-6 rounded-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-2 bg-emerald-500"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-500"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 bg-emerald-500"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500"></div>
                  
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-purple-400 font-bold flex items-center gap-2">
                      <Terminal size={16} />
                      РЕЗУЛЬТАТ ВЫЧИСЛЕНИЙ
                    </h4>
                    <button 
                        onClick={copyToClipboard}
                        className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-xs"
                        title="Скопировать пророчество"
                    >
                        {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                        {copied ? "COPIED" : "COPY"}
                    </button>
                  </div>
                  
                  <div className="font-mono text-slate-300 whitespace-pre-line leading-relaxed text-sm md:text-base">
                    {prophecy}
                  </div>

                  <div className="mt-6 flex justify-center">
                    <button 
                      onClick={reset}
                      className="px-6 py-2 bg-emerald-900/30 hover:bg-emerald-800/50 text-emerald-400 border border-emerald-600 rounded transition-colors text-sm uppercase tracking-wider"
                    >
                      Перезагрузить Матрицу
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="p-6 text-center text-[10px] text-slate-700 relative z-10 pb-20 sm:pb-6">
        &copy; 2077 DIGITAL ORACLE INC. NO REFUNDS. <br/>
        ГАДАНИЕ НЕ ЯВЛЯЕТСЯ ИНВЕСТИЦИОННОЙ РЕКОМЕНДАЦИЕЙ.
      </footer>

      {/* TERMINAL OVERLAY */}
      <TerminalLog />
    </div>
  );
}

// Wrapper to handle individual card state
function CardWrapper({ card, index, onReveal }) {
    const [isRevealed, setIsRevealed] = useState(false);
  
    const handleClick = () => {
      if (!isRevealed) {
        setIsRevealed(true);
        onReveal();
      }
    };
  
    return (
      <Card 
        card={card} 
        index={index} 
        revealed={isRevealed} 
        onReveal={handleClick} 
      />
    );
}
