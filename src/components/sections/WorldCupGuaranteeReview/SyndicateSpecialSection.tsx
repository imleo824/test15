import React from "react";
import { ReportStepPipeline, ReportSubmoduleHeader, ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { SyndicateTopLevelArchitecture } from "./SyndicateTopLevelArchitecture";

const explicitRelations = [
  {
    id: "01",
    title: "强关联要素识别",
    desc: "基于同设备指纹、同收款银行卡、同虚拟币地址、同手机号等硬性特征，直接串出跨站点关联账号。",
  },
  {
    id: "02",
    title: "弱关联要素辅助",
    desc: "结合同 IP 网段、相似登录时段与注册环境轨迹，补充识别轻度换机或换卡规避的关联账号。",
  },
  {
    id: "03",
    title: "多层关联关系延伸",
    desc: "由单一风险点向外多层延伸，自动归集主控账号、下注分身与资金归集节点，明确显性团伙边界。",
  },
];

const bettingStrategies = [
  {
    id: "01",
    title: "对打识别",
    subtitle: "双向对冲 · 无风险套利",
    desc: "识别关联或同手法账号在同一赛事、局号或盘口下同时反向投注（跨站大小球、让球或庄闲双向对压），结合时间差与水位差精准抓套利。",
    signals: "同局反向投注 · 跨站时间差同步 · 净敞口趋近于零",
  },
  {
    id: "02",
    title: "全包识别",
    subtitle: "多号配合 · 全包结果",
    desc: "识别多账号合买同一玩法全部或绝大多数结果（如彩票包号、大范围覆盖），测算总投入与返奖率，拦截批量刷水与套红利。",
    signals: "组合覆盖率异常 · 多号互补下注 · 红利/返水导向",
  },
  {
    id: "03",
    title: "移分识别",
    subtitle: "定向输赢 · 资金转移",
    desc: "识别团伙账号在冷门盘口或特定对冲局里故意单向定向输赢，阻止异常转分与洗分行为。",
    signals: "冷门局定向对倒 · 资金单向净流出 · 胜率极端分化",
  },
];

const syndicateDeltaRows = [
  {
    id: "01",
    dimension: "团伙排查范围",
    before: "单站各自核对硬关联，团伙换机换卡换 IP 后难查出",
    upgrade: "显性跨站网状串查 + 隐形同手法（域名/存款/游戏/红利）聚团",
    outcome: "同时锁定显性跨站集群与表面零关联同手法团伙。",
  },
  {
    id: "02",
    dimension: "作弊判定依据",
    before: "仅凭单一关联经验易漏判，或误伤熟人共用设备",
    upgrade: "团伙聚类叠加「对打、全包、移分、同秒下注」行为校验",
    outcome: "关系与行为双命中坐实作弊，兼顾防漏判与防误封。",
  },
  {
    id: "03",
    dimension: "风险处置闭环",
    before: "事后追查单个问题号，其余同伙仍继续套利出款",
    upgrade: "双命中即触发全网同步联防",
    outcome: "整批团伙账号标红、注单拦截、提款从严复审。",
  },
];

export const SyndicateSpecialSection: React.FC = () => {
  return (
    <div id="section-syndicate-special" className="report-subsection-stack">
      <SyndicateTopLevelArchitecture />

      <div className="report-module-stack">
        <ReportSubmoduleHeader title="团伙联防核心变化与拦截成效" />
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="w-[18%]">排查维度</th>
                <th className="w-[26%]">原来局限</th>
                <th className="w-[28%]">升级体系</th>
                <th className="w-[28%]">联防效果</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] tabular-nums">
              {syndicateDeltaRows.map((row) => (
                <tr key={row.id}>
                  <td className="font-semibold text-[#141413]">
                    <span className="text-[#1b3b82] mr-1.5">{row.id}</span>
                    {row.dimension}
                  </td>
                  <td className="text-[#57534e]">{row.before}</td>
                  <td className="font-semibold text-[#1b3b82]">{row.upgrade}</td>
                  <td className="text-[#141413]">{row.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 5.3.1 非对称 7/5 编辑排版：左 7 列显性三阶，右 5 列隐形同手法焦点 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="5.3.1 显性关联与隐形同手法识别维度" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-start border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] py-5">
          <div className="lg:col-span-7 divide-y divide-[#e5e2da]">
            {explicitRelations.map((item, idx) => (
              <div
                key={item.id}
                className={idx === 0 ? "pb-3.5" : idx === explicitRelations.length - 1 ? "pt-3.5" : "py-3.5"}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-base font-semibold text-[#141413] tabular-nums">
                    <span className="text-[#1b3b82] mr-2">{item.id}</span>
                    {item.title}
                  </span>
                  <span className="text-sm text-[#57534e]">显性有关联</span>
                </div>
                <p className="text-sm text-[#292524] leading-relaxed mt-1">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 border-t-[2px] border-t-[#1b3b82] pt-3.5 space-y-2.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-base sm:text-[17px] font-semibold text-[#141413] tabular-nums">
                <span className="text-[#1b3b82] mr-2">04</span>
                同手法综合特征聚类
              </span>
              <span className="text-sm font-semibold text-[#1b3b82] shrink-0">
                隐形无直接关联
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
              面对表面设备、IP、卡号完全不重合的独立账号，综合比对注册域名一致、存款模式、游戏模式、红利模式等高度相近手法，识别幕后同源操盘团伙。
            </p>
          </div>
        </div>
      </div>

      {/* 5.3.2 投注行为识别：三类作弊模型信号矩阵表 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="5.3.2 投注行为识别" />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="w-[15%]">识别模型</th>
                <th className="w-[18%]">行为定性</th>
                <th className="w-[41%]">核心作弊逻辑</th>
                <th className="w-[26%]">关键判别信号</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] tabular-nums">
              {bettingStrategies.map((s) => (
                <tr key={s.id}>
                  <td className="font-semibold text-[#141413] align-top">
                    <span className="text-[#1b3b82] mr-1.5">{s.id}</span>
                    {s.title}
                  </td>
                  <td className="text-[#1b3b82] font-medium align-top">{s.subtitle}</td>
                  <td className="text-[#292524] leading-relaxed align-top">{s.desc}</td>
                  <td className="text-[#57534e] align-top">{s.signals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 5.3.3 联合判定闭环 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="5.3.3 联合判定闭环" />

        <ReportStepPipeline
          columns={3}
          steps={[
            {
              index: 1,
              title: "圈出团伙（串关系 / 聚同手法）",
              subtitle: "硬件资金网状串连 + 注册/存款/游戏/红利同手法聚类",
              status: "锁定范围",
              statusType: "neutral",
            },
            {
              index: 2,
              title: "坐实作弊（查投注行为）",
              subtitle: "叠加对打、全包、移分、同秒下注校验，防误封熟人",
              status: "精准定性",
              statusType: "neutral",
            },
            {
              index: 3,
              title: "整批拦截（全网同步处置）",
              subtitle: "整批团伙账号标红、注单同步拦截、提款从严复审",
              status: "整批联防",
              statusType: "success",
            },
          ]}
        />
      </div>
    </div>
  );
};
