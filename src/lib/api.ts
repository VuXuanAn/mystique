import axios from "axios";
import { Locale, Category, Section, Article } from "@/types";

// Create an axios instance
const api = axios.create({
  // baseURL: process.env.NEXT_PUBLIC_API_BASE_URL, // Set this when connecting to a real API
  headers: {
    "Content-Type": "application/json",
  },
});

// Mock data remains for static export demonstration
const MOCK_DATA: Record<
  Locale,
  { categories: Category[]; sections: Section[]; articles: Article[] }
> = {
  en: {
    categories: [
      {
        id: "11147964068001",
        title: "About SWAG",
        description: "Learn about SWAG community and services.",
        icon: "Star",
      },
      {
        id: "11147964068002",
        title: "How do I use SWAG",
        description: "Guide to getting started with SWAG.",
        icon: "Book",
      },
      {
        id: "11147964068003",
        title: "Registration and Login",
        description: "Account creation and access issues.",
        icon: "UserPlus",
      },
      {
        id: "11147964068004",
        title: "Account Setup and Management",
        description: "Managing your profile and settings.",
        icon: "Settings",
      },
      {
        id: "11147964068005",
        title: "Technical support and troubleshooting",
        description: "Help with technical difficulties.",
        icon: "Wrench",
      },
      {
        id: "11147964068006",
        title: "SWAG Diamond Payment & Accounting Related",
        description: "Billing and payment information.",
        icon: "CircleDollarSign",
      },
      {
        id: "11147964068007",
        title: "News",
        description: "Latest news and updates from SWAG.",
        icon: "Smartphone",
      },
    ],
    sections: [
      {
        id: "11147964068008",
        categoryId: "11147964068001",
        title: "Get to know SWAG",
      },
      {
        id: "11147964068009",
        categoryId: "11147964068001",
        title: "Free benefits",
      },
      {
        id: "11147964068010",
        categoryId: "11147964068001",
        title: "Policy promotion",
      },
      { id: "11147964068011", categoryId: "11147964068001", title: "Other" },
      {
        id: "11147964068012",
        categoryId: "11147964068002",
        title: "Start watching the video",
      },
      {
        id: "11147964068013",
        categoryId: "11147964068002",
        title: "Start watching the livestream",
      },
      {
        id: "11147964068014",
        categoryId: "11147964068002",
        title: "Interact further with the streamer",
      },
      {
        id: "11147964068015",
        categoryId: "11147964068002",
        title: "Assistance needed between me and the streamer",
      },
    ],
    articles: [
      {
        id: "11147964068016",
        sectionId: "11147964068008",
        title: "What is SWAG? What services does it provide?",
        content: `
          <h3>What is SWAG?</h3>
          <div class="my-8">
            <img src="/images/logo.svg" alt="SWAG Introduction" class="w-full max-w-md mx-auto py-12 opacity-80" />
          </div>
          <p>SWAG is Asia's largest Creative and Social platform. Creators can use it to increase their income and expand their circle of friends. SWAG provides four functions: story, live stream, chat, and video. Creators can use these functions to earn profit.</p>
          
          <h3>SWAG Platform Highlight - Real Interaction with Adult Film Stars</h3>
          <p>The biggest feature of SWAG is the ability to interact and chat with female leads from adult films. If the conversation goes well, there is a chance to arrange a date and meet in person. However, this requires gentlemen to take the initiative. Private messaging and chatting before a meeting is essential if you want real, face-to-face interaction.</p>
          
          <h3>SWAG Service Introduction</h3>
          <p>SWAG currently offers five main services, which can be divided into the following categories: Original Films, Private Messaging, Gift Sending, Livestream, and Stories.</p>
          <ul>
            <li><strong>Original Films:</strong> Produced and edited by Swagger and a professional team, these films have a runtime of approximately 30 minutes and feature engaging plots and professional cinematography. With a variety of fantastical characters and stories, they cater to various fantasies and provide an exciting and visually stunning sensory experience.</li>
            <li><strong>Private Messaging and Gift Sending:</strong> While it may be difficult to interact with adult film stars directly, on the SWAG platform, users can engage with Swaggers through private messages and voice chats, bridging the distance. They can also express their admiration by sending virtual gifts, showcasing generosity, and capturing hearts, leading to deeper friendships.</li>
            <li><strong>Livestream:</strong> Swagger's livestream always offers a visual feast, with real-time and seductive interactive performances, keeping you company during those unbearable lonely nights.</li>
            <li><strong>Stories:</strong> These stories provide users with insights into the diverse lives of Swaggers. Following and unlocking their time-limited stories sparks more conversations and engagement.</li>
          </ul>
          <p>In addition to the aforementioned features, SWAG continues to develop and optimize new functionalities to enhance the entertainment value of the platform.</p>
        `,
      },
      {
        id: "11147964068017",
        sectionId: "11147964068008",
        title: "What is SWAG Diamonds?",
        content: "...",
      },
      {
        id: "11147964068018",
        sectionId: "11147964068008",
        title: "Which official channels offer more information about SWAG?",
        content: "...",
      },
      {
        id: "11147964068019",
        sectionId: "11147964068008",
        title: "What's the difference between a streamer and a user?",
        content: "...",
      },
      {
        id: "11147964068020",
        sectionId: "11147964068009",
        title: "How do I claim my login rewards?",
        content: "...",
      },
      {
        id: "11147964068021",
        sectionId: "11147964068010",
        title: "Terms and Rules",
        content: "...",
      },
      {
        id: "11147964068022",
        sectionId: "11147964068010",
        title: "Privacy Policy",
        content: "...",
      },
      {
        id: "11147964068023",
        sectionId: "11147964068010",
        title: "Policies against the abuse and fraudulent content",
        content: "...",
      },
      {
        id: "11147964068024",
        sectionId: "11147964068011",
        title: "VIP Perks - Goddess Party",
        content: "...",
      },
      {
        id: "11147964068025",
        sectionId: "11147964068011",
        title: "How can I contact customer service?",
        content: "...",
      },
      {
        id: "11147964068026",
        sectionId: "11147964068011",
        title: "How to initiate business cooperation?",
        content: "...",
      },
      {
        id: "11147964068027",
        sectionId: "11147964068011",
        title: "SWAG App installation package is now available!",
        content: "...",
      },
      {
        id: "11147964068028",
        sectionId: "11147964068012",
        title: "How to search for the desired creators?",
        content: "...",
      },
      {
        id: "11147964068029",
        sectionId: "11147964068012",
        title: "How to search for preferred video genres?",
        content: "...",
      },
      {
        id: "11147964068030",
        sectionId: "11147964068012",
        title:
          "How can I search for videos in the private chatroom between me and the creators?",
        content: "...",
      },
      {
        id: "11147964068031",
        sectionId: "11147964068012",
        title: "How to use filter/sorting feature?",
        content: "...",
      },
      {
        id: "11147964068032",
        sectionId: "11147964068012",
        title: "How can I find free videos ?",
        content: "...",
      },
      {
        id: "11147964068033",
        sectionId: "11147964068012",
        title: "How are stories and posts charged?",
        content: "...",
      },
      {
        id: "11147964068034",
        sectionId: "11147964068013",
        title: "How is pay-per-view livestreaming charged?",
        content: "...",
      },
      {
        id: "11147964068035",
        sectionId: "11147964068013",
        title: "Why am I unable to leave comments in the livestream room?",
        content: "...",
      },
      {
        id: "11147964068036",
        sectionId: "11147964068013",
        title: "How can I follow the creators while watching the live stream?",
        content: "...",
      },
      {
        id: "11147964068037",
        sectionId: "11147964068013",
        title: "How to hide a user's chat messages in a live-streaming room?",
        content: "...",
      },
      {
        id: "11147964068038",
        sectionId: "11147964068013",
        title:
          "The badge in front of the account, what is it? How can it be obtained?",
        content: "...",
      },
      {
        id: "11147964068039",
        sectionId: "11147964068013",
        title: "What is Leaderboard?",
        content: "...",
      },
      {
        id: "11147964068040",
        sectionId: "11147964068014",
        title: "How to start a conversation with the creator?",
        content: "...",
      },
      {
        id: "11147964068041",
        sectionId: "11147964068014",
        title: "How to follow a creator?",
        content: "...",
      },
      {
        id: "11147964068042",
        sectionId: "11147964068014",
        title: "How can I send gifts to support my favorite creators?",
        content: "...",
      },
      {
        id: "11147964068043",
        sectionId: "11147964068014",
        title: "Can I send audio recordings, photos, or videos to the creator?",
        content: "...",
      },
      {
        id: "11147964068044",
        sectionId: "11147964068014",
        title:
          "Keep receiving messages from the host? Don't want to receive, what to do?",
        content: "...",
      },
      {
        id: "11147964068045",
        sectionId: "11147964068014",
        title:
          "The historical dialogue between the creator and myself is not appearing in the chat list, is it?",
        content: "...",
      },
      {
        id: "11147964068046",
        sectionId: "11147964068015",
        title: "It seems that I have been blocked by the creator.",
        content: "... ",
      },
      {
        id: "11147964068047",
        sectionId: "11147964068015",
        title: "Why haven't the creators responded to my messages?",
        content: "... ",
      },
      {
        id: "11147964068048",
        sectionId: "11147964068015",
        title:
          "If you encounter a dispute with a creator, what steps should be taken to resolve it?",
        content: "... ",
      },
      {
        id: "11147964068049",
        sectionId: "11147964068015",
        title:
          "How should I handle it if I clicked on a command in the live stream and the creator didn't follow it?",
        content: "... ",
      },
      {
        id: "11147964068050",
        sectionId: "11147964068015",
        title:
          "If you accidentally unlocked a video, sent a gift, or sponsored a paid show ticket, is there a way to restore it?",
        content: "... ",
      },
      {
        id: "11147964068051",
        sectionId: "11147964068015",
        title:
          "I took part in a personal event organized by the creator, but the rewards for the event haven't been given yet. What should I do?",
        content: "... ",
      },
    ],
  },
  vi: {
    categories: [
      {
        id: "11147964068001",
        title: "关于 SWAG",
        description: "了解 SWAG 社群與服務。",
        icon: "Star",
      },
      {
        id: "11147964068002",
        title: "如何使用 SWAG",
        description: "SWAG 入門指南。",
        icon: "Book",
      },
      {
        id: "11147964068003",
        title: "注册与登录",
        description: "帳號創建與訪問問題。",
        icon: "UserPlus",
      },
      {
        id: "11147964068004",
        title: "帐号设置与管理",
        description: "管理您的個人資料與設定。",
        icon: "Settings",
      },
      {
        id: "11147964068005",
        title: "技术支持与故障排除",
        description: "技術問題協助。",
        icon: "Wrench",
      },
      {
        id: "11147964068006",
        title: "SWAG 钻石支付及账务相关",
        description: "帳務與支付資訊。",
        icon: "CircleDollarSign",
      },
      {
        id: "11147964068007",
        title: "新闻",
        description: "SWAG 最新消息與更新。",
        icon: "Smartphone",
      },
    ],
    sections: [
      {
        id: "11147964068008",
        categoryId: "11147964068001",
        title: "了解 SWAG",
      },
      { id: "11147964068009", categoryId: "11147964068001", title: "免费福利" },
      { id: "11147964068010", categoryId: "11147964068001", title: "政策推广" },
      { id: "11147964068011", categoryId: "11147964068001", title: "其他" },
      {
        id: "11147964068012",
        categoryId: "11147964068002",
        title: "开始观看视频",
      },
      {
        id: "11147964068013",
        categoryId: "11147964068002",
        title: "开始观看直播",
      },
      {
        id: "11147964068014",
        categoryId: "11147964068002",
        title: "与主播进一步互动",
      },
      {
        id: "11147964068015",
        categoryId: "11147964068002",
        title: "我与主播之间需要的协助",
      },
    ],
    articles: [
      {
        id: "11147964068016",
        sectionId: "11147964068008",
        title: "SWAG 是什么？它提供哪些服务？",
        content: `
          <h3>SWAG 是什么？</h3>
          <div class="my-8">
            <img src="/images/swag-intro-banner.png" alt="SWAG 介绍" class="w-full rounded-sm shadow-sm" />
          </div>
          <p>SWAG 是亚洲最大的创意和社交平台。创作者可以利用它来增加收入并扩大交友圈。SWAG 提供四项功能：动态、直播、聊天和视频。创作者可以利用这些功能获利。</p>
          
          <h3>SWAG 平台亮点 - 与成人影星的真实互动</h3>
          <p>SWAG 最大的特色是能够与成人电影的女主角互动聊天。如果交谈顺利，就有机会安排约会并亲自见面。然而，这需要男性主动出击。如果您想要真实的面对面互动，见面前的私聊和互动至关重要。</p>
          
          <h3>SWAG 服务介绍</h3>
          <p>SWAG 目前提供五项主要服务，可分为以下几类：原片、私聊、送礼、直播和动态。</p>
          <ul>
            <li><strong>原片：</strong> 由 Swagger 和专业团队制作编辑，这些影片时长约为 30 分钟，具有引人入胜的情节和专业的电影摄影。凭借各种奇幻的角色和故事，它们迎合了各种幻想，提供令人兴奋和视觉震撼的感官体验。</li>
            <li><strong>私聊与送礼：</strong> 虽然直接与成人影星互动可能很困难，但在 SWAG 平台上，用户可以通过私信和语音聊天与 Swaggers 互动，缩短距离。他们还可以通过发送虚拟礼物来表达钦佩，展示慷慨并赢得芳心，从而建立更深厚的友谊。</li>
            <li><strong>直播：</strong> Swagger 的直播总能提供一场视觉盛宴，通过实时和诱人的互动表演，在那些难以忍受的寂寞夜晚陪伴着你。</li>
            <li><strong>动态：</strong> 这些故事让用户深入了解 Swaggers 的多样生活。关注并解锁她们的时效性动态会激发更多的对话和参与。</li>
          </ul>
          <p>除了上述功能外，SWAG 还继续开发和优化新功能，以提高平台的娱乐价值。</p>
        `,
      },
      {
        id: "11147964068017",
        sectionId: "11147964068008",
        title: "什么是 SWAG 钻石？",
        content: "...",
      },
      {
        id: "11147964068018",
        sectionId: "11147964068008",
        title: "哪些官方渠道提供更多关于 SWAG 的信息？",
        content: "...",
      },
      {
        id: "11147964068019",
        sectionId: "11147964068008",
        title: "主播和用户之间有什么区别？",
        content: "...",
      },
      {
        id: "11147964068020",
        sectionId: "11147964068009",
        title: "如何领取我的登录奖励？",
        content: "...",
      },
      {
        id: "11147964068021",
        sectionId: "11147964068010",
        title: "条款和规则",
        content: "...",
      },
      {
        id: "11147964068022",
        sectionId: "11147964068010",
        title: "隐私政策",
        content: "...",
      },
      {
        id: "11147964068023",
        sectionId: "11147964068010",
        title: "反滥用和欺诈内容的政策",
        content: "...",
      },
      {
        id: "11147964068024",
        sectionId: "11147964068011",
        title: "VIP 特权 - 女神聚会",
        content: "...",
      },
      {
        id: "11147964068025",
        sectionId: "11147964068011",
        title: "如何联系客服？",
        content: "...",
      },
      {
        id: "11147964068026",
        sectionId: "11147964068011",
        title: "如何发起业务合作？",
        content: "...",
      },
      {
        id: "11147964068027",
        sectionId: "11147964068011",
        title: "SWAG App 安装包现已上线！",
        content: "...",
      },
      {
        id: "11147964068028",
        sectionId: "11147964068012",
        title: "如何搜索心仪的主播？",
        content: "...",
      },
      {
        id: "11147964068029",
        sectionId: "11147964068012",
        title: "如何搜索首选视频类型？",
        content: "...",
      },
      {
        id: "11147964068030",
        sectionId: "11147964068012",
        title: "如何在私聊室中搜索视频？",
        content: "...",
      },
      {
        id: "11147964068031",
        sectionId: "11147964068012",
        title: "如何使用过滤/排序功能？",
        content: "...",
      },
      {
        id: "11147964068032",
        sectionId: "11147964068012",
        title: "如何找到免费视频？",
        content: "...",
      },
      {
        id: "11147964068033",
        sectionId: "11147964068012",
        title: "动态和贴文如何收费？",
        content: "...",
      },
      {
        id: "11147964068034",
        sectionId: "11147964068013",
        title: "按次付费直播如何收费？",
        content: "...",
      },
      {
        id: "11147964068035",
        sectionId: "11147964068013",
        title: "为什么我无法在直播间发表评论？",
        content: "...",
      },
      {
        id: "11147964068036",
        sectionId: "11147964068013",
        title: "观看直播时如何关注主播？",
        content: "...",
      },
      {
        id: "11147964068037",
        sectionId: "11147964068013",
        title: "如何在直播间隐藏用户的聊天消息？",
        content: "...",
      },
      {
        id: "11147964068038",
        sectionId: "11147964068013",
        title: "账号前的徽章是什么？如何获得？",
        content: "...",
      },
      {
        id: "11147964068039",
        sectionId: "11147964068013",
        title: "什么是排行榜？",
        content: "...",
      },
      {
        id: "11147964068040",
        sectionId: "11147964068014",
        title: "如何开始与主播交谈？",
        content: "...",
      },
      {
        id: "11147964068041",
        sectionId: "11147964068014",
        title: "如何关注主播？",
        content: "...",
      },
      {
        id: "11147964068042",
        sectionId: "11147964068014",
        title: "如何发送礼物支持我喜欢的主播？",
        content: "...",
      },
      {
        id: "11147964068043",
        sectionId: "11147964068014",
        title: "我可以向主播发送录音、照片或视频吗？",
        content: "...",
      },
      {
        id: "11147964068044",
        sectionId: "11147964068014",
        title: "一直收到主播的消息？不想收到，该怎么办？",
        content: "...",
      },
      {
        id: "11147964068045",
        sectionId: "11147964068014",
        title: "我与主播的历史对话没有出现在聊天列表中，是吗？",
        content: "...",
      },
      {
        id: "11147964068046",
        sectionId: "11147964068015",
        title: "我似乎被主播拉黑了。",
        content: "...",
      },
      {
        id: "11147964068047",
        sectionId: "11147964068015",
        title: "为什么主播没有回复我的消息？",
        content: "...",
      },
      {
        id: "11147964068048",
        sectionId: "11147964068015",
        title: "如果您与主播发生纠纷，应该采取哪些步骤来解决？",
        content: "...",
      },
      {
        id: "11147964068049",
        sectionId: "11147964068015",
        title: "如果我在直播中点击了指令而主播没有执行，我该怎么办？",
        content: "...",
      },
      {
        id: "11147964068050",
        sectionId: "11147964068015",
        title:
          "如果您不小心解锁了视频、发送了礼物或赞助了付费节目门票，有办法恢复吗？",
        content: "...",
      },
      {
        id: "11147964068051",
        sectionId: "11147964068015",
        title: "我参加了主播组织的个人活动，但活动奖励还没有发放。我该怎么办？",
        content: "...",
      },
    ],
  },
};

export async function getCategories(lang: Locale): Promise<Category[]> {
  return Promise.resolve(MOCK_DATA[lang].categories);
}
export async function getCategory(
  lang: Locale,
  id: string,
): Promise<Category | undefined> {
  return Promise.resolve(MOCK_DATA[lang].categories.find((c) => c.id === id));
}
export async function getSections(
  lang: Locale,
  categoryId: string,
): Promise<Section[]> {
  return Promise.resolve(
    MOCK_DATA[lang].sections.filter((s) => s.categoryId === categoryId),
  );
}
export async function getSection(
  lang: Locale,
  id: string,
): Promise<Section | undefined> {
  return Promise.resolve(MOCK_DATA[lang].sections.find((s) => s.id === id));
}
export async function getArticles(
  lang: Locale,
  sectionId: string,
): Promise<Article[]> {
  return Promise.resolve(
    MOCK_DATA[lang].articles.filter((a) => a.sectionId === sectionId),
  );
}
export async function getArticle(
  lang: Locale,
  id: string,
): Promise<Article | undefined> {
  return Promise.resolve(MOCK_DATA[lang].articles.find((a) => a.id === id));
}
export async function getAllLocales(): Promise<Locale[]> {
  return Promise.resolve(["en", "vi"]);
}
export default api;
