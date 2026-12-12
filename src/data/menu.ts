export type MenuCategoryId = "coffee" | "desserts" | "breakfasts";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // рубли, целое число
  serving: string; // объём/вес, например "250 мл" или "120 г"
  category: MenuCategoryId;
}

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: "coffee", label: "Кофе" },
  { id: "desserts", label: "Десерты" },
  { id: "breakfasts", label: "Завтраки" },
];

export const MENU_ITEMS: MenuItem[] = [
  // Кофе
  {
    id: "coffee-espresso",
    name: "Эспрессо",
    description:
      "Плотная двойная порция на тёмной обжарке: шоколад, жареный миндаль и лёгкая кислинка спелой вишни.",
    price: 190,
    serving: "60 мл",
    category: "coffee",
  },
  {
    id: "coffee-americano",
    name: "Американо",
    description:
      "Эспрессо, разбавленный горячей водой, — мягче по телу, но с тем же ореховым послевкусием.",
    price: 240,
    serving: "250 мл",
    category: "coffee",
  },
  {
    id: "coffee-cappuccino",
    name: "Капучино",
    description:
      "Классическое соотношение эспрессо и молока с плотной бархатной пенкой и щепоткой корицы по желанию.",
    price: 290,
    serving: "200 мл",
    category: "coffee",
  },
  {
    id: "coffee-latte",
    name: "Латте",
    description:
      "Много молока и немного эспрессо: нежный, сладковатый напиток, с которого хорошо начинать утро.",
    price: 320,
    serving: "300 мл",
    category: "coffee",
  },
  {
    id: "coffee-flat-white",
    name: "Флэт уайт",
    description:
      "Двойной эспрессо с молочком без пены — самый выраженный кофейный вкус в молочной подаче.",
    price: 340,
    serving: "200 мл",
    category: "coffee",
  },
  {
    id: "coffee-raff-cinnamon",
    name: "Раф с корицей",
    description:
      "Сливочный взбитый раф с настоящей корицей и мускатным орехом — десерт по вкусу и кофе по действию.",
    price: 380,
    serving: "300 мл",
    category: "coffee",
  },

  // Десерты
  {
    id: "desserts-croissant",
    name: "Круассан с миндалём",
    description:
      "Слоистая миндальная улитка из песочного теста, испечённая в две смены: хрустит и тает одновременно.",
    price: 280,
    serving: "110 г",
    category: "desserts",
  },
  {
    id: "desserts-cheesecake",
    name: "Чизкейк «Сан-Себастьян»",
    description:
      "Баскский чизкейк с карамельной корочкой и жидкой сердцевиной — подаём тёплым, с ягодным соусом.",
    price: 390,
    serving: "120 г",
    category: "desserts",
  },
  {
    id: "desserts-honey-cake",
    name: "Медовик",
    description:
      "Девять тонких медовых коржей, пропитанных сметанным кремом, и крошка из карамельной безе-шубки.",
    price: 340,
    serving: "130 г",
    category: "desserts",
  },
  {
    id: "desserts-tiramisu",
    name: "Тирамису",
    description:
      "Савоярди в кофейной пропитке, маскарпоне с амаретти и щедрая пыль какао на верхнем слое.",
    price: 420,
    serving: "140 г",
    category: "desserts",
  },
  {
    id: "desserts-carrot-cake",
    name: "Морковный торт",
    description:
      "Влажный пряный бисквит с грецким орехом и сырной кремовой прослойкой без лишней сладости.",
    price: 360,
    serving: "125 г",
    category: "desserts",
  },
  {
    id: "desserts-pavlova",
    name: "Павлова с ягодами",
    description:
      "Хрустящая безе-основа, сливки с ванилью и свежие сезонные ягоды — лёгкий финал трапезы.",
    price: 430,
    serving: "110 г",
    category: "desserts",
  },

  // Завтраки
  {
    id: "breakfasts-oatmeal",
    name: "Овсяная каша с ягодами",
    description:
      "Овсянка на кокосовом молоке с топлеными ягодами, пекучим миндалем и карамельным сиропом.",
    price: 350,
    serving: "280 г",
    category: "breakfasts",
  },
  {
    id: "breakfasts-syrniki",
    name: "Сырники со сметаной",
    description:
      "Творожные сырники с тонкой корочкой, подаём со сметаной и домашним вареньем из клубники.",
    price: 420,
    serving: "180 г",
    category: "breakfasts",
  },
  {
    id: "breakfasts-poached-eggs",
    name: "Яйца пашот на бриоши",
    description:
      "Два яйца пашот на тосте из бриоши с гренками шпината и цитрусовой заправкой.",
    price: 480,
    serving: "220 г",
    category: "breakfasts",
  },
  {
    id: "breakfasts-avocado-toast",
    name: "Авокадо-тост с яйцом пашот",
    description:
      "Хлеб на закваске, авокадо с лаймом, яйцо пашот и щепочка морской соли — быстрый и сытный старт дня.",
    price: 520,
    serving: "190 г",
    category: "breakfasts",
  },
  {
    id: "breakfasts-granola",
    name: "Гранола с греческим йогуртом",
    description:
      "Домашняя гранола с орехами и сушеными фруктами, густой йогурт и мёд с цветочного разнотравья.",
    price: 380,
    serving: "240 г",
    category: "breakfasts",
  },
  {
    id: "breakfasts-pancakes",
    name: "Блины с творогом и мёдом",
    description:
      "Тонкие блины на кефире с нежным творогом, подаём с липким мёдом и сливочным маслом.",
    price: 400,
    serving: "200 г",
    category: "breakfasts",
  },
];
