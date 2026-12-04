(() => {
  'use strict';

  const body = document.body;
  if (!body?.classList.contains('home-modern-v3')) return;
  const isEnglish = body.dataset.lang === 'en';

  const main = document.querySelector('main');
  const works = main?.querySelector(':scope > .works-section');
  const more = main?.querySelector(':scope > .more-section-v5');
  const reviews = main?.querySelector(':scope > .home-reviews-v5');
  if (!main || !works || !more || !reviews || document.querySelector('.online-services')) return;

  const ruServiceData = [
    {
      key: 'branding', title: 'Брендинг', image: '/assets/service-branding.png',
      description: 'Создаём цельную визуальную систему бренда и правила, которые помогают последовательно применять её в работе.',
      items: [
        ['Айдентика бренда', 'Собираем знак, типографику, палитру, композиционные принципы и правила изображений в единый узнаваемый язык.', 'Стартовый пакет включает визуальную концепцию, основной знак, палитру, типографику и краткий гайд.'],
        ['Ребрендинг', 'Обновляем существующий визуальный образ: сохраняем узнаваемое, исправляем слабые элементы и задаём актуальные правила системы.', 'Стартовая цена включает аудит текущего образа, одну обновлённую концепцию и базовый комплект правил.'],
        ['Система носителей бренда', 'Переносим готовую айдентику на ключевые материалы и собираем единые правила для дальнейших адаптаций.', 'Базовый комплект включает пять согласованных носителей на основе существующей айдентики.']
      ]
    },
    {
      key: 'web', title: 'Веб-дизайн', image: '/assets/service-web.png', activeImage: '/assets/service-web-active.png',
      description: 'Проектируем лендинги и многостраничные сайты: выстраиваем структуру, сценарий, интерфейс и адаптивные состояния.',
      items: [
        ['Лендинг', 'Одностраничный сайт, который последовательно раскрывает продукт и ведёт пользователя к целевому действию.', 'Стартовая цена включает структуру до 8 блоков, дизайн ключевой страницы и мобильную адаптацию.'],
        ['Многостраничный сайт', 'Система связанных страниц с общей навигацией, повторяемыми компонентами и понятной структурой контента.', 'Стартовая цена включает структуру и дизайн до 5 уникальных страниц с мобильными версиями.'],
        ['Интерфейс сервиса или приложения', 'Проектируем пользовательский сценарий, ключевые экраны и состояния цифрового продукта.', 'Стартовая цена включает один основной сценарий и до 8 ключевых экранов с прототипом.']
      ]
    },
    {
      key: 'social', title: 'Социальные сети', image: '/assets/service-social.png',
      description: 'Собираем узнаваемое оформление профиля и систему регулярного контента, которую удобно поддерживать и развивать.',
      items: [
        ['Система оформления профиля', 'Формируем единый вид профиля: аватар, обложки, ключевые шаблоны и правила подачи визуальных материалов.', 'Базовый комплект: аватар, одна обложка, три шаблона публикаций и правила их использования.'],
        ['Контент-система из 5 макетов', 'Создаём пять взаимосвязанных публикаций, которые сохраняют общий ритм, композицию и узнаваемость.', 'Базовый комплект: пять готовых макетов для одной площадки в согласованной визуальной системе.'],
        ['Оформление рекламной кампании', 'Собираем серию связанных публикаций и форматов вокруг одного запуска, продукта или события.', 'Базовый комплект включает одну концепцию и шесть адаптированных рекламных макетов.']
      ]
    },
    {
      key: 'print', title: 'Печать и реклама', image: '/assets/service-print.png',
      description: 'Готовим рекламные, печатные и сувенирные материалы с учётом формата, носителя и технических требований производства.',
      items: [
        ['Рекламный макет', 'Собираем самостоятельный баннер или креатив с ясной иерархией под конкретную площадку размещения.', 'Базовый комплект: один макет, один размер, подготовка к размещению и один круг правок.'],
        ['Комплект печатных материалов', 'Объединяем несколько носителей — например ролл-ап, бейдж и сертификат — в одну производственную систему.', 'Стартовая цена включает визуальное направление и три согласованных печатных носителя.'],
        ['Серия макетов для мерча', 'Адаптируем идею под одежду или сувенирную продукцию и готовим файлы для производства.', 'Стартовая цена включает одну концепцию и три позиции мерча.']
      ]
    },
    {
      key: 'events', title: 'Мероприятия', event: true,
      description: 'Создаём визуальную систему события и адаптируем её под необходимые носители, навигацию, коммуникацию и тираж.',
      items: [
        ['Визуальная система мероприятия', 'Создаём образ события и адаптируем его для анонса, навигации, сцены и ключевых печатных материалов.', 'Стартовая цена включает ключевой образ и четыре основных носителя мероприятия.'],
        ['Персонализация тиража', 'Подготавливаем серию макетов с переменными именами, номерами или другими данными без потери единого стиля.', 'Стартовая цена включает шаблон, подготовку таблицы и до 50 персонализированных макетов.'],
        ['Навигация мероприятия', 'Проектируем понятную систему указателей, зон и информационных поверхностей в стиле события.', 'Стартовая цена включает схему и до шести навигационных носителей.']
      ]
    },
    {
      key: 'motion', title: 'Моушн-дизайн', image: '/assets/service-motion.png',
      description: 'Добавляем движение в рекламные материалы и визуальную коммуникацию, сохраняя характер и правила проекта.',
      items: [
        ['Моушн-креатив до 10 секунд', 'Создаём компактную анимацию для объявления, публикации или digital-размещения с быстрым сообщением.', 'Стартовая цена включает один сценарный ход, базовую 2D-анимацию и один формат экспорта.'],
        ['Анимационный монтаж до 60 секунд', 'Собираем ролик из готовых материалов, добавляем титры, переходы и графические акценты.', 'Стартовая цена включает монтаж предоставленных материалов, титры и базовую работу со звуком.']
      ]
    }
  ];

  const enServiceData = [
    {
      key: 'branding', title: 'Branding', image: '/assets/service-branding.png',
      description: 'We build a coherent visual identity and practical rules for applying it consistently.',
      items: [
        ['Brand identity', 'We combine the mark, typography, color, composition and image direction into one recognizable visual language.', 'The starter package includes one visual concept, the main mark, color, typography and a concise usage guide.'],
        ['Rebranding', 'We retain what is recognizable, repair weak elements and rebuild the visual system around clearer current rules.', 'The starting price includes an audit, one refreshed concept and a basic set of usage rules.'],
        ['Brand application system', 'We apply an existing identity to core materials and establish consistent rules for future adaptations.', 'The basic package includes five agreed applications based on the existing identity.']
      ]
    },
    {
      key: 'web', title: 'Web design', image: '/assets/service-web.png', activeImage: '/assets/service-web-active.png',
      description: 'We design landing pages and multi-page websites, shaping the structure, user journey, interface and responsive states.',
      items: [
        ['Landing page', 'A focused single-page website that explains the offer and guides users toward one clear action.', 'The starting price includes a structure of up to 8 sections, one key page design and its mobile layout.'],
        ['Multi-page website', 'A system of connected pages with consistent navigation, reusable components and a clear content structure.', 'The starting price includes structure and design for up to 5 unique pages with mobile layouts.'],
        ['Service or app interface', 'We design the user flow, key screens and states of a digital product.', 'The starting price includes one core flow and up to 8 key screens with a prototype.']
      ]
    },
    {
      key: 'social', title: 'Social media', image: '/assets/service-social.png',
      description: 'We create a recognizable profile and a repeatable content system that is easy to maintain and grow.',
      items: [
        ['Profile identity system', 'A cohesive profile system with avatar, covers, essential templates and rules for presenting visual content.', 'The basic package includes an avatar, one cover, three post templates and concise usage rules.'],
        ['Five-layout content system', 'A connected series of five publications with consistent rhythm, composition and recognition.', 'The basic package includes five ready-to-publish layouts for one platform.'],
        ['Campaign design kit', 'A connected set of posts and formats built around one launch, product or event.', 'The basic package includes one concept and six adapted campaign layouts.']
      ]
    },
    {
      key: 'print', title: 'Print & advertising', image: '/assets/service-print.png',
      description: 'We prepare advertising, print and merchandise materials for their format, medium and production requirements.',
      items: [
        ['Advertising layout', 'A standalone banner or creative with a clear hierarchy, prepared for one specific placement.', 'The basic package includes one layout, one size, production-ready export and one revision round.'],
        ['Print materials kit', 'A coherent production system for several items such as a roll-up, badge and certificate.', 'The starting price includes one visual direction and three agreed print items.'],
        ['Merch layout series', 'We adapt one idea for apparel or merchandise and prepare production-ready files.', 'The starting price includes one concept and three merchandise items.']
      ]
    },
    {
      key: 'events', title: 'Events', event: true,
      description: 'We create an event identity and adapt it for communication, navigation, print and large production runs.',
      items: [
        ['Event visual system', 'A coherent event image adapted for promotion, navigation, stage graphics and key print materials.', 'The starting price includes one key visual and four core event applications.'],
        ['Run personalization', 'A series of layouts with variable names, numbers or other data while preserving one visual system.', 'The starting price includes the template, data preparation and up to 50 personalized layouts.'],
        ['Event navigation system', 'A clear system of signs, zones and information surfaces designed in the event style.', 'The starting price includes a navigation scheme and up to six applications.']
      ]
    },
    {
      key: 'motion', title: 'Motion design', image: '/assets/service-motion.png',
      description: 'We add motion to advertising and visual communication while preserving the project’s character and rules.',
      items: [
        ['Motion creative up to 10 seconds', 'A concise animation for ads, social posts or digital placement with a fast, clear message.', 'The starting price includes one narrative beat, basic 2D motion and one export format.'],
        ['Animated edit up to 60 seconds', 'A finished video assembled from supplied materials with titles, transitions and graphic accents.', 'The starting price includes editing supplied media, titles and basic sound work.']
      ]
    }
  ];
  const serviceData = isEnglish ? enServiceData : ruServiceData;
  const serviceOfferCopy = isEnglish ? {
    full: 'Full package', base: 'Basic package', scope: 'Project scope', details: 'Expanded settings',
    included: 'included', optional: 'optional', choose: 'choose a package', total: 'Total', continue: 'Continue',
    individual: 'on request', close: 'Close', chooseOffer: 'Choose a service'
  } : {
    full: 'Полный пакет', base: 'Базовый пакет', scope: 'Состав проекта', details: 'Расширенные настройки',
    included: 'включено', optional: 'дополнительно', choose: 'выберите пакет', total: 'Итого', continue: 'Продолжить',
    individual: 'по запросу', close: 'Закрыть', chooseOffer: 'Выбрать услугу'
  };
  const serviceOfferPrices = {
    branding: [
      { base: '80 000 ₽', full: '140 000 ₽', variable: false },
      { base: '110 000 ₽', full: '190 000 ₽', variable: true },
      { base: '45 000 ₽', full: '75 000 ₽', variable: false }
    ],
    web: [
      { base: '55 000 ₽', full: '90 000 ₽', variable: true },
      { base: '90 000 ₽', full: '160 000 ₽', variable: true },
      { base: '75 000 ₽', full: '140 000 ₽', variable: true }
    ],
    social: [
      { base: '18 000 ₽', full: '32 000 ₽', variable: false },
      { base: '14 000 ₽', full: '24 000 ₽', variable: false },
      { base: '24 000 ₽', full: '40 000 ₽', variable: false }
    ],
    print: [
      { base: '5 000 ₽', full: '9 000 ₽', variable: false },
      { base: '15 000 ₽', full: '30 000 ₽', variable: true },
      { base: '20 000 ₽', full: '40 000 ₽', variable: true }
    ],
    events: [
      { base: '60 000 ₽', full: '110 000 ₽', variable: true },
      { base: '12 000 ₽', full: '25 000 ₽', variable: true },
      { base: '25 000 ₽', full: '50 000 ₽', variable: true }
    ],
    motion: [
      { base: '15 000 ₽', full: '30 000 ₽', variable: true },
      { base: '30 000 ₽', full: '55 000 ₽', variable: true }
    ]
  };
  const serviceOfferMeta = isEnglish ? {
    branding: {
      tagline: 'A recognizable brand image',
      scope: ['Brief and technical assignment', 'Competitor review', 'Concept and presentation', 'One revision round'],
      extras: ['Second concept', 'Extended research', 'Additional revisions', 'Usage guidelines']
    },
    web: {
      tagline: 'A website that leads to action',
      scope: ['Brief and page structure', 'Visual direction', 'Key desktop layouts', 'One revision round'],
      extras: ['Responsive mobile layouts', 'Additional screens', 'Clickable prototype', 'Interface guidelines']
    },
    social: {
      tagline: 'A consistent visual communication system',
      scope: ['Brief and content tasks', 'Visual direction', 'Selected layouts', 'Publication-ready files'],
      extras: ['Reusable templates', 'Additional formats', 'Content style rules', 'Platform adaptations']
    },
    print: {
      tagline: 'Layouts ready for digital and production',
      scope: ['Technical requirements', 'One visual direction', 'Selected layout', 'Production-ready files'],
      extras: ['Additional format', 'Production adaptation', 'Preflight check', 'Additional revisions']
    },
    events: {
      tagline: 'One coherent image for the event',
      scope: ['Brief and event context', 'Visual concept', 'Core media set', 'Print and digital files'],
      extras: ['Extended media system', 'Navigation materials', 'Social media adaptations', 'Personalization']
    },
    motion: {
      tagline: 'Motion that keeps the brand character',
      scope: ['Brief and scenario', 'Style frame', 'Animation or edit', 'Final export'],
      extras: ['Additional version', 'Sound design', 'Format adaptations', 'Source files']
    }
  } : {
    branding: {
      tagline: 'Узнаваемый образ бренда',
      scope: ['Бриф и техническое задание', 'Анализ конкурентов в нише', 'Концепция и презентация', 'Один круг правок'],
      extras: ['Вторая концепция', 'Расширенный анализ', 'Дополнительные правки', 'Правила использования']
    },
    web: {
      tagline: 'Сайт, который ведёт к действию',
      scope: ['Бриф и структура страниц', 'Визуальное направление', 'Ключевые макеты для компьютера', 'Один круг правок'],
      extras: ['Адаптив для мобильных', 'Дополнительные экраны', 'Кликабельный прототип', 'Правила интерфейса']
    },
    social: {
      tagline: 'Система визуальной коммуникации',
      scope: ['Бриф и задачи контента', 'Визуальное направление', 'Согласованные макеты', 'Файлы для публикации'],
      extras: ['Редактируемые шаблоны', 'Дополнительные форматы', 'Правила подачи контента', 'Адаптации под площадки']
    },
    print: {
      tagline: 'Макеты для digital и производства',
      scope: ['Технические требования', 'Одно визуальное направление', 'Согласованный макет', 'Файлы для производства'],
      extras: ['Дополнительный формат', 'Адаптация под производство', 'Проверка перед печатью', 'Дополнительные правки']
    },
    events: {
      tagline: 'Цельный образ события',
      scope: ['Бриф и контекст события', 'Визуальная концепция', 'Основной комплект носителей', 'Файлы для печати и digital'],
      extras: ['Расширенная система носителей', 'Навигационные материалы', 'Адаптации для соцсетей', 'Персонализация']
    },
    motion: {
      tagline: 'Движение в характере бренда',
      scope: ['Бриф и сценарий', 'Стилевой кадр', 'Анимация или монтаж', 'Финальный экспорт'],
      extras: ['Дополнительная версия', 'Работа со звуком', 'Адаптации форматов', 'Исходные файлы']
    }
  };
  const priceToNumber = value => Number(String(value).replace(/\D/g, '') || 0);
  const formatPriceValue = value => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
  const getExtraPrices = (basePrice, fullPrice, count) => {
    if (basePrice === serviceOfferCopy.individual || fullPrice === serviceOfferCopy.individual) {
      return Array.from({ length: count }, () => serviceOfferCopy.individual);
    }
    const difference = Math.max(0, priceToNumber(fullPrice) - priceToNumber(basePrice));
    const baseExtraPrice = Math.floor(difference / count);
    const remainder = difference - baseExtraPrice * count;
    return Array.from({ length: count }, (_, index) => formatPriceValue(baseExtraPrice + (index < remainder ? 1 : 0)));
  };
  const getServiceOffers = service => service.items.map(([name, description, startNote], index) => {
    const prices = serviceOfferPrices[service.key]?.[index] || { base: serviceOfferCopy.individual, full: serviceOfferCopy.individual, variable: true };
    return {
      name,
      description,
      startNote,
      variable: prices.variable,
      basePrice: prices.base,
      fullPrice: prices.full,
      extraPrices: getExtraPrices(prices.base, prices.full, serviceOfferMeta[service.key].extras.length)
    };
  });
  const pageCopy = isEnglish ? {
    servicesTitle: 'Services', more: 'details',
    studioKicker: 'NEWERZI / studio',
    studioTitle: 'Visual design brings the project together.',
    studioLead: 'NEWERZI is an independent visual systems studio. We help projects look and speak consistently — from the first image and identity to websites, social media, advertising and motion.',
    studioItems: [
      ['Meaning comes first', 'We clarify what the project offers, who it serves and what impression it should leave. The visual direction grows from the task rather than a passing trend.'],
      ['One recognizable language', 'Typography, color, composition, imagery and motion work together so the project feels equally confident across different media.'],
      ['A system, not a single layout', 'Rules and states are considered in advance, making the design easier to extend without losing its character.'],
      ['A clear process', 'We explain the logic behind decisions and record the agreed direction. At every stage, it is clear what is ready and what comes next.'],
      ['Materials built for real use', 'You receive production-ready files and practical rules so the result keeps working after launch.']
    ],
    processKicker: '04 / approach & process',
    processTitle: 'From the task to a system ready to work and grow.',
    processSteps: [
      ['Introduction', 'We discuss the product, audience, task, constraints and expected result.', 'Outcome: a clear project scope'],
      ['Research', 'We study the context and category, then identify what can make the project distinct.', 'Outcome: visual references'],
      ['Direction', 'We propose the image, typography, color and core principles for presenting materials.', 'Outcome: an approved concept'],
      ['Development', 'We build key layouts, states and adaptations for the agreed media.', 'Outcome: a working design system'],
      ['Delivery', 'We prepare the materials, file structure and guidelines needed for further work.', 'Outcome: a complete handoff']
    ],
    faqKicker: '06 / FAQ',
    faqTitle: 'The essentials that usually matter before we begin.',
    faqItems: [
      ['How does the work begin?', 'With a short conversation about the project, the task and the result the design should achieve. We then confirm the scope, timing and working format.'],
      ['Can we start without a detailed brief?', 'Yes. A plain-language description of the project is enough. Follow-up questions will turn it into a clear working brief.'],
      ['How many concepts and revisions are included?', 'The number of approaches depends on the task and is agreed before the start. Revisions refine the selected direction toward the required result.'],
      ['Can the project be divided into stages?', 'Yes, when the sequence does not compromise the coherence of the solution. Stages, materials and approval points are agreed individually.']
    ]
  } : {
    servicesTitle: 'Список услуг', more: 'подробнее',
    studioKicker: 'NEWERZI / о студии',
    studioTitle: 'Визуал собирает проект в одно целое.',
    studioLead: 'NEWERZI — независимая студия визуальных систем. Мы помогаем проектам последовательно выглядеть и говорить с аудиторией: от первого образа и айдентики до сайта, социальных сетей, рекламы и движения.',
    studioItems: [
      ['Сначала — смысл', 'Разбираемся, что проект предлагает, кому он нужен и какое впечатление должен оставить. Визуальное направление появляется из задачи, а не из случайного тренда.'],
      ['Один узнаваемый язык', 'Соединяем типографику, цвет, композицию, изображения и движение так, чтобы проект одинаково уверенно выглядел на разных носителях.'],
      ['Не отдельный макет, а система', 'Продумываем правила и состояния заранее. Благодаря этому дизайн можно развивать и переносить на новые форматы без потери характера.'],
      ['Понятный процесс', 'Показываем логику решений и фиксируем согласованное направление. На каждом этапе понятно, что уже готово и что происходит дальше.'],
      ['Материалы для реальной работы', 'Передаём готовые файлы и правила использования, чтобы результат работал после запуска, а не оставался только красивой презентацией.']
    ],
    processKicker: '04 / подход и этапы',
    processTitle: 'От задачи к системе, готовой работать и развиваться.',
    processSteps: [
      ['Знакомство', 'Обсуждаем продукт, аудиторию, задачу, ограничения и ожидаемый результат.', 'Результат: понятный состав проекта'],
      ['Исследование', 'Собираем контекст, смотрим на категорию и определяем, что поможет проекту отличаться.', 'Результат: визуальные ориентиры'],
      ['Направление', 'Предлагаем образ, типографику, цвет и основные принципы подачи материалов.', 'Результат: выбранная концепция'],
      ['Разработка', 'Собираем ключевые макеты, состояния и адаптации для согласованных носителей.', 'Результат: рабочая дизайн-система'],
      ['Передача', 'Подготавливаем материалы, структуру файлов и правила, необходимые для дальнейшей работы.', 'Результат: готовый комплект']
    ],
    faqKicker: '06 / FAQ',
    faqTitle: 'Коротко о том, что обычно важно до старта.',
    faqItems: [
      ['С чего начинается работа?', 'С короткого разговора о проекте, задаче и том, какой результат должен дать дизайн. После этого уточняются состав, сроки и формат работы.'],
      ['Можно начать, если нет точного ТЗ?', 'Да. Достаточно описать проект своими словами. Уточняющие вопросы помогут собрать исходную информацию в понятный рабочий бриф.'],
      ['Сколько вариантов и правок входит?', 'Количество подходов зависит от задачи и фиксируется до старта. Правки обсуждаются по выбранному направлению и помогают довести решение до нужного результата.'],
      ['Можно ли разбить проект на этапы?', 'Да, если такой порядок не мешает целостности решения. Этапы, материалы и точки согласования определяются индивидуально.']
    ]
  };

  const eventVisual = `
    <span class="online-service-event" aria-hidden="true">
      <img class="ground" src="/assets/service-event-ground.svg" alt="">
      <img class="banner" src="/assets/service-event-banner.svg" alt="">
      <img class="flag-left" src="/assets/service-event-flag-left.svg" alt="">
      <img class="flag-right" src="/assets/service-event-flag-right.svg" alt="">
    </span>`;

  const services = document.createElement('section');
  services.className = 'online-section online-services';
  services.id = 'services';
  services.dataset.theme = 'dark';
  services.setAttribute('aria-labelledby', 'online-services-title');
  services.innerHTML = `
    <h2 class="online-section-title online-reveal" id="online-services-title">${pageCopy.servicesTitle}</h2>
    <div class="online-services-grid">
      ${serviceData.map((service, index) => `
        <button class="online-service-card" type="button" data-service-key="${service.key}" aria-haspopup="dialog">
          <span class="online-service-visual">
            ${service.event ? eventVisual : `<img class="${service.activeImage ? 'online-service-web-base' : ''}" src="${service.image}" alt="" width="1357" height="905" loading="lazy" decoding="async">`}
            ${service.activeImage ? `<img class="online-service-web-active" src="${service.activeImage}" alt="" width="1357" height="905" loading="lazy" decoding="async">` : ''}
          </span>
          <span class="online-service-meta">
            <span>${service.title}</span>
            <span class="online-service-more">${pageCopy.more} <img src="/assets/project-arrow-figma.svg" alt="" width="17" height="17"></span>
          </span>
        </button>
      `).join('')}
    </div>`;

  const studio = document.createElement('section');
  studio.className = 'online-section online-studio';
  studio.id = 'about';
  studio.dataset.theme = 'dark';
  studio.innerHTML = `
    <div class="online-studio-intro online-reveal">
      <p class="online-kicker">${pageCopy.studioKicker}</p>
      <h2>${pageCopy.studioTitle}</h2>
      <p>${pageCopy.studioLead}</p>
    </div>
    <div class="online-studio-list">
      ${pageCopy.studioItems.map(([title, text], index) => `<article class="online-studio-item online-reveal"><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}
    </div>`;

  const process = document.createElement('section');
  process.className = 'online-section online-process';
  process.id = 'approach';
  process.dataset.theme = 'dark';
  process.innerHTML = `
    <div class="online-process-head online-reveal"><p class="online-kicker">${pageCopy.processKicker}</p><h2>${pageCopy.processTitle}</h2></div>
    <div class="online-process-list">
      ${pageCopy.processSteps.map(([title, text, result], index) => `<article class="online-process-step online-reveal"><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${title}</h3><p>${text}</p><small>${result}</small></div></article>`).join('')}
    </div>`;

  const faq = document.createElement('section');
  faq.className = 'online-section online-faq';
  faq.id = 'faq';
  faq.dataset.theme = 'dark';
  faq.innerHTML = `
    <div class="online-faq-head online-reveal"><p class="online-kicker">${pageCopy.faqKicker}</p><h2>${pageCopy.faqTitle}</h2></div>
    <div class="online-faq-list">
      ${pageCopy.faqItems.map(([question, answer]) => `<div class="online-faq-item online-reveal"><button class="online-faq-question" type="button" aria-expanded="false">${question}<span aria-hidden="true">+</span></button><div class="online-faq-answer"><div><p>${answer}</p></div></div></div>`).join('')}
    </div>`;

  const briefCopy = isEnglish ? {
    title: 'Ready to transform your project?',
    servicesLabel: 'What do you need?', servicesHint: 'Select more than one if needed',
    projectLabel: 'Tell us about the project', projectPlaceholder: 'What do you do, and what challenge should the design solve?',
    details: 'Add details', budgetLabel: 'What budget are you considering?', optional: 'Optional', budgetPlaceholder: 'For example, 5,000',
    deadlineLabel: 'When do you need the result?', dateLabel: 'Choose a date', dateAria: 'Target date', budgetAria: 'Budget',
    ready: 'Ready-to-send message', platformAria: 'Contact platform', sendTelegram: 'Open Telegram', copy: 'Copy text', back: 'back'
  } : {
    title: 'Готовы к преображению?',
    servicesLabel: 'Что нужно сделать?', servicesHint: 'Можно выбрать несколько',
    projectLabel: 'Расскажите о проекте', projectPlaceholder: 'Чем занимаетесь, какую задачу хотите решить?',
    details: 'Уточнить детали', budgetLabel: 'На какой бюджет рассчитываете?', optional: 'Необязательно', budgetPlaceholder: 'Например, 5.000',
    deadlineLabel: 'Когда нужен результат?', dateLabel: 'Указать дату', dateAria: 'Дата готовности', budgetAria: 'Бюджет',
    ready: 'Готовое сообщение', platformAria: 'Площадка для связи', sendTelegram: 'Перейти в Telegram', copy: 'Скопировать текст', back: 'назад'
  };
  const briefServices = isEnglish ? [
    ['branding', 'Branding'], ['web', 'Web design'], ['social', 'Social media'], ['print', 'Print & advertising'],
    ['events', 'Events'], ['motion', 'Motion design'], ['other', 'Other']
  ] : [
    ['branding', 'Брендинг'], ['web', 'Веб-дизайн'], ['social', 'Соцсети'], ['print', 'Печать и реклама'],
    ['events', 'Мероприятия'], ['motion', 'Моушн-дизайн'], ['other', 'Другое']
  ];
  const deadlineOptions = isEnglish ? [
    ['1–3 days', '1–3 days'], ['1–2 weeks', '1–2 weeks'], ['1 month', '1 month']
  ] : [
    ['1–3 дня', '1–3 дня'], ['1–2 недели', '1–2 недели'], ['1 месяц', '1 месяц']
  ];

  const brief = document.createElement('section');
  brief.className = 'online-section online-brief';
  brief.id = 'brief';
  brief.dataset.theme = 'dark';
  brief.innerHTML = `
    <h2 class="online-reveal">${briefCopy.title}</h2>
    <div class="online-brief-grid">
      <div class="online-brief-main">
        <p class="online-brief-label">${briefCopy.servicesLabel} <small>${briefCopy.servicesHint}</small></p>
        <div class="online-service-options">
          ${briefServices.map(([key, label]) => `<button class="online-option" type="button" data-brief-service="${key}" aria-pressed="false">${label}</button>`).join('')}
        </div>
        <label class="online-brief-label" for="online-project-text">${briefCopy.projectLabel}</label>
        <div class="online-textarea-wrap">
          <textarea class="online-project-text" id="online-project-text" maxlength="500" placeholder="${briefCopy.projectPlaceholder}"></textarea>
          <span class="online-counter">0/500</span>
        </div>
      </div>
      <aside class="online-brief-side">
        <p class="online-brief-label">${briefCopy.ready}</p>
        <div class="online-ready-message" data-ready-message aria-live="polite"></div>
        <div class="online-platforms" aria-label="${briefCopy.platformAria}">
          <button class="online-platform" type="button" data-platform="telegram" aria-pressed="true" aria-label="Telegram"><img src="/assets/contact-telegram-figma.svg" alt=""></button>
          <button class="online-platform" type="button" data-platform="vk" aria-pressed="false" aria-label="VK"><img src="/assets/contact-vk-figma.svg" alt=""></button>
          <button class="online-platform" type="button" data-platform="whatsapp" aria-pressed="false" aria-label="WhatsApp"><img src="/assets/contact-whatsapp-figma.svg" alt=""></button>
          <button class="online-platform" type="button" data-platform="email" aria-pressed="false" aria-label="Email"><img src="/assets/contact-mail-figma.svg" alt=""></button>
        </div>
        <a class="online-send" data-send-link href="https://t.me/specfc" target="_blank" rel="noopener">${briefCopy.sendTelegram} <img src="/assets/form-send-figma.svg" alt="" width="60" height="36"></a>
        <p class="online-platform-note" data-platform-note aria-live="polite"></p>
      </aside>
      <button class="online-details-toggle" type="button" aria-expanded="false" aria-controls="online-details">
        <img src="/assets/form-details-figma.svg" alt="" width="59" height="59"> ${briefCopy.details} <span class="online-details-arrow" aria-hidden="true"><span></span><span></span></span>
      </button>
      <button class="online-copy-button" type="button" data-copy-message><img src="/assets/form-copy-figma.svg" alt="" width="58" height="59"> ${briefCopy.copy}</button>
      <div class="online-details" id="online-details"><div>
        <p class="online-brief-label">${briefCopy.budgetLabel} <small>${briefCopy.optional}</small></p>
        <div class="online-budget-wrap"><input class="online-budget-input" inputmode="numeric" maxlength="12" placeholder="${briefCopy.budgetPlaceholder}" aria-label="${briefCopy.budgetAria}"></div>
        <p class="online-brief-label" style="margin-top:32px">${briefCopy.deadlineLabel} <small>${briefCopy.optional}</small></p>
        <div class="online-deadline-wrap">
          <div class="online-deadline-options">
            ${deadlineOptions.map(([value, label]) => `<button class="online-option online-deadline" type="button" data-deadline="${value}" aria-pressed="false">${label}</button>`).join('')}
            <button class="online-option online-deadline" type="button" data-deadline="date" aria-pressed="false" aria-expanded="false" aria-controls="online-calendar"><span data-date-label>${briefCopy.dateLabel}</span><input class="online-date" type="hidden"></button>
          </div>
          <div class="online-calendar" id="online-calendar" data-calendar hidden>
            <div class="online-calendar-head">
              <button type="button" data-calendar-prev aria-label="${isEnglish ? 'Previous month' : 'Предыдущий месяц'}"><span aria-hidden="true"></span></button>
              <button class="online-calendar-title" type="button" data-calendar-title aria-expanded="false" aria-controls="online-calendar-months"></button>
              <button type="button" data-calendar-next aria-label="${isEnglish ? 'Next month' : 'Следующий месяц'}"><span aria-hidden="true"></span></button>
            </div>
            <div class="online-calendar-months" id="online-calendar-months" data-calendar-months role="grid" hidden></div>
            <div class="online-calendar-weekdays" aria-hidden="true"></div>
            <div class="online-calendar-days" role="grid" aria-label="${briefCopy.dateAria}"></div>
            <div class="online-calendar-footer">
              <button type="button" data-calendar-reset>${isEnglish ? 'Reset' : 'Сбросить'}</button>
              <button type="button" data-calendar-today>${isEnglish ? 'Today' : 'Сегодня'}</button>
            </div>
          </div>
        </div>
      </div></div>
    </div>`;

  more.after(services, studio, process, reviews, faq, brief);

  const header = document.querySelector('#header');
  if (header) {
    if ('IntersectionObserver' in window) {
      const briefObserver = new IntersectionObserver(([entry]) => {
        header.classList.toggle('at-brief', entry.isIntersecting);
      });
      briefObserver.observe(brief);
    } else {
      const syncHeaderWithBrief = () => {
        const rect = brief.getBoundingClientRect();
        header.classList.toggle('at-brief', rect.top < innerHeight && rect.bottom > 0);
      };
      addEventListener('scroll', syncHeaderWithBrief, { passive: true });
      addEventListener('resize', syncHeaderWithBrief);
      syncHeaderWithBrief();
    }
  }

  let customServiceSelection = null;
  const dialog = document.createElement('dialog');
  dialog.className = 'online-service-dialog';
  dialog.setAttribute('aria-labelledby', 'online-service-dialog-title');
  dialog.innerHTML = `
    <div class="online-service-dialog-inner">
      <div class="online-service-dialog-head">
        <p><strong id="online-service-dialog-title"></strong><span class="online-service-dialog-tagline"></span></p>
        <button class="online-service-dialog-close" type="button" aria-label="${serviceOfferCopy.close}"><span></span><span></span></button>
      </div>
      <div class="online-service-offers-grid"></div>
      <div class="online-service-selection" hidden>
        <p><span>${serviceOfferCopy.total}</span><strong></strong></p>
        <button class="online-service-continue" type="button">${serviceOfferCopy.continue}<span aria-hidden="true">→</span></button>
      </div>
    </div>`;
  document.body.append(dialog);
  const customCursor = document.querySelector('#cursor');
  let lastServiceTrigger = null;
  const serviceDialogState = { service: null, selections: {}, details: {}, extras: {} };
  const formatOfferPrice = (value, variable = false) => {
    if (value === serviceOfferCopy.individual || !variable) return value;
    return `${isEnglish ? 'from' : 'от'} ${value}`;
  };
  const getOfferSelectionPrice = (offer, offerIndex, packageKey) => {
    if (packageKey === 'full') return offer.fullPrice;
    if (offer.basePrice === serviceOfferCopy.individual) return serviceOfferCopy.individual;
    const selectedExtras = serviceDialogState.extras[offerIndex] || [];
    const activeExtraPrices = offer.extraPrices.filter((price, index) => selectedExtras[index]);
    if (activeExtraPrices.includes(serviceOfferCopy.individual)) return serviceOfferCopy.individual;
    return formatPriceValue(priceToNumber(offer.basePrice) + activeExtraPrices.reduce((sum, price) => sum + priceToNumber(price), 0));
  };
  const getServiceSelectionSnapshot = () => {
    const service = serviceDialogState.service;
    if (!service) return null;
    const offers = getServiceOffers(service);
    const meta = serviceOfferMeta[service.key];
    const items = Object.entries(serviceDialogState.selections)
      .filter(([, packageKey]) => packageKey)
      .map(([offerIndexValue, packageKey]) => {
        const offerIndex = Number(offerIndexValue);
        const offer = offers[offerIndex];
        const selectedExtras = serviceDialogState.extras[offerIndex] || [];
        const priceValue = getOfferSelectionPrice(offer, offerIndex, packageKey);
        return {
          name: offer.name,
          packageKey,
          packageName: packageKey === 'full' ? serviceOfferCopy.full : serviceOfferCopy.base,
          price: formatOfferPrice(priceValue, offer.variable),
          variable: offer.variable,
          extras: meta.extras
            .map((name, extraIndex) => ({ name, price: offer.extraPrices[extraIndex], selected: Boolean(selectedExtras[extraIndex]) }))
            .filter(extra => extra.selected)
        };
      });
    if (!items.length) return null;
    const individual = items.some(item => item.price === serviceOfferCopy.individual);
    const variable = items.some(item => item.variable);
    const totalValue = formatPriceValue(items.reduce((sum, item) => sum + priceToNumber(item.price), 0));
    return {
      category: service.title,
      items,
      total: individual ? serviceOfferCopy.individual : formatOfferPrice(totalValue, variable)
    };
  };
  const renderServiceDialog = () => {
    const service = serviceDialogState.service;
    if (!service) return;
    const meta = serviceOfferMeta[service.key];
    const offers = getServiceOffers(service);
    dialog.querySelector('#online-service-dialog-title').textContent = service.title;
    dialog.querySelector('.online-service-dialog-tagline').textContent = meta.tagline;
    const offersGrid = dialog.querySelector('.online-service-offers-grid');
    offersGrid.dataset.offerCount = String(offers.length);
    offersGrid.innerHTML = offers.map((offer, offerIndex) => {
      const selectedPackage = serviceDialogState.selections[offerIndex] || null;
      const detailsOpen = Boolean(serviceDialogState.details[offerIndex]);
      const selectedExtras = serviceDialogState.extras[offerIndex] || meta.extras.map(() => false);
      const packageRow = (packageKey, name, price) => `
        <button class="online-service-package" type="button" data-offer-index="${offerIndex}" data-service-package="${packageKey}" aria-pressed="${selectedPackage === packageKey}">
          <span class="online-service-package-icon is-${packageKey}" aria-hidden="true"></span>
          <span class="online-service-package-name">${name}</span>
          <span class="online-service-package-price">${formatOfferPrice(price, offer.variable)}</span>
          <span class="online-service-package-check" aria-hidden="true"></span>
        </button>`;
      const details = meta.extras.map((item, extraIndex) => {
        const included = Boolean(selectedExtras[extraIndex]);
        const extraPrice = offer.extraPrices[extraIndex];
        const priceLabel = extraPrice === serviceOfferCopy.individual ? extraPrice : `+${extraPrice}`;
        return `
          <button class="online-service-extra ${included ? 'is-included' : ''}" type="button"
            data-offer-index="${offerIndex}" data-extra-index="${extraIndex}" aria-pressed="${included}" ${selectedPackage ? '' : 'disabled'}>
            <span aria-hidden="true"></span><strong>${item}</strong><small>${priceLabel}</small>
          </button>`;
      }).join('');
      return `
        <article class="online-service-offer-card" data-offer-card="${offerIndex}">
          <h4><span class="online-service-offer-mark" aria-hidden="true"></span>${offerIndex + 1}. ${offer.name}</h4>
          <p class="online-service-offer-description">${offer.description}</p>
          <div class="online-service-packages" aria-label="${isEnglish ? 'Package' : 'Пакет'}">
            ${packageRow('full', serviceOfferCopy.full, offer.fullPrice)}
            ${packageRow('base', serviceOfferCopy.base, offer.basePrice)}
          </div>
          <p class="online-service-price-note">${offer.startNote}</p>
          <div class="online-service-scope">
            <p>${serviceOfferCopy.scope}</p>
            <ul>${meta.scope.map(item => `<li>${item}</li>`).join('')}</ul>
          </div>
          <button class="online-service-details-toggle" type="button" data-details-index="${offerIndex}" aria-expanded="${detailsOpen}">
            ${serviceOfferCopy.details}<span aria-hidden="true"></span>
          </button>
          <div class="online-service-details" ${detailsOpen ? '' : 'hidden'}>${details}</div>
        </article>`;
    }).join('');
    const selectedOffers = Object.entries(serviceDialogState.selections).filter(([, packageKey]) => packageKey);
    const selection = dialog.querySelector('.online-service-selection');
    selection.hidden = selectedOffers.length === 0;
    if (selectedOffers.length) {
      selection.querySelector('strong').textContent = getServiceSelectionSnapshot().total;
    }
  };

  services.addEventListener('click', event => {
    const card = event.target.closest('[data-service-key]');
    if (!card) return;
    const service = serviceData.find(item => item.key === card.dataset.serviceKey);
    if (!service) return;
    Object.assign(serviceDialogState, { service, selections: {}, details: {}, extras: {} });
    lastServiceTrigger = card;
    renderServiceDialog();
    dialog.showModal();
    if (customCursor) dialog.append(customCursor);
    body.classList.add('service-dialog-open');
    body.style.overflow = 'hidden';
    requestAnimationFrame(() => dialog.querySelector('.online-service-dialog-close')?.focus({ preventScroll: true }));
  });

  const closeDialog = (restoreFocus = true) => {
    if (dialog.open) dialog.close();
    if (customCursor) body.append(customCursor);
    body.classList.remove('service-dialog-open');
    body.style.overflow = '';
    if (restoreFocus) requestAnimationFrame(() => lastServiceTrigger?.focus({ preventScroll: true }));
  };
  dialog.querySelector('.online-service-dialog-close').addEventListener('click', closeDialog);
  dialog.querySelector('.online-service-offers-grid').addEventListener('click', event => {
    const packageButton = event.target.closest('[data-service-package]');
    if (packageButton) {
      const offerIndex = Number(packageButton.dataset.offerIndex);
      const nextPackage = packageButton.dataset.servicePackage;
      const currentPackage = serviceDialogState.selections[offerIndex] || null;
      if (nextPackage === 'full') {
        const clearSelection = currentPackage === 'full';
        serviceDialogState.selections[offerIndex] = clearSelection ? null : 'full';
        serviceDialogState.extras[offerIndex] = serviceOfferMeta[serviceDialogState.service.key].extras.map(() => !clearSelection);
      } else {
        const clearSelection = currentPackage === 'base';
        serviceDialogState.selections[offerIndex] = clearSelection ? null : 'base';
        serviceDialogState.extras[offerIndex] = serviceOfferMeta[serviceDialogState.service.key].extras.map(() => false);
      }
      renderServiceDialog();
      dialog.querySelector(`[data-offer-index="${offerIndex}"][data-service-package="${nextPackage}"]`)?.focus({ preventScroll: true });
      return;
    }
    const extraButton = event.target.closest('[data-extra-index]');
    if (extraButton && !extraButton.disabled) {
      const offerIndex = Number(extraButton.dataset.offerIndex);
      const extraIndex = Number(extraButton.dataset.extraIndex);
      const extrasCount = serviceOfferMeta[serviceDialogState.service.key].extras.length;
      const selectedExtras = serviceDialogState.extras[offerIndex] || Array.from({ length: extrasCount }, () => false);
      selectedExtras[extraIndex] = !selectedExtras[extraIndex];
      serviceDialogState.extras[offerIndex] = selectedExtras;
      serviceDialogState.selections[offerIndex] = selectedExtras.every(Boolean) ? 'full' : 'base';
      renderServiceDialog();
      dialog.querySelector(`[data-offer-index="${offerIndex}"][data-extra-index="${extraIndex}"]`)?.focus({ preventScroll: true });
      return;
    }
    const detailsButton = event.target.closest('[data-details-index]');
    if (!detailsButton) return;
    const offerIndex = Number(detailsButton.dataset.detailsIndex);
    serviceDialogState.details[offerIndex] = !serviceDialogState.details[offerIndex];
    renderServiceDialog();
    dialog.querySelector(`[data-details-index="${offerIndex}"]`)?.focus({ preventScroll: true });
  });
  dialog.querySelector('.online-service-continue').addEventListener('click', () => {
    customServiceSelection = getServiceSelectionSnapshot();
    const briefService = brief.querySelector('[data-brief-service="other"]');
    if (briefService?.getAttribute('aria-pressed') !== 'true') briefService?.click();
    else updateMessage();
    closeDialog(false);
    brief.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });

  faq.querySelectorAll('.online-faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const expanded = question.getAttribute('aria-expanded') === 'true';
      question.setAttribute('aria-expanded', String(!expanded));
      question.closest('.online-faq-item')?.classList.toggle('is-open', !expanded);
      question.querySelector('span').textContent = expanded ? '+' : '−';
    });
  });

  /* Replace the former horizontal track with an infinite, bidirectional card deck. */
  const ruReviewData = [
    { name: 'Айгерим', date: '07.11.2026', project: 'Проект: ВМКФ 2026', text: '«Работали над проектом Всероссийского медицинского карьерного форума. Были проведены работы по разработке 15 макетов различной сложности — от ручки и стикерпаков до лонгсливов и нескольких баннеров. Также были проведены работы по персонализации благодарственных писем. Вся обратная связь от нас была отработана в полном объёме.»' },
    { name: 'Айгерим', date: '23.06.2026', project: 'Проект: Перспектива', text: '«По срокам: всё быстро, иногда раньше установленного времени. Также брал горящие задачи. Лояльность: взял дополнительные задачи, которые ранее не обговаривали. Качество: всё согласно техническому заданию и фирменному стилю проекта.»' },
    { name: 'holic', date: '20.04.2026', project: 'Проект: AtomCheats', text: '«хороший дизайнер, сделал всё быстро!»' },
    { name: 'Whiteness', date: '01.03.2026', project: 'Проекты: Astra VPS, Franchise Support, RayTun VPN, Sempai VPN, Kaguya VPN, Whiteness VPN', text: '«срабатываемся уже два раза, оформил два моих проекта! сделал все четко и круто! +rep»' },
    { name: 'Makhkets (Lacorner)', date: '18.01.2026', project: 'Проект: Makhkets VPN', text: '«работает быстро, качественно, принял все мои капризы насчет правок)»' },
    { name: 'Нафаня', date: '23.12.2025', project: 'Проект: Darknet VPN', text: '«хороший дизайнер, понял тз, сделал первый вариант и принял небольшие правки, с кайфом сделал баннер. рекомендую челика. +реп @specfc ☺️»' },
    { name: 'Mercuit', date: '29.03.2025', project: 'Услуги: Социальные сети; обложки для видеороликов', text: '«всё отлично, всем советую. чел сделал ахуенную работу. всё понравилось!»' },
    { name: 'Croffer', date: '25.03.2025', project: 'Услуга: Брендинг; логотип', text: '«сделал свою работу хорошо, определенно будем работать ещё!»' },
    { name: 'Эксфадор', date: '18.03.2025', project: 'Проект: CoxerHub', text: '«+rep»' },
    { name: 'hornykiller', date: '11.03.2025', project: 'Проект: Деригатор', text: '«сделал быстро, круто, топ, советую, рекомендую.»' }
  ];
  const enReviewData = [
    { name: 'Aigerim', date: '07.11.2026', project: 'Project: ARMCF 2026', text: '“We worked together on the All-Russian Medical Career Forum. Fifteen layouts of varying complexity were created — from a pen and sticker packs to long sleeves and several banners. Thank-you letters were also personalized, and all feedback was fully addressed.”' },
    { name: 'Aigerim', date: '23.06.2026', project: 'Project: Perspektiva', text: '“Everything was delivered quickly, sometimes ahead of schedule. Urgent and additional tasks were handled too, while the result stayed true to the brief and the project’s visual identity.”' },
    { name: 'holic', date: '20.04.2026', project: 'Project: AtomCheats', text: '“A good designer — everything was completed quickly.”' },
    { name: 'Whiteness', date: '01.03.2026', project: 'Projects: Astra VPS, Franchise Support, RayTun VPN, Sempai VPN, Kaguya VPN, Whiteness VPN', text: '“We have worked together twice and he designed two of my projects. Everything was clear and came out great.”' },
    { name: 'Makhkets (Lacorner)', date: '18.01.2026', project: 'Project: Makhkets VPN', text: '“Works quickly and efficiently, and accepted all my requests for revisions.”' },
    { name: 'Nafanya', date: '23.12.2025', project: 'Project: Darknet VPN', text: '“He understood the brief, made the first version and accepted small edits. The banner came out with style — recommended.”' },
    { name: 'Mercuit', date: '29.03.2025', project: 'Services: Social media; video thumbnails', text: '“Everything was great. I recommend the work — I really liked the result.”' },
    { name: 'Croffer', date: '25.03.2025', project: 'Service: Branding; logo', text: '“The work was done well. We will definitely work together again.”' },
    { name: 'Exfador', date: '18.03.2025', project: 'Project: CoxerHub', text: '“+rep”' },
    { name: 'hornykiller', date: '11.03.2025', project: 'Project: Derigator', text: '“Fast, strong work — recommended.”' }
  ];
  const reviewData = isEnglish ? enReviewData : ruReviewData;
  const viewport = reviews.querySelector('.home-reviews-v5__viewport');
  const oldControls = reviews.querySelector('.home-reviews-v5__controls');
  reviews.querySelector(':scope > [data-review-status]')?.remove();
  if (oldControls) oldControls.replaceWith(oldControls.cloneNode(true));
  if (viewport && reviewData.length) {
    viewport.innerHTML = '<div class="online-review-deck" aria-live="polite"></div><p class="sr-only" data-review-status></p>';
    const deck = viewport.querySelector('.online-review-deck');
    const status = viewport.querySelector('[data-review-status]');
    const prev = reviews.querySelector('[data-review-prev]');
    const next = reviews.querySelector('[data-review-next]');
    let current = 0;
    let moving = false;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

    const cardMarkup = (item, depth) => `
      <article class="online-review-card" data-depth="${depth}" aria-hidden="${depth !== 0}">
        <div class="online-review-meta">
          <p class="online-review-name"><img src="/assets/review-mark.svg" alt="" width="45" height="45">${item.name}</p>
          <div><time>${item.date}</time><span>${item.project}</span></div>
        </div>
        <blockquote>${item.text}</blockquote>
      </article>`;

    const renderDeck = () => {
      deck.innerHTML = [2, 1, 0].map(depth => {
        const item = reviewData[(current + depth) % reviewData.length];
        return cardMarkup(item, depth);
      }).join('');
      status.textContent = `${isEnglish ? 'Review' : 'Отзыв'} ${current + 1} ${isEnglish ? 'of' : 'из'} ${reviewData.length}`;
    };

    const moveDeck = direction => {
      if (moving || reviewData.length < 2) return;
      moving = true;
      const front = deck.querySelector('[data-depth="0"]');
      const target = (current + direction + reviewData.length) % reviewData.length;
      deck.insertAdjacentHTML('beforeend', cardMarkup(reviewData[target], 0));
      const incoming = deck.lastElementChild;
      incoming?.classList.add(direction > 0 ? 'is-incoming-next' : 'is-incoming-prev');
      front?.classList.add(direction > 0 ? 'is-leaving-next' : 'is-leaving-prev');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        incoming?.classList.remove('is-incoming-next', 'is-incoming-prev');
      }));
      const finish = () => {
        current = target;
        renderDeck();
        moving = false;
      };
      if (reducedMotion.matches) requestAnimationFrame(finish);
      else setTimeout(finish, 230);
    };

    prev?.addEventListener('click', () => moveDeck(-1));
    next?.addEventListener('click', () => moveDeck(1));

    let swipeStart = null;
    deck.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' || !event.isPrimary) return;
      swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }, { passive: true });
    deck.addEventListener('pointerup', event => {
      if (!swipeStart || event.pointerId !== swipeStart.id) return;
      const deltaX = event.clientX - swipeStart.x;
      const deltaY = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(deltaX) >= 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15) {
        moveDeck(deltaX < 0 ? 1 : -1);
      }
    }, { passive: true });
    deck.addEventListener('pointercancel', () => { swipeStart = null; }, { passive: true });
    renderDeck();
  }

  /* Interactive brief. Visible text starts empty; links always have a neutral fallback. */
  const chosenServices = new Set();
  const serviceNames = isEnglish ? {
    branding: 'branding', web: 'web design', social: 'social media design', other: 'design',
    print: 'print and advertising', events: 'event design', motion: 'motion design'
  } : {
    branding: 'брендинг', web: 'веб-дизайн', social: 'оформление соцсетей', other: 'дизайн',
    print: 'печать и реклама', events: 'оформление мероприятия', motion: 'моушн-дизайн'
  };
  const projectText = brief.querySelector('.online-project-text');
  const counter = brief.querySelector('.online-counter');
  const ready = brief.querySelector('[data-ready-message]');
  const budget = brief.querySelector('.online-budget-input');
  const dateInput = brief.querySelector('.online-date');
  const dateButton = brief.querySelector('[data-deadline="date"]');
  const dateLabel = brief.querySelector('[data-date-label]');
  const calendar = brief.querySelector('[data-calendar]');
  const calendarTitle = brief.querySelector('[data-calendar-title]');
  const calendarWeekdays = brief.querySelector('.online-calendar-weekdays');
  const calendarDays = brief.querySelector('.online-calendar-days');
  const calendarMonths = brief.querySelector('[data-calendar-months]');
  const calendarFooter = brief.querySelector('.online-calendar-footer');
  document.body.append(calendar);
  const send = brief.querySelector('[data-send-link]');
  const platformNote = brief.querySelector('[data-platform-note]');
  let deadline = '';
  let platform = 'telegram';
  const neutralMessage = isEnglish
    ? 'Hello! I would like to discuss design for my project.\n\nI have not selected a specific service yet and would like to talk through the task. Please let me know what details and materials you need to get started.'
    : 'Здравствуйте! Хочу обсудить дизайн для своего проекта.\n\nПока я не выбрал конкретную услугу и хочу обсудить задачу. Подскажите, пожалуйста, какие детали и материалы нужны для начала работы.';

  const formatDate = value => {
    if (!value) return '';
    const [year, month, day] = value.split('-');
    return isEnglish ? `${month}/${day}/${year}` : `${day}.${month}.${year}`;
  };

  const buildMessage = () => {
    const servicesList = [...chosenServices]
      .filter(key => key !== 'other' || !customServiceSelection)
      .map(key => serviceNames[key]);
    const project = projectText.value.trim();
    const budgetValue = budget.value.trim();
    const deadlineValue = deadline === 'date' ? formatDate(dateInput.value) : deadline;
    if (!servicesList.length && !customServiceSelection && !project && !budgetValue && !deadlineValue) return neutralMessage;
    const lines = [isEnglish ? 'Hello! I would like to discuss design for my project.' : 'Здравствуйте! Хочу обсудить дизайн для своего проекта.'];
    if (servicesList.length) lines.push(isEnglish ? `Services of interest: ${servicesList.join(', ')}.` : `Интересуют услуги: ${servicesList.join(', ')}.`);
    if (customServiceSelection) {
      lines.push(isEnglish
        ? `Individual selection in “${customServiceSelection.category}”:`
        : `Индивидуальный выбор в разделе «${customServiceSelection.category}»:`);
      customServiceSelection.items.forEach(item => {
        lines.push(`— ${item.name}: ${item.packageName.toLowerCase()} — ${item.price}.`);
        if (item.extras.length) {
          const extras = item.extras.map(extra => `${extra.name} (${extra.price === serviceOfferCopy.individual ? extra.price : `+${extra.price}`})`).join(', ');
          lines.push(isEnglish
            ? `${item.packageKey === 'full' ? 'Included' : 'Add-ons'}: ${extras}.`
            : `${item.packageKey === 'full' ? 'Включено' : 'Дополнительно'}: ${extras}.`);
        }
      });
      lines.push(isEnglish
        ? `Estimated total: ${customServiceSelection.total}.`
        : `Предварительный итог: ${customServiceSelection.total}.`);
    }
    if (project) lines.push(isEnglish ? `About the project: ${project}` : `Немного о проекте: ${project}`);
    if (budgetValue) lines.push(isEnglish ? `Budget guide: ${budgetValue} RUB.` : `Ориентир по бюджету: ${budgetValue} ₽.`);
    if (deadlineValue) lines.push(isEnglish ? `Preferred deadline: ${deadlineValue}.` : `Желаемый срок: ${deadlineValue}.`);
    lines.push(isEnglish ? 'Please let me know the estimated cost and delivery time.' : 'Пожалуйста, подскажите точную стоимость и сроки выполнения работы.');
    return lines.join('\n\n');
  };

  const updateSendLink = message => {
    const outbound = message || neutralMessage;
    send.removeAttribute('aria-disabled');
    platformNote.textContent = '';
    if (!platform || platform === 'telegram') {
      send.href = `https://t.me/specfc?text=${encodeURIComponent(outbound)}`;
      send.innerHTML = `${isEnglish ? 'Open Telegram' : 'Перейти в Telegram'} <img src="/assets/form-send-figma.svg" alt="" width="60" height="36">`;
      return;
    }
    if (platform === 'email') {
      send.href = `mailto:neformya@mail.ru?subject=${encodeURIComponent(isEnglish ? 'Design enquiry' : 'Запрос на дизайн')}&body=${encodeURIComponent(outbound)}`;
      send.innerHTML = `${isEnglish ? 'Open Email' : 'Перейти в Email'} <img src="/assets/form-send-figma.svg" alt="" width="60" height="36">`;
      return;
    }
    if (platform === 'vk') {
      send.href = 'https://vk.com/shxd1n';
      send.innerHTML = `${isEnglish ? 'Open VK' : 'Перейти в VK'} <img src="/assets/form-send-figma.svg" alt="" width="60" height="36">`;
      return;
    }
    send.href = `https://wa.me/specfck?text=${encodeURIComponent(outbound)}`;
    send.innerHTML = `${isEnglish ? 'Open WhatsApp' : 'Перейти в WhatsApp'} <img src="/assets/form-send-figma.svg" alt="" width="60" height="36">`;
  };

  const updateMessage = () => {
    const message = buildMessage();
    ready.textContent = message;
    counter.textContent = `${projectText.value.length}/500`;
    updateSendLink(message);
  };

  brief.querySelectorAll('[data-brief-service]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.briefService;
      const active = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!active));
      if (active) chosenServices.delete(key); else chosenServices.add(key);
      if (key === 'other' && active) customServiceSelection = null;
      updateMessage();
    });
  });
  projectText.addEventListener('input', updateMessage);
  budget.addEventListener('input', updateMessage);

  const detailsToggle = brief.querySelector('.online-details-toggle');
  const details = brief.querySelector('.online-details');
  detailsToggle.addEventListener('click', () => {
    const open = detailsToggle.getAttribute('aria-expanded') === 'true';
    detailsToggle.setAttribute('aria-expanded', String(!open));
    details.classList.toggle('is-open', !open);
    if (open) {
      calendar.hidden = true;
      dateButton.setAttribute('aria-expanded', 'false');
    }
  });

  const deadlineButtons = [...brief.querySelectorAll('[data-deadline]')];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let calendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let monthPickerOpen = false;
  const toIsoDate = value => {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const closeCalendar = () => {
    calendar.hidden = true;
    monthPickerOpen = false;
    calendarTitle.setAttribute('aria-expanded', 'false');
    dateButton.setAttribute('aria-expanded', 'false');
  };
  const placeCalendar = (ensureVisible = false) => {
    if (calendar.hidden) return;
    const buttonRect = dateButton.getBoundingClientRect();
    const calendarRect = calendar.getBoundingClientRect();
    const margin = 12;
    const gap = 10;
    const left = scrollX + Math.min(Math.max(margin, buttonRect.right - calendarRect.width), innerWidth - calendarRect.width - margin);
    const top = scrollY + buttonRect.bottom + gap;
    calendar.style.left = `${Math.round(left)}px`;
    calendar.style.top = `${Math.round(top)}px`;
    if (ensureVisible) {
      const overflow = top + calendarRect.height - (scrollY + innerHeight - margin);
      if (overflow > 0) {
        window.scrollBy({ top: overflow, left: 0, behavior: 'instant' });
        requestAnimationFrame(() => placeCalendar());
      }
    }
  };
  const renderCalendar = () => {
    const locale = isEnglish ? 'en-US' : 'ru-RU';
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const monthName = new Intl.DateTimeFormat(locale, { month: 'long' }).format(calendarMonth);
    calendarTitle.textContent = monthPickerOpen ? String(year) : `${monthName} ${year}`;
    calendarTitle.setAttribute('aria-expanded', String(monthPickerOpen));
    calendarMonths.hidden = !monthPickerOpen;
    calendarWeekdays.hidden = monthPickerOpen;
    calendarDays.hidden = monthPickerOpen;
    calendarFooter.hidden = monthPickerOpen;
    if (monthPickerOpen) {
      calendarMonths.innerHTML = Array.from({ length: 12 }, (_, index) => {
        const value = new Date(year, index, 1);
        const label = new Intl.DateTimeFormat(locale, { month: 'long' }).format(value);
        const monthEnd = new Date(year, index + 1, 0, 23, 59, 59, 999);
        const isPast = monthEnd < today;
        const isCurrent = year === today.getFullYear() && index === today.getMonth();
        const isShown = index === month;
        const state = [isCurrent ? 'is-current' : '', isShown ? 'is-shown' : ''].filter(Boolean).join(' ');
        return `<button type="button" role="gridcell" data-calendar-month="${index}" class="${state}" ${isPast ? 'disabled' : ''}>${label}</button>`;
      }).join('');
      return;
    }
    calendarWeekdays.innerHTML = (isEnglish ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'])
      .map(day => `<span>${day}</span>`).join('');
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const cells = [];
    const gridStart = new Date(year, month, 1 - firstWeekday);
    for (let index = 0; index < 42; index += 1) {
      const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
      const iso = toIsoDate(date);
      const isToday = date.getTime() === today.getTime();
      const isSelected = dateInput.value === iso;
      const isPast = date < today;
      const isOutside = date.getMonth() !== month;
      const state = [isToday ? 'is-today' : '', isSelected ? 'is-selected' : '', isOutside ? 'is-outside' : ''].filter(Boolean).join(' ');
      cells.push(`<button type="button" role="gridcell" data-calendar-date="${iso}" class="${state}" ${isPast ? 'disabled' : ''} aria-label="${new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date)}" aria-selected="${isSelected}">${date.getDate()}</button>`);
    }
    calendarDays.innerHTML = cells.join('');
  };
  renderCalendar();
  const resetDeadline = () => {
    deadline = '';
    dateInput.value = '';
    dateLabel.textContent = briefCopy.dateLabel;
    closeCalendar();
    deadlineButtons.forEach(item => item.setAttribute('aria-pressed', 'false'));
    renderCalendar();
    updateMessage();
  };
  deadlineButtons.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.dataset.deadline;
      const active = button.getAttribute('aria-pressed') === 'true';
      if (active) {
        if (value !== 'date') {
          resetDeadline();
          return;
        }
        const shouldOpen = calendar.hidden;
        if (!shouldOpen) {
          closeCalendar();
          return;
        }
        calendar.hidden = false;
        monthPickerOpen = false;
        dateButton.setAttribute('aria-expanded', 'true');
        calendarMonth = dateInput.value ? new Date(`${dateInput.value}T00:00:00`) : new Date(today.getFullYear(), today.getMonth(), 1);
        renderCalendar();
        placeCalendar(true);
        return;
      }
      deadline = value;
      if (value !== 'date') {
        dateInput.value = '';
        dateLabel.textContent = briefCopy.dateLabel;
        closeCalendar();
      }
      deadlineButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      updateMessage();
      if (value === 'date') {
        calendar.hidden = false;
        monthPickerOpen = false;
        dateButton.setAttribute('aria-expanded', 'true');
        calendarMonth = dateInput.value ? new Date(`${dateInput.value}T00:00:00`) : new Date(today.getFullYear(), today.getMonth(), 1);
        renderCalendar();
        placeCalendar(true);
      }
    });
  });
  calendar.querySelector('[data-calendar-prev]').addEventListener('click', () => {
    calendarMonth = monthPickerOpen
      ? new Date(calendarMonth.getFullYear() - 1, calendarMonth.getMonth(), 1)
      : new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
    renderCalendar();
    requestAnimationFrame(() => placeCalendar(true));
  });
  calendar.querySelector('[data-calendar-next]').addEventListener('click', () => {
    calendarMonth = monthPickerOpen
      ? new Date(calendarMonth.getFullYear() + 1, calendarMonth.getMonth(), 1)
      : new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
    renderCalendar();
    requestAnimationFrame(() => placeCalendar(true));
  });
  calendarTitle.addEventListener('click', () => {
    monthPickerOpen = !monthPickerOpen;
    renderCalendar();
    requestAnimationFrame(() => placeCalendar(true));
  });
  calendarMonths.addEventListener('click', event => {
    const month = event.target.closest('[data-calendar-month]');
    if (!month || month.disabled) return;
    calendarMonth = new Date(calendarMonth.getFullYear(), Number(month.dataset.calendarMonth), 1);
    monthPickerOpen = false;
    renderCalendar();
    requestAnimationFrame(() => placeCalendar(true));
  });
  const selectCalendarDate = value => {
    dateInput.value = value;
    deadline = 'date';
    dateLabel.textContent = formatDate(value);
    deadlineButtons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.deadline === 'date')));
    renderCalendar();
    closeCalendar();
    updateMessage();
  };
  calendarDays.addEventListener('click', event => {
    const day = event.target.closest('[data-calendar-date]');
    if (!day || day.disabled) return;
    selectCalendarDate(day.dataset.calendarDate);
  });
  calendar.querySelector('[data-calendar-reset]').addEventListener('click', resetDeadline);
  calendar.querySelector('[data-calendar-today]').addEventListener('click', () => {
    calendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    monthPickerOpen = false;
    renderCalendar();
    requestAnimationFrame(() => placeCalendar(true));
  });
  document.addEventListener('click', event => {
    if (calendar.hidden || calendar.contains(event.target) || dateButton.contains(event.target)) return;
    closeCalendar();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !calendar.hidden) closeCalendar();
  });
  addEventListener('resize', placeCalendar);
  addEventListener('scroll', placeCalendar, { passive: true, capture: true });

  brief.querySelectorAll('[data-platform]').forEach(button => {
    button.addEventListener('click', () => {
      platform = button.dataset.platform;
      brief.querySelectorAll('[data-platform]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      updateMessage();
    });
  });

  send.addEventListener('click', event => {
    if (send.getAttribute('aria-disabled') === 'true') event.preventDefault();
  });

  const copyText = async text => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.left = '-9999px';
    helper.style.top = '0';
    document.body.append(helper);
    helper.focus();
    helper.select();
    helper.setSelectionRange(0, helper.value.length);
    const copied = document.execCommand('copy');
    helper.remove();
    return copied;
  };

  brief.querySelector('[data-copy-message]').addEventListener('click', async event => {
    const text = ready.textContent;
    const button = event.currentTarget;
    const original = button.innerHTML;
    const copied = Boolean(text) && await copyText(text);
    button.innerHTML = copied
      ? `<img src="/assets/form-copy-figma.svg" alt="" width="58" height="59"> ${isEnglish ? 'Text copied' : 'Текст скопирован'}`
      : `<img src="/assets/form-copy-figma.svg" alt="" width="58" height="59"> ${isEnglish ? 'Could not copy' : 'Не удалось скопировать'}`;
    setTimeout(() => { button.innerHTML = original; }, 1500);
  });
  updateMessage();

  const revealItems = [...document.querySelectorAll('.online-reveal')];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .08, rootMargin: '0px 0px -24px' });
    revealItems.forEach(item => observer.observe(item));
  }
})();
