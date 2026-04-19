const placeholder = 'https://via.placeholder.com/600x600?text=Fresh+Produce';

const productImageMap = {
  tomato: 'https://images8.alphacoders.com/399/399003.jpg',
  onion: 'https://images.unsplash.com/photo-1508747703725-719777637510',
  potato: 'https://www.epicgardening.com/wp-content/uploads/2023/05/potato-growth-stages-1200x667.jpeg',
  carrot: 'https://www.cheryls.com/blog/wp-content/uploads/2022/03/4512807-Carrots-basket.jpg',
  brinjal: 'https://plantsinformation.com/wp-content/uploads/Brinjal-600x400.jpg',
  cabbage: 'https://healthyfamilyproject.com/wp-content/uploads/2020/05/Cabbage-background.jpg',
  cauliflower: 'https://tse2.mm.bing.net/th/id/OIP.xd5Dl4QWwH7BNT3Ri8lA8gHaFC?rs=1&pid=ImgDetMain&o=7&rm=3',
  'green chilli': 'https://witapedia.com/wp-content/uploads/2023/08/Health-benefits-of-Green-Chilli-Witapedia-jpg.webp',
  capsicum: 'https://lawn.com.au/wp-content/uploads/2022/07/capsicum-980x654.jpg',
  'red chilli': 'https://www.mashed.com/img/gallery/what-are-dried-chili-peppers-and-how-hot-are-they/l-intro-1628781049.jpg',
  apple: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce',
  banana: 'https://www.housedigest.com/img/gallery/banana-tree-everything-you-should-know-before-planting/l-intro-1656509884.jpg',
  mango: 'https://www.holidify.com/images/cmsuploads/compressed/shutterstock_1057927583_20190626141915.jpg',
  grapes: 'https://www.thedailymeal.com/img/gallery/what-really-happens-when-you-eat-grapes-every-day/intro-1666892024.jpg',
  pomegranate: 'https://images4.alphacoders.com/133/thumb-1920-1339722.png',
  watermelon: 'https://drearth.com/wp-content/uploads/Watermelon-iStock-1496179914.jpg',
  rice: 'https://th.bing.com/th/id/R.ebd906c608a0099debd0a31e61bf6ed7?rik=sPKqwZluS3dE6g&riu=http%3a%2f%2fguyanachronicle.com%2fwp-content%2fuploads%2f2016%2f10%2fRice.jpg&ehk=OmnFgasHECdJYLtntt8eyxByVikNLZwRO40jhiEMKJ0%3d&risl=&pid=ImgRaw&r=0',
  wheat: 'https://kj1bcdn.b-cdn.net/media/81142/wheat.jpg?width=1200',
  maize: 'https://tse3.mm.bing.net/th/id/OIP.5hK-ba1-6UJCaHl-4H8CxgHaFG?rs=1&pid=ImgDetMain&o=7&rm=3',
  sugarcane: 'https://www.thespruce.com/thmb/ogPCZlZXvuL7c5A55EgvzLEfe9w=/2121x1414/filters:no_upscale():max_bytes(150000):strip_icc()/SugarCanesSaccharumofficinarumNancyAyumi-26c9c80ee473464bbe322c83ecd9bfc1.jpg',
  groundnut: 'https://5.imimg.com/data5/ANDROID/Default/2020/12/LN/WF/ZL/120096732/screenshot-2020-12-21-18-48-47-94-jpg-1000x1000.jpg',
  'tur dal': 'https://th.bing.com/th/id/OIP.fHzuclT9zQLTVOapnvOOiwHaF0?w=251&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  'toor dal': 'https://th.bing.com/th/id/OIP.fHzuclT9zQLTVOapnvOOiwHaF0?w=251&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  'moong dal': 'https://th.bing.com/th/id/R.3a836dd9a31e8475f6642134d5b78127?rik=qwHyrDGbBMdOrA&riu=http%3a%2f%2fhealthifyme.com%2fblog%2fwp-content%2fuploads%2f2015%2f02%2fmung-beans-390724_1280.jpg&ehk=EdxH6J56I55sOvkERF8xrSHgwgfWaaVFpOGSPak8J5c%3d&risl=&pid=ImgRaw&r=0',
  'chana dal': 'https://www.royaldryfruit.com/images/chana-dal.jpg',
  milk: 'https://img.freepik.com/premium-photo/milk-production-dairy-farm_875825-28082.jpg',
  curd: 'https://tse3.mm.bing.net/th/id/OIP.SZnxAAvfi__L5B0renmnSQHaFX?rs=1&pid=ImgDetMain&o=7&rm=3',
  eggs: 'https://th.bing.com/th/id/R.3d413547fcdedae67636e6f1c3b951b9?rik=RCngvJjmKVW36Q&riu=http%3a%2f%2fwww.marketriders.com%2finvesting%2fwp-content%2fuploads%2f2015%2f10%2feggs-570540_1280.jpg&ehk=nKoMTmz5AQVTpf%2fHQTqj3ydxM11l043kBrL%2f%2fn00Sdk%3d&risl=&pid=ImgRaw&r=0'
};

export const getProductImage = (imagePath, productName) => {
  if (imagePath && /^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  const normalized = productName?.toLowerCase?.() || '';
  const matchedEntry = Object.entries(productImageMap).find(([key]) =>
    normalized.includes(key)
  );

  if (matchedEntry) {
    return matchedEntry[1];
  }

  return placeholder;
};
