// me2Bible 2.0 (나도성경일독) Free iOS/Web PWA Application

const STORAGE_KEY = 'me2bible_pwa_v1';

const CONFESSIONS = [
  {
    key: '사도신경',
    title: '사도신경',
    ref: '초대교회 신앙고백 (개역한글판)',
    body:
      '전능하사 천지를 만드신 하나님 아버지를 내가 믿사오며,\n' +
      '그 외아들 우리 주 예수 그리스도를 믿사오니,\n' +
      '이는 성령으로 잉태하사 동정녀 마리아에게 나시고,\n' +
      '본디오 빌라도에게 고난을 받으사,\n' +
      '십자가에 못 박혀 죽으시고,\n' +
      '장사한 지 사흘 만에 죽은 자 가운데서 다시 살아나시며,\n' +
      '하늘에 오르사 전능하신 하나님 우편에 앉아 계시다가,\n' +
      '저리로서 산 자와 죽은 자를 심판하러 오시리라.\n\n' +
      '성령을 믿사오며,\n' +
      '거룩한 공회와 성도가 서로 교통하는 것과,\n' +
      '죄를 사하여 주시는 것과,\n' +
      '몸이 다시 사는 것과,\n' +
      '영원히 사는 것을 믿사옵나이다. 아멘.',
  },
  {
    key: '주기도문',
    title: '주기도문',
    ref: '마태복음 6:9~13 (개역한글판)',
    body:
      '하늘에 계신 우리 아버지여,\n' +
      '이름이 거룩히 여김을 받으시오며,\n' +
      '나라이 임하옵시며,\n' +
      '뜻이 하늘에서 이룬 것 같이 땅에서도 이루어지이다.\n\n' +
      '오늘날 우리에게 일용할 양식을 주옵시고,\n' +
      '우리가 우리에게 죄 지은 자를 사하여 준 것 같이\n' +
      '우리 죄를 사하여 주옵시고,\n' +
      '우리를 시험에 들게 하지 마옵시고,\n' +
      '다만 악에서 구하옵소서.\n\n' +
      '대개 나라와 권세와 영광이\n' +
      '아버지께 영원히 있사옵나이다. 아멘.',
  },
  {
    key: '십계명',
    title: '십계명',
    ref: '출애굽기 20:1~17 요약 (개역한글판)',
    body:
      '1. 너는 나 외에는 다른 신들을 네게 있게 말지니라.\n\n' +
      '2. 너를 위하여 새긴 우상을 만들지 말고, 또 위로 하늘에 있는 것이나 아래로 땅에 있는 것이나 땅 아래 물 속에 있는 것의 아무 형상이든지 만들지 말며, 그것들에게 절하지 말며 그것들을 섬기지 말라.\n\n' +
      '3. 너는 너의 하나님 여호와의 이름을 망령되이 일컫지 말라.\n\n' +
      '4. 안식일을 기억하여 거룩히 지키라.\n\n' +
      '5. 네 부모를 공경하라.\n\n' +
      '6. 살인하지 말지니라.\n\n' +
      '7. 간음하지 말지니라.\n\n' +
      '8. 도적질하지 말지니라.\n\n' +
      '9. 네 이웃에 대하여 거짓 증거하지 말지니라.\n\n' +
      '10. 네 이웃의 집을 탐내지 말지니라.',
  },
  {
    key: '니케아신조',
    title: '니케아 신조',
    ref: '니케아-콘스탄티노플 신조 (325/381년)',
    body:
      '나는 전능하신 아버지 하나님,\n' +
      '하늘과 땅과 보이는 것과 보이지 않는 모든 것의 창조주를 믿습니다.\n\n' +
      '나는 오직 한 분이신 주 예수 그리스도, 하나님의 독생자를 믿습니다.\n' +
      '그분은 모든 세대보다 앞서 아버지에게서 나셨으며,\n' +
      '하나님에게서 나오신 하나님이요, 빛에서 나오신 빛이요,\n' +
      '참 하나님에게서 나오신 참 하나님으로서,\n' +
      '피조되지 않고 나셨으며, 아버지와 본질이 같으십니다.\n' +
      '만물이 그분으로 말미암아 창조되었습니다.\n\n' +
      '그분은 우리 인간을 위하여, 우리의 구원을 위하여 하늘에서 내려오셔서,\n' +
      '성령으로 말미암아 동정녀 마리아에게서 육신을 취하시어 사람이 되셨습니다.\n' +
      '본디오 빌라도 치하에서 우리를 위하여 십자가에 못 박히셨고,\n' +
      '고난을 당하시고 묻히셨으며,\n' +
      '성경 말씀대로 사흘 만에 부활하시고,\n' +
      '하늘에 오르시어 아버지 오른편에 앉아 계십니다.\n' +
      '그분은 산 자와 죽은 자를 심판하러 영광 중에 다시 오실 것이며,\n' +
      '그분의 나라는 끝이 없을 것입니다.\n\n' +
      '나는 주님이시며 생명을 주시는 성령을 믿습니다.\n' +
      '성령은 아버지(와 아들)에게서 나오시며,\n' +
      '아버지와 아들과 더불어 한가지로 경배와 영광을 받으시고,\n' +
      '선지자들을 통하여 말씀하셨습니다.\n\n' +
      '나는 하나의 거룩하고 보편적이며 사도적인 교회를 믿습니다.\n' +
      '죄 사함을 위한 하나의 세례를 인정하며,\n' +
      '죽은 자들의 부활과 장차 올 세상의 영원한 생명을 기다립니다. 아멘.',
  },
];

const CONFESSIONS_EN = [
  {
    key: "Apostles'",
    title: "Apostles' Creed",
    ref: 'Historic Ecumenical Creed',
    body:
      'I believe in God, the Father Almighty,\n' +
      'Creator of heaven and earth,\n' +
      'and in Jesus Christ, His only Son, our Lord,\n' +
      'who was conceived by the Holy Spirit,\n' +
      'born of the Virgin Mary,\n' +
      'suffered under Pontius Pilate,\n' +
      'was crucified, died and was buried;\n' +
      'He descended into hell;\n' +
      'on the third day He rose again from the dead;\n' +
      'He ascended into heaven,\n' +
      'and is seated at the right hand of God the Father Almighty;\n' +
      'from there He will come to judge the living and the dead.\n\n' +
      'I believe in the Holy Spirit,\n' +
      'the holy catholic Church,\n' +
      'the communion of saints,\n' +
      'the forgiveness of sins,\n' +
      'the resurrection of the body,\n' +
      'and life everlasting. Amen.',
  },
  {
    key: "Lord's",
    title: "The Lord's Prayer",
    ref: 'Matthew 6:9-13 (WEB)',
    body:
      'Our Father in heaven,\n' +
      'may your name be kept holy.\n' +
      'Let your Kingdom come.\n' +
      'Let your will be done on earth as it is in heaven.\n\n' +
      'Give us today our daily bread.\n' +
      'Forgive us our debts,\n' +
      'as we also forgive our debtors.\n' +
      'Bring us not into temptation,\n' +
      'but deliver us from the evil one.\n\n' +
      'For yours is the Kingdom, the power,\n' +
      'and the glory forever. Amen.',
  },
  {
    key: '10 Cmd',
    title: 'The Ten Commandments',
    ref: 'Exodus 20:3-17 (WEB)',
    body:
      '1. You shall have no other gods before me.\n\n' +
      '2. You shall not make for yourselves an idol, nor any image of anything that is in the heavens above, ' +
      'or that is in the earth beneath, or that is in the water under the earth: ' +
      'you shall not bow yourself down to them, nor serve them.\n\n' +
      '3. You shall not take the name of Yahweh your God in vain.\n\n' +
      '4. Remember the Sabbath day, to keep it holy.\n\n' +
      '5. Honor your father and your mother.\n\n' +
      '6. You shall not murder.\n\n' +
      '7. You shall not commit adultery.\n\n' +
      '8. You shall not steal.\n\n' +
      '9. You shall not give false testimony against your neighbor.\n\n' +
      "10. You shall not covet anything that is your neighbor's.",
  },
  {
    key: 'Nicene',
    title: 'The Nicene Creed',
    ref: 'Niceno-Constantinopolitan Creed (325/381)',
    body:
      'I believe in one God, the Father Almighty,\n' +
      'Maker of heaven and earth,\n' +
      'and of all things visible and invisible.\n\n' +
      'And in one Lord Jesus Christ, the only-begotten Son of God,\n' +
      'begotten of the Father before all worlds,\n' +
      'God of God, Light of Light, very God of very God,\n' +
      'begotten, not made, being of one substance with the Father;\n' +
      'by whom all things were made;\n\n' +
      'who for us men and for our salvation came down from heaven,\n' +
      'and was incarnate by the Holy Spirit of the Virgin Mary,\n' +
      'and was made man;\n' +
      'and was crucified also for us under Pontius Pilate;\n' +
      'He suffered and was buried;\n' +
      'and the third day He rose again according to the Scriptures;\n' +
      'and ascended into heaven, and sits on the right hand of the Father;\n' +
      'and He shall come again, with glory, to judge the quick and the dead;\n' +
      'whose kingdom shall have no end.\n\n' +
      'And I believe in the Holy Ghost, the Lord and Giver of life,\n' +
      'who proceeds from the Father and the Son;\n' +
      'who with the Father and the Son together is worshiped and glorified;\n' +
      'who spoke by the prophets.\n\n' +
      'And I believe in one holy catholic and apostolic Church;\n' +
      'I acknowledge one baptism for the remission of sins;\n' +
      'and I look for the resurrection of the dead,\n' +
      'and the life of the world to come. Amen.',
  },
];

const CONFESSIONS_ES = [
  {
    key: 'Apóstoles',
    title: 'Credo de los Apóstoles',
    ref: 'Credo Ecuménico Histórico',
    body:
      'Creo en Dios, Padre Todopoderoso,\n' +
      'Creador del cielo y de la tierra,\n' +
      'y en Jesucristo, su único Hijo, nuestro Señor,\n' +
      'que fue concebido por obra del Espíritu Santo,\n' +
      'nació de la virgen María,\n' +
      'padeció bajo el poder de Poncio Pilato,\n' +
      'fue crucificado, muerto y sepultado;\n' +
      'descendió a los infiernos;\n' +
      'al tercer día resucitó de entre los muertos;\n' +
      'subió a los cielos y está sentado a la diestra de Dios Padre Todopoderoso;\n' +
      'desde allí ha de venir a juzgar a los vivos y a los muertos.\n\n' +
      'Creo en el Espíritu Santo,\n' +
      'la santa Iglesia universal,\n' +
      'la comunión de los santos,\n' +
      'el perdón de los pecados,\n' +
      'la resurrección de la carne\n' +
      'y la vida perdurable. Amén.',
  },
  {
    key: 'Padre Nuestro',
    title: 'El Padre Nuestro',
    ref: 'Mateo 6:9-13 (RV1909)',
    body:
      'Padre nuestro que estás en los cielos,\n' +
      'santificado sea tu nombre.\n' +
      'Venga tu reino.\n' +
      'Sea hecha tu voluntad, como en el cielo, así también en la tierra.\n\n' +
      'Danos hoy nuestro pan cotidiano.\n' +
      'Y perdónanos nuestras deudas,\n' +
      'como también nosotros perdonamos a nuestros deudores.\n' +
      'Y no nos metas en tentación,\n' +
      'mas líbranos del mal:\n\n' +
      'porque tuyo es el reino, y el poder,\n' +
      'y la gloria, por todos los siglos. Amén.',
  },
  {
    key: '10 Mandam.',
    title: 'Los Diez Mandamientos',
    ref: 'Éxodo 20:3-17 (RV1909)',
    body:
      '1. No tendrás dioses ajenos delante de mí.\n\n' +
      '2. No te harás imagen, ni ninguna semejanza de cosa que esté arriba en el cielo, ' +
      'ni abajo en la tierra, ni en las aguas debajo de la tierra: ' +
      'no te inclinarás a ellas, ni las honrarás.\n\n' +
      '3. No tomarás el nombre de Jehová tu Dios en vano.\n\n' +
      '4. Acuérdate del día del reposo, para santificarlo.\n\n' +
      '5. Honra a tu padre y a tu madre.\n\n' +
      '6. No matarás.\n\n' +
      '7. No cometerás adulterio.\n\n' +
      '8. No hurtarás.\n\n' +
      '9. No hablarás contra tu prójimo falso testimonio.\n\n' +
      '10. No codiciarás la casa de tu prójimo, ni cosa alguna de tu prójimo.',
  },
  {
    key: 'Niceno',
    title: 'Credo Niceno',
    ref: 'Credo Niceno-Constantinopolitano (325/381)',
    body:
      'Creo en un solo Dios, Padre Todopoderoso,\n' +
      'Creador del cielo y de la tierra,\n' +
      'de todo lo visible y lo invisible.\n\n' +
      'Creo en un solo Señor, Jesucristo, Hijo único de Dios,\n' +
      'nacido del Padre antes de todos los siglos:\n' +
      'Dios de Dios, Luz de Luz, Dios verdadero de Dios verdadero,\n' +
      'engendrado, no creado, de la misma naturaleza del Padre,\n' +
      'por quien todo fue hecho;\n\n' +
      'que por nosotros, los hombres, y por nuestra salvación bajó del cielo,\n' +
      'y por obra del Espíritu Santo se encarnó de María, la Virgen, y se hizo hombre;\n' +
      'y por nuestra causa fue crucificado en tiempos de Poncio Pilato;\n' +
      'padeció y fue sepultado,\n' +
      'y resucitó al tercer día, según las Escrituras,\n' +
      'y subió al cielo, y está sentado a la derecha del Padre;\n' +
      'y de nuevo vendrá con gloria para juzgar a vivos y muertos,\n' +
      'y su reino no tendrá fin.\n\n' +
      'Creo en el Espíritu Santo, Señor y dador de vida,\n' +
      'que procede del Padre y del Hijo,\n' +
      'que con el Padre y el Hijo recibe una misma adoración y gloria,\n' +
      'y que habló por los profetas.\n\n' +
      'Creo en la Iglesia, que es una, santa, universal y apostólica.\n' +
      'Confieso que hay un solo bautismo para el perdón de los pecados.\n' +
      'Espero la resurrección de los muertos y la vida del mundo futuro. Amén.',
  },
];

const HIGHLIGHT_COLORS = [
  { hex: '#FEF08A', darkHex: '#71651C', label: '노랑', labelEn: 'Yellow' },
  { hex: '#BBF7D0', darkHex: '#1F5C35', label: '초록', labelEn: 'Green' },
  { hex: '#BFDBFE', darkHex: '#1E467A', label: '파랑', labelEn: 'Blue' },
  { hex: '#FBCFE8', darkHex: '#70294E', label: '분홍', labelEn: 'Pink' },
];

const TAB_TITLES = [
  '나도성경일독 · 투데이',
  '52주 성경 1독 표',
  '성경 본문 대조',
  '내서재 · 설정',
];

const TAB_TITLES_EN = [
  'me2Bible · Today',
  '52-Week Bible Plan',
  'Bible Reader',
  'Library & Settings',
];

const TAB_TITLES_ES = [
  'me2Bible · Hoy',
  'Plan de 52 Semanas',
  'Lectura Bíblica',
  'Biblioteca y Ajustes',
];

const TAB_TITLES_JA = [
  'me2Bible · 今日',
  '52週 聖書通読表',
  '聖書本文対照',
  '書斎・設定',
];

const NAV_LABELS_KO = ['투데이', '52주표', '성경본문', '내서재·설정'];
const NAV_LABELS_EN = ['Today', '52-Week', 'Bible', 'Library'];
const NAV_LABELS_ES = ['Hoy', '52 Sem.', 'Biblia', 'Ajustes'];
const NAV_LABELS_JA = ['今日', '52週表', '聖書本文', '書斎・設定'];

const CONFESSIONS_JA = [
  {
    key: '使徒信条',
    title: '使徒信条',
    ref: '歴史的教会信条',
    body:
      'わたしは、天地の創造主、全能の父である神を信じます。\n\n' +
      'わたしは、そのひとり子、わたしたちの主イエス・キリストを信じます。\n' +
      '主は聖霊によって宿り、おとめマリヤから生まれ、\n' +
      'ポンテオ・ピラトのもとで苦しみを受け、十字架につけられ、死んで葬られ、\n' +
      '陰府にくだり、三日目に死人のうちからよみがえり、天にのぼられました。\n' +
      'そして、全能の父である神の右に座しておられます。\n' +
      'そこから、生きている人と死んだ人とをさばくために来られます。\n\n' +
      'わたしは聖霊を信じます。\n' +
      '聖なる公同の教会、聖徒の交わり、罪のゆるし、からだのよみがえり、永遠のいのちを信じます。アーメン。',
  },
  {
    key: '主の祈り',
    title: '主の祈り',
    ref: 'マタイによる福音書 6:9-13 (口語訳)',
    body:
      '天にいますわれらの父よ、\n' +
      '御名があがめられますように。\n' +
      '御国がきますように。\n' +
      'みこころが天に行われるとおり、地にも行われますように。\n\n' +
      'わたしたちの日ごとの食物を、きょうもお与えください。\n' +
      'わたしたちに負債のある者をゆるしましたように、わたしたちの負債をもおゆるしください。\n' +
      'わたしたちを試みにあわせないで、悪しき者からお救いください。\n\n' +
      '国と力と栄光とは、限りなくあなたのものだからです。アーメン。',
  },
  {
    key: '十戒',
    title: '十戒',
    ref: '出エジプト記 20:3-17 (口語訳)',
    body:
      '1. あなたには、わたしのほかに、ほかの神々があってはならない。\n' +
      '2. あなたは自分のために、刻んだ像を造ってはならない。\n' +
      '3. あなたは、あなたの神、主の名を、みだりに唱えてはならない。\n' +
      '4. 安息日を覚えて、これを聖とせよ。\n' +
      '5. あなたの父と母を敬え。\n' +
      '6. あなたは殺してはならない。\n' +
      '7. あなたは姦淫してはならない。\n' +
      '8. あなたは盗んではならない。\n' +
      '9. あなたは隣人について、偽証してはならない。\n' +
      '10. あなたは隣人の家をむさぼってはならない。',
  },
  {
    key: 'ニケヤ信条',
    title: 'ニケヤ信条',
    ref: 'ニケヤ・コンスタンティノポリス信条 (325/381)',
    body:
      'わたしたちは、唯一の、全能の父なる神、天と地、見えるものと見えないすべてのものの造り主を信じます。\n\n' +
      'また、唯一の主イエス・キリスト、神のひとり子、父と一体、万物は主によって成った御方を信じます。\n' +
      '主はわたしたちの救いのために天からくだり、人となり、十字架につけられ、葬られ、\n' +
      '聖書に従って三日目によみがえり、天にのぼり、栄光のうちに再び来られます。\n\n' +
      'わたしたちは、主でありいのちの与え主である聖霊を信じます。\n' +
      '唯一の、聖なる、公同の、使徒的教会を信じ、死者のよみがえりと永遠のいのちを待ち望みます。アーメン。',
  },
];

function getLang() {
  const mode = state.user?.lang || 'auto';
  if (mode === 'ko' || mode === 'en' || mode === 'es' || mode === 'ja') return mode;
  const sysLang = (navigator.language || 'ko').toLowerCase();
  if (sysLang.startsWith('ko')) return 'ko';
  if (sysLang.startsWith('es')) return 'es';
  if (sysLang.startsWith('ja')) return 'ja';
  return 'en';
}

function isEnglish() {
  return getLang() !== 'ko';
}

function tr(ko, en, es, ja) {
  const l = getLang();
  if (l === 'ja') return ja || en;
  if (l === 'es') return es || en;
  if (l === 'en') return en;
  return ko;
}

function getConfessions() {
  const l = getLang();
  if (l === 'ja') return CONFESSIONS_JA;
  if (l === 'es') return CONFESSIONS_ES;
  if (l === 'en') return CONFESSIONS_EN;
  return CONFESSIONS;
}

function bookName(book) {
  if (!book) return '';
  const l = getLang();
  if (l === 'ja') return book.nameJa || book.nameEn || book.nameKo;
  if (l === 'es') return book.nameEs || book.nameEn || book.nameKo;
  if (l === 'en') return book.nameEn || book.nameKo;
  return book.nameKo;
}

function versionShortName(v) {
  if (!v) return '';
  switch (v.versionId) {
    case 'krv':
      return tr('개역한글', 'KRV', 'KRV', '韓国語');
    case 'web':
      return 'WEB';
    case 'kjv':
      return 'KJV';
    case 'rv1909':
      return 'RV1909';
    case 'wlc':
      return tr('히브리어', 'Hebrew', 'Hebreo', 'ヘブライ語');
    case 'jpn_kougo':
      return tr('일본어구어역', 'Japanese', 'Japonés', '口語訳聖書');
    default:
      return v.shortName || v.versionId;
  }
}

function weekdayShort(weekdayNo) {
  const ko = ['', '월', '화', '수', '목', '금', '토', '일'];
  const en = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const es = ['', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const ja = ['', '月', '火', '水', '木', '金', '土', '日'];
  const l = getLang();
  const list = l === 'ja' ? ja : l === 'es' ? es : l === 'en' ? en : ko;
  return list[weekdayNo] || '';
}

function scrollToTop() {
  const main = document.getElementById('main-content');
  if (main) main.scrollTop = 0;
  window.scrollTo(0, 0);
}

function dayTitle(d) {
  if (!d) return '';
  const l = getLang();
  if (l === 'ja' && d.titleJa) return d.titleJa;
  if (l === 'es' && d.titleEs) return d.titleEs;
  if (l === 'en' && d.titleEn) return d.titleEn;
  return d.title || '';
}

function dayOverview(d) {
  if (!d) return '';
  const l = getLang();
  if (l === 'ja' && d.overviewJa) return d.overviewJa;
  if (l === 'es' && d.overviewEs) return d.overviewEs;
  if (l === 'en' && d.overviewEn) return d.overviewEn;
  return d.overview || '';
}

function dayQ(d, num) {
  if (!d) return '';
  const l = getLang();
  const jaKey = `q${num}Ja`;
  const esKey = `q${num}Es`;
  const enKey = `q${num}En`;
  const koKey = `q${num}`;
  if (l === 'ja' && d[jaKey]) return d[jaKey];
  if (l === 'es' && d[esKey]) return d[esKey];
  if (l === 'en' && d[enKey]) return d[enKey];
  return d[koKey] || '';
}

const state = {
  meta: null,
  plan: [],
  planMap: new Map(),
  bookCache: new Map(),
  xrefCache: new Map(),
  tab: 0,
  libSeg: 'settings', // 'notes' | 'highlights' | 'confession' | 'settings'
  confessionIdx: 0,
  daySeq: 1,
  overviewExpanded: true,
  onlyIncomplete: false,
  showHeatmap: true,
  speaking: false,
  ttsLabel: '',
  speechToken: 0,
  speechPauseTimer: null,
  wakeLockSentinel: null,
  readerHistory: [],
  pendingTargetVerse: null,
  notice: null,
  noticeDismissed: false,
  user: loadUserState(),
};

function trackEvent(name, params = {}) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  } catch {
    // Ignore analytics errors when offline or blocked.
  }
}

function loadUserState() {
  const sysCode = (navigator.language || 'ko').toLowerCase();
  const initVersions = sysCode.startsWith('ko')
    ? ['krv']
    : sysCode.startsWith('ja')
      ? ['jpn_kougo']
      : sysCode.startsWith('es')
        ? ['rv1909']
        : ['web'];
  const fallback = {
    lang: 'auto',
    ttsGender: 'auto', // 'auto' | 'male' | 'female'
    ttsRate: 0.95, // 0.6 ~ 1.6
    ttsVoiceName: '', // optional explicit SpeechSynthesisVoice.name
    ttsAutoNext: true, // auto-advance to next chapter during reader TTS
    ttsBackgroundPlay: false, // keep screen awake / allow audio continuation when hidden
    ttsBgmEnabled: true,
    theme: 'papyrus',
    bodyFontSize: 17,
    overviewFontSize: 15,
    currentRound: 1,
    rounds: [1],
    startDate: null,
    readerBookNo: 1,
    readerChapter: 1,
    readerScrollY: 0,
    readerScrollKey: '',
    readerPins: [],
    activeVersions: initVersions,
    hasCustomVersions: false,
    progress: {}, // key: `${roundNo}:${daySeq}` -> { done, ans1..4, memo }
    highlights: {}, // key: `${verseCode}` -> { color, note, bookNo, chapter, verse }
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

function saveUserState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user));
  } catch {
    showToast('저장 공간이 부족합니다.');
  }
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

function openModal(html) {
  const backdrop = document.getElementById('modal-backdrop');
  document.getElementById('modal-body').innerHTML = html;
  backdrop.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.user.theme || 'papyrus');
}

let bgmAudio = null;

function getBgmAudio() {
  if (!bgmAudio) {
    bgmAudio = new Audio('./assets/calm_piano_loop.mp3');
    bgmAudio.loop = true;
    bgmAudio.volume = 0.35;
  }
  return bgmAudio;
}

function startBgmIfEnabled() {
  if (!state.user?.ttsBgmEnabled) return;
  try {
    const audio = getBgmAudio();
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {}
}

function stopBgm() {
  if (!bgmAudio) return;
  try {
    bgmAudio.pause();
    bgmAudio.currentTime = 0;
  } catch {}
}

function toggleBgm() {
  state.user.ttsBgmEnabled = !state.user.ttsBgmEnabled;
  saveUserState();
  if (state.speaking) {
    if (state.user.ttsBgmEnabled) startBgmIfEnabled();
    else stopBgm();
  }
  showToast(
    state.user.ttsBgmEnabled
      ? tr('🎹 TTS 피아노 배경음악이 켜졌습니다.', '🎹 Piano BGM enabled.', '🎹 Música de piano activada.')
      : tr('🔇 TTS 배경음악이 꺼졌습니다.', '🔇 Piano BGM muted.', '🔇 Música de piano desactivada.'),
  );
  render();
}

async function requestWakeLock() {
  if (!state.user?.ttsBackgroundPlay) return;
  try {
    if ('wakeLock' in navigator && !state.wakeLockSentinel) {
      state.wakeLockSentinel = await navigator.wakeLock.request('screen');
      state.wakeLockSentinel.addEventListener('release', () => {
        state.wakeLockSentinel = null;
      });
    }
  } catch {
    // Ignore Wake Lock errors on unsupported browsers or low-battery mode.
  }
}

function releaseWakeLock() {
  try {
    if (state.wakeLockSentinel) {
      state.wakeLockSentinel.release();
      state.wakeLockSentinel = null;
    }
  } catch {}
}

function updateMediaSession(title) {
  try {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: title || '나도성경일독 (me2Bible)',
      artist: 'me2Bible Audio TTS',
      album: '52-Week Bible Plan',
    });
    navigator.mediaSession.playbackState = 'playing';
    navigator.mediaSession.setActionHandler('pause', () => {
      stopSpeech();
      render();
    });
    navigator.mediaSession.setActionHandler('stop', () => {
      stopSpeech();
      render();
    });
  } catch {}
}

function resetReaderScroll(bookNo, chapter) {
  state.user.readerScrollY = 0;
  state.user.readerScrollKey = `${bookNo}:${chapter}`;
}

function pushReaderHistory() {
  const entry = {
    bookNo: Number(state.user.readerBookNo),
    chapter: Number(state.user.readerChapter),
    scrollY: Math.round(window.scrollY || 0),
  };
  const last = state.readerHistory[state.readerHistory.length - 1];
  if (last && last.bookNo === entry.bookNo && last.chapter === entry.chapter) {
    last.scrollY = entry.scrollY;
    return;
  }
  state.readerHistory.push(entry);
  if (state.readerHistory.length > 15) state.readerHistory.shift();
}

function jumpToReader(bookNo, chapter, verseNo = null, opts = {}) {
  const bNo = Number(bookNo);
  const ch = Number(chapter);
  if (!opts.skipHistory && (bNo !== Number(state.user.readerBookNo) || ch !== Number(state.user.readerChapter))) {
    pushReaderHistory();
  }
  state.user.readerBookNo = bNo;
  state.user.readerChapter = ch;
  if (opts.restoreScrollY != null) {
    state.user.readerScrollKey = `${bNo}:${ch}`;
    state.user.readerScrollY = Math.max(0, Number(opts.restoreScrollY) || 0);
  } else {
    resetReaderScroll(bNo, ch);
  }
  state.pendingTargetVerse = verseNo != null ? Number(verseNo) : null;
  saveUserState();
  state.tab = 2;
  render();
}

function popReaderHistory() {
  if (!state.readerHistory.length) return;
  const prev = state.readerHistory.pop();
  jumpToReader(prev.bookNo, prev.chapter, null, { skipHistory: true, restoreScrollY: prev.scrollY });
}

function toggleCurrentPin() {
  const pins = Array.isArray(state.user.readerPins) ? [...state.user.readerPins] : [];
  const bNo = Number(state.user.readerBookNo);
  const ch = Number(state.user.readerChapter);
  const idx = pins.findIndex((p) => Number(p.bookNo) === bNo && Number(p.chapter) === ch);
  if (idx >= 0) {
    pins.splice(idx, 1);
    showToast(tr('📌 책갈피가 해제되었습니다.', '📌 Pin removed.', '📌 Marcador quitado.', '📌 ピンを外しました。'));
  } else {
    pins.push({ bookNo: bNo, chapter: ch });
    if (pins.length > 6) pins.shift();
    showToast(tr('📌 설교 책갈피에 고정되었습니다.', '📌 Pinned for quick switching.', '📌 Fijado para acceso rápido.', '📌 ピン留めしました。'));
  }
  state.user.readerPins = pins;
  saveUserState();
  render();
}

const KO_BOOK_ABBR = {
  창: 1, 출: 2, 레: 3, 민: 4, 신: 5, 수: 6, 삿: 7, 룻: 8, 삼상: 9, 삼하: 10,
  왕상: 11, 왕하: 12, 대상: 13, 대하: 14, 스: 15, 느: 16, 에: 17, 욥: 18, 시: 19, 잠: 20,
  전: 21, 아: 22, 사: 23, 렘: 24, 애: 25, 겔: 26, 단: 27, 호: 28, 욜: 29, 암: 30,
  옵: 31, 욘: 32, 미: 33, 나: 34, 합: 35, 습: 36, 학: 37, 슥: 38, 말: 39,
  마: 40, 막: 41, 눅: 42, 요: 43, 행: 44, 롬: 45, 고전: 46, 고후: 47, 갈: 48, 엡: 49,
  빌: 50, 골: 51, 살전: 52, 살후: 53, 딤전: 54, 딤후: 55, 딛: 56, 몬: 57, 히: 58, 약: 59,
  벧전: 60, 벧후: 61, 요일: 62, 요이: 63, 요삼: 64, 유: 65, 계: 66,
};

const EN_BOOK_ALIAS = {
  gen: 1, exod: 2, ex: 2, lev: 3, num: 4, deut: 5, dt: 5, josh: 6, judg: 7, ruth: 8,
  '1sam': 9, '2sam': 10, '1kgs': 11, '2kgs': 12, '1chr': 13, '2chr': 14, ezra: 15, neh: 16,
  esth: 17, job: 18, ps: 19, psa: 19, psalm: 19, psalms: 19, prov: 20, pr: 20, eccl: 21,
  song: 22, isa: 23, jer: 24, lam: 25, ezek: 26, dan: 27, hos: 28, joel: 29, amos: 30,
  obad: 31, jonah: 32, mic: 33, nah: 34, hab: 35, zeph: 36, hag: 37, zech: 38, mal: 39,
  matt: 40, mt: 40, mark: 41, mk: 41, luke: 42, lk: 42, john: 43, jn: 43, acts: 44,
  rom: 45, '1cor': 46, '2cor': 47, gal: 48, eph: 49, phil: 50, php: 51, col: 51,
  '1thess': 52, '2thess': 53, '1tim': 54, '2tim': 55, titus: 56, tit: 56, phlm: 57,
  heb: 58, jas: 59, jam: 59, '1pet': 60, '2pet': 61, '1john': 62, '2john': 63, '3john': 64,
  jude: 65, rev: 66,
};

function parseBibleRefs(text, books) {
  if (!text || !Array.isArray(books) || !books.length) return [];
  const bookMap = new Map(books.map((b) => [Number(b.bookNo), b]));
  const aliasMap = new Map();
  for (const b of books) {
    if (b.nameKo) aliasMap.set(b.nameKo.replace(/\s+/g, '').toLowerCase(), Number(b.bookNo));
    if (b.nameEn) aliasMap.set(b.nameEn.replace(/\s+/g, '').toLowerCase(), Number(b.bookNo));
  }
  for (const [k, v] of Object.entries(KO_BOOK_ABBR)) aliasMap.set(k, v);
  for (const [k, v] of Object.entries(EN_BOOK_ALIAS)) aliasMap.set(k, v);
  // Ensure Philippians alias maps correctly (50) and not Colossians (51).
  aliasMap.set('php', 50);

  const keys = [...aliasMap.keys()].sort((a, b) => b.length - a.length);
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const keyToPat = (k) => (/^[1-3]/.test(k) && k.length > 1 ? `${k[0]}\\s*${escRe(k.slice(1))}` : escRe(k));
  const pattern = new RegExp(
    `(?:^|[\\s(\\[,;/·])(${keys.map(keyToPat).join('|')})\\s*(\\d{1,3})(?:\\s*(?::|장\\s*)(\\d{1,3})\\s*절?|\\s*장)`,
    'gi',
  );
  const results = [];
  const seen = new Set();
  let m;
  while ((m = pattern.exec(text)) !== null) {
    const rawAlias = m[1].replace(/\s+/g, '').toLowerCase();
    const bookNo = aliasMap.get(rawAlias);
    if (!bookNo) continue;
    const book = bookMap.get(bookNo);
    const ch = Number(m[2]);
    const v = m[3] != null ? Number(m[3]) : null;
    if (!book || ch < 1 || ch > book.chapterCount) continue;
    const key = `${bookNo}:${ch}:${v ?? 0}`;
    if (seen.has(key)) continue;
    seen.add(key);
    results.push({ bookNo, chapter: ch, verse: v, label: `${bookName(book)} ${ch}${v != null ? `:${v}` : getLang() === 'ko' ? '장' : ''}` });
  }
  return results;
}

function formatTtsRateLabel(rate) {
  return `${rate.toFixed(2).replace(/\.00$/, '.0').replace(/0$/, '')}x`;
}

function cycleTtsRate() {
  const steps = [0.8, 0.95, 1.1, 1.25, 1.4];
  const cur = getTtsRate();
  const next = steps.find((s) => s > cur + 0.02) || steps[0];
  state.user.ttsRate = next;
  saveUserState();
  const lbl = formatTtsRateLabel(next);
  const btn = document.getElementById('btn-tts-rate');
  if (btn) btn.textContent = lbl;
  const miniRate = document.getElementById('mini-tts-rate');
  if (miniRate) miniRate.textContent = lbl;
  showToast(tr(`낭독 속도: ${lbl}`, `TTS Speed: ${lbl}`, `Velocidad: ${lbl}`, `朗読速度: ${lbl}`));
}

function updateMiniTtsBar() {
  const bar = document.getElementById('mini-tts-bar');
  if (bar) {
    bar.classList.toggle('hidden', !state.speaking);
    if (state.speaking) {
      const lbl = document.getElementById('mini-tts-label');
      if (lbl) {
        const prefix = state.ttsLabel ? `${state.ttsLabel} ` : '';
        lbl.textContent = `🔊 ${prefix}${tr('낭독 중', 'Reading', 'Leyendo', '朗読中')}`;
      }
      const rateBtn = document.getElementById('mini-tts-rate');
      if (rateBtn) rateBtn.textContent = formatTtsRateLabel(getTtsRate());
      const bgmBtn = document.getElementById('mini-tts-bgm');
      if (bgmBtn) bgmBtn.textContent = state.user?.ttsBgmEnabled ? '🎵' : '🔇';
      const stopBtn = document.getElementById('mini-tts-stop');
      if (stopBtn) stopBtn.textContent = tr('⏹ 멈춤', '⏹ Stop', '⏹ Parar', '⏹ 停止');
    }
  }
  const chBtn = document.getElementById('btn-tts-ch');
  if (chBtn) chBtn.textContent = state.speaking ? '⏹' : '🔊';
  const ovBtn = document.getElementById('btn-tts-overview');
  if (ovBtn) {
    ovBtn.textContent = state.speaking
      ? tr('⏹ 중지', '⏹ Stop', '⏹ Parar', '⏹ 停止')
      : tr('🔊 듣기', '🔊 Listen', '🔊 Escuchar', '🔊 聴く');
  }
}

function isReaderInsideDayRange(day) {
  if (!day || day.isBufferDay || !day.startVerseCode) return false;
  const start = parseVerseCode(day.startVerseCode);
  const end = computeTodayEndChapter(day.daySeq) || { bookNo: start.bookNo, chapter: start.chapter };
  const curPos = Number(state.user.readerBookNo) * 1000 + Number(state.user.readerChapter);
  const startPos = Number(start.bookNo) * 1000 + Number(start.chapter);
  const endPos = Number(end.bookNo) * 1000 + Number(end.chapter);
  return curPos >= startPos && curPos <= endPos;
}

function stopSpeech() {
  state.speechToken += 1;
  if (state.speechPauseTimer) {
    clearTimeout(state.speechPauseTimer);
    state.speechPauseTimer = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  stopBgm();
  releaseWakeLock();
  try {
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none';
  } catch {}
  state.speaking = false;
  state.ttsLabel = '';
  updateMiniTtsBar();
}

// Return installed SpeechSynthesis voices matching a language prefix (e.g. 'ko').
function getVoicesForLang(lang) {
  if (!('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  const prefix = String(lang || 'ko-KR').slice(0, 2).toLowerCase();
  return voices.filter((v) => String(v.lang || '').toLowerCase().startsWith(prefix));
}

function getTtsRate() {
  const r = Number(state.user?.ttsRate);
  if (!Number.isFinite(r)) return 0.95;
  return Math.min(1.6, Math.max(0.6, r));
}

const MALE_VOICE_KW = [
  'male', 'hombre', 'man', 'jorge', 'diego', 'enrique', 'pablo', 'carlos', 'miguel',
  'david', 'daniel', 'aaron', 'alex', 'arthur', 'james', 'koc', 'kod', 'hyunwoo',
  'jinho', 'injoon', 'bongjin', 'minsu', '민수', 'eddy', 'reed', 'rocko', 'grandpa',
  'otoya', 'hattori', 'ichiro', 'keita',
];
const FEMALE_VOICE_KW = [
  'female', 'mujer', 'woman', 'monica', 'paulina', 'lucia', 'maria', 'elena', 'sofia',
  'samantha', 'victoria', 'karen', 'yuna', '유나', 'sora', '소라', 'kob', 'ksm', 'ism',
  'sunhi', 'jiyun', 'shelley', 'sandy', 'flo', 'grandma', 'kyoko', 'o-ren', 'nanami',
];

function isLikelyMaleVoice(voice) {
  if (!voice) return false;
  const name = String(voice.name || '').toLowerCase();
  return MALE_VOICE_KW.some((kw) => name.includes(kw));
}

function getTtsPitch(selectedVoice) {
  const prefGender = state.user?.ttsGender || 'auto';
  // On iOS devices where only the default female Korean voice (Yuna) is installed,
  // slightly lower the pitch when the user explicitly requests a male voice.
  if (!state.user?.ttsVoiceName && prefGender === 'male' && selectedVoice && !isLikelyMaleVoice(selectedVoice)) {
    return 0.82;
  }
  return 1.0;
}

// Pick a natural-sounding voice matching the target language and preferred gender.
function pickBestVoice(lang) {
  const candidates = getVoicesForLang(lang);
  if (candidates.length === 0) return null;

  const explicitName = state.user?.ttsVoiceName || '';
  if (explicitName) {
    const exact = candidates.find((v) => v.name === explicitName);
    if (exact) return exact;
  }

  const prefGender = state.user?.ttsGender || 'auto';
  const preferredKeywords = ['google', 'natural', 'enhanced', 'neural', 'premium', 'yuna', 'sora', 'minsu'];

  const scoreVoice = (v) => {
    const name = String(v.name || '').toLowerCase();
    let score = 0;
    for (const kw of preferredKeywords) {
      if (name.includes(kw)) score += 2;
    }
    if (!v.localService) score += 1;
    if (prefGender === 'male') {
      if (MALE_VOICE_KW.some((kw) => name.includes(kw))) score += 10;
      if (FEMALE_VOICE_KW.some((kw) => name.includes(kw))) score -= 5;
    } else if (prefGender === 'female') {
      if (FEMALE_VOICE_KW.some((kw) => name.includes(kw))) score += 10;
      if (MALE_VOICE_KW.some((kw) => name.includes(kw))) score -= 5;
    }
    return score;
  };
  candidates.sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return candidates[0];
}

function speakText(text, lang = 'ko-KR', onFinished = null) {
  if (!('speechSynthesis' in window)) {
    showToast(tr('이 브라우저는 음성 듣기(TTS)를 지원하지 않습니다.', 'Speech synthesis is not supported on this browser.', 'Este navegador no admite lectura por voz (TTS).'));
    return;
  }
  stopSpeech();
  const token = state.speechToken;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  const bestVoice = pickBestVoice(lang);
  if (bestVoice) utter.voice = bestVoice;
  utter.rate = getTtsRate();
  utter.pitch = getTtsPitch(bestVoice);
  utter.onend = () => {
    if (token !== state.speechToken) return;
    const wasSpeaking = state.speaking;
    stopBgm();
    state.speaking = false;
    render();
    if (wasSpeaking && typeof onFinished === 'function') {
      onFinished();
    }
  };
  utter.onerror = () => {
    if (token !== state.speechToken) return;
    stopBgm();
    state.speaking = false;
    render();
  };
  state.speaking = true;
  state.ttsLabel = tr('개관', 'Overview', 'Panorama', '概観');
  startBgmIfEnabled();
  requestWakeLock();
  updateMediaSession(tr('오늘의 성경 개관', "Today's Overview", 'Panorama de Hoy', '今日の聖書概観'));
  trackEvent('tts_started', { lang, source: 'overview' });
  window.speechSynthesis.speak(utter);
  updateMiniTtsBar();
}

// Speak verses one by one with a 600ms breathing pause between verses.
// When opts.continueSession is true (auto-advancing to the next chapter),
// avoid calling speechSynthesis.cancel() so iOS Safari keeps the active audio session.
function speakVersesSequentially(verseItems, lang = 'ko-KR', onFinished = null, opts = {}) {
  if (!('speechSynthesis' in window)) {
    showToast(tr('이 브라우저는 음성 듣기(TTS)를 지원하지 않습니다.', 'Speech synthesis is not supported on this browser.'));
    return;
  }
  const items = (verseItems || [])
    .map((item) => (typeof item === 'string' ? { verseNo: null, text: item } : item))
    .filter((item) => String(item.text || '').trim().length > 0);
  if (items.length === 0) return;

  let index = 0;
  if (opts.continueSession) {
    state.speechToken += 1;
    if (state.speechPauseTimer) {
      clearTimeout(state.speechPauseTimer);
      state.speechPauseTimer = null;
    }
  } else {
    stopSpeech();
    // Start reading from the first verse currently visible in the viewport.
    const cards = document.querySelectorAll('#verses-box .verse-card[data-vno]');
    for (let i = 0; i < cards.length; i++) {
      const rect = cards[i].getBoundingClientRect();
      if (rect.bottom > 120) {
        const vNo = Number(cards[i].dataset.vno);
        const foundIdx = items.findIndex((it) => it.verseNo === vNo);
        if (foundIdx >= 0) index = foundIdx;
        break;
      }
    }
  }
  const token = state.speechToken;
  const bestVoice = pickBestVoice(lang);
  state.speaking = true;
  startBgmIfEnabled();
  requestWakeLock();
  const curBook = state.meta?.books?.find((b) => b.bookNo === state.user.readerBookNo);
  const labelText = curBook ? `${bookName(curBook)} ${state.user.readerChapter}` : 'me2Bible';
  state.ttsLabel = labelText;
  updateMediaSession(labelText);
  if (!opts.continueSession) {
    trackEvent('tts_started', { lang, source: 'reader' });
  }
  updateMiniTtsBar();

  const speakNext = () => {
    if (token !== state.speechToken) return;
    if (index >= items.length) {
      if (typeof onFinished === 'function') {
        const continued = onFinished();
        if (continued === true) return;
      }
      stopBgm();
      state.speaking = false;
      state.ttsLabel = '';
      if (state.tab === 2) updateMiniTtsBar();
      else render();
      return;
    }

    const current = items[index];
    if (current.verseNo != null) {
      const card = document.querySelector(`.verse-card[data-vno="${current.verseNo}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    const utter = new SpeechSynthesisUtterance(current.text);
    utter.lang = lang;
    if (bestVoice) utter.voice = bestVoice;
    utter.rate = getTtsRate();
    utter.pitch = getTtsPitch(bestVoice);
    utter.onend = () => {
      if (token !== state.speechToken) return;
      index += 1;
      if (index >= items.length) {
        if (typeof onFinished === 'function') {
          const continued = onFinished();
          if (continued === true) return;
        }
        stopBgm();
        state.speaking = false;
        render();
        return;
      }
      state.speechPauseTimer = setTimeout(speakNext, 600);
    };
    utter.onerror = () => {
      if (token !== state.speechToken) return;
      stopBgm();
      state.speaking = false;
      render();
    };
    window.speechSynthesis.speak(utter);
  };

  speakNext();
}

function getDayProgress(roundNo, daySeq) {
  const key = `${roundNo}:${daySeq}`;
  return (
    state.user.progress[key] || {
      done: false,
      ans1: '',
      ans2: '',
      ans3: '',
      ans4: '',
      memo: '',
    }
  );
}

function setDayProgress(roundNo, daySeq, patch) {
  const key = `${roundNo}:${daySeq}`;
  const current = getDayProgress(roundNo, daySeq);
  state.user.progress[key] = { ...current, ...patch };
  saveUserState();
}

function getCompletedSet(roundNo) {
  const set = new Set();
  const prefix = `${roundNo}:`;
  for (const [k, v] of Object.entries(state.user.progress)) {
    if (k.startsWith(prefix) && v && v.done) {
      set.add(Number(k.slice(prefix.length)));
    }
  }
  return set;
}

function computeStreak(roundNo) {
  const completed = getCompletedSet(roundNo);
  if (completed.size === 0) return 0;
  const maxDay = Math.max(...completed);
  let streak = 0;
  for (let seq = maxDay; seq >= 1; seq--) {
    const day = state.planMap.get(seq);
    const isWeekend = day ? day.weekdayNo >= 6 : (seq - 1) % 7 >= 5;
    if (completed.has(seq)) {
      streak++;
    } else if (!isWeekend) {
      break;
    }
  }
  return streak;
}

function computeScheduledDaySeq() {
  if (!state.user.startDate) return null;
  const parts = String(state.user.startDate).split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  const startUtc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.floor((todayUtc - startUtc) / 86400000) + 1;
  if (diff < 1) return 1;
  if (diff > 364) return 364;
  return diff;
}

function parseVerseCode(code) {
  if (!code || code < 1000000) return { bookNo: 1, chapter: 1, verse: 1 };
  const bookNo = Math.floor(code / 1000000);
  const rem = code % 1000000;
  const chapter = Math.floor(rem / 1000);
  const verse = rem % 1000;
  return { bookNo, chapter, verse };
}

function computeTodayEndChapter(daySeq) {
  const day = state.planMap.get(daySeq);
  if (!day || day.isBufferDay || !day.startVerseCode) return null;
  for (let seq = daySeq + 1; seq <= 364; seq++) {
    const next = state.planMap.get(seq);
    if (!next || next.isBufferDay || !next.startVerseCode) continue;
    const p = parseVerseCode(next.startVerseCode);
    if (p.chapter > 1) return { bookNo: p.bookNo, chapter: p.chapter - 1 };
    if (p.bookNo > 1) {
      const prevBook = state.meta.books.find((b) => b.bookNo === p.bookNo - 1);
      if (prevBook) return { bookNo: prevBook.bookNo, chapter: prevBook.chapterCount };
    }
    break;
  }
  return { bookNo: 66, chapter: 22 };
}

function promptTtsReadingComplete(day) {
  const roundNo = state.user.currentRound;
  if (getDayProgress(roundNo, day.daySeq).done) return;
  openModal(`
    <h2 class="card-title">${tr('🎉 오늘 말씀 듣기 완료!', '🎉 Audio Reading Complete!')}</h2>
    <p>${
      isEnglish()
        ? `You finished listening to Week ${day.weekNo} ${weekdayShort(day.weekdayNo)} (${esc(dayTitle(day))}).<br/>Stamp today's reading as complete?`
        : `${day.weekNo}주차 ${esc(day.weekdayLabel)} (${esc(day.title)}) 본문 듣기를 마치셨습니다.<br/>오늘 말씀 완독 스탬프를 찍을까요?`
    }</p>
    <div class="row-between" style="margin-top:16px">
      <button class="btn" id="tts-done-no">${tr('아니오', 'Not Now')}</button>
      <button class="btn btn-primary" id="tts-done-yes">${tr('완독 스탬프 찍기', 'Stamp Complete')}</button>
    </div>
  `);
  document.getElementById('tts-done-no').onclick = closeModal;
  document.getElementById('tts-done-yes').onclick = () => {
    setDayProgress(roundNo, day.daySeq, { done: true });
    closeModal();
    showToast(tr('수고하셨습니다! 오늘 분량을 완독하셨습니다. 😊', "Well done! Today's reading is stamped complete. 😊"));
    render();
  };
}

async function fetchBook(versionId, bookNo) {
  const key = `${versionId}:${bookNo}`;
  if (state.bookCache.has(key)) return state.bookCache.get(key);
  try {
    const res = await fetch(`./data/bible/${versionId}/${bookNo}.json`);
    if (!res.ok) return null;
    const data = await res.json();
    state.bookCache.set(key, data);
    return data;
  } catch {
    return null;
  }
}

async function fetchXrefs(bookNo) {
  if (state.xrefCache.has(bookNo)) return state.xrefCache.get(bookNo);
  try {
    const res = await fetch(`./data/xrefs/${bookNo}.json`);
    if (!res.ok) return {};
    const data = await res.json();
    state.xrefCache.set(bookNo, data);
    return data;
  } catch {
    return {};
  }
}

const HEART_MOOD_CATEGORIES = [
  {
    icon: '🕊️', ko: '불안할 때', en: 'Anxious', es: 'Ansiedad', ja: '不安な時',
    codes: [
      50004006, 50004007, 19091001, 19023004,
      23026003, 43014027, 60005007, 19055022,
      19056003, 6001009, 40006034, 55001007,
    ],
  },
  {
    icon: '🌿', ko: '지칠 때', en: 'Weary', es: 'Cansancio', ja: '疲れた時',
    codes: [
      23041010, 40011028, 23040031, 23040029,
      19023001, 19023003, 47012009, 50004013,
      19073026, 48006009, 19046001, 2033014,
    ],
  },
  {
    icon: '🙌', ko: '감사할 때', en: 'Grateful', es: 'Gratitud', ja: '感謝する時',
    codes: [
      52005016, 19100004, 19136001, 52005018,
      19107001, 19118001, 51003015, 51003017,
      19103002, 59001017, 19009001, 13016034,
    ],
  },
  {
    icon: '🙏', ko: '기도 전', en: 'Prayer', es: 'Oración', ja: '祈りの前に',
    codes: [
      24033003, 40007007, 62005014, 41011024,
      52005017, 19145018, 24029012, 45008026,
      58004016, 59005016, 43015007, 19005003,
    ],
  },
  {
    icon: '🌙', ko: '잠들기 전', en: 'Sleep Peace', es: 'Descanso', ja: '眠る前に',
    codes: [
      19004008, 19121003, 20003024, 19127002,
      19003005, 19091004, 19062001, 19121004,
      19016008, 19023006, 19139018, 19037005,
    ],
  },
];

const SHARE_CARD_STYLES = [
  { key: 'papyrus', ko: '파피루스', en: 'Papyrus', es: 'Papiro', bg: '#F4ECD8', fg: '#3A2E1F', accent: '#8C5A2B' },
  { key: 'white', ko: '모던 화이트', en: 'Modern White', es: 'Blanco', bg: '#FAFAF8', fg: '#18181B', accent: '#3B5BDB' },
  { key: 'night', ko: '나이트 골드', en: 'Night Gold', es: 'Noche', bg: '#181B24', fg: '#F8FAFC', accent: '#FBBF24' },
];

function wrapCanvasLines(ctx, text, maxWidth) {
  const lines = [];
  for (const para of String(text || '').split('\n')) {
    if (!para) {
      lines.push('');
      continue;
    }
    let line = '';
    for (const ch of para) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

function renderShareCardPngBlob(style, title, bodyText, subtitle, brandText) {
  return new Promise((resolve) => {
    const width = 840;
    const pad = 64;
    const innerWidth = width - pad * 2;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    ctx.font = '500 32px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    const bodyLines = wrapCanvasLines(ctx, bodyText, innerWidth);
    const bodyHeight = Math.max(1, bodyLines.length) * 52;
    const height = Math.max(460, pad + 54 + bodyHeight + 110 + pad);

    canvas.width = width;
    canvas.height = height;

    // Rounded background
    ctx.fillStyle = style.bg;
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, 36);
    ctx.fill();

    ctx.strokeStyle = style.accent;
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(8, 8, width - 16, height - 16, 30);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Title
    ctx.fillStyle = style.accent;
    ctx.font = '700 28px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    ctx.fillText(title, pad, pad + 26);

    // Body
    ctx.fillStyle = style.fg;
    ctx.font = '500 32px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    let y = pad + 88;
    for (const line of bodyLines) {
      ctx.fillText(line, pad, y);
      y += 52;
    }

    // Divider
    const divY = height - pad - 56;
    ctx.strokeStyle = style.accent;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, divY);
    ctx.lineTo(width - pad, divY);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Footer
    ctx.fillStyle = style.fg;
    ctx.globalAlpha = 0.72;
    ctx.font = '400 23px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    ctx.fillText(subtitle, pad, height - pad - 14);

    ctx.globalAlpha = 1;
    ctx.fillStyle = style.accent;
    ctx.font = '700 23px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    const bw = ctx.measureText(brandText).width;
    ctx.fillText(brandText, width - pad - bw, height - pad - 14);

    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

function showShareCardModal({ title, bodyText, subtitle }) {
  let styleIdx = 0;
  const brandText = tr('📖 나도성경일독', '📖 me2Bible', '📖 me2Bible');

  const drawModal = () => {
    const st = SHARE_CARD_STYLES[styleIdx];
    const chipsHtml = SHARE_CARD_STYLES.map(
      (s, i) =>
        `<button class="chip ${i === styleIdx ? 'selected' : ''}" data-cstyle="${i}">${esc(tr(s.ko, s.en, s.es))}</button>`,
    ).join('');

    openModal(`
      <h2 class="card-title">${tr('말씀 · 완독 카드 공유', 'Share Verse & Streak Card', 'Compartir Tarjeta')}</h2>
      <div class="row-wrap" style="justify-content:center">${chipsHtml}</div>
      <div class="share-card-preview" data-card-style="${st.key}">
        <div class="share-card-title" style="color:${st.accent}">${esc(title)}</div>
        <div class="share-card-body">${esc(bodyText)}</div>
        <div class="share-card-footer">
          <span style="opacity:0.75">${esc(subtitle)}</span>
          <strong style="color:${st.accent}">${esc(brandText)}</strong>
        </div>
      </div>
      <div class="row-between" style="margin-top:12px">
        <button class="btn" id="btn-card-text">${tr('📤 텍스트 공유', '📤 Share Text', '📤 Texto')}</button>
        <button class="btn btn-primary" id="btn-card-png">${tr('🖼️ 이미지 저장(PNG)', '🖼️ Save PNG', '🖼️ Guardar PNG')}</button>
      </div>
    `);

    document.querySelectorAll('[data-cstyle]').forEach((btn) => {
      btn.onclick = () => {
        styleIdx = Number(btn.dataset.cstyle);
        drawModal();
      };
    });

    document.getElementById('btn-card-text').onclick = () => {
      const msg = `${title}\n\n${bodyText}\n— ${tr('나도성경일독 (me2Bible)', 'me2Bible (1-Year Bible Plan)')}\nhttps://kairos67.github.io/`;
      if (navigator.share) {
        navigator.share({ text: msg }).catch(() => {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(msg);
        showToast(tr('카드가 클립보드에 복사되었습니다.', 'Copied to clipboard.', 'Copiado al portapapeles.'));
      }
    };

    document.getElementById('btn-card-png').onclick = async () => {
      const stNow = SHARE_CARD_STYLES[styleIdx];
      const blob = await renderShareCardPngBlob(stNow, title, bodyText, subtitle, brandText);
      if (!blob) return;
      const file = new File([blob], 'me2bible_card.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title }).catch(() => {});
        return;
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'me2bible_card.png';
      a.click();
      showToast(tr('카드 이미지(PNG)가 저장되었습니다.', 'Card image saved.', 'Imagen PNG guardada.'));
    };
  };

  drawModal();
}

function openCompletionShareCard(day) {
  const roundNo = state.user.currentRound;
  const completed = getCompletedSet(roundNo);
  const streak = computeStreak(roundNo);
  const annualPct = ((completed.size / 364) * 100).toFixed(1);
  const title = tr(
    `🎉 제${roundNo}독 · ${day.weekNo}주 ${day.weekdayLabel} 완독!`,
    `🎉 Round ${roundNo} · Wk ${day.weekNo} ${weekdayShort(day.weekdayNo)} Complete!`,
    `🎉 Lectura ${roundNo} · Sem ${day.weekNo} ${weekdayShort(day.weekdayNo)} ¡Completado!`,
  );
  const bodyText = tr(
    `${dayTitle(day)}\n🔥 연속 ${streak}일 달성 · 연간 ${annualPct}% (${completed.size}/364일)`,
    `${dayTitle(day)}\n🔥 ${streak}-day streak · Annual ${annualPct}% (${completed.size}/364d)`,
    `${dayTitle(day)}\n🔥 Racha de ${streak}d · Anual ${annualPct}% (${completed.size}/364d)`,
  );
  const subtitle = tr('나도성경일독 · 5+2 성경통독', 'me2Bible · 5+2 Bible Plan', 'me2Bible · Plan 5+2');
  showShareCardModal({ title, bodyText, subtitle });
}

async function showHeartMoodSheet(catIdx, pageOffset = 0) {
  const cat = HEART_MOOD_CATEGORIES[catIdx];
  if (!cat) return;
  if (pageOffset === 0) {
    trackEvent('heart_verse_opened', { category: cat.en });
  }
  const lang = getLang();
  const versionId = lang === 'ja' ? 'jpn_kougo' : lang === 'es' ? 'rv1909' : lang === 'en' ? 'web' : 'krv';
  const ttsLang = lang === 'ja' ? 'ja-JP' : lang === 'es' ? 'es-US' : lang === 'en' ? 'en-US' : 'ko-KR';

  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const dayIndex = Math.floor((now - startOfYear) / 86400000);
  const dailyCodes = [0, 1, 2].map(
    (i) => cat.codes[((dayIndex + pageOffset) * 3 + i) % cat.codes.length],
  );

  openModal(`<div class="loading-box">${tr('말씀을 불러오는 중...', 'Loading verses...', 'Cargando versículos...')}</div>`);

  const bookNos = [...new Set(dailyCodes.map((c) => parseVerseCode(c).bookNo))];
  await Promise.all([
    ...bookNos.map((bno) => fetchBook(versionId, bno)),
    ...(versionId !== 'krv' ? bookNos.map((bno) => fetchBook('krv', bno)) : []),
  ]);

  const cards = dailyCodes.map((code, i) => {
    const p = parseVerseCode(code);
    const book = state.meta.books.find((b) => b.bookNo === p.bookNo);
    const refStr = `${bookName(book) || p.bookNo} ${p.chapter}:${p.verse}`;
    const bData = state.bookCache.get(`${versionId}:${p.bookNo}`) || state.bookCache.get(`krv:${p.bookNo}`);
    const chRows = bData ? bData[String(p.chapter)] || [] : [];
    const found = chRows.find(([vNo]) => vNo === p.verse);
    const text = found ? found[1] : '';
    return { code, p, refStr, text, idx: i };
  });

  const html = `
    <div class="row-between" style="margin-bottom:10px">
      <h2 class="card-title" style="margin:0">${cat.icon} ${esc(tr(cat.ko, cat.en, cat.es, cat.ja))}</h2>
      <button class="btn btn-sm" id="btn-hv-more">🔄 ${tr('다른 말씀 보기', 'More Verses', 'Otros', '他の御言葉')}</button>
    </div>
    ${cards
      .map(
        (item) => `
      <div class="card" style="margin-bottom:10px">
        <div style="font-weight:700;font-size:0.86rem;color:var(--primary);margin-bottom:4px">${esc(item.refStr)}</div>
        <div style="font-size:0.93rem;line-height:1.58;margin-bottom:8px">${esc(item.text)}</div>
        <div class="row-wrap">
          <button class="btn btn-sm" data-hv-listen="${item.idx}">🔊 ${tr('듣기', 'Listen', 'Escuchar', '聴く')}</button>
          <button class="btn btn-sm" data-hv-share="${item.idx}">🖼️ ${tr('카드 공유', 'Share', 'Compartir', '共有')}</button>
          <button class="btn btn-sm" data-hv-open="${item.idx}">📖 ${tr('본문 보기', 'Open', 'Abrir', '本文を見る')}</button>
        </div>
      </div>`,
      )
      .join('')}
  `;

  openModal(html);

  document.getElementById('btn-hv-more').onclick = () => showHeartMoodSheet(catIdx, pageOffset + 1);

  document.querySelectorAll('[data-hv-listen]').forEach((btn) => {
    btn.onclick = () => {
      const item = cards[Number(btn.dataset.hvListen)];
      if (item && item.text) speakText(item.text, ttsLang);
    };
  });

  document.querySelectorAll('[data-hv-share]').forEach((btn) => {
    btn.onclick = () => {
      const item = cards[Number(btn.dataset.hvShare)];
      if (!item) return;
      showShareCardModal({
        title: item.refStr,
        bodyText: item.text,
        subtitle: tr('나도성경일독 · 마음의 말씀', 'me2Bible · Heart Verse', 'me2Bible · Versículo del Día'),
      });
    };
  });

  document.querySelectorAll('[data-hv-open]').forEach((btn) => {
    btn.onclick = () => {
      const item = cards[Number(btn.dataset.hvOpen)];
      if (!item) return;
      state.user.readerBookNo = item.p.bookNo;
      state.user.readerChapter = item.p.chapter;
      resetReaderScroll(item.p.bookNo, item.p.chapter);
      saveUserState();
      state.tab = 2;
      closeModal();
      render();
    };
  });
}

function showConfessionSheet(initialIdx = 0) {
  state.confessionIdx = initialIdx;
  const renderSheet = () => {
    const list = getConfessions();
    const item = list[state.confessionIdx];
    const segHtml = list
      .map(
        (c, i) =>
          `<button class="seg-btn ${i === state.confessionIdx ? 'active' : ''}" data-cidx="${i}">${esc(c.key)}</button>`,
      )
      .join('');
    openModal(`
      <div class="seg-group">${segHtml}</div>
      <h2 class="card-title">${esc(item.title)}</h2>
      <p class="muted" style="margin-top:-4px">${esc(item.ref)}</p>
      <div class="divider"></div>
      <div style="white-space:pre-line; line-height:1.75; font-size:0.95rem">${esc(item.body)}</div>
    `);
    document.querySelectorAll('#modal-body [data-cidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.confessionIdx = Number(btn.dataset.cidx);
        renderSheet();
      });
    });
  };
  renderSheet();
}

function showHelpSheet() {
  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent);
  openModal(`
    <h2 class="card-title">${tr('📖 여러분도 성경을 1년에 1독 할 수 있습니다!', '📖 You Can Read the Entire Bible in 1 Year!')}</h2>
    <div class="card card-accent" style="font-size:0.88rem">
      ${tr(
        '나도성경일독은 본문을 읽기 전 <strong>[개관]</strong>으로 흐름을 잡고, 읽은 후 <strong>[묵상 질문]</strong>으로 말씀을 되새기며, 주중 5일 통독 + 토요일 보충 + 주일 예배(5+2 리듬)로 지치지 않고 1독을 완주하도록 돕습니다.',
        'me2Bible guides you with a gentle 5+2 rhythm: 5 weekday readings + Saturday catch-up + Sunday worship, helping you finish the Bible in one year without burnout.',
      )}
    </div>
    <p><strong>${tr('1. 안식일 스트릭 보호:', '1. Sabbath-Protected Streak:')}</strong> ${tr('토·일요일은 쉬더라도 평일 연속 통독 기록이 끊기지 않습니다.', 'Saturdays and Sundays never break your weekday reading streak.')}</p>
    <p><strong>${tr('2. 5개 공개 도메인 역본 대조:', '2. 5 Offline Translations:')}</strong> ${tr('개역한글·WEB·KJV·히브리어(WLC)·일본어 구어역을 한 화면에서 대조하고 관주·형광펜을 기록할 수 있습니다.', 'Compare WEB, KJV, Korean (KRV), Hebrew (WLC), and Japanese side-by-side with highlights and cross-references.')}</p>
    <p><strong>${tr(`3. 아이폰 홈 화면에 추가 (${isIos ? '현재 iOS 기기' : 'Safari 안내'}):`, `3. Add to iPhone Home Screen (${isIos ? 'iOS Detected' : 'Safari Guide'}):`)}</strong><br/>
       ${tr('Safari 하단 <strong>공유(↑)</strong> 버튼 → <strong>[홈 화면에 추가]</strong>를 누르면 일반 앱처럼 전체 화면으로 실행됩니다.', 'Tap Safari <strong>Share (↑)</strong> → <strong>Add to Home Screen</strong> to launch like a native full-screen app.')}</p>
    <a class="btn btn-primary btn-full" href="../guide.html?lang=${getLang()}" target="_blank" rel="noopener noreferrer" style="display:block;text-align:center;text-decoration:none;margin:12px 0">
      ${tr('🖼️ 1~12편 그림 사용 설명서 보기', '🖼️ Open Visual User Guide', '🖼️ Abrir Guía Visual', '🖼️ 画像付き使い方ガイドを見る')}
    </a>
    <div class="divider"></div>
    <p class="muted" style="text-align:center">© 2026 Kairos J. (Kairosys). All rights reserved.</p>
  `);
}

function renderToday(container) {
  const day = state.planMap.get(state.daySeq);
  if (!day) {
    container.innerHTML = '<div class="card">일독 데이터를 찾을 수 없습니다.</div>';
    return;
  }
  const roundNo = state.user.currentRound;
  const weekDays = state.plan.filter((d) => d.weekNo === day.weekNo);
  const completed = getCompletedSet(roundNo);
  const weekDone = weekDays.filter((d) => completed.has(d.daySeq)).length;
  const weekPct = Math.round((weekDone / weekDays.length) * 100);
  const streak = computeStreak(roundNo);
  const scheduled = computeScheduledDaySeq();
  const prog = getDayProgress(roundNo, day.daySeq);

  let topBanner = '';
  if (!state.user.startDate) {
    topBanner = `
      <div class="card card-accent row-between">
        <div>
          <div style="font-weight:700;font-size:0.9rem">${tr('🎯 오늘부터 1년 1독을 시작해 보세요!', '🎯 Start Your 1-Year Bible Plan Today!')}</div>
          <div class="muted" style="font-size:0.8rem">${tr('시작일을 지정하면 매일 오늘의 진도로 안내합니다.', 'Set your start date to track daily progress.')}</div>
        </div>
        <button class="btn btn-primary btn-sm" id="btn-start-journey">${tr('1일차 시작', 'Start Day 1')}</button>
      </div>`;
  } else if (scheduled && scheduled !== day.daySeq) {
    topBanner = `
      <div style="text-align:right;margin-bottom:8px">
        <button class="chip" id="btn-jump-today">${isEnglish() ? `📅 Go to Today (Day ${scheduled})` : `📅 오늘 진도(${scheduled}일차)로 이동`}</button>
      </div>`;
  }

  const stripHtml = weekDays
    .map((d) => {
      const cls = ['day-pill'];
      if (d.daySeq === day.daySeq) cls.push('selected');
      if (completed.has(d.daySeq)) cls.push('done');
      const mark = completed.has(d.daySeq) ? '✓' : d.isBufferDay ? '🌿' : '·';
      return `<button class="${cls.join(' ')}" data-seq="${d.daySeq}">${esc(weekdayShort(d.weekdayNo))}<br/><span>${mark}</span></button>`;
    })
    .join('');

  const confessionsList = getConfessions();
  const sundayChips =
    day.weekdayNo === 7
      ? `
      <div class="divider"></div>
      <div style="font-weight:700;font-size:0.86rem;margin-bottom:6px">${tr('주일 예배 · 신앙고백', 'Sunday Worship · Creeds', 'Culto Dominical · Credos', '主日礼拝・信仰告白')}</div>
      <div class="row-wrap">
        ${confessionsList.map((c, idx) => `<button class="chip" data-open-conf="${idx}">${esc(c.key)}</button>`).join('')}
      </div>`
      : '';

  const savedBook = state.meta?.books?.find((b) => b.bookNo === state.user.readerBookNo);
  const startParsed = !day.isBufferDay && day.startVerseCode > 0 ? parseVerseCode(day.startVerseCode) : null;
  const hasSavedElsewhere =
    savedBook &&
    (!startParsed ||
      Number(state.user.readerBookNo) !== Number(startParsed.bookNo) ||
      Number(state.user.readerChapter) !== Number(startParsed.chapter));
  const savedChSuffix = getLang() === 'ko' ? `${state.user.readerChapter}장` : getLang() === 'ja' ? `${state.user.readerChapter}章` : `${state.user.readerChapter}`;
  const resumeLabel = savedBook
    ? tr(
        `📖 읽던 곳 이어읽기 (${bookName(savedBook)} ${savedChSuffix})`,
        `📖 Resume (${bookName(savedBook)} ${savedChSuffix})`,
        `📖 Continuar (${bookName(savedBook)} ${savedChSuffix})`,
        `📖 続きを読む（${bookName(savedBook)} ${savedChSuffix}）`,
      )
    : '';
  const readingAction = `
    ${
      !day.isBufferDay && day.startVerseCode > 0
        ? `<button class="btn btn-full" id="btn-open-reading" style="margin-bottom:${hasSavedElsewhere ? '8' : '12'}px">${tr('📖 오늘의 성경 본문 읽기', "📖 Read Today's Passage", '📖 Leer Pasaje de Hoy', '📖 今日の聖書本文を読む')}</button>`
        : ''
    }
    ${
      hasSavedElsewhere
        ? `<button class="btn btn-full" id="btn-resume-reading" style="margin-bottom:12px">${esc(resumeLabel)}</button>`
        : ''
    }
  `;

  const heartBarHtml = `
    <div class="card">
      <div style="font-weight:700;font-size:0.84rem;color:var(--primary);margin-bottom:8px">${tr('💛 지금 내 마음에 필요한 말씀', '💛 Verses for Your Heart Right Now', '💛 Versículos para Tu Corazón Hoy', '💛 今、心に寄り添う御言葉')}</div>
      <div class="heart-bar">
        ${HEART_MOOD_CATEGORIES.map((c, idx) => `<button class="chip heart-chip" data-heart-idx="${idx}">${c.icon} ${esc(tr(c.ko, c.en, c.es, c.ja))}</button>`).join('')}
      </div>
    </div>`;

  const bgmOn = !!state.user.ttsBgmEnabled;

  const activeNoticeText = (() => {
    if (state.noticeDismissed || !state.notice?.enabled) return null;
    const l = getLang();
    const txt = String(state.notice[l] || state.notice.ko || '').trim();
    return txt || null;
  })();
  const noticeBannerHtml = activeNoticeText
    ? `
      <div class="card card-accent row-between" id="remote-notice-banner" style="gap:10px">
        <div style="font-size:0.86rem;font-weight:600;line-height:1.45">📢 ${esc(activeNoticeText)}</div>
        <button class="btn btn-sm" id="btn-dismiss-notice" aria-label="${tr('닫기', 'Dismiss', 'Cerrar', '閉じる')}">✕</button>
      </div>`
    : '';

  container.innerHTML = `
    ${noticeBannerHtml}
    ${topBanner}
    <div class="card">
      <div class="row-between">
        <div class="row-wrap">
          <span class="chip">${tr(`제${roundNo}독 · ${day.weekNo}주 ${day.weekdayLabel}`, `Round ${roundNo} · Wk ${day.weekNo} ${weekdayShort(day.weekdayNo)}`, `Lectura ${roundNo} · Sem ${day.weekNo} ${weekdayShort(day.weekdayNo)}`, `第${roundNo}読 · 第${day.weekNo}週 ${weekdayShort(day.weekdayNo)}`)}</span>
          <span class="chip">${tr(`🔥 연속 ${streak}일`, `🔥 Streak ${streak}d`, `🔥 Racha ${streak}d`, `🔥 連続 ${streak}日`)}</span>
        </div>
        <span class="chip selected">${weekPct}%</span>
      </div>
      <h2 style="margin:10px 0 6px;font-size:1.05rem">${esc(dayTitle(day))}</h2>
      <div class="weekday-strip">${stripHtml}</div>
      <div class="row-between">
        <button class="btn btn-sm" id="btn-prev-day" ${day.daySeq <= 1 ? 'disabled' : ''}>${tr('‹ 이전일', '‹ Prev', '‹ Ant.', '‹ 前日')}</button>
        <span class="muted">${tr(`${day.daySeq} / 364일차`, `Day ${day.daySeq} / 364`, `Día ${day.daySeq} / 364`, `${day.daySeq} / 364日目`)}</span>
        <button class="btn btn-sm" id="btn-next-day" ${day.daySeq >= 364 ? 'disabled' : ''}>${tr('다음일 ›', 'Next ›', 'Sig. ›', '翌日 ›')}</button>
      </div>
    </div>

    ${heartBarHtml}

    <div class="card">
      <div class="row-between">
        <span class="card-title" style="margin:0">${tr('오늘의 성경 개관', "Today's Overview", 'Panorama de Hoy', '今日の聖書概観')}</span>
        <div class="row-wrap">
          <button class="btn btn-sm ${bgmOn ? 'bgm-on' : ''}" id="btn-toggle-bgm" title="${tr('피아노 배경음악 ON/OFF', 'Toggle Piano BGM', 'Piano BGM', 'ピアノBGM')}">${bgmOn ? '🎵 BGM' : '🔇 BGM'}</button>
          <button class="btn btn-sm" id="btn-tts-overview">${state.speaking ? tr('⏹ 중지', '⏹ Stop', '⏹ Parar', '⏹ 停止') : tr('🔊 듣기', '🔊 Listen', '🔊 Escuchar', '🔊 聴く')}</button>
          <button class="btn btn-sm" id="btn-toggle-overview">${state.overviewExpanded ? tr('접기', 'Hide', 'Ocultar', '閉じる') : tr('펼치기', 'Show', 'Mostrar', '開く')}</button>
        </div>
      </div>
      ${
        state.overviewExpanded
          ? `<p style="margin:10px 0 0;font-size:${state.user.overviewFontSize}px;line-height:1.68">${esc(dayOverview(day))}</p>`
          : ''
      }
      ${sundayChips}
    </div>

    ${readingAction}

    <div class="card">
      <div class="card-title">${tr('묵상 워크북', "Today's Reflection", 'Reflexión de Hoy', '今日の黙想ワークブック')}</div>
      ${day.q1 ? `<label class="q-label">Q1. ${esc(dayQ(day, 1))}</label><textarea data-q="ans1" placeholder="${tr('묵상 내용을 기록하세요', 'Write your reflection...', 'Escribe tu reflexión...', '黙想の内容を記録...')}">${esc(prog.ans1)}</textarea>` : ''}
      ${day.q2 ? `<label class="q-label">Q2. ${esc(dayQ(day, 2))}</label><textarea data-q="ans2" placeholder="${tr('묵상 내용을 기록하세요', 'Write your reflection...', 'Escribe tu reflexión...', '黙想の内容を記録...')}">${esc(prog.ans2)}</textarea>` : ''}
      ${day.q3 ? `<label class="q-label">Q3. ${esc(dayQ(day, 3))}</label><textarea data-q="ans3" placeholder="${tr('묵상 내용을 기록하세요', 'Write your reflection...', 'Escribe tu reflexión...', '黙想の内容を記録...')}">${esc(prog.ans3)}</textarea>` : ''}
      ${day.q4 ? `<label class="q-label">Q4. ${esc(dayQ(day, 4))}</label><textarea data-q="ans4" placeholder="${tr('묵상 내용을 기록하세요', 'Write your reflection...', 'Escribe tu reflexión...', '黙想の内容を記録...')}">${esc(prog.ans4)}</textarea>` : ''}
      <label class="q-label">${tr('자유 묵상 메모', 'Free Reflection Note', 'Nota Libre', '自由黙想メモ')}</label>
      <textarea data-q="memo" placeholder="${tr('오늘 받은 은혜와 기도를 기록하세요', 'Write your prayers and notes...', 'Escribe tus oraciones...', '祈りや感想を記録...')}">${esc(prog.memo)}</textarea>
      <div style="margin-top:12px">
        <button class="btn btn-full ${prog.done ? '' : 'btn-primary'}" id="btn-toggle-done">
          ${prog.done ? tr('✅ 완독 완료 (취소하려면 터치)', '✅ Completed (Tap to Undo)', '✅ Completado', '✅ 完読済み（タップで取消）') : tr('오늘 말씀 완독 스탬프 찍기', 'Stamp Today Complete', 'Marcar Completado', '今日の箇所を完読スタンプ')}
        </button>
        ${prog.done ? `<button class="btn btn-primary btn-full" id="btn-share-complete" style="margin-top:8px">${tr('🎉 완독 인증카드 공유', '🎉 Share Streak Card', '🎉 Compartir Tarjeta', '🎉 完読カードを共有')}</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('btn-dismiss-notice')?.addEventListener('click', () => {
    state.noticeDismissed = true;
    render();
  });

  document.getElementById('btn-start-journey')?.addEventListener('click', () => {
    const now = new Date();
    const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    state.user.startDate = iso;
    state.daySeq = 1;
    saveUserState();
    showToast('🎉 성경 1독 시작을 축하합니다! God Bless You!');
    render();
  });

  document.getElementById('btn-jump-today')?.addEventListener('click', () => {
    state.daySeq = scheduled;
    render();
  });

  container.querySelectorAll('[data-seq]').forEach((el) => {
    el.addEventListener('click', () => {
      state.daySeq = Number(el.dataset.seq);
      render();
    });
  });

  document.getElementById('btn-prev-day')?.addEventListener('click', () => {
    if (state.daySeq > 1) {
      state.daySeq--;
      render();
    }
  });

  document.getElementById('btn-next-day')?.addEventListener('click', () => {
    if (state.daySeq < 364) {
      state.daySeq++;
      render();
    }
  });

  container.querySelectorAll('[data-heart-idx]').forEach((el) => {
    el.addEventListener('click', () => showHeartMoodSheet(Number(el.dataset.heartIdx)));
  });

  document.getElementById('btn-toggle-bgm')?.addEventListener('click', toggleBgm);

  document.getElementById('btn-toggle-overview')?.addEventListener('click', () => {
    state.overviewExpanded = !state.overviewExpanded;
    render();
  });

  document.getElementById('btn-tts-overview')?.addEventListener('click', () => {
    if (state.speaking) {
      stopSpeech();
      render();
    } else {
      speakText(dayOverview(day), getLang() === 'ja' ? 'ja-JP' : getLang() === 'es' ? 'es-US' : getLang() === 'en' ? 'en-US' : 'ko-KR');
    }
  });

  container.querySelectorAll('[data-open-conf]').forEach((el) => {
    el.addEventListener('click', () => showConfessionSheet(Number(el.dataset.openConf)));
  });

  document.getElementById('btn-open-reading')?.addEventListener('click', () => {
    if (!isReaderInsideDayRange(day)) {
      const parsed = parseVerseCode(day.startVerseCode);
      state.user.readerBookNo = parsed.bookNo;
      state.user.readerChapter = parsed.chapter;
      resetReaderScroll(parsed.bookNo, parsed.chapter);
      saveUserState();
    }
    state.tab = 2;
    render();
  });

  document.getElementById('btn-resume-reading')?.addEventListener('click', () => {
    state.tab = 2;
    render();
  });

  container.querySelectorAll('textarea[data-q]').forEach((ta) => {
    ta.addEventListener('input', () => {
      setDayProgress(roundNo, day.daySeq, { [ta.dataset.q]: ta.value });
    });
  });

  document.getElementById('btn-toggle-done')?.addEventListener('click', () => {
    const nextDone = !prog.done;
    setDayProgress(roundNo, day.daySeq, { done: nextDone });
    if (nextDone) trackEvent('day_completed', { day_seq: day.daySeq });
    showToast(nextDone ? tr('수고하셨습니다! 오늘 분량을 완독하셨습니다. 😊', "Well done! Today's reading is stamped complete. 😊") : tr('읽음 상태가 취소되었습니다.', 'Completion status removed.'));
    render();
    if (nextDone) openCompletionShareCard(day);
  });

  document.getElementById('btn-share-complete')?.addEventListener('click', () => {
    openCompletionShareCard(day);
  });
}

function renderPlan(container) {
  const roundNo = state.user.currentRound;
  const rounds = state.user.rounds || [1];
  const completed = getCompletedSet(roundNo);
  const pct = ((completed.size / 364) * 100).toFixed(1);
  const streak = computeStreak(roundNo);

  const roundOptions = rounds
    .map((r) => `<option value="${r}" ${r === roundNo ? 'selected' : ''}>${tr(`제${r}독`, `Round ${r}`, `Lectura ${r}`, `第${r}読`)}</option>`)
    .join('');

  let heatmapHtml = '';
  if (state.showHeatmap) {
    const cols = [];
    for (let w = 0; w < 52; w++) {
      const cells = [];
      for (let d = 0; d < 7; d++) {
        const seq = w * 7 + d + 1;
        const done = completed.has(seq);
        const cls = ['hm-cell'];
        if (d >= 5) cls.push('weekend');
        if (done) cls.push('done');
        cells.push(`<div class="${cls.join(' ')}" title="${tr(`${w + 1}주 ${d + 1}일차`, `Wk ${w + 1} Day ${d + 1}`, `Sem ${w + 1} Día ${d + 1}`, `第${w + 1}週 ${d + 1}日目`)}"></div>`);
      }
      cols.push(`<div class="hm-col">${cells.join('')}</div>`);
    }
    heatmapHtml = `<div class="heatmap">${cols.join('')}</div>`;
  }

  const weeks = [];
  for (let w = 1; w <= 52; w++) {
    const start = (w - 1) * 7 + 1;
    let doneCount = 0;
    for (let s = start; s < start + 7; s++) {
      if (completed.has(s)) doneCount++;
    }
    if (state.onlyIncomplete && doneCount === 7) continue;
    weeks.push(`
      <div class="week-card ${doneCount === 7 ? 'done' : ''}" data-week="${w}">
        <div style="font-weight:700;font-size:0.9rem">${tr(`${w}주`, `Wk ${w}`, `Sem ${w}`, `第${w}週`)}</div>
        <div class="muted" style="font-size:0.78rem">${tr(`${doneCount}/7일`, `${doneCount}/7d`, `${doneCount}/7d`, `${doneCount}/7日`)}</div>
      </div>`);
  }

  container.innerHTML = `
    <div class="card">
      <div class="row-between">
        <select id="sel-round" style="width:auto;font-weight:700">${roundOptions}</select>
        <div class="row-wrap">
          ${roundNo > 1 && completed.size === 0 ? `<button class="btn btn-sm" id="btn-undo-round">${tr('↩ 이전', '↩ Back', '↩ Atrás', '↩ 戻る')}</button>` : ''}
          <button class="btn btn-sm" id="btn-add-round">${tr('⊕ 새 회독', '⊕ New Round', '⊕ Nueva Lectura', '⊕ 新しい通読')}</button>
        </div>
      </div>
      <div class="row-between" style="margin-top:8px">
        <strong>${tr(`달성률 ${pct}% (${completed.size}/364일)`, `Progress ${pct}% (${completed.size}/364d)`, `Progreso ${pct}% (${completed.size}/364d)`, `達成率 ${pct}% (${completed.size}/364日)`)}</strong>
        <span class="muted">${tr(`🔥 연속 ${streak}일 통독 중`, `🔥 ${streak}-day streak`, `🔥 Racha ${streak}d`, `🔥 連続 ${streak}日`)}</span>
      </div>
      <div class="row-between" style="margin-top:10px">
        <button class="chip ${state.onlyIncomplete ? 'selected' : ''}" id="btn-filter-inc">${tr('미완료 주차만', 'Incomplete only', 'Incompletas', '未完了の週のみ')}</button>
        <button class="btn btn-sm" id="btn-toggle-hm">${tr('연간 통독 잔디', 'Annual Heatmap', 'Mapa Anual', '年間通読グラフ')} ${state.showHeatmap ? '▲' : '▼'}</button>
      </div>
      ${heatmapHtml}
    </div>
    <div class="week-grid">${weeks.join('')}</div>
  `;

  document.getElementById('sel-round').addEventListener('change', (e) => {
    state.user.currentRound = Number(e.target.value);
    saveUserState();
    render();
  });

  document.getElementById('btn-undo-round')?.addEventListener('click', () => {
    state.user.currentRound = roundNo - 1;
    saveUserState();
    render();
  });

  document.getElementById('btn-add-round').addEventListener('click', () => {
    const next = Math.max(...rounds) + 1;
    openModal(`
      <h2 class="card-title">새 회독(제${next}독) 시작</h2>
      <p>제${roundNo}독 기록(${completed.size}/364일)은 그대로 보관되며, 0%부터 제${next}독을 새로 시작합니다.</p>
      <div class="row-between" style="margin-top:16px">
        <button class="btn" id="m-cancel">취소</button>
        <button class="btn btn-primary" id="m-ok">제${next}독 시작하기</button>
      </div>
    `);
    document.getElementById('m-cancel').onclick = closeModal;
    document.getElementById('m-ok').onclick = () => {
      state.user.rounds.push(next);
      state.user.currentRound = next;
      state.daySeq = 1;
      saveUserState();
      closeModal();
      render();
    };
  });

  document.getElementById('btn-filter-inc').addEventListener('click', () => {
    state.onlyIncomplete = !state.onlyIncomplete;
    render();
  });

  document.getElementById('btn-toggle-hm').addEventListener('click', () => {
    state.showHeatmap = !state.showHeatmap;
    render();
  });

  container.querySelectorAll('[data-week]').forEach((el) => {
    el.addEventListener('click', () => {
      const w = Number(el.dataset.week);
      const days = state.plan.filter((d) => d.weekNo === w);
      openModal(`
        <h2 class="card-title">${w}주차 일독 목록</h2>
        ${days
          .map(
            (d) => `
          <div class="card" style="padding:10px;cursor:pointer" data-pick-seq="${d.daySeq}">
            <div class="row-between">
              <strong>${esc(d.weekdayLabel)}요일</strong>
              <span>${completed.has(d.daySeq) ? '✅ 완료' : '미완료'}</span>
            </div>
            <div class="muted" style="font-size:0.84rem">${esc(d.title)}</div>
          </div>`,
          )
          .join('')}
      `);
      document.querySelectorAll('[data-pick-seq]').forEach((dEl) => {
        dEl.addEventListener('click', () => {
          state.daySeq = Number(dEl.dataset.pickSeq);
          state.tab = 0;
          closeModal();
          render();
        });
      });
    });
  });
}

async function renderBibleReader(container, opts = {}) {
  const books = state.meta.books;
  const versions = state.meta.versions;
  const book = books.find((b) => b.bookNo === state.user.readerBookNo) || books[0];
  const chapter = Math.min(Math.max(1, state.user.readerChapter), book.chapterCount);
  state.user.readerChapter = chapter;

  const active = state.user.activeVersions.length ? state.user.activeVersions : ['krv'];
  const versionChips = versions
    .map(
      (v) =>
        `<button class="chip ${active.includes(v.versionId) ? 'selected' : ''}" data-vid="${v.versionId}">${esc(versionShortName(v))}</button>`,
    )
    .join('');

  const bgmOn = !!state.user.ttsBgmEnabled;
  const rateLabel = formatTtsRateLabel(getTtsRate());
  const pins = Array.isArray(state.user.readerPins) ? state.user.readerPins : [];
  const isPinned = pins.some((p) => Number(p.bookNo) === Number(book.bookNo) && Number(p.chapter) === Number(chapter));
  const lastHist = state.readerHistory.length ? state.readerHistory[state.readerHistory.length - 1] : null;
  const lastHistBook = lastHist ? books.find((b) => Number(b.bookNo) === Number(lastHist.bookNo)) : null;
  const chUnit = (c) => (getLang() === 'ko' ? `${c}장` : getLang() === 'ja' ? `${c}章` : `${c}`);
  const navStripHtml =
    lastHist || pins.length > 0
      ? `<div class="reader-nav-strip">
          ${
            lastHist && lastHistBook
              ? `<button class="chip back-chip" id="btn-reader-back">↩ ${esc(bookName(lastHistBook))} ${chUnit(lastHist.chapter)}</button>`
              : ''
          }
          ${pins
            .map((p, idx) => {
              const pb = books.find((b) => Number(b.bookNo) === Number(p.bookNo));
              if (!pb) return '';
              const activePin = Number(p.bookNo) === Number(book.bookNo) && Number(p.chapter) === Number(chapter);
              return `<button class="chip pin-chip ${activePin ? 'active' : ''}" data-pin-idx="${idx}">📌 ${esc(bookName(pb))} ${chUnit(p.chapter)}<span class="pin-remove" data-pin-del="${idx}" aria-label="remove">×</span></button>`;
            })
            .join('')}
        </div>`
      : '';

  container.innerHTML = `
    <div class="reader-sticky-bar">
      <div class="row-between">
        <button class="chip selected" id="btn-pick-book">${esc(bookName(book))} ${chUnit(chapter)} ▾</button>
        <div class="row-wrap">
          <button class="btn btn-sm ${isPinned ? 'bgm-on' : ''}" id="btn-pin-ch" title="${tr('설교 책갈피 고정/해제', 'Pin/Unpin Chapter', 'Fijar capítulo', 'ピン留め')}">📌</button>
          <button class="btn btn-sm" id="btn-prev-ch">‹</button>
          <button class="btn btn-sm" id="btn-next-ch">›</button>
          <button class="btn btn-sm" id="btn-tts-rate" title="${tr('낭독 속도 변경', 'Change TTS Speed', 'Velocidad TTS', '朗読速度')}">${rateLabel}</button>
          <button class="btn btn-sm ${bgmOn ? 'bgm-on' : ''}" id="btn-toggle-bgm-reader" title="${tr('피아노 배경음악 ON/OFF', 'Toggle Piano BGM')}">${bgmOn ? '🎵' : '🔇'}</button>
          <button class="btn btn-sm" id="btn-tts-ch">${state.speaking ? '⏹' : '🔊'}</button>
        </div>
      </div>
    </div>
    <div class="row-wrap" style="margin-bottom:8px">${versionChips}</div>
    ${navStripHtml}
    <div id="verses-box"><div class="loading-box">${tr('본문을 불러오는 중...', 'Loading chapter...')}</div></div>
  `;

  document.getElementById('btn-pick-book').onclick = () => showBookPicker(books, book);
  document.getElementById('btn-pin-ch').onclick = toggleCurrentPin;
  document.getElementById('btn-reader-back')?.addEventListener('click', popReaderHistory);
  container.querySelectorAll('[data-pin-del]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.pinDel);
      state.user.readerPins = (state.user.readerPins || []).filter((_, i) => i !== idx);
      saveUserState();
      render();
    });
  });
  container.querySelectorAll('[data-pin-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = (state.user.readerPins || [])[Number(btn.dataset.pinIdx)];
      if (!p) return;
      jumpToReader(p.bookNo, p.chapter);
    });
  });
  document.getElementById('btn-prev-ch').onclick = () => moveChapter(-1, books);
  document.getElementById('btn-next-ch').onclick = () => moveChapter(1, books);
  document.getElementById('btn-toggle-bgm-reader').onclick = () => {
    toggleBgm();
    updateMiniTtsBar();
  };
  document.getElementById('btn-tts-rate').onclick = cycleTtsRate;
  container.querySelectorAll('[data-vid]').forEach((btn) => {
    btn.onclick = () => {
      const vid = btn.dataset.vid;
      const list = [...active];
      if (list.includes(vid)) {
        if (list.length === 1) {
          showToast(tr('최소 1개 역본은 선택해야 합니다.', 'Select at least 1 translation.'));
          return;
        }
        state.user.activeVersions = list.filter((x) => x !== vid);
      } else {
        state.user.activeVersions = [...list, vid];
      }
      state.user.hasCustomVersions = true;
      saveUserState();
      render();
    };
  });

  const loaded = await Promise.all(active.map((vid) => fetchBook(vid, book.bookNo)));
  const byVerse = new Map();
  active.forEach((vid, i) => {
    const bookData = loaded[i];
    if (!bookData) return;
    const chRows = bookData[String(chapter)] || [];
    for (const [vNo, content] of chRows) {
      if (!byVerse.has(vNo)) byVerse.set(vNo, {});
      byVerse.get(vNo)[vid] = content;
    }
  });

  const sortedVerses = [...byVerse.keys()].sort((a, b) => a - b);
  const isDark = state.user.theme === 'dark';

  const computeNextChapterTarget = (curBook, curCh) => {
    if (curCh < curBook.chapterCount) {
      return { bookNo: curBook.bookNo, chapter: curCh + 1 };
    }
    if (curBook.bookNo < 66) {
      return { bookNo: curBook.bookNo + 1, chapter: 1 };
    }
    return null;
  };

  const startChapterTts = (continueSession = false) => {
    const primary = active[0];
    const vMeta = versions.find((v) => v.versionId === primary);
    const verseItems = sortedVerses.map((vNo) => ({
      verseNo: vNo,
      text: byVerse.get(vNo)[primary] || '',
    }));
    const langMap = { ko: 'ko-KR', en: 'en-US', es: 'es-US', ja: 'ja-JP', he: 'he-IL' };
    const ttsLang = langMap[vMeta?.language] || 'ko-KR';
    const todayDay = state.planMap.get(state.daySeq);
    const todayEnd = computeTodayEndChapter(state.daySeq);
    const nextTarget = computeNextChapterTarget(book, chapter);

    // Preload next book data while speaking so auto-advance has zero network delay on iOS Safari.
    if (nextTarget && nextTarget.bookNo !== book.bookNo) {
      active.forEach((vid) => fetchBook(vid, nextTarget.bookNo).catch(() => {}));
    }

    speakVersesSequentially(
      verseItems,
      ttsLang,
      () => {
        if (todayDay && todayEnd && book.bookNo === todayEnd.bookNo && chapter === todayEnd.chapter) {
          promptTtsReadingComplete(todayDay);
          return false;
        }
        if (state.user.ttsAutoNext !== false && nextTarget && state.tab === 2) {
          state.user.readerBookNo = nextTarget.bookNo;
          state.user.readerChapter = nextTarget.chapter;
          resetReaderScroll(nextTarget.bookNo, nextTarget.chapter);
          saveUserState();
          scrollToTop();
          // Keep audio session alive and auto-start next chapter TTS.
          renderBibleReader(container, { autoStartTts: true });
          return true;
        }
        return false;
      },
      { continueSession, skipRender: continueSession },
    );
  };

  document.getElementById('btn-tts-ch').onclick = () => {
    if (state.speaking) {
      stopSpeech();
      updateMiniTtsBar();
      return;
    }
    startChapterTts(false);
  };

  const versesBox = document.getElementById('verses-box');
  if (!versesBox) return;
  if (sortedVerses.length === 0) {
    versesBox.innerHTML = '<div class="card">선택하신 역본에 해당 장 본문이 없습니다. (예: 히브리어 WLC는 구약만 포함)</div>';
    return;
  }

  versesBox.innerHTML = sortedVerses
    .map((vNo) => {
      const verseCode = book.bookNo * 1000000 + chapter * 1000 + vNo;
      const hl = state.user.highlights[String(verseCode)];
      let bgStyle = '';
      if (hl && hl.color) {
        const pal = HIGHLIGHT_COLORS.find((c) => c.hex === hl.color);
        bgStyle = `style="background:${isDark ? pal?.darkHex || hl.color : hl.color}"`;
      }
      const textsHtml = active
        .map((vid) => {
          const text = byVerse.get(vNo)[vid];
          if (!text) return '';
          const vMeta = versions.find((v) => v.versionId === vid);
          return `<p class="verse-text ${vMeta?.isRtl ? 'rtl' : ''}" style="font-size:${state.user.bodyFontSize}px">${esc(text)}</p>`;
        })
        .join('');
      const noteHtml = hl && hl.note ? `<div class="muted" style="font-weight:600">📝 ${esc(hl.note)}</div>` : '';
      const memoRefs = hl && hl.note ? parseBibleRefs(hl.note, books) : [];
      const memoRefsHtml = memoRefs.length
        ? `<div class="memo-ref-links">${memoRefs
            .map(
              (r) =>
                `<button type="button" class="memo-ref-chip" data-ref-book="${r.bookNo}" data-ref-ch="${r.chapter}" data-ref-v="${r.verse ?? ''}">🔗 ${esc(r.label)}</button>`,
            )
            .join('')}</div>`
        : '';
      return `
        <div class="verse-card" ${bgStyle} data-vcode="${verseCode}" data-vno="${vNo}">
          <div class="verse-no">${chapter}:${vNo}</div>
          ${textsHtml}
          ${noteHtml}
          ${memoRefsHtml}
        </div>`;
    })
    .join('');

  versesBox.querySelectorAll('.memo-ref-chip').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const bNo = Number(chip.dataset.refBook);
      const ch = Number(chip.dataset.refCh);
      const vNo = chip.dataset.refV ? Number(chip.dataset.refV) : null;
      jumpToReader(bNo, ch, vNo);
    });
  });

  versesBox.querySelectorAll('[data-vcode]').forEach((card) => {
    card.addEventListener('click', () => {
      const verseCode = Number(card.dataset.vcode);
      const vNo = Number(card.dataset.vno);
      const primary = active[0];
      const text = byVerse.get(vNo)[primary] || Object.values(byVerse.get(vNo))[0] || '';
      openVerseSheet(book, chapter, vNo, verseCode, text);
    });
  });

  if (opts.autoStartTts && state.tab === 2) {
    startChapterTts(true);
  } else if (state.pendingTargetVerse != null) {
    const targetV = state.pendingTargetVerse;
    state.pendingTargetVerse = null;
    requestAnimationFrame(() => {
      const targetCard = versesBox.querySelector(`.verse-card[data-vno="${targetV}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetCard.style.outline = '2px solid var(--primary)';
        setTimeout(() => {
          targetCard.style.outline = '';
        }, 1800);
      }
    });
  } else {
    const curKey = `${book.bookNo}:${chapter}`;
    if (state.user.readerScrollKey === curKey && Number(state.user.readerScrollY) > 0) {
      const targetY = Number(state.user.readerScrollY);
      requestAnimationFrame(() => window.scrollTo(0, targetY));
    }
  }
}

function moveChapter(delta, books) {
  let bno = state.user.readerBookNo;
  let ch = state.user.readerChapter + delta;
  const curr = books.find((b) => b.bookNo === bno) || books[0];
  if (ch < 1) {
    if (bno > 1) {
      bno--;
      const prev = books.find((b) => b.bookNo === bno);
      ch = prev.chapterCount;
    } else {
      ch = 1;
    }
  } else if (ch > curr.chapterCount) {
    if (bno < 66) {
      bno++;
      ch = 1;
    } else {
      ch = curr.chapterCount;
    }
  }
  state.user.readerBookNo = bno;
  state.user.readerChapter = ch;
  resetReaderScroll(bno, ch);
  saveUserState();
  scrollToTop();
  render();
}

function showBookPicker(books, currentBook) {
  let selectedBook = currentBook;
  let selectedTestament = currentBook.testament === 'NT' ? 'NT' : 'OT';
  const renderPicker = () => {
    const ot = books.filter((b) => b.testament === 'OT');
    const nt = books.filter((b) => b.testament === 'NT');
    const shownBooks = selectedTestament === 'NT' ? nt : ot;
    const chBtns = Array.from({ length: selectedBook.chapterCount }, (_, i) => i + 1)
      .map((c) => `<button class="chip ${c === state.user.readerChapter && selectedBook.bookNo === currentBook.bookNo ? 'selected' : ''}" data-pch="${c}">${c}</button>`)
      .join('');
    openModal(`
      <div class="row-wrap" style="margin-bottom:10px">
        <span class="muted">${tr('부록:', 'Creeds:', 'Credos:', '信条:')}</span>
        ${getConfessions().map((c, i) => `<button class="chip" data-pconf="${i}">${esc(c.key)}</button>`).join('')}
      </div>
      <div class="card-title">${tr(`성경 권 선택 (${bookName(selectedBook)})`, `Select Book (${bookName(selectedBook)})`, `Libro (${bookName(selectedBook)})`, `巻を選択 (${bookName(selectedBook)})`)}</div>
      <div class="testament-tabs">
        <button type="button" class="chip ${selectedTestament === 'OT' ? 'selected' : ''}" data-pt="OT" style="text-align:center">${tr(`구약 (${ot.length})`, `Old Testament (${ot.length})`, `Antiguo Testamento (${ot.length})`, `旧約聖書 (${ot.length})`)}</button>
        <button type="button" class="chip ${selectedTestament === 'NT' ? 'selected' : ''}" data-pt="NT" style="text-align:center">${tr(`신약 (${nt.length})`, `New Testament (${nt.length})`, `Nuevo Testamento (${nt.length})`, `新約聖書 (${nt.length})`)}</button>
      </div>
      <div class="row-wrap" style="margin-bottom:12px">
        ${shownBooks.map((b) => `<button class="chip ${b.bookNo === selectedBook.bookNo ? 'selected' : ''}" data-pbno="${b.bookNo}">${esc(bookName(b))}</button>`).join('')}
      </div>
      <div class="card-title">${tr(`${bookName(selectedBook)} 장 선택`, `${bookName(selectedBook)} Chapters`, `Capítulos (${bookName(selectedBook)})`, `${bookName(selectedBook)} 章を選択`)}</div>
      <div class="row-wrap">${chBtns}</div>
    `);
    document.querySelectorAll('[data-pconf]').forEach((b) => {
      b.onclick = () => showConfessionSheet(Number(b.dataset.pconf));
    });
    document.querySelectorAll('[data-pt]').forEach((b) => {
      b.onclick = () => {
        selectedTestament = b.dataset.pt;
        const list = selectedTestament === 'NT' ? nt : ot;
        if (selectedBook.testament !== selectedTestament && list.length) {
          selectedBook = list[0];
        }
        renderPicker();
      };
    });
    document.querySelectorAll('[data-pbno]').forEach((b) => {
      b.onclick = () => {
        selectedBook = books.find((x) => x.bookNo === Number(b.dataset.pbno));
        renderPicker();
      };
    });
    document.querySelectorAll('[data-pch]').forEach((b) => {
      b.onclick = () => {
        const ch = Number(b.dataset.pch);
        closeModal();
        jumpToReader(selectedBook.bookNo, ch);
      };
    });
  };
  renderPicker();
}

async function openVerseSheet(book, chapter, vNo, verseCode, text) {
  const existing = state.user.highlights[String(verseCode)] || { color: null, note: '' };
  let pickedColor = existing.color;
  const xrefsMap = await fetchXrefs(book.bookNo);
  const targets = xrefsMap[String(verseCode)] || [];

  const colorDots = HIGHLIGHT_COLORS.map(
    (c) => `<button class="hl-dot ${pickedColor === c.hex ? 'active' : ''}" style="background:${c.hex}" data-hl="${c.hex}" title="${isEnglish() ? c.labelEn : c.label}"></button>`,
  ).join('');

  const xrefHtml = targets.length
    ? targets
        .map((tCode) => {
          const p = parseVerseCode(tCode);
          const tb = state.meta.books.find((b) => b.bookNo === p.bookNo);
          return `<button class="chip" data-jump="${tCode}">${esc(bookName(tb) || p.bookNo)} ${p.chapter}:${p.verse}</button>`;
        })
        .join('')
    : `<span class="muted">${tr('연결된 관주 구절이 없습니다.', 'No cross-references found for this verse.')}</span>`;

  openModal(`
    <h2 class="card-title">${esc(bookName(book))} ${chapter}:${vNo}</h2>
    <p style="margin-top:0">${esc(text)}</p>
    <div style="font-weight:700;font-size:0.85rem">${tr('형광펜 색상', 'Highlight Color')}</div>
    <div class="hl-colors">
      ${colorDots}
      <button class="btn btn-sm" id="btn-hl-clear">${tr('지우기', 'Clear')}</button>
    </div>
    <input type="text" id="inp-hl-note" value="${esc(existing.note)}" placeholder="${tr('구절 한줄 메모...', 'Add a quick note...')}" />
    <div class="row-between" style="margin-top:10px">
      <div class="row-wrap">
        <button class="btn btn-sm" id="btn-share-verse">${tr('말씀 공유', 'Share Verse')}</button>
        <button class="btn btn-sm" id="btn-card-verse">🖼️ ${tr('말씀 카드', 'Verse Card', 'Tarjeta')}</button>
      </div>
      <button class="btn btn-primary btn-sm" id="btn-save-hl">${tr('저장', 'Save')}</button>
    </div>
    <div class="divider"></div>
    <div class="card-title">${isEnglish() ? `🔗 Cross-References (${targets.length})` : `🔗 관련 관주 말씀 (${targets.length}건)`}</div>
    <div class="row-wrap">${xrefHtml}</div>
  `);

  document.querySelectorAll('[data-hl]').forEach((dot) => {
    dot.onclick = () => {
      pickedColor = dot.dataset.hl;
      document.querySelectorAll('[data-hl]').forEach((d) => d.classList.toggle('active', d.dataset.hl === pickedColor));
    };
  });

  document.getElementById('btn-hl-clear').onclick = () => {
    delete state.user.highlights[String(verseCode)];
    saveUserState();
    closeModal();
    render();
  };

  document.getElementById('btn-save-hl').onclick = () => {
    const note = document.getElementById('inp-hl-note').value.trim();
    if (!pickedColor && !note) {
      delete state.user.highlights[String(verseCode)];
    } else {
      state.user.highlights[String(verseCode)] = {
        color: pickedColor || '#FEF08A',
        note,
        bookNo: book.bookNo,
        chapter,
        verse: vNo,
        text,
      };
    }
    saveUserState();
    closeModal();
    showToast(tr('형광펜 및 메모가 저장되었습니다.', 'Highlight and note saved.'));
    render();
  };

  document.getElementById('btn-share-verse').onclick = () => {
    const shareMsg = `${text}\n- ${bookName(book)} ${chapter}:${vNo} (${tr('나도성경일독', 'me2Bible')})\nhttps://kairos67.github.io/`;
    if (navigator.share) {
      navigator.share({ text: shareMsg }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareMsg);
      showToast(tr('구절이 클립보드에 복사되었습니다.', 'Verse copied to clipboard.'));
    }
  };

  document.getElementById('btn-card-verse').onclick = () => {
    showShareCardModal({
      title: `${bookName(book)} ${chapter}:${vNo}`,
      bodyText: text,
      subtitle: tr('나도성경일독 · 오늘의 말씀', 'me2Bible · Daily Verse', 'me2Bible · Versículo'),
    });
  };

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.onclick = () => {
      const p = parseVerseCode(Number(btn.dataset.jump));
      closeModal();
      jumpToReader(p.bookNo, p.chapter, p.verse);
    };
  });
}

function renderLibrary(container) {
  const segs = [
    ['notes', tr('묵상노트', 'Notes', 'Notas', '黙想ノート')],
    ['highlights', tr('형광펜', 'Highlights', 'Resaltado', 'ハイライト')],
    ['confession', tr('신앙고백', 'Creeds', 'Credos', '信仰告白')],
    ['settings', tr('설정', 'Settings', 'Ajustes', '設定')],
  ];
  const segHtml = `<div class="seg-group">${segs
    .map(([k, label]) => `<button class="seg-btn ${state.libSeg === k ? 'active' : ''}" data-lseg="${k}">${label}</button>`)
    .join('')}</div>`;

  let bodyHtml = '';
  if (state.libSeg === 'notes') {
    const roundNo = state.user.currentRound;
    const prefix = `${roundNo}:`;
    const entries = Object.entries(state.user.progress)
      .filter(([k, v]) => k.startsWith(prefix) && (v.done || v.ans1 || v.ans2 || v.ans3 || v.ans4 || v.memo))
      .map(([k, v]) => ({ seq: Number(k.slice(prefix.length)), ...v }))
      .sort((a, b) => a.seq - b.seq);

    bodyHtml = `
      <button class="btn btn-primary btn-full no-print" id="btn-print-pdf" style="margin-bottom:12px">${isEnglish() ? `🖨️ Export Round ${roundNo} Journal (PDF)` : `🖨️ 제${roundNo}독 묵상록 PDF 저장 / 인쇄`}</button>
      ${
        entries.length === 0
          ? `<div class="card muted" style="text-align:center;padding:24px">${tr('투데이 탭에서 묵상 질문이나 완료 스탬프를 기록하면 이곳에 모입니다.', 'Your reflections and completed days from Today will appear here.')}</div>`
          : entries
              .map((e) => {
                const d = state.planMap.get(e.seq);
                if (!d) return '';
                return `
                <div class="card" data-go-seq="${d.daySeq}" style="cursor:pointer">
                  <div class="row-between">
                    <strong>[${isEnglish() ? `Wk ${d.weekNo} ${weekdayShort(d.weekdayNo)}` : `${d.weekNo}주 ${esc(d.weekdayLabel)}`}] ${esc(dayTitle(d))}</strong>
                    <span>${e.done ? '✅' : '📝'}</span>
                  </div>
                  ${e.ans1 ? `<div class="muted">Q1. ${esc(e.ans1)}</div>` : ''}
                  ${e.ans2 ? `<div class="muted">Q2. ${esc(e.ans2)}</div>` : ''}
                  ${e.ans3 ? `<div class="muted">Q3. ${esc(e.ans3)}</div>` : ''}
                  ${e.ans4 ? `<div class="muted">Q4. ${esc(e.ans4)}</div>` : ''}
                  ${e.memo ? `<div class="muted">📝 ${esc(e.memo)}</div>` : ''}
                </div>`;
              })
              .join('')
      }`;
  } else if (state.libSeg === 'highlights') {
    const items = Object.entries(state.user.highlights).sort((a, b) => Number(a[0]) - Number(b[0]));
    bodyHtml =
      items.length === 0
        ? `<div class="card muted" style="text-align:center;padding:24px">${tr('성경본문 탭에서 구절을 터치해 색상 형광펜과 메모를 저장해 보세요.', 'Tap any verse in the Bible Reader to save highlights and notes.')}</div>`
        : items
            .map(([code, hl]) => {
              const b = state.meta.books.find((x) => x.bookNo === hl.bookNo);
              return `
              <div class="card" data-hl-jump="${code}" style="cursor:pointer">
                <div class="row-between">
                  <strong>${esc(bookName(b) || hl.bookNo)} ${hl.chapter}:${hl.verse}</strong>
                  <span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${hl.color}"></span>
                </div>
                ${hl.text ? `<div class="muted">${esc(hl.text)}</div>` : ''}
                ${hl.note ? `<div style="font-weight:600;margin-top:4px">📝 ${esc(hl.note)}</div>` : ''}
              </div>`;
            })
            .join('');
  } else if (state.libSeg === 'confession') {
    const list = getConfessions();
    const item = list[state.confessionIdx];
    bodyHtml = `
      <div class="seg-group">
        ${list.map((c, i) => `<button class="seg-btn ${i === state.confessionIdx ? 'active' : ''}" data-icidx="${i}">${esc(c.key)}</button>`).join('')}
      </div>
      <div class="card">
        <h2 class="card-title">${esc(item.title)}</h2>
        <p class="muted" style="margin-top:-4px">${esc(item.ref)}</p>
        <div class="divider"></div>
        <div style="white-space:pre-line;line-height:1.78;font-size:0.95rem">${esc(item.body)}</div>
      </div>`;
  } else {
    const curLang = state.user.lang || 'auto';
    const curGender = state.user.ttsGender || 'auto';
    const curRate = getTtsRate();
    const curRateLabel = `${curRate.toFixed(2).replace(/\.00$/, '.0').replace(/0$/, '')}x`;
    const curAutoNext = state.user.ttsAutoNext !== false;
    const curBgPlay = !!state.user.ttsBackgroundPlay;
    const settingsTtsLang = getLang() === 'ja' ? 'ja-JP' : getLang() === 'es' ? 'es-US' : getLang() === 'en' ? 'en-US' : 'ko-KR';
    const installedVoices = getVoicesForLang(settingsTtsLang);
    const hasMaleVoice = installedVoices.some((v) => isLikelyMaleVoice(v));
    const curVoiceName = state.user.ttsVoiceName || '';
    const voiceOptionsHtml = [
      `<option value="">${tr('자동 선택 (성별 기준)', 'Auto (by gender preference)', 'Automático', '自動選択')}</option>`,
      ...installedVoices.map(
        (v) => `<option value="${esc(v.name)}" ${curVoiceName === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`,
      ),
    ].join('');
    const iosMaleHint =
      curGender === 'male' && !curVoiceName && !hasMaleVoice
        ? `<p class="muted" style="margin:6px 0 0;font-size:0.78rem;color:var(--primary)">${tr(
            '💡 현재 기기에 설치된 남성 음성이 없어 차분한 저음 톤으로 자동 보정됩니다. 아이폰에 남성 음성을 추가하려면 [설정 → 손쉬운 사용 → 음성 콘텐츠 → 음성 → 한국어]에서 남성 음성(민수 등)을 내려받으세요.',
            '💡 No male voice detected on this device; using a deeper pitch automatically. On iPhone, download additional voices under Settings → Accessibility → Spoken Content → Voices.',
            '💡 No se detectó voz masculina en este dispositivo; se ajusta automáticamente el tono. En iPhone puedes descargar más voces en Ajustes → Accesibilidad → Contenido leído → Voces.',
            '💡 端末に男性音声が見つからないため低音トーンで自動補正します。iPhoneは[設定 → アクセシビリティ → 読み上げコンテンツ → 声]から追加できます。',
          )}</p>`
        : '';
    bodyHtml = `
      <div class="card">
        <div class="card-title">${tr('앱 언어 / Language / 日本語', 'Language / 言語 / 언어', 'Idioma / 言語 / 언어', '言語 / Language')}</div>
        <div class="seg-group">
          <button class="seg-btn ${curLang === 'auto' ? 'active' : ''}" data-lang-pick="auto">Auto</button>
          <button class="seg-btn ${curLang === 'ko' ? 'active' : ''}" data-lang-pick="ko">한국어</button>
          <button class="seg-btn ${curLang === 'en' ? 'active' : ''}" data-lang-pick="en">English</button>
          <button class="seg-btn ${curLang === 'es' ? 'active' : ''}" data-lang-pick="es">Español</button>
          <button class="seg-btn ${curLang === 'ja' ? 'active' : ''}" data-lang-pick="ja">日本語</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title">${tr('성경 음성 듣기 (TTS)', 'Audio Voice (TTS)', 'Voz de Lectura (TTS)', '聖書音声朗読 (TTS)')}</div>
        <div class="seg-group">
          <button class="seg-btn ${curGender === 'auto' ? 'active' : ''}" data-gender-pick="auto">${tr('자동', 'Auto', 'Auto', '自動')}</button>
          <button class="seg-btn ${curGender === 'male' ? 'active' : ''}" data-gender-pick="male">${tr('남성 우선', 'Male', 'Voz Masculina', '男性優先')}</button>
          <button class="seg-btn ${curGender === 'female' ? 'active' : ''}" data-gender-pick="female">${tr('여성 우선', 'Female', 'Voz Femenina', '女性優先')}</button>
        </div>
        <label class="q-label" style="margin-top:10px">${tr('기기 설치 목소리 직접 선택', 'Select Device Voice', 'Seleccionar Voz del Dispositivo', '端末の音声を直接選択')} (${installedVoices.length})</label>
        <select id="sel-tts-voice" style="width:100%">${voiceOptionsHtml}</select>
        ${iosMaleHint}
        <label class="q-label" style="margin-top:10px">${tr('낭독 속도', 'Reading Speed', 'Velocidad de lectura', '朗読速度')} (<span id="lbl-tts-rate">${curRateLabel}</span>)</label>
        <input type="range" id="rng-tts-rate" min="0.6" max="1.6" step="0.05" value="${curRate}" style="width:100%" />
        <div class="row-between" style="margin-top:10px">
          <span style="font-size:0.86rem;font-weight:600">${tr('⏭ 장 끝나면 다음 장 자동 이어 듣기', '⏭ Auto-advance to next chapter', '⏭ Avanzar automáticamente de capítulo', '⏭ 次の章へ自動で続けて朗読')}</span>
          <button class="btn btn-sm ${curAutoNext ? 'btn-primary' : ''}" id="btn-setting-autonext">${curAutoNext ? 'ON' : 'OFF'}</button>
        </div>
        <div class="row-between" style="margin-top:10px">
          <span style="font-size:0.86rem;font-weight:600">${tr('🌙 밤샘·화면 꺼짐 방지 계속 듣기', '🌙 Keep screen awake for night listening', '🌙 Mantener pantalla activa de noche', '🌙 夜間・画面消灯防止で連続朗読')}</span>
          <button class="btn btn-sm ${curBgPlay ? 'btn-primary' : ''}" id="btn-setting-bgplay">${curBgPlay ? 'ON' : 'OFF'}</button>
        </div>
        <p class="muted" style="margin:6px 0 0;font-size:0.77rem">${tr(
          '💡 아이폰 측면 무음 스위치가 켜져 있으면 Safari 음성이 안 나올 수 있습니다. 밤에 들으실 때는 [ON] + [다크 테마] + 화면 밝기 최저로 두시면 화면 잠김 없이 이어서 들을 수 있습니다.',
          '💡 Keep iPhone silent switch OFF for Safari TTS. Turn this ON with Dark theme & low brightness for uninterrupted night listening.',
          '💡 Desactiva el modo silencio lateral en iPhone para escuchar TTS en Safari.',
          '💡 iPhone側面の消音スイッチがONだと音声が出ない場合があります。夜間は[ON]＋[ダーク]＋明るさ最小がおすすめです。',
        )}</p>
        <div class="row-between" style="margin-top:10px">
          <span style="font-size:0.86rem;font-weight:600">${tr('🎹 낭독 시 잔잔한 피아노 배경음악', '🎹 Calm Piano BGM during TTS', '🎹 Música de piano al escuchar', '🎹 朗読時のピアノBGM')}</span>
          <button class="btn btn-sm ${state.user.ttsBgmEnabled ? 'btn-primary' : ''}" id="btn-setting-bgm">${state.user.ttsBgmEnabled ? 'ON' : 'OFF'}</button>
        </div>
        <div style="margin-top:10px">
          <button class="btn btn-sm btn-full" id="btn-preview-tts">${state.speaking ? tr('⏹ 미리듣기 중지', '⏹ Stop Preview', '⏹ Detener', '⏹ 試聴停止') : tr('🔊 선택한 목소리·속도 미리듣기', '🔊 Preview Voice & Speed', '🔊 Probar voz y velocidad', '🔊 音声と速度を試聴')}</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title">${tr('화면 테마 및 글꼴 크기', 'Theme & Font Size', 'Tema y Fuente', 'テーマ・文字サイズ')}</div>
        <div class="seg-group">
          <button class="seg-btn ${state.user.theme === 'light' ? 'active' : ''}" data-theme-pick="light">${tr('라이트', 'Light', 'Claro', 'ライト')}</button>
          <button class="seg-btn ${state.user.theme === 'papyrus' ? 'active' : ''}" data-theme-pick="papyrus">${tr('파피루스', 'Papyrus', 'Papiro', 'パピルス')}</button>
          <button class="seg-btn ${state.user.theme === 'dark' ? 'active' : ''}" data-theme-pick="dark">${tr('다크', 'Dark', 'Oscuro', 'ダーク')}</button>
        </div>
        <label class="q-label">${tr('본문 글꼴', 'Bible Font', 'Fuente Biblia', '本文サイズ')} (${state.user.bodyFontSize}pt)</label>
        <input type="range" id="rng-body" min="13" max="24" value="${state.user.bodyFontSize}" style="width:100%" />
        <label class="q-label">${tr('개관 글꼴', 'Overview Font', 'Fuente Panorama', '概観サイズ')} (${state.user.overviewFontSize}pt)</label>
        <input type="range" id="rng-over" min="12" max="22" value="${state.user.overviewFontSize}" style="width:100%" />
      </div>

      <div class="card">
        <div class="card-title">${tr('진도 백업 및 초기화', 'Backup & Reset', 'Copia y Reinicio', 'バックアップ・リセット')}</div>
        <div class="row-wrap">
          <button class="btn btn-sm" id="btn-export-json">${tr('💾 백업 내보내기(JSON)', '💾 Export Backup', '💾 Exportar', '💾 エクスポート')}</button>
          <button class="btn btn-sm" id="btn-import-json">${tr('📂 백업 불러오기', '📂 Import Backup', '📂 Importar', '📂 インポート')}</button>
          <button class="btn btn-sm" id="btn-reset-round" style="color:#c62828">${tr('↺ 현재 회독 초기화', '↺ Reset Round', '↺ Reiniciar', '↺ 進捗リセット')}</button>
        </div>
        <input type="file" id="inp-import-file" accept=".json" style="display:none" />
      </div>

      <div class="card card-accent">
        <div class="card-title">${tr('🍎 아이폰(iOS) 홈 화면에 앱으로 설치하기', '🍎 Install on iPhone (iOS) Home Screen')}</div>
        <p class="muted" style="margin:0">
          ${tr(
            'Safari 하단 <strong>공유(↑)</strong> 버튼 → <strong>[홈 화면에 추가]</strong>를 누르면 바탕화면에 앱 아이콘이 생성되어 주소창 없이 실행됩니다.',
            'Tap Safari <strong>Share (↑)</strong> → <strong>Add to Home Screen</strong> to install as a full-screen app.',
          )}
        </p>
      </div>

      <div class="card">
        <div class="card-title">${tr('앱 정보 및 저작권', 'App Info & Copyright', 'Información y Derechos', 'アプリ情報・著作権')}</div>
        <p style="margin:4px 0"><strong>${tr('나도성경일독 (me2Bible)', 'me2Bible', 'me2Bible', 'me2Bible')} Web/PWA v2.7.1</strong></p>
        <p class="muted" style="margin:4px 0">© 2026 Kairos J. (Kairosys). All rights reserved.</p>
        <p class="muted" style="margin:4px 0">${tr('그림 사용 설명서:', 'Visual User Guide:', 'Guía Visual:', '使い方ガイド:')} <a href="../guide.html?lang=${getLang()}" target="_blank" rel="noopener noreferrer">${tr('1~12편 그림 매뉴얼 열기', 'Open Visual Guide', 'Abrir Guía Visual', '画像付きガイドを開く')}</a></p>
        <p class="muted" style="margin:4px 0">${tr('업데이트 내역:', "What's New:", 'Novedades:', '更新履歴:')} <a href="../changelog.html">${tr('버전별 히스토리 보기', 'View Release History', 'Ver Historial', 'バージョン履歴を見る')}</a></p>
        <p class="muted" style="margin:4px 0">${tr('개발자 블로그:', 'Developer Blog:', 'Blog:', '開発者ブログ:')} <a href="https://blog.naver.com/kairosys/224500129600" target="_blank" rel="noopener noreferrer">blog.naver.com/kairosys</a></p>
      </div>`;
  }

  container.innerHTML = segHtml + bodyHtml;

  container.querySelectorAll('[data-lang-pick]').forEach((btn) => {
    btn.onclick = () => {
      state.user.lang = btn.dataset.langPick;
      if (!state.user.hasCustomVersions) {
        const l = getLang();
        state.user.activeVersions = l === 'ja' ? ['jpn_kougo'] : l === 'es' ? ['rv1909'] : l === 'en' ? ['web'] : ['krv'];
      }
      saveUserState();
      render();
    };
  });

  container.querySelectorAll('[data-gender-pick]').forEach((btn) => {
    btn.onclick = () => {
      state.user.ttsGender = btn.dataset.genderPick;
      state.user.ttsVoiceName = '';
      saveUserState();
      render();
    };
  });

  document.getElementById('sel-tts-voice')?.addEventListener('change', (e) => {
    state.user.ttsVoiceName = e.target.value || '';
    saveUserState();
    render();
  });

  document.getElementById('rng-tts-rate')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    state.user.ttsRate = val;
    saveUserState();
    const lbl = document.getElementById('lbl-tts-rate');
    if (lbl) lbl.textContent = `${val.toFixed(2).replace(/\.00$/, '.0').replace(/0$/, '')}x`;
  });

  document.getElementById('btn-setting-autonext')?.addEventListener('click', () => {
    state.user.ttsAutoNext = state.user.ttsAutoNext === false ? true : false;
    saveUserState();
    render();
  });

  document.getElementById('btn-setting-bgplay')?.addEventListener('click', () => {
    state.user.ttsBackgroundPlay = !state.user.ttsBackgroundPlay;
    saveUserState();
    if (state.speaking) {
      if (state.user.ttsBackgroundPlay) requestWakeLock();
      else releaseWakeLock();
    }
    showToast(
      state.user.ttsBackgroundPlay
        ? tr('🌙 밤샘·화면 꺼짐 방지 듣기가 켜졌습니다.', '🌙 Screen-awake night listening enabled.')
        : tr('백그라운드 자동 정지 모드로 전환되었습니다.', 'Auto-pause on screen hide enabled.'),
    );
    render();
  });

  document.getElementById('btn-preview-tts')?.addEventListener('click', () => {
    if (state.speaking) {
      stopSpeech();
      render();
      return;
    }
    const lang = getLang();
    const ttsLang = lang === 'ja' ? 'ja-JP' : lang === 'es' ? 'es-US' : lang === 'en' ? 'en-US' : 'ko-KR';
    const sample = tr(
      '태초에 하나님이 천지를 창조하시니라. 나도성경일독과 함께 매일 말씀을 들어보세요.',
      'In the beginning, God created the heavens and the earth.',
      'En el principio creó Dios los cielos y la tierra.',
      'はじめに神は天と地とを創造された。',
    );
    speakText(sample, ttsLang);
  });

  document.getElementById('btn-setting-bgm')?.addEventListener('click', toggleBgm);

  container.querySelectorAll('[data-lseg]').forEach((btn) => {
    btn.onclick = () => {
      state.libSeg = btn.dataset.lseg;
      render();
    };
  });

  document.getElementById('btn-print-pdf')?.addEventListener('click', () => window.print());

  container.querySelectorAll('[data-go-seq]').forEach((el) => {
    el.onclick = () => {
      state.daySeq = Number(el.dataset.goSeq);
      state.tab = 0;
      render();
    };
  });

  container.querySelectorAll('[data-hl-jump]').forEach((el) => {
    el.onclick = () => {
      const p = parseVerseCode(Number(el.dataset.hlJump));
      state.user.readerBookNo = p.bookNo;
      state.user.readerChapter = p.chapter;
      saveUserState();
      state.tab = 2;
      render();
    };
  });

  container.querySelectorAll('[data-icidx]').forEach((btn) => {
    btn.onclick = () => {
      state.confessionIdx = Number(btn.dataset.icidx);
      render();
    };
  });

  container.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    btn.onclick = () => {
      state.user.theme = btn.dataset.themePick;
      saveUserState();
      applyTheme();
      render();
    };
  });

  document.getElementById('rng-body')?.addEventListener('input', (e) => {
    state.user.bodyFontSize = Number(e.target.value);
    saveUserState();
  });

  document.getElementById('rng-over')?.addEventListener('input', (e) => {
    state.user.overviewFontSize = Number(e.target.value);
    saveUserState();
  });

  document.getElementById('btn-export-json')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.user, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `me2bible_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  });

  document.getElementById('btn-import-json')?.addEventListener('click', () => {
    document.getElementById('inp-import-file').click();
  });

  document.getElementById('inp-import-file')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      state.user = { ...state.user, ...parsed };
      saveUserState();
      applyTheme();
      showToast(tr('백업 데이터를 복원했습니다.', 'Backup restored successfully.', 'Respaldo restaurado.', 'バックアップを復元しました。'));
      render();
    } catch {
      showToast(tr('올바른 백업 JSON 파일이 아닙니다.', 'Invalid backup JSON file.', 'Archivo JSON no válido.', '正しいバックアップJSONファイルではありません。'));
    }
  });

  document.getElementById('btn-reset-round')?.addEventListener('click', () => {
    const roundNo = state.user.currentRound;
    if (!confirm(tr(`제${roundNo}독의 읽음 표시를 초기화할까요?`, `Reset completion progress for Round ${roundNo}?`, `¿Reiniciar el progreso de la Ronda ${roundNo}?`, `第${roundNo}読の完了記録をリセットしますか？`))) return;
    const prefix = `${roundNo}:`;
    for (const k of Object.keys(state.user.progress)) {
      if (k.startsWith(prefix)) {
        state.user.progress[k].done = false;
      }
    }
    saveUserState();
    showToast(tr(`제${roundNo}독 진행률이 초기화되었습니다.`, `Round ${roundNo} progress reset.`, `Progreso reiniciado.`, `第${roundNo}読の進捗をリセットしました。`));
    render();
  });
}

function render() {
  const l = getLang();
  const homeTitle = l === 'ko' ? '나도성경일독' : 'me2Bible';
  document.title = l === 'ko' ? '나도성경일독 (me2Bible)' : 'me2Bible';
  const iosMeta = document.querySelector('meta[name="apple-mobile-web-app-title"]');
  if (iosMeta) iosMeta.setAttribute('content', homeTitle);
  const titles = l === 'ja' ? TAB_TITLES_JA : l === 'es' ? TAB_TITLES_ES : l === 'en' ? TAB_TITLES_EN : TAB_TITLES;
  document.getElementById('app-title').textContent = titles[state.tab];
  const navLabels = l === 'ja' ? NAV_LABELS_JA : l === 'es' ? NAV_LABELS_ES : l === 'en' ? NAV_LABELS_EN : NAV_LABELS_KO;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    const idx = Number(btn.dataset.tab);
    btn.classList.toggle('active', idx === state.tab);
    const lbl = btn.querySelector('.nav-label');
    if (lbl && navLabels[idx]) lbl.textContent = navLabels[idx];
  });
  const container = document.getElementById('main-content');
  if (state.tab === 0) renderToday(container);
  else if (state.tab === 1) renderPlan(container);
  else if (state.tab === 2) renderBibleReader(container);
  else renderLibrary(container);
  updateMiniTtsBar();
}

async function bootstrap() {
  applyTheme();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Refresh settings view once iOS/browser finishes loading SpeechSynthesis voices asynchronously.
  if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      if (state.tab === 3 && state.libSeg === 'settings') render();
    });
  }

  // Immediately stop TTS and Piano BGM when the browser tab/app moves to background,
  // unless the user explicitly enabled background/night listening.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.speaking && !state.user?.ttsBackgroundPlay) {
      stopSpeech();
      render();
    } else if (!document.hidden && state.speaking && state.user?.ttsBackgroundPlay) {
      requestWakeLock();
    }
  });

  document.getElementById('mini-tts-stop')?.addEventListener('click', () => {
    stopSpeech();
    updateMiniTtsBar();
  });
  document.getElementById('mini-tts-rate')?.addEventListener('click', cycleTtsRate);
  document.getElementById('mini-tts-bgm')?.addEventListener('click', () => {
    toggleBgm();
    updateMiniTtsBar();
  });

  // Throttled scroll position persistence for Bible Reader tab.
  let readerScrollTimer = null;
  window.addEventListener('scroll', () => {
    if (state.tab !== 2) return;
    if (!document.querySelector('#verses-box .verse-card')) return;
    if (readerScrollTimer) clearTimeout(readerScrollTimer);
    readerScrollTimer = setTimeout(() => {
      if (state.tab !== 2) return;
      state.user.readerScrollKey = `${state.user.readerBookNo}:${state.user.readerChapter}`;
      state.user.readerScrollY = Math.round(window.scrollY || 0);
      saveUserState();
    }, 250);
  }, { passive: true });

  document.getElementById('modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });

  document.getElementById('btn-help').addEventListener('click', showHelpSheet);
  document.getElementById('btn-share-app').addEventListener('click', () => {
    trackEvent('app_shared', { platform: 'web' });
    const msg =
      '나도성경일독 (me2Bible 2.0) 앱을 추천합니다!\n' +
      '"이와 같이 우리 많은 사람이 그리스도 안에서 한 몸이 되어 서로 지체가 되었느니라" (롬 12:5)\n\n' +
      '📥 다운로드 및 아이폰/웹 안내:\nhttps://kairos67.github.io/';
    if (navigator.share) {
      navigator.share({ title: '나도성경일독 (me2Bible)', text: msg, url: 'https://kairos67.github.io/' }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(msg);
      showToast('추천 링크가 복사되었습니다.');
    }
  });

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = Number(btn.dataset.tab);
      trackEvent('tab_selected', { tab_index: state.tab });
      render();
    });
  });

  // Non-blocking remote notice fetch (never delays offline startup).
  fetch('./data/notice.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && data.enabled) {
        state.notice = data;
        if (state.tab === 0) render();
      }
    })
    .catch(() => {});

  try {
    const [metaRes, planRes] = await Promise.all([fetch('./data/meta.json'), fetch('./data/plan.json')]);
    state.meta = await metaRes.json();
    state.plan = await planRes.json();
    state.plan.forEach((d) => state.planMap.set(d.daySeq, d));
    const scheduled = computeScheduledDaySeq();
    if (scheduled) state.daySeq = scheduled;
    render();
  } catch {
    document.getElementById('main-content').innerHTML =
      '<div class="card">데이터를 불러오지 못했습니다. 새로고침해 주세요.</div>';
  }
}

bootstrap();
