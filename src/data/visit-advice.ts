import type { Locale } from '@/lib/site';
import type { PlaceKind } from './nearby-places';

type Text = Record<Locale, string>;
export const text = (ro: string, en: string, zh: string): Text => ({ ro, en, zh });

interface Advice {
  type: Text;
  time: Text;
  access: Text;
  cost: Text;
  check: Text;
}

const outdoor = text('Alege lumina zilei pentru vizită.', 'Plan your visit in daylight.', '安排在白天到访。');
const publicSpace = text('Accesul în spațiul public este gratuit.', 'Access to the public space is free.', '公共区域免费通行。');
const exterior = text('Privește exteriorul din spațiul public.', 'See the exterior from the public pavement.', '从公共人行道参观外观。');
const ticket = text('Consultă tariful afișat pentru expoziția sau data vizitei.', 'Check the posted admission for your exhibition or date.', '按所选展览或日期查询公示票价。');

const show: Advice = {
  type: text('Sală de spectacole sau evenimente', 'Performance or event venue', '演出或活动场馆'),
  time: text('Durata din program, plus timp pentru acces', 'Listed running time plus time to enter', '按节目时长安排，另留进场时间'),
  access: text('Alege o dată din calendarul organizatorului și verifică ora de acces pe bilet.', 'Choose a date from the organiser’s calendar and check the doors-open time on your ticket.', '先从主办方日历选日期，再看票面注明的入场时刻。'),
  cost: text('Tariful depinde de eveniment, categorie și loc.', 'Prices depend on the event and seat or ticket category.', '票价取决于活动及座位或票种。'),
  check: text('Pentru un spectacol, verifică limba și regulile de acces pentru copii la rezervare.', 'For a performance, check the language and child admission policy when booking.', '看演出时，订票前查清演出语言和儿童入场规则。'),
};

const museum: Advice = {
  type: text('Muzeu sau spațiu expozițional', 'Museum or exhibition space', '博物馆或展览场所'),
  time: text('Rezervă 60–90 de minute ca punct de plecare', 'Allow 60–90 minutes as a starting point', '可先安排60至90分钟'),
  access: text('Verifică programul instituției pentru data aleasă și ora ultimei intrări.', 'Check the institution’s hours and last admission for your date.', '出发前查看到访当天的开放时间及最晚入场时间。'),
  cost: ticket,
  check: text('Întreabă la intrare care săli sunt incluse și unde se pot face fotografii.', 'Ask which galleries are included and where photography is permitted.', '进门时问清门票包含哪些展厅，以及哪些区域允许拍摄。'),
};

const park: Advice = {
  type: text('Parc urban', 'Urban park', '城市公园'),
  time: text('Rezervă 45–90 de minute pentru plimbare', 'Allow 45–90 minutes for a walk', '散步可留45至90分钟'),
  access: outdoor,
  cost: publicSpace,
  check: text('După ploaie, urmărește aleile amenajate și alege o buclă mai scurtă dacă mergi cu copiii.', 'After rain, stick to established paths and choose a shorter loop if visiting with children.', '雨后走已经铺设的小路，带孩子时可以选短一些的环线。'),
};

const facade: Advice = {
  type: text('Clădire de patrimoniu', 'Heritage building', '历史建筑'),
  time: text('10–20 de minute pentru exterior', '10–20 minutes for the exterior', '外观可安排10至20分钟'),
  access: exterior,
  cost: publicSpace,
  check: text('Pentru unghiul larg, folosește trotuarul opus și traversează la trecerea de pietoni.', 'For a wide view, use the opposite pavement and cross at a pedestrian crossing.', '要拍全景，可从人行横道过街，到对面人行道取景。'),
};

export const advice: Record<PlaceKind, Advice> = {
  show,
  museum,
  park,
  facade,
  garden: {
    ...museum,
    type: text('Colecție botanică', 'Botanical collection', '植物专类园'),
    time: text('Rezervă 90–120 de minute pentru alei', 'Allow 90–120 minutes on the paths', '步行可留90至120分钟'),
    check: text('După ce intri, alege o zonă de colecții înainte de a începe turul complet.', 'Once inside, pick a collection area before committing to the full circuit.', '进园后先选一个想看的植物区，再决定是否走完整圈。'),
  },
  street: {
    ...facade,
    type: text('Reper urban', 'Urban landmark', '城市地标'),
    access: outdoor,
    check: text('Pentru o oprire foto, alege un loc care lasă trecerea liberă.', 'For a photo stop, stand where people can pass freely.', '停下来拍照时，给通行的人留出空间。'),
  },
  market: {
    type: text('Piață de produse și comerț', 'Produce and retail market', '农产品与零售市场'),
    time: text('30–60 de minute pentru o oprire', '30–60 minutes for a visit', '可留30至60分钟逛摊位'),
    access: text('Mergi dimineața pentru cumpărături; consultă piața pentru programul zilei.', 'Go in the morning to shop and consult the market for that day’s hours.', '买东西可安排在上午，出发前查看市场当天的营业时间。'),
    cost: text('Plătești produsele alese la fiecare comerciant.', 'Pay each vendor for the items you choose.', '挑好东西后在各自摊位结账。'),
    check: text('Confirmă unitatea de preț înainte de a cumpăra și întreabă comerciantul înainte de a-l fotografia.', 'Check the unit price before buying and ask vendors before photographing them.', '买前确认按件还是按重量计价，拍摄摊主前先征得同意。'),
  },
  memorial: {
    ...facade,
    type: text('Monument comemorativ', 'Memorial monument', '纪念地标'),
    access: outdoor,
    check: text('Lasă loc pentru cei care se opresc să citească inscripțiile ori să depună flori.', 'Leave space for people stopping to read inscriptions or lay flowers.', '给驻足阅读铭文或献花的人留出空间。'),
  },
  church: {
    type: text('Lăcaș de cult', 'Place of worship', '宗教场所'),
    time: text('15–30 de minute pentru o oprire scurtă', '15–30 minutes for a short stop', '短暂停留可留15至30分钟'),
    access: text('Planifică exteriorul pe lumină. Pentru interior, urmează programul lăcașului de cult.', 'See the exterior in daylight. For the interior, follow the place of worship’s schedule.', '白天看外观，入内请按宗教场所的开放安排。'),
    cost: text('Pentru vizite de grup, întreabă comunitatea locală despre acces.', 'For group visits, ask the worship community about access.', '团队到访可提前向教堂询问入内安排。'),
    check: text('În timpul slujbei, păstrează liniștea și întreabă înainte de a fotografia în interior.', 'Keep quiet during services and ask before taking photographs inside.', '礼拜进行时保持安静，室内拍摄前先询问。'),
  },
};

export const siteAdvice: Record<string, Partial<Pick<Advice, 'access' | 'cost'>>> = {
  'national-history-museum': {
    access: text(
      'Marți–duminică, 10:00–18:00 din aprilie până în octombrie și 10:00–17:00 din noiembrie până în martie. Luni închis. Consultă programul pentru sărbători.',
      'Tuesday–Sunday, 10:00–18:00 from April through October and 10:00–17:00 from November through March. Closed Monday. Check the programme for holiday closures.',
      '周二至周日开放。4月至10月 10:00–18:00，11月至次年3月 10:00–17:00。周一闭馆，节假日另查公告。',
    ),
    cost: text(
      'Adulți 50 MDL, studenți și pensionari 20 MDL, elevi 10 MDL. Intrare gratuită în ultima joi a lunii.',
      'Adults 50 MDL, students and pensioners 20 MDL, school pupils 10 MDL. Free on the last Thursday of the month.',
      '成人50摩尔多瓦列伊，大学生及退休人士20列伊，中小学生10列伊。每月最后一个周四免费。',
    ),
  },
  'national-art-museum': {
    access: text(
      'Marți–duminică, 10:00–18:00. Luni închis.',
      'Tuesday–Sunday, 10:00–18:00. Closed Monday.',
      '周二至周日 10:00–18:00，周一闭馆。',
    ),
    cost: text(
      'Adulți 50 MDL, elevi 10 MDL, studenți și pensionari 25 MDL. Intrare gratuită în ultima miercuri a lunii.',
      'Adults 50 MDL, school pupils 10 MDL, students and pensioners 25 MDL. Free on the last Wednesday of the month.',
      '成人50摩尔多瓦列伊，中小学生10列伊，大学生及退休人士25列伊。每月最后一个周三免费。',
    ),
  },
  'ethnography-museum': {
    access: text(
      'Aprilie–octombrie 10:00–18:00, noiembrie–martie 10:00–17:00. Închis lunea și în ultima miercuri a lunii. Ultimul acces cu 30 de minute înainte de închidere.',
      'April–October 10:00–18:00, November–March 10:00–17:00. Closed Mondays and the last Wednesday of the month. Last entry 30 minutes before closing.',
      '4月至10月 10:00–18:00，11月至次年3月 10:00–17:00。周一及每月最后一个周三闭馆，闭馆前30分钟停止入场。',
    ),
  },
  'dendrarium-comparison': {
    access: text('Zilnic 08:00–21:00.', 'Daily 08:00–21:00.', '每天 08:00–21:00。'),
    cost: text(
      'Adulți 10 MDL, elevi și studenți 5 MDL. Tariful de parcare este de 10 MDL pentru un automobil.',
      'Adults 10 MDL, pupils and students 5 MDL. Parking is 10 MDL per car.',
      '成人10摩尔多瓦列伊，中小学生和大学生5列伊。汽车停车费每辆10列伊。',
    ),
  },
};
