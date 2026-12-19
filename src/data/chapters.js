export const chapters = [
  {
    id: 1,
    title: '春天是从窗台开始的',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2 月',
    theme: '开学、绿萝、一盆春天',
    intro:
      '寒假结束，教室的窗台上有一层灰。程野从大连回来了，书包里多了一瓶海玻璃；那盆没人管了一个月的绿萝，叶子黄了三片。二月很短，短到只够发生几件小事；可是二月二十九日，四年才来一次。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '早春的教室窗台，一盆重新绿起来的绿萝放在窗边，窗外玉兰树的枝条上刚冒出花苞',
    color: '#6E8F5E',
    soft: '#EDF4E8'
  },
  {
    id: 2,
    title: '三月，种下去的东西',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '3 月—4 月初',
    theme: '一棵树、一个鸡蛋、一场夜雨',
    intro:
      '三月是往下种的月份：学校的花坛里种下一棵小树，春分那天鸡蛋在桌上站起来，一场春雨下了整夜。三月也是往回看的月份，清明回老家，油菜花开在土路两边，奶奶说，要记住路怎么走。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '三月的小学校园花坛，一棵刚种下的小树苗系着红绳，旁边蹲着几个拿小铲子的孩子',
    color: '#5F7A57',
    soft: '#EDF2E8'
  },
  {
    id: 3,
    title: '四月的手和眼',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '4 月—5 月初',
    theme: '考试、跳绳、一条走不完的路',
    intro:
      '期中考试那天，我把每一道填空都写满了。跳绳比赛只有一分钟，一分钟里绳子打了三次脚。图书角少了一本书，全组人找了三天。远足走到运河的尽头，才知道尽头还有一座桥。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '四月午后的操场，一根跳绳在阳光里甩成一道弧线，几个孩子排着队等在前面',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 4,
    title: '红领巾和粽子',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '5 月—6 月',
    theme: '一条红领巾、一只粽子、一棒掉了的接力',
    intro:
      '五月末，入队的名单贴在教室后墙上，第一批里没有我的名字。六一那天，红领巾还是系到了我的脖子上，结打得歪歪的。端午的粽子有五个角，接力棒在跑道上掉了一次，又被捡了起来。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '六一的礼堂，一群刚入队的孩子举起右手宣誓，胸前的红领巾在灯下红得发亮',
    color: '#B4453C',
    soft: '#FBEAE8'
  },
  {
    id: 5,
    title: '夏天，和二年级说再见',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '6 月—7 月',
    theme: '蝉、计划表和一整年的日记',
    intro:
      '夏至那天，教室里飞进来一只蝉。复习计划表贴在书桌前，模拟考的红叉却比计划先到。期末的铃响过之后，是成绩单、奖状和结业式。我把两个学期的日记摞在一起，发现它们已经比一盒水彩笔还厚。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '初夏傍晚的书桌，两本日记本摞在一起，旁边放着红领巾和一枝带蝉壳的树枝',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
