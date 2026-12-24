export type Lang = 'zh' | 'en'
export const github = 'https://github.com/FUFUFUwU'
export const email = 'sanfuu33@163.com'
export const sections = ['projects','experience','research','about']
export const projects = [
  { id:'edu', date:'2026.01 – 2026.05', stack:'Vue 3 · Node.js · Coze', url:github+'/Intelligent_Edu' },
  { id:'care', date:'2025.02 – 2025.10', stack:'Web · Agent API · Cloud' },
  { id:'tour', date:'2024.06 – 2025.05', stack:'AI Agents · Tool Calling' }
]
export const jobs = [
  { id:'native', company:'Native Sense (Guangdong) Info. Tech.', date:'2025.08 – 2026.01' },
  { id:'stem', company:'CYBERCAMPS Education', date:'2023.09 – 2024.02' }
]
export const studies = [
  { id:'liet', date:'2026.11', title:'Supporting Teachers’ Interdisciplinary Professional Learning Through Multi-Agent AI: A Boundary-Crossing Case Study' },
  { id:'book', date:'2024.07 – 2025.08', title:'Interdisciplinary Teaching Design Practice' },
  { id:'paper', date:'2025.02 – 2025.05', title:'Multi-Agent Collaboration for Interdisciplinary Teaching Design: Supporting Boundary-Crossing Learning with SillyTavern' }
]
export const schools = [
  { id:'master',date:'2026.09 – 2027.06' },
  { id:'bachelor',date:'2022.09 – 2026.06' }
]
export const skills = [
  { id:'ai', items:'LLM, RAG, Coze, Dify, Ollama, SillyTavern' },
  { id:'dev', items:'Vue 3, Vite, Node.js, Python, JavaScript, SQL, REST, SSE' },
  { id:'tools', items:'Codex, Claude Code, Cursor, Trae' }
]
const zh = {
  projects:'精选项目', experience:'工作经历', research:'研究与出版', about:'关于我',
  role:'AI 产品工程与全栈开发', city:'香港 / 广州', location:'广州',
  bio:'香港教育大学人工智能与教育科技硕士在读，预计 2027 年 6 月毕业。',
  intro:'我独立开发了 Intelligent_Edu，帮助教师备课、管理班级和评价作业。',
  mail:'邮件联系', download:'下载简历', top:'返回顶部', menu:'导航菜单', lang:'切换语言',
  open:'查看项目', close:'关闭', more:'更多信息', source:'查看源代码', outcome:'项目成果',
  education:'教育背景', skills:'技术与语言', ai:'AI 与智能体', dev:'全栈开发', tools:'开发工具',
  languages:'语言', fluency:'粤语、普通话（母语） · 英语（工作语言，IELTS 6.0）',
  extras:'移动端与部署', ops:'Open-AutoGLM、OpenClaw、Chatlog、云端部署、反向代理、网络隧道',
  edu:{
    title:'Intelligent_Edu', role:'独立全栈开发', subtitle:'智能教学与班级管理平台',
    summary:'将备课、班级管理和作业评价整合到一个平台，获教师教育学院优秀毕业设计。',
    details:'我用 Vue 3 和 Vite 搭建教师端界面，为三类任务分别接入 Coze 智能体。教师可以围绕教学问题连续对话，也可以上传作业文件获取反馈。',
    build:'我用 Node.js 原生 HTTP 模块实现了零第三方依赖的代理层，统一处理请求和文件上传，并通过 SSE 将回答逐步显示在页面上。',
    result:'项目获教师教育学院优秀毕业设计，代码仓库提供可运行的演示版本。'
  },
  care:{
    title:'自闭症康复垂直大模型',role:'技术负责人',subtitle:'面向康复场景的对话应用',
    summary:'开发 Web 应用，接入支持图片与文件的对话智能体。项目获软件著作权及全国赛铜奖。',
    details:'作为技术负责人，我负责前后端开发，并为自闭症康复场景配置专用智能体。用户可以在浏览器中输入问题，上传图片和文件作为补充信息。',
    build:'我对接了智能体 API，打通网页对话与文件提交，并将应用部署到云服务器。',
    result:'项目取得软件著作权，获广东省大学生创新创业竞赛三等奖及中国青年创新创业竞赛全国铜奖。'
  },
  tour:{
    title:'70 周年 AI 校史互动展',role:'技术顾问',subtitle:'校园历史互动导览',
    summary:'协助 4 个团队解决多轮对话与图像生成故障，展览接待超过 300 名访客。',
    details:'访客在校史展上通过 AI 对话与图像生成探索校园历史。部分展项在追问时会丢失上下文，有时也无法调用图像生成工具。',
    build:'我支持 4 个项目团队排查故障，指导智能体接入，并和团队逐轮验证对话记忆与工具调用。',
    result:'现场展览接待了超过 300 名访客。'
  },
  native:{title:'生成式 AI 产品工程师 · 实习',summary:'打通 Web 管理后台与移动端的内容接口，让编辑发布的文字、图片和视频直接同步到 App。使用大模型与智能体自动化处理培训和考核任务。',detail:'使用 Open-AutoGLM 操作移动端应用并查询网络趋势。借助 Codex 分解任务，用 Claude Code、Cursor 和 Trae 完成接口联调与测试。'},
  stem:{title:'STEM 课程讲师',summary:'教授摄影基础与实验课程，学生及家长好评率超过 95%。',detail:'为校园活动剪辑 STEM 开放日宣传片与学生竞赛集锦。'},
  liet:{short:'多智能体支持教师跨学科学习',credit:'第一作者及报告人 · LIET 2026',detail:'2026 年 11 月 28–29 日，在香港教育大学举办的 LIET 2026 会议上报告教师跨学科专业学习案例。'},
  book:{short:'跨学科教学设计实践',credit:'第六章独立作者 · 华东师范大学出版社',detail:'介绍教师构建和部署 AI 智能体的流程，结合多智能体协作案例说明如何开展教学设计。'},
  paper:{short:'多智能体协作教学设计',credit:'第一作者 · 学术会议报告',detail:'基于 SillyTavern 搭建多智能体教学设计工具并编写使用指南，在大模型与教育改革、教师专业发展相关学术会议上报告。'},
  master:{name:'香港教育大学',degree:'人工智能与教育科技硕士 · 在读',detail:'预计 2027 年 6 月毕业。'},
  bachelor:{name:'广东第二师范学院',degree:'教育技术学学士',detail:'2025–2026 学年获一等奖学金，2022–2023 和 2023–2024 学年获二等奖学金。核心课程包括 Python、静态网站设计与开发、面向对象程序设计。'}
}
const en: typeof zh = {
  projects:'Selected projects', experience:'Experience', research:'Research & publications', about:'About',
  role:'AI Product Engineering & Full-Stack Development', city:'Hong Kong / Guangzhou', location:'Guangzhou',
  bio:'I’m studying AI and Educational Technology at The Education University of Hong Kong. I expect to complete my MSc in June 2027.',
  intro:'I built Intelligent_Edu to help teachers plan lessons, manage classes and assess assignments.',
  mail:'Email me', download:'Download CV',top:'Back to top',menu:'Navigation',lang:'Choose language',
  open:'View project',close:'Close',more:'More details',source:'View source',outcome:'Outcome',
  education:'Education', skills:'Skills & languages', ai:'AI & agents', dev:'Full-stack', tools:'Developer tools',
  languages:'Languages',fluency:'Native Cantonese and Mandarin · Professional working English (IELTS 6.0)',
  extras:'Mobile & deployment',ops:'Open-AutoGLM, OpenClaw, Chatlog, cloud deployment, reverse proxies and network tunneling',
  edu:{
    title:'Intelligent_Edu', role:'Independent full-stack developer', subtitle:'Teaching and class management platform',
    summary:'I built a workspace for lesson planning, class management and assessment. It earned a college award for graduation design.',
    details:'I built the teacher interface with Vue 3 and Vite. A dedicated Coze agent handles each of the three tasks, so teachers can ask follow-up questions or upload assignments for feedback.',
    build:'I wrote a proxy using only the native Node.js HTTP module to handle API requests and file uploads. Server-sent events stream responses into the interface.',
    result:'The College of Teacher Education recognized the platform as an Outstanding Graduation Design Project. The repository includes a runnable demo.'
  },
  care:{
    title:'AI for Autism Rehabilitation',role:'Technical director',subtitle:'Domain-specific conversational AI',
    summary:'I built a chat application with image and file uploads. The project earned software copyright registration and a national bronze award.',
    details:'I led the technical work, built the front end and back end and configured an agent for autism rehabilitation settings. Users can attach images and files to their questions in the browser.',
    build:'I integrated the agent API with the chat and upload flows and deployed the application to a public cloud server.',
    result:'The project received software copyright registration, third prize in the Guangdong Provincial College Students’ Innovation and Entrepreneurship Competition and a national bronze award in the China Youth Innovation and Entrepreneurship Competition.'
  },
  tour:{
    title:'AI School History Tour',role:'Technical advisor',subtitle:'70th anniversary interactive exhibition',
    summary:'I helped four teams fix conversation memory and image generation issues for an exhibition with over 300 visitors.',
    details:'Visitors explored school history through AI conversations and generated images. Some exhibits lost context during follow-up questions or failed to call the image generation tool.',
    build:'I worked with four teams to diagnose these issues, guided agent integration and tested the fixes across successive turns.',
    result:'The live exhibition welcomed more than 300 visitors.'
  },
  native:{title:'Generative AI Product Engineer Intern',summary:'I connected the admin portal to the mobile app so editors could publish text, images and videos directly. I also automated training and assessment tasks with AI agents.',detail:'I used Open-AutoGLM to control mobile apps and research web trends. I planned tasks in Codex and used Claude Code, Cursor and Trae for API integration and testing.'},
  stem:{title:'STEM Course Instructor',summary:'I taught photography fundamentals and practical lab sessions. More than 95% of feedback from students and parents was positive.',detail:'I edited the STEM Open Day promo and a student competition highlights reel for campus events.'},
  liet:{short:'Multi-agent AI for teacher learning',credit:'First author & presenter · LIET 2026',detail:'I presented this case study at the Learning Innovations and Emerging Technologies Conference at The Education University of Hong Kong, 28–29 November 2026.'},
  book:{short:'Interdisciplinary Teaching Design Practice',credit:'Sole author of Chapter 6 · East China Normal University Press',detail:'I wrote a practical guide to building and deploying AI agents for teachers, including a case study of multi-agent lesson design.'},
  paper:{short:'Multi-agent collaboration in lesson design',credit:'First author · Conference presentation',detail:'I built a lesson design tool on SillyTavern and documented its use for teachers. Presented at the Academic Conference on Large Models, Educational Reform and Teachers’ Professional Development.'},
  master:{name:'The Education University of Hong Kong',degree:'MSc in Artificial Intelligence and Educational Technology',detail:'Expected graduation in June 2027.'},
  bachelor:{name:'Guangdong University of Education',degree:'BSc in Educational Technology',detail:'First-class scholarship in 2025–26 and second-class scholarships in 2022–23 and 2023–24. Coursework included Python, web development and object-oriented programming.'}
}
export const messages = { zh, en }
