export type HeroPromo = {
  badge: string;
  text: string;
  linkLabel: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  tag?: 'New' | 'Hot';
};

export type FeatureSlide = {
  image: string;
  title: string[];
  description: string;
  alt: string;
};

export type ValueCard = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type SecurityCard = {
  title: string;
  description: string;
  icon: 'privacy' | 'access' | 'region';
};

export const navItems: NavItem[] = [
  { label: '企业版', href: 'https://www.trae.cn/enterprise' },
  { label: '定价', href: 'https://www.trae.cn/pricing' },
  { label: '文档', href: 'https://docs.trae.cn/' },
  { label: '更新日志', href: 'https://www.trae.cn/changelog' },
  { label: '社区', href: 'https://forum.trae.cn/', tag: 'New' },
  { label: '高校大赛', href: 'https://www.trae.cn/ai-creativity', tag: 'Hot' },
];

export const heroPromos: HeroPromo[] = [
  {
    badge: '新人福利',
    text: 'MiniMax-M4 新人限时免费',
    linkLabel: '下载TRAE',
    href: 'https://www.trae.cn/download',
  },
  {
    badge: '新人福利',
    text: '新用户下载登录即享 1500 积分',
    linkLabel: '下载TRAE',
    href: 'https://www.trae.cn/download',
  },
];

export const featureSlides: FeatureSlide[] = [
  {
    image: '/images/features/0-projects.png',
    title: ['多项目并行，', '进度尽在掌握'],
    description:
      '全新 Agent 模式现支持在一个窗口中统一管理多个项目，按任务分配 Agent 并行推进，实时查看执行进度与完成状态，你无需频繁切换项目和窗口，即可协调不同任务持续向前，让复杂开发始终清晰可控。',
    alt: 'TRAE 多项目并行管理界面',
  },
  {
    image: '/images/features/1-agent.png',
    title: ['自定义智能体，', '构建专属团队'],
    description:
      'TRAE 推出全新可自由配置的智能体体系，打造开放的智能体生态。你可以根据需求灵活定义工具、技能和任务逻辑，轻松构建专属的 AI 智能体团队。无论何种职业，TRAE，让 AI 真正为你所用。',
    alt: 'TRAE 自定义智能体界面',
  },
  {
    image: '/images/features/2-mcp.png',
    title: ['工具自由装配，', '拓展能力边界'],
    description:
      'TRAE 支持多种外部工具的无缝集成，让你的智能体根据个人需求灵活调用工具，打造独一无二的任务执行能力。通过 MCP（Model Context Protocol），你可以赋予智能体专属的外部资源调用能力，根据自己的使用场景和目标，精细化打磨 AI 的能力边界。',
    alt: 'TRAE MCP 工具装配界面',
  },
  {
    image: '/images/features/3-context.png',
    title: ['更多上下文，', '更符合个人偏好'],
    description:
      'TRAE 的理解能力全面升级，不仅可以理解代码仓库、终端信息等 IDE 内信息，还支持更多类型的外部信息理解，你可以联网搜索、上传文档集。更重要的是，你还可以配置自己的 AI 工作规则（TRAE Rules），让 AI 真正融入你的工作流，按照你的需求执行定制化任务。',
    alt: 'TRAE 上下文理解界面',
  },
  {
    image: '/images/features/4-autocomplete.png',
    title: ['Cue 全新升级，', '实现智能预测'],
    description:
      '基于优化模型实现精准续写，智能感知仓库上下文与编辑轨迹，自动预测下一改动点。点击 Tab 键即可实现快速跳转并应用建议，提供多行编辑建议与直观 diff 对比，从代码优化到意图预判，让开发行云流水。',
    alt: 'TRAE Cue 智能预测界面',
  },
];

export const valueCards: ValueCard[] = [
  {
    number: '[00]',
    title: '多项目并行推进，掌控开发全局',
    description:
      'TRAE 可在统一窗口中聚合不同项目和任务，并根据目标调用多个 Agent 同步开展工作。项目进展、执行状态与阶段成果清晰呈现，帮助你减少来回切换和重复跟进，更从容地管理复杂开发任务。',
    image: '/images/values/value-00.png',
    alt: 'TRAE 多项目并行推进',
  },
  {
    number: '[01]',
    title: '全场景提效，释放你的生产力潜能',
    description:
      'TRAE 覆盖从编码、调试到测试、重构、部署等多类开发任务，支持代码续写、文档生成、逻辑审查与结构优化等，适配多种日常开发场景，帮助开发者减少重复操作，专注核心创新。',
    image: '/images/values/value-01.png',
    alt: 'TRAE 全场景提效',
  },
  {
    number: '[02]',
    title: '支持 AI Coding Agent ，流畅推动每一步开发',
    description:
      'TRAE 内置的 SOLO 模式，配备专属 Coding Agent，可理解目标、规划任务并调度工具，独立推进各阶段开发工作。从自然语言输入到可执行产出，帮助你高效完成开发任务。',
    image: '/images/values/value-02.png',
    alt: 'TRAE AI Coding Agent',
  },
  {
    number: '[03]',
    title: '开放智能体生态，一切围绕解决问题',
    description:
      '可自动拆分复杂任务，带来流畅交付体验。也支持独立创建 Agent 并分享到市场，像插件一样灵活组合智能体，适配不同开发需求。',
    image: '/images/values/value-03.png',
    alt: 'TRAE 开放智能体生态',
  },
];

export const securityCards: SecurityCard[] = [
  {
    title: '数据隐私保护',
    description:
      '代码文件默认保存在用户本地设备。为生成索引，文件可能会被临时上传以计算嵌入。处理完成后，所有明文数据将被删除。你也可以通过隐私模式或忽略功能来限制数据的使用。',
    icon: 'privacy',
  },
  {
    title: '安全访问控制',
    description:
      '通过严格的访问权限管理和加密传输机制，防止未经授权的访问，降低安全风险。',
    icon: 'access',
  },
  {
    title: '区域化部署',
    description:
      '用户数据与服务基础设施依据账号归属地进行存储与部署，并通过隔离机制满足当地数据法规的合规要求。',
    icon: 'region',
  },
];

export const footerColumns = [
  {
    title: '服务条款',
    href: 'https://www.trae.cn/terms',
    links: [
      { label: '用户协议', href: 'https://www.trae.cn/terms' },
      { label: '隐私协议', href: 'https://www.trae.cn/privacy' },
    ],
  },
  {
    title: '社区与文档',
    href: 'https://forum.trae.cn/',
    links: [
      { label: '开发者社区', href: 'https://forum.trae.cn/' },
      { label: '文档', href: 'https://docs.trae.cn/' },
      { label: '更新日志', href: 'https://www.trae.cn/changelog' },
    ],
  },
  {
    title: '联系我们',
    href: 'mailto:feedback@trae.cn',
    links: [
      { label: '建议反馈', href: 'mailto:feedback@trae.cn' },
      { label: '企业咨询热线 400-034-7888', href: 'tel:4000347888' },
      { label: '企业采购咨询', href: 'https://www.trae.cn/enterprise' },
    ],
  },
];

export const legalLines = [
  '© 2025 北京春田知韵科技有限公司版权所有',
  '京公网安备11010802051168号',
  '京ICP备2023020373号-56',
  '北京春田知韵科技有限公司｜营业执照',
  '北京市西城区阜成门外大街31号4层408D',
];
