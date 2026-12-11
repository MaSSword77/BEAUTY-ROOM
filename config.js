/* ==========================================================================
   BEAUTY ROOM (г. Владимир, мкр. Коммунар, ул. Песочная, 19, пом. 9)
   Все контакты, график, рейтинг, ссылки на Dikidi и ВК и список направлений
   взяты из открытых источников. Цены не указаны в открытых источниках —
   отображаются как «По запросу» и редактируются в admin.html.
   ========================================================================== */

const BEAUTY_ROOM_CONFIG = {
  id: "beauty-room-vladimir",
  brand: {
    name: "BEAUTY ROOM",
    shortName: "BEAUTY ROOM",
    logoMark: "BR",
    tagline: "Студия маникюра, педикюра и школа ногтевого сервиса во Владимире",
    city: "Владимир",
    workingHours: "Ежедневно 10:00 – 20:00"
  },
  contacts: {
    phone: "+7 (904) 260-94-46",
    phoneHref: "tel:+79042609446",
    phone2: "+7 (920) 910-07-80",
    phone2Href: "tel:+79209100780",
    dikidiUrl: "https://dikidi.ru/1275048",
    vkUrl: "https://vk.com/club222921996",
    address: "г. Владимир, мкр. Коммунар, ул. Песочная, 19, пом. 9"
  },
  directions: [
    {
      category: "manicure",
      eyebrow: "01 · МАНИКЮР",
      title: "Маникюр, покрытие и укрепление",
      desc: "Женский, аппаратный и комбинированный маникюр с покрытием гель-лак и без, укрепление, дизайн, а также японский, мужской и детский маникюр.",
      priceFrom: "По запросу",
      image: "./assets/images/manicure.jpg"
    },
    {
      category: "pedicure",
      eyebrow: "02 · ПЕДИКЮР",
      title: "Аппаратный и комбинированный педикюр",
      desc: "Бережная обработка стоп и ногтевой пластины с покрытием гель-лак или без покрытия в спокойной атмосфере студии.",
      priceFrom: "По запросу",
      image: "./assets/images/interior.jpg"
    },
    {
      category: "spa",
      eyebrow: "03 · SPA-УХОД",
      title: "SPA-процедуры для рук",
      desc: "Восстанавливающий и увлажняющий уход для кожи рук и кутикулы на профессиональных составах.",
      priceFrom: "По запросу",
      image: "./assets/images/care.jpg"
    },
    {
      category: "courses",
      eyebrow: "04 · ОБУЧЕНИЕ",
      title: "Школа-студия ногтевого сервиса",
      desc: "Базовые курсы с нуля, мастер-классы и программы повышения квалификации для действующих мастеров.",
      priceFrom: "По запросу",
      image: "./assets/images/academy.jpg"
    }
  ],
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "manicure", label: "Маникюр" },
    { id: "pedicure", label: "Педикюр" },
    { id: "spa", label: "SPA-уход" },
    { id: "courses", label: "Обучение" }
  ],
  menu: [
    {
      id: "manicure-gel",
      category: "manicure",
      name: "Маникюр с покрытием гель-лак",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "manicure-combo",
      category: "manicure",
      name: "Комбинированный и аппаратный маникюр без покрытия",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "manicure-strengthen",
      category: "manicure",
      name: "Укрепление ногтей и дизайн",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "manicure-japanese",
      category: "manicure",
      name: "Японский маникюр",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "manicure-men-kids",
      category: "manicure",
      name: "Мужской и детский маникюр",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "pedicure-gel",
      category: "pedicure",
      name: "Педикюр с покрытием гель-лак",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "pedicure-care",
      category: "pedicure",
      name: "Аппаратный и комбинированный педикюр без покрытия",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "spa-hands",
      category: "spa",
      name: "SPA-уход для рук",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "course-base",
      category: "courses",
      name: "Базовый курс по ногтевому сервису",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/academy.jpg",
      available: true
    },
    {
      id: "course-pro",
      category: "courses",
      name: "Повышение квалификации и мастер-классы",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/academy.jpg",
      available: true
    }
  ],
  owner: {
    pin: "1234",
    telegramBot: {
      token: "",
      chatId: ""
    }
  }
};
