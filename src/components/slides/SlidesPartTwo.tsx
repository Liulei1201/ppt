import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GitCommit, RefreshCw, ShieldAlert } from 'lucide-react';
import { PAYMENT_OUTCOMES, REAL_ARTIFACTS, VERIFICATION_DIFFS } from '../../data/slides';

const EASE = [0.16, 1, 0.3, 1] as const;

export function SlideCase1Resilience() {
  const [selectedOutcomeId, setSelectedOutcomeId] = useState(PAYMENT_OUTCOMES[0].id);
  const selectedOutcome =
    PAYMENT_OUTCOMES.find((item) => item.id === selectedOutcomeId) ?? PAYMENT_OUTCOMES[0];

  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div>
        <div className="text-xs font-medium tracking-wide text-blue-400">
          03. 业务实战一 · 并发与查单兜底
        </div>
        <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white text-balance">
          银联通道对接、3 秒 Redis 短锁与全链路轮询查单
        </h2>
      </div>

      <div className="my-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Backend implementation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE }}
          className="glass-panel border border-white/12 p-6 lg:col-span-5"
        >
          <div className="text-xs font-medium text-slate-400">服务端核心实现</div>
          <h3 className="mt-1.5 text-lg font-semibold tracking-wide text-white">
            WechatMiniPaymentServiceImpl
          </h3>

          <dl className="mt-5 space-y-4 text-sm">
            <div className="border-t border-white/10 pt-3">
              <dt className="text-xs text-slate-400">银联下单接口</dt>
              <dd className="mt-1 font-mono text-xs font-medium text-slate-100">
                v1/netpay/wx/unified-order
              </dd>
            </div>
            <div className="border-t border-white/10 pt-3">
              <dt className="text-xs text-slate-400">银联查单接口</dt>
              <dd className="mt-1 font-mono text-xs font-medium text-slate-100">v1/netpay/query</dd>
            </div>
            <div className="border-t border-white/10 pt-3">
              <dt className="text-xs text-slate-400">并发防重短锁（同订单号 3 秒）</dt>
              <dd className="mt-1 font-mono text-xs font-medium text-blue-300 break-all">
                prop:wechat-mini:public:create:
              </dd>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                防止用户在弱网双击或并发请求时重复调用银联统一下单接口。
              </p>
            </div>
          </dl>
        </motion.div>

        {/* Frontend polling matrix */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, delay: 0.08, ease: EASE }}
          className="glass-panel border border-white/12 p-6 lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-slate-400">
                前端支付结果处理原则（点击分支查看策略）
              </div>
              <h3 className="mt-1 text-lg font-semibold tracking-wide text-white">
                前端不自己下结论，全分支交由 pollPaymentResult 轮询查单
              </h3>
            </div>
            <RefreshCw className="h-4 w-4 shrink-0 text-blue-400" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PAYMENT_OUTCOMES.map((item) => {
              const active = item.id === selectedOutcomeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedOutcomeId(item.id)}
                  className={`relative overflow-hidden border px-3 py-2.5 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                    active
                      ? 'border-blue-400/60 text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.07]'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="outcome-tab-highlight"
                      transition={{ duration: 0.2, ease: EASE }}
                      className="pointer-events-none absolute inset-0 bg-blue-500/20"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 min-h-[130px] border-t border-white/10 pt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedOutcome.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: EASE }}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>触发条件：</span>
                  <code className="font-mono text-blue-300">{selectedOutcome.trigger}</code>
                </div>
                <div className="mt-3 text-base font-semibold tracking-wide text-white">
                  {selectedOutcome.action}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {selectedOutcome.rationale}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
        <span>关键机制：下单控并发（3s Redis 锁）· 支付控一致性（pollPaymentResult + query 查单为准）</span>
        <span className="tabular-nums">06 / 10</span>
      </div>
    </div>
  );
}

export function SlideCase2Invoice() {
  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
        <div>
          <div className="text-xs font-medium tracking-wide text-blue-400">
            04. 业务实战二 · 故障定位
          </div>
          <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white text-balance">
            费用报销补充发票：三条铁证锁定前端调用错位，6 行精准修复
          </h2>
        </div>
        <div className="font-mono text-xs text-slate-400">
          EditFeeExpenseModal.vue · commit 9d8c8a9 · 后端零改动
        </div>
      </div>

      <div className="my-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Three evidences */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE }}
          className="glass-panel border border-white/12 p-6 lg:col-span-5"
        >
          <h3 className="text-base font-semibold tracking-wide text-white">
            为什么判定是前端调用错，而不是后端错？
          </h3>
          <div className="mt-4 space-y-4">
            <div className="border-t border-white/10 pt-3">
              <div className="tabular-nums text-xs font-medium text-blue-400">证据 01 · 请求报文</div>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                报错请求地址里携带的是<strong className="text-white">原单 ID</strong>，没有补充单后缀，直接触发了原单非草稿状态校验。
              </p>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="tabular-nums text-xs font-medium text-blue-400">证据 02 · 存量数据</div>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                数据库中已存在补充单的成功记录，说明后端 B 接口与{' '}
                <code className="font-mono text-xs text-blue-300">invoiceAfterArrival</code> 流程完全正常。
              </p>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="tabular-nums text-xs font-medium text-blue-400">证据 03 · Git 历史</div>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                回溯 Git 提交记录发现，前端补充发票的分流分支在某次合并冲突中被意外覆盖。
              </p>
            </div>
          </div>
        </motion.div>

        {/* Interface Routing & 6-line fix */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, delay: 0.08, ease: EASE }}
          className="glass-panel flex flex-col justify-between border border-white/12 p-6 lg:col-span-7"
        >
          <div>
            <h3 className="text-base font-semibold tracking-wide text-white">
              修复逻辑：在 executeSubmit 入口恢复分流（6 行代码）
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-rose-400/30 bg-rose-500/[0.08] p-4">
                <div className="text-xs font-medium text-rose-300">故障路径（修复前）</div>
                <div className="mt-1.5 font-mono text-xs text-white">
                  executeSubmit → 接口 A（原单提交）
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  发票后到模式下误触原单提交接口，原单已非草稿状态，被状态机校验拦截报错。
                </p>
              </div>
              <div className="border border-blue-400/35 bg-blue-500/[0.09] p-4">
                <div className="text-xs font-medium text-blue-300">修复路径（6 行新增判断）</div>
                <div className="mt-1.5 font-mono text-xs text-white">
                  startProcessDescMode → handleSave(true, data)
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  走接口 B 仅维护附件与发票明细，生成补充发票单并发起{' '}
                  <code className="font-mono text-blue-300">invoiceAfterArrival</code> 后关闭弹窗返回。
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
            <span className="font-medium text-slate-200">提交边界提醒：</span>
            提交 <span className="font-mono text-slate-300">9d8c8a9</span> 中另含本地联调{' '}
            <span className="font-mono text-slate-300">vite.config.js</span> 代理配置调整，该部分非功能变更，核心业务修复严格为 6 行。
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
        <span>成果：先用 3 条证据排除后端疑点，最小化改动且后端零风险</span>
        <span className="tabular-nums">07 / 10</span>
      </div>
    </div>
  );
}

export function SlideCase3Login() {
  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
        <div>
          <div className="text-xs font-medium tracking-wide text-blue-400">
            05. 业务实战三 · 边界克制
          </div>
          <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white text-balance">
            小程序登录提示：4 行改动与对存量业务口径的克制
          </h2>
        </div>
        <div className="font-mono text-xs text-slate-400">
          SysWechatUserRelationServiceImpl.java · commit 0cc49d335d
        </div>
      </div>

      <div className="my-auto grid grid-cols-1 gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE }}
          className="glass-panel border border-white/12 p-6 lg:col-span-6"
        >
          <div className="text-xs font-medium text-slate-400">代码变更对比（4 行）</div>
          <h3 className="mt-1.5 text-lg font-semibold tracking-wide text-white">
            按登录身份分流未查到用户提示
          </h3>

          <div className="mt-5 space-y-4">
            <div className="border-t border-white/10 pt-3">
              <div className="text-xs text-slate-400">变更前（一刀切提示）</div>
              <p className="mt-1.5 text-sm text-slate-300">
                绑定 <code className="font-mono text-xs text-slate-200">openId</code> 查不到用户时，统一返回「未查询到对应用户」。
              </p>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="text-xs font-medium text-blue-400">
                变更后（仅针对业主身份精准提示）
              </div>
              <p className="mt-1.5 font-mono text-xs text-blue-300">
                if (logoTypeEnum == EnumWechatLogoType.OWNER)
              </p>
              <p className="mt-2 border border-white/12 bg-white/[0.04] p-3 text-sm text-white">
                「根据您的手机号，未查询到有效业主信息，请联系管家核实」
              </p>
              <p className="mt-2 text-xs text-slate-400">其他登录身份提示文案保持原样不变。</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, delay: 0.08, ease: EASE }}
          className="glass-panel flex flex-col justify-between border border-white/12 p-6 lg:col-span-6"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white">
              <ShieldAlert className="h-4 w-4 text-blue-400" />
              <span>核心工程判断：为什么不顺手加上「必须是业主」的强校验？</span>
            </div>
            <p className="mt-4 text-base leading-relaxed tracking-wide text-slate-200">
              如果顺手把校验收紧为「必须是业主」，会导致历史上已完成的
              <strong className="text-white">存量绑定全部失效</strong>。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              这已经超出报错文案优化的范畴，属于需要由业务方明确「存量数据如何平滑处理」的业务口径问题，工程上不能越俎代庖。
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>发布影响面控制</span>
              <span className="font-mono font-medium text-blue-300">
                仅改动 1 个实现类 · 仅发布 tunny-admin 单服务
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
        <span>克制边界：不把个人技术臆断强行变成线上存量用户的破坏性变更</span>
        <span className="tabular-nums">08 / 10</span>
      </div>
    </div>
  );
}

export function SlideSummary() {
  const rows = [
    {
      name: '物业费企微催缴',
      type: '新开发（核心增量）',
      scale: '新增 2 个接口 · 通道复用',
      evidence: '3s Redis 短锁 · pollPaymentResult 全链路查单 · 明确前人基线边界',
    },
    {
      name: '费用报销补充发票',
      type: '线上故障修复',
      scale: '前端 6 行 · 后端 0 改动',
      evidence: '请求 ID / 库内成功记录 / Git 合并历史三条证据闭环定位',
    },
    {
      name: '小程序登录提示',
      type: '提示与口径优化',
      scale: '后端 4 行 · 单服务发布',
      evidence: '守住不破坏存量绑定的口径底线，精准收敛到 tunny-admin',
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div>
        <div className="text-xs font-medium tracking-wide text-blue-400">06. 总结与工程观</div>
        <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white text-balance">
          改动量虽从新增接口到 4 行不等，但遵守同一套验收闭环
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: EASE }}
        className="glass-panel my-4 overflow-x-auto border border-white/12"
      >
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.04] text-xs text-slate-400">
              <th className="px-5 py-3.5 font-medium">业务需求</th>
              <th className="px-5 py-3.5 font-medium">需求性质</th>
              <th className="px-5 py-3.5 font-medium">改动量级</th>
              <th className="px-5 py-3.5 font-medium">工程判断与可验收证据</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 tabular-nums">
            {rows.map((r) => (
              <tr key={r.name} className="transition-colors hover:bg-white/[0.04]">
                <td className="px-5 py-4 font-semibold text-white">{r.name}</td>
                <td className="px-5 py-4 text-slate-300">{r.type}</td>
                <td className="px-5 py-4 font-mono text-xs text-blue-300">{r.scale}</td>
                <td className="px-5 py-4 text-slate-300">{r.evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1, ease: EASE }}
        className="border-t border-b border-white/10 py-6"
      >
        <p className="mx-auto max-w-3xl text-center text-xl font-medium leading-relaxed tracking-wide text-white">
          「对我来说，AI 开发不是让它多写代码，是让它每一步都产出可验收的东西，我负责判断和验收。」
        </p>
      </motion.div>

      <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
        <span>汇报结束，感谢各位领导评委 · 欢迎进入问答环节</span>
        <span className="tabular-nums">09 / 10</span>
      </div>
    </div>
  );
}

export function SlideAppendix() {
  const [tab, setTab] = useState<'diffs' | 'files'>('diffs');

  return (
    <div className="flex h-full flex-col justify-between p-10 lg:p-12">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs font-medium tracking-wide text-blue-400">附录 · Q&A 备查页</div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white">
            代码核实对照记录与真实仓库路径索引
          </h2>
        </div>

        <div className="flex items-center gap-1 border border-white/10 bg-white/[0.04] p-1">
          <button
            type="button"
            onClick={() => setTab('diffs')}
            className={`relative px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              tab === 'diffs' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'diffs' && (
              <motion.span
                layoutId="appendix-tab-pill"
                transition={{ duration: 0.18, ease: EASE }}
                className="absolute inset-0 bg-blue-500/25 border border-blue-400/40"
              />
            )}
            <span className="relative z-10">代码核实对照（6 项）</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('files')}
            className={`relative px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              tab === 'files' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'files' && (
              <motion.span
                layoutId="appendix-tab-pill"
                transition={{ duration: 0.18, ease: EASE }}
                className="absolute inset-0 bg-blue-500/25 border border-blue-400/40"
              />
            )}
            <span className="relative z-10">真实文件与提交（8 条）</span>
          </button>
        </div>
      </div>

      <div className="glass-panel my-4 flex-1 overflow-y-auto border border-white/12">
        <AnimatePresence mode="wait">
          {tab === 'diffs' ? (
            <motion.table
              key="diffs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: EASE }}
              className="w-full border-collapse text-left text-xs lg:text-sm"
            >
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-xs text-slate-400">
                  <th className="w-28 px-4 py-3 font-medium">核实点</th>
                  <th className="w-1/3 px-4 py-3 font-medium">早期口头说法</th>
                  <th className="px-4 py-3 font-medium">逐行核实后的实际代码</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {VERIFICATION_DIFFS.map((row) => (
                  <tr key={row.topic} className="transition-colors hover:bg-white/[0.04]">
                    <td className="px-4 py-3 font-semibold text-white">{row.topic}</td>
                    <td className="px-4 py-3 text-slate-400">{row.early}</td>
                    <td className="px-4 py-3 font-mono text-xs leading-relaxed text-blue-200">
                      {row.actual}
                    </td>
                  </tr>
                ))}
              </tbody>
            </motion.table>
          ) : (
            <motion.table
              key="files"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: EASE }}
              className="w-full border-collapse text-left text-xs lg:text-sm"
            >
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-xs text-slate-400">
                  <th className="w-48 px-4 py-3 font-medium">对应内容</th>
                  <th className="px-4 py-3 font-medium">仓库真实文件路径</th>
                  <th className="w-44 px-4 py-3 font-medium">提交 / 归属</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 tabular-nums">
                {REAL_ARTIFACTS.map((row) => (
                  <tr key={row.item} className="transition-colors hover:bg-white/[0.04]">
                    <td className="px-4 py-2.5 font-medium text-white">{row.item}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-300 break-all">
                      {row.path}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs text-blue-300">
                      <span className="inline-flex items-center gap-1.5">
                        <GitCommit className="h-3.5 w-3.5 shrink-0" />
                        <span>{row.commit}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </motion.table>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
        <span>答辩备查：全部表述均已与实际源码及 Git 提交逐条核对一致</span>
        <span className="tabular-nums">10 / 10</span>
      </div>
    </div>
  );
}
