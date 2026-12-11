import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { DATE_BUG_CHAIN, OPENSPEC_STEPS } from '../../data/slides';

const EASE = [0.16, 1, 0.3, 1] as const;

export function SlideCover({ onGoToSlide }: { onGoToSlide: (index: number) => void }) {
  const agenda = [
    {
      index: '01 / 流程与关卡',
      title: '我的 AI 开发流程',
      desc: 'OpenSpec 六步法与四道质量关卡',
      target: 1,
    },
    {
      index: '02 / 流程样本',
      title: '真实改动拆解',
      desc: '房间成员维护页日期静默写脏数据',
      target: 3,
    },
    {
      index: '03 / 业务实战',
      title: '三个业务需求验证',
      desc: '企微催缴 · 补充发票 · 登录提示',
      target: 4,
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-14">
      <div className="flex items-center justify-between border-b border-white/10 pb-6 text-sm tracking-wide text-slate-400">
        <span>技术研发部 · 工程答辩汇报</span>
        <span className="tabular-nums">汇报人：乔×× · 预计用时 5 分钟</span>
      </div>

      <div className="my-auto max-w-4xl py-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="mb-4 text-sm font-medium tracking-wide text-blue-400"
        >
          费用系统 · 物业系统 · 小程序与服务号 H5 联调
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.05, ease: EASE }}
          className="text-4xl font-semibold tracking-tight text-white text-balance lg:text-5xl lg:leading-[1.18]"
        >
          AI 辅助研发实践与工程答辩
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.1, ease: EASE }}
          className="mt-5 max-w-2xl text-lg leading-relaxed tracking-wide text-slate-300"
        >
          围绕「规则前置、证据验收、边界克制」三条主线，说明 Spec-Driven 开发流程如何落地到日常需求开发与线上故障定位。
        </motion.p>

        <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/10 pt-8 md:grid-cols-3">
          {agenda.map((item, idx) => (
            <motion.button
              key={item.index}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.14 + idx * 0.05, ease: EASE }}
              whileHover={{ y: -3 }}
              onClick={() => onGoToSlide(item.target)}
              className="glass-panel group border border-white/10 p-5 text-left transition-colors hover:border-blue-400/40 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              <div className="tabular-nums text-xs font-medium text-slate-400">{item.index}</div>
              <div className="mt-2 flex items-center justify-between text-base font-semibold tracking-wide text-white group-hover:text-blue-300">
                <span>{item.title}</span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-300" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-400">
        <span>按键盘方向键或空格翻页 · 按 N 展开演讲口播稿</span>
        <span className="tabular-nums">01 / 10</span>
      </div>
    </div>
  );
}

export function SlideWorkflow() {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const current = OPENSPEC_STEPS[selectedIdx];

  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div>
        <div className="text-xs font-medium tracking-wide text-blue-400">
          01. 我的 AI 开发流程 · OpenSpec Spec-Driven
        </div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white text-balance">
          六步规格驱动：提案阶段只规划，确认后才写代码
        </h2>
      </div>

      <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-6">
        {OPENSPEC_STEPS.map((item, idx) => {
          const active = idx === selectedIdx;
          return (
            <motion.button
              key={item.step}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: idx * 0.04, ease: EASE }}
              whileHover={{ y: -2 }}
              onClick={() => setSelectedIdx(idx)}
              className={`relative flex flex-col justify-between overflow-hidden border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                active
                  ? 'border-blue-400/60 text-white'
                  : 'glass-panel border-white/10 text-slate-300 hover:border-white/25 hover:bg-white/[0.07]'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="workflow-step-glow"
                  transition={{ duration: 0.22, ease: EASE }}
                  className="pointer-events-none absolute inset-0 bg-blue-500/18 backdrop-blur-md"
                />
              )}
              <div className="relative z-10">
                <div className="flex items-baseline justify-between">
                  <span className="tabular-nums font-mono text-xs font-medium text-slate-400">
                    {item.step}
                  </span>
                  <span className="text-xs text-slate-400">{item.en}</span>
                </div>
                <div className="mt-2 text-lg font-semibold tracking-wide text-white">
                  {item.name}
                </div>
              </div>
              <div className="relative z-10 mt-4 border-t border-white/10 pt-2.5 text-xs text-slate-300">
                {item.highlight ? '人工确认停顿点' : item.skill}
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="font-mono font-medium text-blue-400">STEP {current.step}</span>
                <span aria-hidden="true">·</span>
                <span>{current.skill}</span>
                <span aria-hidden="true">·</span>
                <span>门禁：{current.gate}</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold tracking-wide text-white">
                {current.name}阶段产物：{current.artifact}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed tracking-wide text-slate-300">
                {current.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t border-white/10 pt-5 lg:border-t-0 lg:border-l lg:border-white/10 lg:pt-0 lg:pl-8 lg:col-span-5">
          <div className="text-xs font-medium tracking-wide text-slate-400">提案阶段四件套结构</div>
          <dl className="mt-3 space-y-2.5 text-sm">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
              <dt className="font-mono font-medium text-blue-300">proposal</dt>
              <dd className="text-slate-300">为什么改 · 根因与变更边界</dd>
            </div>
            <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
              <dt className="font-mono font-medium text-blue-300">design</dt>
              <dd className="text-slate-300">怎么改 · 标注已核实与源码定位</dd>
            </div>
            <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
              <dt className="font-mono font-medium text-blue-300">tasks</dt>
              <dd className="text-slate-300">怎么拆 · 每条任务附完成标准</dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="font-mono font-medium text-blue-300">spec</dt>
              <dd className="text-slate-300">SHALL 与 WHEN/THEN 验收准则</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
        <span>核心规则：规划完必须停下来等我确认，才能进实施</span>
        <span className="tabular-nums">02 / 10</span>
      </div>
    </div>
  );
}

export function SlideQualityGates() {
  const gates = [
    {
      index: '第一关',
      title: 'AI 代码审查',
      owner: '每次交付必跑 · 开发者触发',
      focus: '对照 design 与 spec 核验边界条件、状态校验、并发锁与异常兜底。',
      mandatory: true,
    },
    {
      index: '第二关',
      title: '测试用例 AI',
      owner: '每次交付必跑 · 开发者触发',
      focus: '依据 WHEN/THEN 场景自动推导正向与异常测试用例，形成可验清单。',
      mandatory: true,
    },
    {
      index: '第三关',
      title: '主管抽查',
      owner: '技术把关 · 团队评审',
      focus: '核查业务口径是否越界、是否复用现有通道、发版影响面是否收敛。',
      mandatory: false,
    },
    {
      index: '第四关',
      title: 'QA 兜底',
      owner: '上线前验证 · 测试团队',
      focus: '真实环境联调、小程序真机与支付链路闭环验证。',
      mandatory: false,
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div>
        <div className="text-xs font-medium tracking-wide text-blue-400">01. 质量控制体系</div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white text-balance">
          四道质量关卡：前两关每次交付必跑
        </h2>
        <p className="mt-2 text-base tracking-wide text-slate-300">
          不把 AI 当黑盒代码生成器，而是在提测与合入前先过两道自动化证据门禁。
        </p>
      </div>

      <div className="my-auto grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {gates.map((gate, idx) => (
          <motion.div
            key={gate.index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.06, ease: EASE }}
            whileHover={{ y: -3 }}
            className={`glass-panel flex flex-col justify-between border p-6 transition-colors ${
              gate.mandatory
                ? 'border-blue-400/45 bg-blue-500/[0.08]'
                : 'border-white/10 hover:border-white/25'
            }`}
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-400">{gate.index}</span>
                <span className={gate.mandatory ? 'font-medium text-blue-300' : 'text-slate-400'}>
                  {gate.mandatory ? '每次必跑' : '团队防线'}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-wide text-white">{gate.title}</h3>
              <p className="mt-3 text-sm leading-relaxed tracking-wide text-slate-300">
                {gate.focus}
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-3 text-xs text-slate-400">
              {gate.owner}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="border-t border-b border-white/10 py-5">
        <p className="text-center text-lg font-medium tracking-wide text-slate-100">
          「AI 不能自己说做完了，它要对着完成标准交证据。」
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
        <span>OpenSpec 规格产出直接喂给前两关审查与用例生成</span>
        <span className="tabular-nums">03 / 10</span>
      </div>
    </div>
  );
}

export function SlideSampleDateBug() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
        <div>
          <div className="text-xs font-medium tracking-wide text-blue-400">
            02. 流程真实样本 · 房间成员维护页
          </div>
          <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white text-balance">
            选 2026-01-01 却落库 1768-09-06：静默写脏数据拆解
          </h2>
        </div>
        <div className="flex items-center gap-4 text-sm tabular-nums">
          <span className="text-slate-400">
            预期：<strong className="font-mono text-white">2026-01-01</strong>
          </span>
          <span aria-hidden="true" className="text-slate-600">
            →
          </span>
          <span className="text-rose-400">
            落库：<strong className="font-mono">1768-09-06</strong>
          </span>
        </div>
      </div>

      <div className="my-4">
        <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
          <span>Design 五步转换失败链路（点击节点逐步核查）</span>
          <span>不报错 · 表单校验直接通过</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-5">
          {DATE_BUG_CHAIN.map((node, idx) => {
            const isSelected = idx === activeStep;
            const isDanger = idx >= 3;
            return (
              <motion.button
                key={node.step}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.045, ease: EASE }}
                whileHover={{ y: -2 }}
                onClick={() => setActiveStep(idx)}
                className={`relative flex flex-col justify-between overflow-hidden border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                  isSelected
                    ? isDanger
                      ? 'border-rose-400/60'
                      : 'border-blue-400/60'
                    : 'glass-panel border-white/10 hover:border-white/25 hover:bg-white/[0.07]'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="date-bug-highlight"
                    transition={{ duration: 0.2, ease: EASE }}
                    className={`pointer-events-none absolute inset-0 ${
                      isDanger ? 'bg-rose-500/15' : 'bg-blue-500/15'
                    }`}
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="tabular-nums font-mono text-slate-400">STEP {node.step}</span>
                    <span className={isDanger ? 'font-medium text-rose-400' : 'text-slate-400'}>
                      {node.status}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-semibold tracking-wide text-white">
                    {node.stage}
                  </div>
                  <div className="mt-2 font-mono text-xs font-medium text-blue-200 break-all">
                    {node.value}
                  </div>
                </div>
                <p className="relative z-10 mt-3 border-t border-white/10 pt-2 text-xs leading-relaxed text-slate-300">
                  {node.mechanism}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-5 md:grid-cols-4">
        <div>
          <div className="font-mono text-xs font-semibold text-blue-300">proposal</div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            写清根因三步：毫秒时间戳 → String 转数字串 → dayjs 当年份解析。
          </p>
        </div>
        <div>
          <div className="font-mono text-xs font-semibold text-blue-300">design</div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            每条结论强制标注「已核实」，附上组件源码位置并固化五步失败链路。
          </p>
        </div>
        <div>
          <div className="font-mono text-xs font-semibold text-blue-300">tasks</div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            任务拆为 5 组，每条任务后紧跟可量化的完成标准，杜绝模糊交付。
          </p>
        </div>
        <div>
          <div className="font-mono text-xs font-semibold text-blue-300">spec</div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            用 WHEN / THEN 描述交互与提交场景，AI 必须对着标准交验收证据。
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
        <span>关键价值：把「隐性静默故障」转化为「可复现、可核实、可验收」的工程文档</span>
        <span className="tabular-nums">04 / 10</span>
      </div>
    </div>
  );
}

export function SlideCase1Architecture() {
  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
        <div>
          <div className="text-xs font-medium tracking-wide text-blue-400">
            03. 业务实战一 · 架构与边界
          </div>
          <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white text-balance">
            物业费企微催缴：通道复用与外链免登录接口
          </h2>
        </div>
        <div className="text-xs text-slate-400">
          前置基线：<span className="font-mono text-slate-300">cffe958081</span>（同事 11 月自主缴费） · 本次增量：
          <span className="font-mono font-medium text-blue-300">b3cc448745</span>（本人）
        </div>
      </div>

      <div className="my-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Cross-platform Chain */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="glass-panel border border-white/12 p-6 lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold tracking-wide text-white">
              双端载体分享与拉起链路
            </h3>
            <span className="text-xs text-slate-400">企微管家分享入口</span>
          </div>

          <div className="mt-5 space-y-4">
            <div className="border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-100">服务号 H5 载体</span>
                <span className="text-xs text-slate-400">保持不变 · 走原有银联 H5 支付</span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-slate-400">
                sale_h5_open/.../WxOpenLaunchWeapp · PropertyOwner.vue
              </p>
            </div>

            <div className="border border-blue-400/35 bg-blue-500/[0.08] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-white">小程序端催缴链路（本次增量核心）</span>
                <span className="text-xs font-medium text-blue-300">复用自主缴费银联通道</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
                <div className="border-t border-white/15 pt-2">
                  <div className="tabular-nums font-mono text-xs text-slate-400">01 落地展示</div>
                  <div className="mt-1 text-xs font-medium text-white">invite.vue</div>
                  <p className="mt-0.5 text-xs text-slate-300">仅展示订单与金额</p>
                </div>
                <div className="border-t border-white/15 pt-2">
                  <div className="tabular-nums font-mono text-xs text-slate-400">02 换取身份</div>
                  <div className="mt-1 text-xs font-medium text-white">orderDetail.vue</div>
                  <p className="mt-0.5 text-xs text-slate-300">一次性 code 换 openId</p>
                </div>
                <div className="border-t border-white/15 pt-2">
                  <div className="tabular-nums font-mono text-xs text-slate-400">03 创建预付单</div>
                  <div className="mt-1 font-mono text-xs font-medium text-blue-300">
                    publicPay/create
                  </div>
                  <p className="mt-0.5 text-xs text-slate-300">仅传订单号 + openId</p>
                </div>
                <div className="border-t border-white/15 pt-2">
                  <div className="tabular-nums font-mono text-xs text-slate-400">04 调起支付</div>
                  <div className="mt-1 font-mono text-xs font-medium text-white">
                    requestPayment
                  </div>
                  <p className="mt-0.5 text-xs text-slate-300">后端返回微信 5 要素</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Security & Reuse Boundary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.08, ease: EASE }}
          className="glass-panel flex flex-col justify-between border border-white/12 p-6 lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white">
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              <span>外链免登录接口边界设计</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              新开 <code className="font-mono text-xs text-blue-300">publicPay/create</code> 与{' '}
              <code className="font-mono text-xs text-blue-300">publicPay/result</code> 两个接口：
            </p>

            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>免登录访问，不校验登录态与房源归属关系，适配企微代付/催缴分享场景</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>依靠不可枚举的订单号作为访问凭证，防止遍历越权</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>金额与订单状态 100% 以服务端数据为准，前端不参与金额计算</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="text-xs font-medium text-white">架构归属与复用说明</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              在同事 11 月自主缴费版本（<span className="font-mono text-blue-300">@author qishengnan</span>）的同一套银联通道与订单模型上，新增「催缴」订单来源与外链接口，未另起炉灶。
            </p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
        <span>核心路径：WechatMiniPublicPayController.java · orderDetail.vue handlePay()</span>
        <span className="tabular-nums">05 / 10</span>
      </div>
    </div>
  );
}
