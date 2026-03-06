
export interface CuratedData {
  text: string;
  askerName: string;
  sampleAnswer: string;
}

export const fetchCuratedQuestions = async (): Promise<CuratedData[]> => {
  // Return static data directly to avoid Gemini API 429 Rate Limit errors
  return [
    { text: "如果你的梦境可以被录下来，昨晚你拍了什么大片？", askerName: "织梦人", sampleAnswer: "昨晚梦见自己在深海里和发光的巨型水母共舞，周围是沉没的古城，每一滴水都闪烁着记忆的微光。那是一场关于寻找和告别的默剧。" },
    { text: "今天那个瞬间，让你觉得生活突然有了颜色？", askerName: "采风集", sampleAnswer: "路过花店时，看到一位老爷爷买了一束向日葵藏在身后。那一刻，我觉得平淡的空气里突然冒出了橘色的小泡泡。" },
    { text: "如果不考虑薪水，你现在最想去哪个角落失踪？", askerName: "流浪家", sampleAnswer: "想去冰岛的黑沙滩，就在那静静地看极光铺满海面，听冰块碎裂的声音，把自己缩成一颗被世界遗忘的贝壳。" },
    { text: "在这个喧嚣的世界，哪首歌是你的避风港？", askerName: "听风吟", sampleAnswer: "每当疲惫时就会听陈绮贞的《鱼》，那种在水底自由呼吸、不被外界定义的寂静，总能让我重新找回自己的节奏。" },
    { text: "如果能和三年前的自己说一句话，你会说什么？", askerName: "时光邮差", sampleAnswer: "我会抱抱那个在深夜里哭泣的自己，告诉她：‘别怕，那些你以为过不去的坎，最后都变成了你脚下的路，而且风景还不错。’" },
    { text: "在这个城市的某个角落，有没有你专属的秘密基地？", askerName: "城市潜水员", sampleAnswer: "是在老城区的一条死胡同尽头，有一棵长满苔藓的老槐树。坐在那儿，城市的喧嚣仿佛被隔绝在了另一个时空。" }
  ];
};
