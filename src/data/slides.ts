export type SectionKey = 'overview' | 'process' | 'practice' | 'appendix';

export interface SlideMeta {
  id: string;
  index: number;
  section: SectionKey;
  sectionLabel: string;
  title: string;
  shortTitle: string;
  durationHint: string;
  script: string[];
  deliveryNote?: string;
}

export const SLIDE_SECTIONS: { key: SectionKey; label: string; startSlide: number }[] = [
  { key: 'overview', label: '开场总览', startSlide: 0 },
  { key: 'process', label: '流程与样本', startSlide: 1 },
  { key: 'practice', label: '业务实战', startSlide: 4 },
  { key: 'appendix', label: '总结与附录', startSlide: 8 },
];

export const SLIDES_META: SlideMeta[] = [
  {
    id: 'cover',
    index: 0,
    section: 'overview',
    sectionLabel: '开场',
    title: 'AI 辅助研发实践与工程答辩',
    shortTitle: '开场与议程',
    durationHint: '00:25',
    script: [
      '各位领导好，我是乔××，负责费用系统和物业系统的开发，也做小程序和服务号 H5 的联调。',
      '今天讲三件事：我的 AI 开发流程是什么；拿一个真实改动说明流程怎么跑；再看三个业务需求里，AI 具体做了什么、我判断了什么。',
    ],
    deliveryNote: '全稿约 1300 字，正常语速约 5 分钟；段落之间停一拍。',
  },
  {
    id: 'workflow',
    index: 1,
    section: 'process',
    sectionLabel: '我的流程',
    title: 'OpenSpec 规格驱动六步工作流',
    shortTitle: 'OpenSpec 六步流程',
    durationHint: '00:35',
    script: [
      '我用 OpenSpec 的 spec-driven 流程，六步：探索、提案、实施、审查、用例、归档。每一步对应一个 skill。',
      '最关键的一条规则是：提案阶段只做规划，不写代码。proposal 写为什么改，design 写怎么改，tasks 把步骤拆开、每条给完成标准，spec 用 SHALL 和 WHEN/THEN 写清楚系统应该怎样。规划完必须停下来等我确认，才能进实施。',
    ],
    deliveryNote: '点击流程节点可展开对应阶段的产物要求与阻塞门禁。',
  },
  {
    id: 'gates',
    index: 2,
    section: 'process',
    sectionLabel: '质量体系',
    title: '四道质量关卡：交付前的双重防线',
    shortTitle: '四道质量关卡',
    durationHint: '00:20',
    script: [
      '我们项目还有四道质量关卡：AI 代码审查、测试用例 AI、主管抽查、QA 兜底。前两关我每次交付都会跑。',
    ],
    deliveryNote: '强调前两关由开发者在每次交付时主动运行，而非被动等待 QA。',
  },
  {
    id: 'sample-date-bug',
    index: 3,
    section: 'process',
    sectionLabel: '真实样本',
    title: '房间成员维护页：日期静默写脏数据拆解',
    shortTitle: '样本 · 日期脏数据',
    durationHint: '00:45',
    script: [
      '房间成员维护页那个日期问题。用户选 2026 年 1 月 1 日，数据库里存的是 1768 年 9 月 6 日。',
      'proposal 里写清了根因三步：日期组件回传的是毫秒时间戳，页面用 String 把它存成了数字串，提交时 dayjs 又把这个数字当成年份解析。它不报错，校验还是通过的，所以是静默写脏数据。',
      'design 里我要求每条结论都标「已核实」，附上组件源码的位置，还写了一条失败链路，把五步转换固定下来。',
      'tasks 分了五组，每条任务后面都跟完成标准。spec 用 WHEN/THEN 写场景。所以 AI 不能自己说做完了，它要对着标准交证据。',
    ],
    deliveryNote: '点击链路步骤可高亮展示 2026-01-01 如何逐层失真为 1768-09-06。',
  },
  {
    id: 'case1-architecture',
    index: 4,
    section: 'practice',
    sectionLabel: '需求一 · 架构与边界',
    title: '物业费企微催缴：跨载体链路与复用边界',
    shortTitle: '催缴 · 架构与复用',
    durationHint: '00:50',
    script: [
      '这是新开发，也是三个里最完整的。',
      '链路是这样：管家在企业微信里分享，载体分服务号和小程序。服务号页面走原来的银联 H5 支付，这个没动。小程序端，用户在催缴订单详情页点支付，前端先用一次性 code 换 openId，然后调 publicPay/create，参数只有订单号和 openId。后端返回微信支付需要的五个要素，前端用 uni.requestPayment 调起微信支付。',
      '我新开的就是这个外链支付接口，两个：一个 create，一个 result。它免登录，不校验登录和房源归属，靠不可枚举的订单号访问，金额和订单状态全部以服务端数据为准。',
      '这里我要说清楚：小程序支付的第一版是同事十一月做的自主缴费，我这次是在同一套银联通道上，新增了催缴这种订单来源。接口是新增的，通道和订单模型是复用的。',
    ],
    deliveryNote:
      '【重要口径】说到「第一版是同事十一月做的自主缴费」时停顿半秒再讲增量。Controller @author 为 qishengnan，提交 b3cc448745 为本人扩展，口径务必一致。',
  },
  {
    id: 'case1-resilience',
    index: 5,
    section: 'practice',
    sectionLabel: '需求一 · 并发与查单',
    title: '物业费企微催缴：银联对接、3 秒短锁与轮询查单',
    shortTitle: '催缴 · 锁与轮询',
    durationHint: '00:45',
    script: [
      '后端实现里，下单走银联的 v1/netpay/wx/unified-order，查单走 v1/netpay/query。同一个订单我加了 Redis 的 3 秒短锁，防止并发重复调银联。',
      '支付结果这块是重点：前端不管成功还是失败，都不自己下结论，都去后台轮询查单。用户取消，只提示可以继续付；调起失败也去查，因为不能断言没扣款；渠道失败但后端已经建了单的，先查单，避免重复建单。',
    ],
    deliveryNote:
      '【放慢语速】publicPay/create、uni.requestPayment、3 秒短锁、轮询查单这四个技术关键点放慢讲，可点击下方结果矩阵演示四种异常分支。',
  },
  {
    id: 'case2-invoice',
    index: 6,
    section: 'practice',
    sectionLabel: '需求二 · 故障定位',
    title: '费用报销补充发票：三条铁证与 6 行前端修复',
    shortTitle: '补充发票 · 6 行修复',
    durationHint: '00:35',
    script: [
      '这个是从故障进来的，改动只有 6 行。',
      '业务上允许发票后到。系统本来就有两个接口：新增编辑走 A 接口，补充发票走 B 接口，B 只维护附件和发票明细，不碰主单的业务字段。',
      '问题在前端：点补充发票提交，代码走的是 executeSubmit，直接提交了原单。原单已经不是草稿，被状态校验拦下来。',
      '我加的是一个判断：如果当前是发票模式，就调 handleSave(true, data)，走补充发票那条分支，生成补充发票单并发起 invoiceAfterArrival 流程，然后关掉弹窗返回。',
      '6 行代码，后端零改动。怎么确定是调用错、不是后端错？三条证据：报错地址里是原单 ID、没有补充单的后缀；库里已经有补充单的成功数据；git 历史里看到前端那条分支在某次合并冲突里被覆盖了。',
    ],
    deliveryNote:
      '【注意控制时长】一个 6 行的修复别讲太长。同提交 9d8c8a9 里还改了 vite.config.js 代理配置，那部分不算功能改动，别混在一起讲。',
  },
  {
    id: 'case3-login',
    index: 7,
    section: 'practice',
    sectionLabel: '需求三 · 边界克制',
    title: '小程序登录提示：4 行代码与存量业务敬畏',
    shortTitle: '登录提示 · 4 行克制',
    durationHint: '00:30',
    script: [
      '这个最小，4 行。',
      '绑定 openId 查不到用户的时候，原来统一返回「未查询到对应用户」。我加了一个判断：如果登录身份是业主，返回「根据您的手机号，未查询到有效业主信息，请联系管家核实」，其他身份保持原样。',
      '我没有顺手加「必须是业主」的校验。因为那会让存量绑定全部失效，这是业务口径，得业务方先定存量怎么处理。',
      '最后只改了一个实现类，发版只发 tunny-admin 一个服务。',
    ],
    deliveryNote: '【点到为止】突出「为什么不顺手加校验」的工程判断力，4 行代码简明收住。',
  },
  {
    id: 'summary',
    index: 8,
    section: 'appendix',
    sectionLabel: '核心收口',
    title: '总结：让 AI 每一步都产出可验收的工程证据',
    shortTitle: '总结与工程观',
    durationHint: '00:30',
    script: [
      '三个需求的改动量差别很大：一个新增两个接口，一个 6 行，一个 4 行。但走的都是同一条流程：先提案、定规格、拆任务并写完成标准、实施、审查、验证。',
      '对我来说，AI 开发不是让它多写代码，是让它每一步都产出可验收的东西，我负责判断和验收。',
      '我的汇报到这里，谢谢各位。',
    ],
    deliveryNote: '收尾语速平稳有力，停顿后等待评委提问。',
  },
  {
    id: 'appendix',
    index: 9,
    section: 'appendix',
    sectionLabel: '答辩备查附录',
    title: '代码核实记录与真实文件索引',
    shortTitle: '附录 · 代码核实',
    durationHint: 'Q&A 备查',
    script: [
      '本页为 Q&A 备查页，汇总早期口径与实际代码的 6 项核实对照，以及各需求涉及的真实仓库路径与 Git 提交哈希。',
    ],
    deliveryNote: '答辩现场若评委追问具体文件、接口路径或提交记录，可切到此页展示。',
  },
];

export const OPENSPEC_STEPS = [
  {
    step: '01',
    name: '探索',
    en: 'Explore',
    skill: 'explore skill',
    gate: '摸清现状',
    artifact: '上下文基线与代码库核实',
    detail: '定位真实源码路径、历史提交与现有接口模型，杜绝凭经验猜测。',
  },
  {
    step: '02',
    name: '提案',
    en: 'Propose',
    skill: 'propose skill',
    gate: '规划停顿点（人工确认后才准写代码）',
    artifact: 'proposal · design · tasks · spec',
    detail:
      'proposal 写为什么改；design 写怎么改与已核实依据；tasks 拆解步骤并附完成标准；spec 用 SHALL 与 WHEN/THEN 锁定系统行为。',
    highlight: true,
  },
  {
    step: '03',
    name: '实施',
    en: 'Implement',
    skill: 'implement skill',
    gate: '严格按确认方案编码',
    artifact: '最小增量代码变更',
    detail: '仅在提案获得确认后执行，按 tasks 逐条实现并保留变更边界。',
  },
  {
    step: '04',
    name: '审查',
    en: 'Review',
    skill: 'review skill',
    gate: '第一道质量关卡',
    artifact: 'AI 代码审查报告',
    detail: '对照 design 与 spec 逐项核对边界条件、并发锁与异常兜底。',
  },
  {
    step: '05',
    name: '用例',
    en: 'Test Cases',
    skill: 'test skill',
    gate: '第二道质量关卡',
    artifact: '可验证测试用例集',
    detail: '依据 WHEN/THEN 场景生成验收用例，确保 AI 对着标准交证据。',
  },
  {
    step: '06',
    name: '归档',
    en: 'Archive',
    skill: 'archive skill',
    gate: '知识沉淀',
    artifact: '变更归档与核实记录',
    detail: '沉淀完整规格文档与提交映射，支撑后续维护与主管抽查。',
  },
];

export const DATE_BUG_CHAIN = [
  {
    step: '01',
    stage: '用户交互输入',
    value: '2026 年 1 月 1 日',
    mechanism: '用户在房间成员维护页选择目标日期',
    status: '正常输入',
  },
  {
    step: '02',
    stage: '日期组件回传',
    value: '1767225600000',
    mechanism: '组件内部回传 13 位毫秒级时间戳',
    status: '类型隐含变化',
  },
  {
    step: '03',
    stage: '页面状态序列化',
    value: '"1767225600000"',
    mechanism: '页面代码使用 String(...) 强制转存为纯数字字符串',
    status: '语义丢失',
  },
  {
    step: '04',
    stage: '提交前 dayjs 解析',
    value: '年份 = 1768',
    mechanism: 'dayjs 将数字串按年份规则误解析，表单校验直接通过无报错',
    status: '静默异常',
  },
  {
    step: '05',
    stage: '数据库落盘结果',
    value: '1768 年 9 月 6 日',
    mechanism: '无异常提示、校验绿灯，完成静默写脏数据',
    status: '脏数据入库',
  },
];

export const PAYMENT_OUTCOMES = [
  {
    id: 'success',
    label: '调起支付成功',
    trigger: 'uni.requestPayment success',
    action: '不直接判定成功，触发 pollPaymentResult 轮询查单',
    rationale: '微信客户端回调仅代表终端流程结束，最终状态必须以银联 v1/netpay/query 与服务端订单状态为准。',
  },
  {
    id: 'cancel',
    label: '用户主动取消',
    trigger: 'requestPayment:fail cancel',
    action: '提示用户可继续发起支付，不将订单误判为永久失败',
    rationale: '保护支付转化路径，避免错误关单导致催缴外链作废。',
  },
  {
    id: 'fail',
    label: '终端调起失败',
    trigger: 'requestPayment:fail (非取消)',
    action: '同样调用 pollPaymentResult 向后台轮询查单',
    rationale: '终端异常返回时不能单方面断言未扣款，防止出现掉单或重复扣款。',
  },
  {
    id: 'channel_created',
    label: '渠道失败但后端已建单',
    trigger: '下单异常 / 并发重试窗口',
    action: '先查单后决策，配合 3 秒 Redis 短锁拦截重复下单',
    rationale: '通过 prop:wechat-mini:public:create: 3 秒短锁 + 查单前置，避免对同一订单重复调起银联。',
  },
];

export const VERIFICATION_DIFFS = [
  {
    topic: '支付入口',
    early: '落地页接参后直接调起支付',
    actual: '落地页 invite.vue 仅展示订单与金额，实际支付在 orderDetail.vue 的 handlePay()',
  },
  {
    topic: '支付结果',
    early: '依赖前端回调更新状态',
    actual: '前端调起后无论成败都调用 pollPaymentResult 轮询查单，以后台结果为准',
  },
  {
    topic: '并发控制',
    early: '未提及并发防重机制',
    actual: 'prop:wechat-mini:public:create: 3 秒 Redis 短锁，防并发重复调银联',
  },
  {
    topic: '下单通道',
    early: '仅泛称银联 MINI',
    actual: '下单走 v1/netpay/wx/unified-order，查单走 v1/netpay/query',
  },
  {
    topic: '补充发票',
    early: '笼统称改了一个文件',
    actual: '实际 6 行：executeSubmit 开头按 startProcessDescMode 分流到 handleSave(true, data)',
  },
  {
    topic: '登录提示',
    early: '笼统称增加一个分支',
    actual: '实际 4 行：logoTypeEnum == EnumWechatLogoType.OWNER 专属提示分支',
  },
];

export const REAL_ARTIFACTS = [
  {
    item: '催缴支付控制器',
    path: 'tunny-prop/.../controller/WechatMiniPublicPayController.java',
    commit: 'b3cc448745（本人）',
  },
  {
    item: '支付实现服务',
    path: 'tunny-prop/.../service/impl/WechatMiniPaymentServiceImpl.java',
    commit: 'b3cc448745（本人）',
  },
  {
    item: '自主缴费前置（参考基线）',
    path: '同上通道与订单模型基线',
    commit: 'cffe958081（qishengnan）',
  },
  {
    item: '小程序支付入口',
    path: 'PropertyManagementSystemMP/src/pages-sub/property/payment/orderDetail.vue',
    commit: '小程序端',
  },
  {
    item: '小程序落地页',
    path: 'PropertyManagementSystemMP/src/pages-sub/property/payment/invite.vue',
    commit: '小程序端',
  },
  {
    item: 'H5 开放标签',
    path: 'sale_h5_open/src/components/WxOpenLaunchWeapp/index.vue · PropertyOwner.vue',
    commit: '服务号 H5',
  },
  {
    item: '补充发票 6 行修复',
    path: 'CostSystem/.../EditFeeExpenseModal.vue',
    commit: '9d8c8a9',
  },
  {
    item: '登录提示 4 行调整',
    path: 'tunny-admin/.../SysWechatUserRelationServiceImpl.java',
    commit: '0cc49d335d',
  },
];
