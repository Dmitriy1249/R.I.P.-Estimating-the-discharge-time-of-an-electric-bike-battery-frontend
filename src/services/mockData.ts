import { RidingMode } from '../types';

export const mockRidingModes: RidingMode[] = [
  {
    id: 1,
    name: 'Eco',
    description: 'Эко-режим ограничивает мощность двигателя, убирает резкие разгоны и снижает максимальную скорость. Это позволяет увеличить запас хода на одном заряде на 15-30%. Плавный и предсказуемый разгон делает поездку безопаснее. Эко-режим избавляет от резких рывков, делая поездку более комфортной и менее стрессовой. Это особенно ценно при неспешной, прогулочной езде. Увеличение срока службы комплектующих. Меньшие нагрузки на двигатель, контроллер и батарею снижают их износ и перегрев, что положительно сказывается на долговечности электровелосипеда.',
    average_speed: 17,
    image_key: 'eco_mode.png',
    image_url: null,
    status: 'active',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Tour',
    description: 'Туристический режим предназначен для длительных поездок по равнинной местности. Оптимизирует баланс между комфортом и скоростью. Обеспечивает стабильную работу мотора на протяжении всего маршрута. Режим идеально подходит для велопрогулок и туристических поездок, когда важно сохранить энергию аккумулятора, но при этом не терять в динамике. Автоматически регулирует мощность в зависимости от условий дороги и нагрузки.',
    average_speed: 22,
    image_key: 'tour_mode.png',
    image_url: null,
    status: 'active',
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'Sport',
    description: 'Спортивный режим обеспечивает максимальную динамику и отзывчивость электровелосипеда. Увеличенная мощность двигателя позволяет быстро разгоняться и поддерживать высокую скорость. Режим подходит для активной езды по городу и за его пределами. Оптимален для опытных велосипедистов, которые ценят скорость и управляемость. Повышенный расход энергии компенсируется отличными ходовыми характеристиками.',
    average_speed: 30,
    image_key: 'sport_mode.png',
    image_url: null,
    status: 'active',
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    name: 'Turbo',
    description: 'Турбо-режим - это максимальная производительность электровелосипеда. Предоставляет полную мощность двигателя для достижения пиковых скоростей. Режим предназначен для коротких интенсивных поездок, когда важна максимальная скорость и ускорение. Использование турбо-режима значительно увеличивает расход энергии аккумулятора, но обеспечивает непревзойденные динамические характеристики. Рекомендуется использовать для преодоления сложных участков маршрута или в ситуациях, когда необходимо быстрое ускорение.',
    average_speed: 40,
    image_key: 'turbo_mode.png',
    image_url: null,
    status: 'active',
    created_at: new Date().toISOString(),
  },
];

export function filterMockRidingModes(
  modes: RidingMode[],
  filters: { name?: string; average_speed_min?: number; average_speed_max?: number; status?: string }
): RidingMode[] {
  return modes.filter((mode) => {
    if (filters.name && !mode.name.toLowerCase().includes(filters.name.toLowerCase())) {
      return false;
    }
    if (filters.average_speed_min !== undefined && mode.average_speed < filters.average_speed_min) {
      return false;
    }
    if (filters.average_speed_max !== undefined && mode.average_speed > filters.average_speed_max) {
      return false;
    }
    if (filters.status && mode.status !== filters.status) {
      return false;
    }
    return true;
  });
}


