const translations = {
  zh: {
    navAbout:"关于我们",navResearch:"研究方向",navPeople:"团队成员",navExplore:"心理后花园",navNews:"新闻动态",navJoin:"加入我们 ↗",
    eyebrow:"心理科学 · 真实生活 · 共同成长",heroCn:"让心理科学扎根，让每一种成长都被看见。",heroDesc:"我们关注情绪体验、心理健康与数字化干预，探索科学研究如何回应真实生活中的需要。",exploreResearch:"探索我们的研究",learnAbout:"了解 Flourish",heroNote:"A little garden for minds to grow.",mascotCaption:"你好，我是 Flourish 的小伙伴。",scroll:"向下探索 ↓",
    aboutTitle:"每一份理解，<br>都是成长的开始。",aboutText:"Flourish 希望连接严谨的心理学研究与真实的生活经验。我们关注个体的情绪体验、关系与发展，并探索数字化心理干预如何为心理健康带来新的可能。",meetTeam:"认识我们的团队 ↗",
    value1:"好奇探索",value1d:"保持开放，提出值得研究的问题。",value2:"理解与关怀",value2d:"尊重每个人的经验与处境。",value3:"循证成长",value3d:"让科学证据走进日常生活。",
    researchTitle:"我们正在探索什么？",researchIntro:"从心理现象出发，以科学方法理解问题，并寻找支持成长的可能路径。",r1:"情绪体验与心理健康",r1d:"关注情绪虐待、情感忽视及其与个体心理适应和福祉之间的联系。",r2:"青少年发展与成长",r2d:"理解青少年在身份认同、自主性、人际关系与心理发展中的经验。",r3:"数字化心理干预",r3d:"探索数字技术如何支持心理健康促进、干预实施与服务可及性。",researchNote:"以上为网站内容框架示例，具体研究方向与项目介绍请以实验室正式信息为准。",
    quote:"成长不是独自完成的旅程。<br>理解、连接与支持，让改变慢慢发生。",peopleTitle:"一起探索的人",peopleIntro:"研究由人共同完成。这里将介绍实验室导师、研究人员与学生成员。",peopleSoon:"Meet the people behind the research.",peopleSoonD:"团队介绍即将上线，敬请期待。",
    exploreTitle:"欢迎来到<br><em>心理后花园。</em>",exploreIntro:"把研究转化为易懂、有用、可以带进生活的知识与资源。",articles:"科普文章",articlesD:"从心理学研究出发，理解日常生活中的情绪与关系。",resources:"心理健康资源",resourcesD:"整理值得信赖的心理健康服务、工具与支持信息。",wechat:"关注公众号",wechatD:"Flourish 的心理后花园，和我们一起发现成长的力量。",
    newsTitle:"花园近况",newsIntro:"记录研究进展、学术交流、实验室活动与值得分享的时刻。",newsSoon:"新的故事正在生长，敬请期待。",joinTitle:"让我们一起，<br><em>探索更多可能。</em>",joinText:"如果你对心理学研究、心理健康促进或数字化干预充满好奇，欢迎了解我们的团队与参与机会。",contact:"联系实验室",contactNote:"请将示例邮箱替换为实验室正式联系邮箱。",footerLine:"让科学研究与真实生活相遇，让每一种成长都有迹可循。",footerTag:"A Garden for Growing",backTop:"回到顶部 ↑"
  },
  en: {
    navAbout:"About",navResearch:"Research",navPeople:"People",navExplore:"Flourish Garden",navNews:"News",navJoin:"Join Us ↗",
    eyebrow:"PSYCHOLOGY · EVERYDAY LIFE · GROWTH",heroCn:"Rooting psychological science in life, and making room for every kind of growth.",heroDesc:"We explore emotional experiences, psychological well-being and digital interventions — connecting research with the needs of everyday life.",exploreResearch:"Explore our research",learnAbout:"Discover Flourish",heroNote:"A little garden for minds to grow.",mascotCaption:"Hello, I'm your Flourish companion.",scroll:"SCROLL TO EXPLORE ↓",
    aboutTitle:"Every understanding<br>can be a beginning.",aboutText:"Flourish connects rigorous psychological research with lived experience. We are interested in emotional experiences, relationships and development, and in how digital psychological interventions may open new possibilities for well-being.",meetTeam:"Meet our team ↗",
    value1:"Stay Curious",value1d:"Remain open and ask meaningful questions.",value2:"Understand & Care",value2d:"Respect each person's experience and context.",value3:"Evidence to Growth",value3d:"Bring scientific evidence into everyday life.",
    researchTitle:"What are we exploring?",researchIntro:"Starting from psychological questions, we use scientific methods to understand experiences and explore pathways that support growth.",r1:"Emotional Experiences & Well-being",r1d:"Exploring emotional abuse, emotional neglect and their relationships with psychological adjustment and well-being.",r2:"Adolescent Development",r2d:"Understanding identity, autonomy, relationships and psychological development during adolescence.",r3:"Digital Psychological Interventions",r3d:"Exploring how digital technologies can support well-being promotion, intervention delivery and access to care.",researchNote:"This is an initial content framework. Please replace these descriptions with the laboratory's confirmed research information.",
    quote:"Growth is not a journey we make alone.<br>Understanding, connection and support make change possible.",peopleTitle:"The people who explore together",peopleIntro:"Research is a collective effort. Meet our principal investigators, researchers and student members.",peopleSoon:"Meet the people behind the research.",peopleSoonD:"Our team profiles are coming soon.",
    exploreTitle:"Welcome to the<br><em>Flourish Garden.</em>",exploreIntro:"Turning research into knowledge and resources that are clear, useful and connected to everyday life.",articles:"Psychology in Everyday Life",articlesD:"Explore emotions and relationships through insights from psychological research.",resources:"Well-being Resources",resourcesD:"A curated collection of trusted services, tools and sources of support.",wechat:"Follow our WeChat",wechatD:"Flourish's little garden. Join us in discovering the possibilities of growth.",
    newsTitle:"What's growing",newsIntro:"Updates from our research, academic exchanges, lab activities and moments worth sharing.",newsSoon:"New stories are growing. Stay tuned.",joinTitle:"Let's explore<br><em>what's possible.</em>",joinText:"Curious about psychological research, well-being promotion or digital interventions? Learn about our team and opportunities to get involved.",contact:"Contact the Lab",contactNote:"Replace this placeholder email with the laboratory's official contact address.",footerLine:"Connecting scientific research with real life, making room for every kind of growth.",footerTag:"A Garden for Growing",backTop:"Back to top ↑"
  }
};
let lang = "zh";
const switcher = document.getElementById("langSwitch");
function setLanguage(next){
  lang = next;
  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.getAttribute("data-i18n");
    if(translations[next][key]) el.innerHTML=translations[next][key];
  });
  switcher.textContent = next === "zh" ? "EN" : "中文";
}
switcher.addEventListener("click",()=>setLanguage(lang==="zh"?"en":"zh"));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
