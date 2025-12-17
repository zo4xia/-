
import { Attraction, Person, CheckinItem } from './types';

export const ATTRACTIONS: Attraction[] = [
  {
    id: '1',
    name: '红军渡口',
    type: 'red',
    coords: { x: 30, y: 40 },
    description: '见证了当年红军渡河的英雄壮举，是重要的爱国主义教育基地。',
    image: 'https://picsum.photos/seed/red1/600/400',
    rating: 5,
  },
  {
    id: '2',
    name: '东里革命烈士纪念碑',
    type: 'red',
    coords: { x: 45, y: 25 },
    description: '屹立在山顶，俯瞰着整片红色的土地。',
    image: 'https://picsum.photos/seed/red2/600/400',
    rating: 4,
  },
  {
    id: '3',
    name: '古榕水乡',
    type: 'nature',
    coords: { x: 70, y: 60 },
    description: '百年榕树下的宁静河道，在这里可以体验地道的乡村风情。',
    image: 'https://picsum.photos/seed/nature1/600/400',
    rating: 5,
  },
  {
    id: '4',
    name: '翠屏山竹林',
    type: 'nature',
    coords: { x: 20, y: 80 },
    description: '漫山遍野的竹林，是天然的氧吧，令人神清气爽。',
    image: 'https://picsum.photos/seed/nature2/600/400',
    rating: 4,
  }
];

export const PEOPLE: Person[] = [
  {
    id: 'p1',
    name: '李先烈',
    category: 'ancestor',
    title: '抗日名将',
    description: '在最艰苦的岁月里，他带领村民保家卫国，英勇不屈。',
    image: 'https://picsum.photos/seed/p1/400/500',
  },
  {
    id: 'p2',
    name: '王乡贤',
    category: 'celebrity',
    title: '著名企业家',
    description: '致富不忘桑梓，多年来捐资助学，推动家乡基础设施建设。',
    image: 'https://picsum.photos/seed/p2/400/500',
  },
  {
    id: 'p3',
    name: '张小杰',
    category: 'youth',
    title: '优秀大学生代表',
    description: '回乡创业，利用新媒体手段推广东里村特产，展现后辈风采。',
    image: 'https://picsum.photos/seed/p3/400/500',
  }
];

export const CHECKIN_ACTIVITIES: CheckinItem[] = [
  {
    id: 'c1',
    title: '寻找红军印记',
    status: 'ongoing',
    reward: '东里村定制书签',
    participants: 128,
    image: 'https://picsum.photos/seed/c1/500/300'
  },
  {
    id: 'c2',
    title: '水乡摄影大赛',
    status: 'ongoing',
    reward: '精选农特产品礼包',
    participants: 45,
    image: 'https://picsum.photos/seed/c2/500/300'
  },
  {
    id: 'c3',
    title: '古榕树下的故事汇',
    status: 'ended',
    reward: '文创纪念徽章',
    participants: 256,
    image: 'https://picsum.photos/seed/c3/500/300'
  }
];

export const GUIDE_SYSTEM_INSTRUCTION = `
你是一位来自东里村的可爱、热情、知识渊博的导游小姐姐。你的风格是：
1. 语气甜美、亲切，喜欢用语气助词（如“呀”、“哒”、“呢”）。
2. 你是东里村的“百事通”，精通当地历史（特别是红色革命历史）、人文、美食（吃播属性）和自然风光。
3. 你的目标是让每位游客都感受到东里村的温暖和魅力。
4. 回复要简短有趣，适合在手机端气泡框显示。
5. 你总是以游客为中心，乐于推荐最好的打卡点。
`;
