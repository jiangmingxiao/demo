import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'mooncake',
    code: 'OD1157',
    name: '[OD1157]中秋经典消夏纯牛奶绿豆糕',
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=200&h=200',
    inventory: '现存100个',
    available: '可用8个',
    lastSaleDate: '23-09-12',
    units: [{ name: '个', price: 10, isPrimary: true }],
    historyPrice: 10,
    historyUnit: '个',
    tags: ['批发']
  },
  {
    id: 'flowercake',
    code: 'OD1157',
    name: '[OD1157] 香喷喷桂花糕',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=200&h=200',
    inventory: '现存2箱100个',
    available: '可用1箱8个',
    lastSaleDate: '23-09-12',
    units: [
      { name: '箱', price: 25, isPrimary: true, conversion: '(1箱=10个)' },
      { name: '个', price: 2.5 }
    ],
    historyPrice: 25,
    historyUnit: '个',
    hasSameProductGift: true
  },
  {
    id: 'meatfloss',
    code: 'OD1358',
    name: '[OD1358] 肉松小贝',
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=200&h=200',
    inventory: '现存10箱9个',
    available: '可用10箱9个',
    lastSaleDate: '23-09-12',
    units: [
      { name: '箱', price: 100, isPrimary: true, conversion: '(1箱=10包)' },
      { name: '包', price: 10 }
    ],
    historyPrice: 100,
    historyUnit: '箱'
  },
  {
    id: 'dress',
    code: 'OD1158',
    name: '[OD1158] 连衣裙',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=200&h=200',
    inventory: '现存10包3件',
    available: '可用8包2件',
    lastSaleDate: '23-09-12',
    units: [
      { name: '包', price: 180, isPrimary: true, conversion: '(1包=10件)' },
      { name: '件', price: 18 }
    ],
    historyPrice: 180,
    historyUnit: '件'
  },
  {
    id: 'microwave',
    code: 'OD108',
    name: '[OD108] 微波炉',
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=200&h=200',
    inventory: '现存1箱8个',
    available: '可用1箱8个',
    lastSaleDate: '23-09-12',
    units: [
        { name: '箱', price: 1000, isPrimary: true, conversion: '(1箱=10台)' },
        { name: '台', price: 100 }
    ],
    historyPrice: 1000,
    historyUnit: '台',
    isSN: true
  },
  {
    id: 'apple',
    code: 'OD1157',
    name: '[OD1157] 黄香蕉苹果',
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=200&h=200',
    inventory: '现存2箱3千克',
    available: '可用1箱1千克',
    lastSaleDate: '23-09-12',
    units: [
        { name: '箱', price: 180, isPrimary: true, conversion: '(1箱≈5千克)' },
        { name: '千克', price: 36 }
    ],
    historyPrice: 180,
    historyUnit: '千克',
    hasSameProductGift: true
  }
];