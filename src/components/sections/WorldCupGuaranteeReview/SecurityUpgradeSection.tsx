import React from "react";
import { ReportSubmoduleHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityDimensionRow {
  code: string;
  dimension: string;
  category: string;
  spineClass: string;
  status: "已完成" | "开发中";
  risk: string;
  measure: string;
}

const securityDimensions: SecurityDimensionRow[] = [
  {
    code: "01",
    dimension: "信息混放隔离",
    category: "管域收口",
    spineClass: "border-l-[#141413]",
    status: "已完成",
    risk: "风控研判备注、标记原因等敏感信息原与会员常规资料混放在同一业务页面，客服、运营等[[非风控岗位可直接顺带查看]]甚至对外传递。",
    measure: "将风控敏感字段从普通业务界面全面剥离并[[独立收口至风控专属视图]]，仅授权风控专岗可查，非相关岗位默认不可见。",
  },
  {
    code: "02",
    dimension: "分散页面归拢",
    category: "管域收口",
    spineClass: "border-l-[#141413]",
    status: "已完成",
    risk: "同类敏感字段原散落在会员详情、资金流水、活动及注单等多处业务页面，[[展示入口多头分散]]，权限与脱敏规则极易同步遗漏。",
    measure: "全量盘点业务后台所有展示入口并[[归拢至统一受控模块]]，集中接入同一套权限校验与展示管控规则，消除多端漏管盲区。",
  },
  {
    code: "03",
    dimension: "跨系统标准统一",
    category: "管域收口",
    spineClass: "border-l-[#141413]",
    status: "开发中",
    risk: "财务中台等独立外围系统长期各自维护字段展示与账号授权，脱离风控主站标准，易形成[[跨系统绕行查看与长期闲置权限死角]]。",
    measure: "打通业务后台与财务中台等独立系统的[[敏感字段定义与分级授权标准]]，同步清理跨系统冗余及闲置账号权限，实现全域对齐。",
  },
  {
    code: "04",
    dimension: "历史角色权限清理",
    category: "存量收紧",
    spineClass: "border-l-[#1a365d]",
    status: "已完成",
    risk: "过往因阶段性业务需要授予的历史角色权限长期未回收，导致[[部分非必要岗位及兼岗人员仍持有敏感查看权]]，越权敞口较大。",
    measure: "全面梳理并重新评估全量已授权角色权限，[[批量取消非必要与历史遗留授权]]，仅按最小必要保留专岗权限并开启全程操作留痕。",
  },
  {
    code: "05",
    dimension: "字段半脱敏收紧",
    category: "展示防拼凑",
    spineClass: "border-l-[#52504c]",
    status: "已完成",
    risk: "手机号、银行卡号、姓名及风控标签原采用“半脱敏”展示，仍暴露首尾关键位数，可被[[结合外部线索在“开盒网站”比对拼凑并还原完整身份]]。",
    measure: "全面收紧前后端展示规则，在非授权场景下[[彻底停止局部位数回显]]（改以完全遮蔽或隐藏处理），阻断借碎片信息拼凑还原路径。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  return (
    <div id="section-security-upgrade" className="report-module-stack scroll-mt-18">
      <ReportSubmoduleHeader title="L1 信息管理治理对照" />

      {/* 扁平四列 Booktabs 对照表：治理维度 | 原存风险 | 治理措施 | 状态 */}
      <div className="border-t-2 border-t-[#141413] border-b border-b-[#141413] tabular-nums bg-[#ffffff]">
        {/* 桌面端列头 */}
        <div className="hidden lg:grid lg:grid-cols-[176px_minmax(0,1fr)_minmax(0,1.06fr)_76px] gap-x-6 border-l-[3px] border-l-transparent px-4 py-2.5 bg-[#faf9f6] border-b border-[#d6d3cc] text-[12px] font-semibold text-[#66635e]">
          <div>治理维度</div>
          <div>原存风险</div>
          <div>治理措施</div>
          <div className="text-right">状态</div>
        </div>

        <div className="divide-y divide-[#e5e2da]">
          {securityDimensions.map((item) => {
            const isDone = item.status === "已完成";
            return (
              <div
                key={item.code}
                className={`border-l-[3px] ${item.spineClass} px-4 py-4 grid grid-cols-1 lg:grid-cols-[176px_minmax(0,1fr)_minmax(0,1.06fr)_76px] gap-y-2 lg:gap-x-6 items-baseline ${
                  isDone ? "bg-[#ffffff]" : "bg-[#faf8f3]"
                }`}
              >
                {/* 治理维度 */}
                <div className="flex items-baseline justify-between lg:flex-col lg:items-start lg:gap-1">
                  <div className="text-[14.5px] font-bold text-[#141413]">
                    <span className="text-[12px] font-semibold text-[#66635e] mr-1.5">
                      {item.code}
                    </span>
                    {item.dimension}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="hidden lg:inline text-[11.5px] font-medium text-[#66635e] pl-[22px]">
                      {item.category}
                    </span>
                    <span
                      className={`lg:hidden text-[12px] font-semibold whitespace-nowrap ${
                        isDone ? "text-[#1a365d]" : "text-[#8a5a14]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* 原存风险 */}
                <p className="text-[13.5px] text-[#52504c] leading-[1.65]">
                  <span className="font-semibold text-[#66635e] lg:hidden mr-1">
                    原存风险：
                  </span>
                  {highlightNumbers(item.risk)}
                </p>

                {/* 治理措施 */}
                <p className="text-[13.5px] text-[#262523] leading-[1.65]">
                  <span className="font-semibold text-[#1a365d] lg:hidden mr-1">
                    治理措施：
                  </span>
                  {highlightNumbers(item.measure)}
                </p>

                {/* 状态 */}
                <div className="hidden lg:flex justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold whitespace-nowrap ${
                      isDone ? "text-[#1a365d]" : "text-[#8a5a14]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isDone ? "bg-[#1a365d]" : "bg-[#8a5a14]"
                      }`}
                    />
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
