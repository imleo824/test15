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
    category: "收拢管域",
    spineClass: "border-l-[#141413]",
    status: "已完成",
    risk: "风控研判备注、标记原因等敏感信息原与常规资料混放同一页面，客服、运营等[[非风控岗位可直接看到]]甚至外传。",
    measure: "将风控敏感字段从普通页面剥离，[[独立收口至风控专属视图]]，仅授权风控专岗查看，其他岗位默认不可见。",
  },
  {
    code: "02",
    dimension: "分散页面归拢",
    category: "收拢管域",
    spineClass: "border-l-[#141413]",
    status: "已完成",
    risk: "同类敏感字段散落在会员详情、资金流水、活动及注单等多处页面，[[入口多头分散]]，权限与脱敏规则易漏改。",
    measure: "全量盘点展示入口并[[归拢至统一受控模块]]，接入同一套权限与脱敏规则，消除多端漏管盲区。",
  },
  {
    code: "03",
    dimension: "跨系统标准统一",
    category: "收拢管域",
    spineClass: "border-l-[#141413]",
    status: "开发中",
    risk: "财务中台等独立系统各自维护字段展示与账号授权，脱离主站标准，易生[[跨系统绕行查看与闲置权限死角]]。",
    measure: "打通业务后台与财务中台等独立系统的[[敏感字段与分级授权标准]]，同步清理冗余及闲置账号权限。",
  },
  {
    code: "04",
    dimension: "历史角色权限清理",
    category: "清理权限",
    spineClass: "border-l-[#1a365d]",
    status: "已完成",
    risk: "阶段性授予的历史角色权限长期未回收，导致[[非必要岗位及兼岗人员仍持有敏感查看权]]。",
    measure: "重新评估全量已授权角色权限，[[批量取消非必要历史授权]]，仅按最小必要保留专岗并全程记日志。",
  },
  {
    code: "05",
    dimension: "字段半脱敏收紧",
    category: "收紧展示",
    spineClass: "border-l-[#52504c]",
    status: "已完成",
    risk: "手机号、银行卡号、姓名及风控标签原“半脱敏”保留首尾位数，易被[[结合外部线索在“开盒网站”拼凑还原身份]]。",
    measure: "收紧前后端展示规则，非授权场景[[彻底停止局部位数回显]]（完全遮蔽或隐藏），阻断碎片拼凑路径。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  return (
    <div id="section-security-upgrade" className="report-module-stack scroll-mt-18">
      <ReportSubmoduleHeader
        title="L1 信息管理治理对照"
        rightContent={
          <span className="text-[12px] font-medium text-[#66635e] tabular-nums">
            共 5 项 · 4 项已完成 · 1 项开发中
          </span>
        }
      />

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal tabular-nums">
          {highlightNumbers(
            "风控隔离、页面归拢、权限清理与[[半脱敏收紧（4 项）已完成]]；财务中台跨系统标准统一（1 项）开发中。"
          )}
        </p>
      </div>

      {/* 扁平四列 Booktabs 对照表：治理维度 | 状态 | 原存风险 | 治理措施 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] tabular-nums bg-[#fcfcfb]">
        {/* 桌面端列头 */}
        <div className="hidden lg:grid lg:grid-cols-[176px_76px_minmax(0,1fr)_minmax(0,1.06fr)] gap-x-6 border-l-[3px] border-l-transparent px-4 py-2.5 bg-[#f5f3ef] border-b border-[#d6d3cc] text-[12px] font-semibold text-[#52504c]">
          <div>治理维度</div>
          <div>状态</div>
          <div>原存风险</div>
          <div>治理措施</div>
        </div>

        <div className="divide-y divide-[#e5e2da]">
          {securityDimensions.map((item) => {
            const isDone = item.status === "已完成";
            return (
              <div
                key={item.code}
                className={`border-l-[3px] ${item.spineClass} px-4 py-4 grid grid-cols-1 lg:grid-cols-[176px_76px_minmax(0,1fr)_minmax(0,1.06fr)] gap-y-2 lg:gap-x-6 items-start ${
                  isDone ? "bg-[#fcfcfb]" : "bg-[#f8f5ee]"
                }`}
              >
                {/* 治理维度 */}
                <div className="flex items-baseline justify-between lg:grid lg:grid-cols-[20px_minmax(0,1fr)] lg:gap-x-1.5 lg:gap-y-1">
                  <span className="hidden lg:inline text-[12px] font-semibold text-[#66635e] tabular-nums">
                    {item.code}
                  </span>
                  <div className="text-[14.5px] font-bold text-[#141413]">
                    <span className="lg:hidden text-[12px] font-semibold text-[#66635e] mr-1.5 tabular-nums">
                      {item.code}
                    </span>
                    {item.dimension}
                  </div>
                  <span className="hidden lg:inline lg:col-start-2 text-[12px] font-medium text-[#66635e]">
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

                {/* 状态 */}
                <div className="hidden lg:flex justify-start pt-0.5">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold whitespace-nowrap ${
                      isDone ? "text-[#1a365d]" : "text-[#8a5a14]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 shrink-0 ${
                        isDone ? "bg-[#1a365d]" : "bg-[#8a5a14]"
                      }`}
                    />
                    {item.status}
                  </span>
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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
