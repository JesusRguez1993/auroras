// Fotos propias de Jesús (public/img/fotos/<img>-1200.jpg y -600.jpg, sin metadatos).
// Cabecera de cada destino que tenga foto, fondo de su tarjeta en la portada y "Sobre nosotros".
export const PH_TAG = { es: 'Foto propia', en: 'Our own photo', fr: 'Photo personnelle', it: 'Foto nostra', de: 'Eigenes Foto', zh: '原创照片' };
export const PHOTOS = {
  rovaniemi: { img: 'rovaniemi-1-lago', pos: 'center 62%',
    alt: { es: 'Aurora boreal sobre un lago helado cerca de Rovaniemi', en: 'Northern lights over a frozen lake near Rovaniemi', fr: 'Aurore boréale sur un lac gelé près de Rovaniemi', it: 'Aurora boreale su un lago ghiacciato vicino a Rovaniemi', de: 'Polarlicht über einem zugefrorenen See bei Rovaniemi', zh: '罗瓦涅米附近冰封湖面上的北极光' },
    cap: { es: 'lago helado, Rovaniemi', en: 'frozen lake, Rovaniemi', fr: 'lac gelé, Rovaniemi', it: 'lago ghiacciato, Rovaniemi', de: 'zugefrorener See, Rovaniemi', zh: '罗瓦涅米 · 冰湖' } },
  abisko: { img: 'abisko-1-dos-personas', pos: 'center 74%',
    alt: { es: 'Dos personas sentadas en la nieve mirando la aurora en Abisko', en: 'Two people sitting in the snow watching the aurora in Abisko', fr: 'Deux personnes assises dans la neige regardant l\'aurore à Abisko', it: 'Due persone sedute nella neve guardano l\'aurora ad Abisko', de: 'Zwei Personen sitzen im Schnee und schauen Polarlichter in Abisko', zh: '两人坐在阿比斯库的雪地上看极光' },
    cap: { es: 'Abisko', en: 'Abisko', fr: 'Abisko', it: 'Abisko', de: 'Abisko', zh: '阿比斯库' } },
  siberia: { img: 'yamal-1-chum-arco', pos: 'center 70%',
    alt: { es: 'Aurora boreal sobre un chum nenets en la península de Yamal, Siberia', en: 'Northern lights over a Nenets chum on the Yamal peninsula, Siberia', fr: 'Aurore boréale au-dessus d\'un tchoum nénètse sur la péninsule de Yamal, Sibérie', it: 'Aurora boreale su un chum nenets nella penisola di Yamal, Siberia', de: 'Polarlicht über einem Nenzen-Tschum auf der Jamal-Halbinsel, Sibirien', zh: '西伯利亚亚马尔半岛涅涅茨帐篷上空的北极光' },
    cap: { es: 'campamento nenets, Yamal', en: 'Nenets camp, Yamal', fr: 'campement nénètse, Yamal', it: 'accampamento nenets, Yamal', de: 'Nenzen-Lager, Jamal', zh: '亚马尔 · 涅涅茨营地' } },
};
export const ABOUT_PH = {
  hero: { img: 'yamal-4-brazos', pos: 'center 72%',
    alt: { es: 'Jesús con los brazos abiertos bajo la aurora en un campamento de Siberia', en: 'Jesús with open arms under the aurora at a camp in Siberia', fr: 'Jesús les bras ouverts sous l\'aurore dans un campement en Sibérie', it: 'Jesús a braccia aperte sotto l\'aurora in un accampamento in Siberia', de: 'Jesús mit ausgebreiteten Armen unter Polarlichtern in einem Lager in Sibirien', zh: 'Jesús 在西伯利亚营地的极光下张开双臂' } },
  tag: { es: 'Tour leader y líder de expedición por todo el mundo, también en Laponia, Noruega y Siberia.', en: 'Tour leader and expedition leader around the world, including Lapland, Norway and Siberia.', fr: 'Accompagnateur et chef d\'expédition dans le monde entier, notamment en Laponie, en Norvège et en Sibérie.', it: 'Tour leader e capo spedizione in tutto il mondo, anche in Lapponia, Norvegia e Siberia.', de: 'Reiseleiter und Expeditionsleiter weltweit, auch in Lappland, Norwegen und Sibirien.', zh: '在世界各地担任领队和探险队长，包括拉普兰、挪威和西伯利亚。' },
  gallery: [['yamal-1-chum-arco', 'siberia'], ['abisko-1-dos-personas', 'abisko'], ['rovaniemi-3-grupo', 'rovaniemi']],
  galH: { es: 'Algunas noches en el norte', en: 'A few nights up north', fr: 'Quelques nuits dans le Nord', it: 'Alcune notti al nord', de: 'Ein paar Nächte im Norden', zh: '北方的几个夜晚' },
};

// Miniaturas (fondo de las tarjetas de destino): [imagen -600.jpg, encuadre]
export const THUMBS = {
  rovaniemi: ['rovaniemi-1-lago', 'center 60%'],
  abisko: ['abisko-1-dos-personas', 'center 70%'],
  kiruna: ['kiruna-1-aurora-camp', 'center 40%'],
  siberia: ['yamal-1-chum-arco', 'center 70%'],
};
