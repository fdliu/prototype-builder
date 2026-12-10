import type { ComponentInstance } from "../types";
import { locale } from "../i18n";

type Lang = "zh" | "en";
const lang = (): Lang => (locale.value === "zh" ? "zh" : "en");

// 生成唯一 ID，避免多次加载模板时 ID 冲突
let seq = 0;
function uid(): string {
  seq += 1;
  return `tpl_${Date.now().toString(36)}_${seq.toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

const baseStyle: Record<string, string> = {
  width: "",
  height: "",
  paddingTop: "0",
  paddingRight: "0",
  paddingBottom: "0",
  paddingLeft: "0",
  marginTop: "0",
  marginRight: "0",
  marginBottom: "0",
  marginLeft: "0",
};

function node(
  type: string,
  props: Record<string, any>,
  style: Record<string, string> = {}
): ComponentInstance {
  return { id: uid(), type, props, style: { ...baseStyle, ...style } };
}

function text(
  content: string,
  extra: Record<string, any> = {},
  style: Record<string, string> = {}
): ComponentInstance {
  return node(
    "text",
    {
      content,
      fontSize: 14,
      color: "#333333",
      textAlign: "left",
      fontWeight: "normal",
      ...extra,
    },
    style
  );
}

function input(label: string, placeholder?: string): ComponentInstance {
  return node("input", {
    label,
    placeholder: placeholder ?? (lang() === "zh" ? "请输入" : "Please enter"),
    labelPosition: "left",
    labelWidth: "",
    labelPrefixIcon: "",
    labelSuffixIcon: "",
  });
}

function select(label: string, options: string[]): ComponentInstance {
  return node("select", {
    label,
    placeholder: lang() === "zh" ? "请选择" : "Please select",
    options,
    labelPosition: "left",
    labelWidth: "",
  });
}

function button(
  textValue: string,
  type = "primary",
  extra: Record<string, any> = {}
): ComponentInstance {
  return node("button", {
    text: textValue,
    type,
    link: "",
    target: "_self",
    ...extra,
  });
}

function table(
  columns: string[],
  data: any[][],
  extra: Record<string, any> = {}
): ComponentInstance {
  return node(
    "table",
    {
      columns,
      data,
      headerFontSize: 14,
      headerColor: "#333333",
      headerBackground: "#f5f7fa",
      headerPadding: "8px",
      cellFontSize: 14,
      cellColor: "#333333",
      cellPadding: "8px",
      ...extra,
    },
    { width: "100%" }
  );
}

function grid(
  columns: number,
  colComponents: ComponentInstance[][]
): ComponentInstance {
  const slots: Record<string, ComponentInstance[]> = {};
  colComponents.forEach((arr, i) => {
    slots[`col_${i}`] = arr;
  });
  const span = Math.floor(24 / columns);
  const colSpans = Array(columns).fill(span);
  const remainder = 24 - span * columns;
  if (remainder > 0) colSpans[columns - 1] += remainder;
  return {
    id: uid(),
    type: "grid",
    props: {
      columns,
      gutter: 10,
      colSpans,
      colAlign: "top",
      colJustify: "left",
    },
    style: { ...baseStyle, width: "100%" },
    slots,
  };
}

function layout(
  props: Record<string, any>,
  slots: ComponentInstance["slots"]
): ComponentInstance {
  return {
    id: uid(),
    type: "layout",
    props: {
      header: lang() === "zh" ? "顶部区域" : "Top area",
      showSidebar: "true",
      sidebarWidth: "200px",
      headerHeight: "50px",
      headerFontSize: 16,
      headerColor: "#333333",
      headerBgColor: "#f0f0f0",
      headerPadding: "0 16px",
      headerFontWeight: "bold",
      headerTextAlign: "left",
      ...props,
    },
    style: { ...baseStyle, width: "100%" },
    slots,
  };
}

function dialog(
  title: string,
  content: ComponentInstance[],
  extra: Record<string, any> = {}
): ComponentInstance {
  return {
    id: uid(),
    type: "dialog",
    props: {
      title,
      triggerText: lang() === "zh" ? "打开弹窗" : "Open dialog",
      ...extra,
    },
    style: { ...baseStyle },
    slots: { content },
  };
}

// ========== 模板文案（中英双语） ==========
const govApproval = {
  zh: {
    header: "政务审批系统",
    title: "政务审批表单",
    nav: ["申请管理", "审批记录", "待办事项"],
    formTitle: "新建审批申请",
    applicant: "申请人",
    applicantPh: "请输入姓名",
    dept: "部门",
    deptPh: "请输入部门",
    type: "申请类型",
    typeOpts: ["请假", "报销", "用章申请", "出差申请"],
    reason: "申请事由",
    reasonPh: "请简要说明",
    submit: "提交申请",
    reset: "重置",
    footer: "© 2026 政务服务中心",
  },
  en: {
    header: "Gov Approval System",
    title: "Gov Approval Form",
    nav: ["Applications", "Approval Records", "To-do Items"],
    formTitle: "New Approval Request",
    applicant: "Applicant",
    applicantPh: "Enter name",
    dept: "Department",
    deptPh: "Enter department",
    type: "Request Type",
    typeOpts: ["Leave", "Reimbursement", "Seal Request", "Business Trip"],
    reason: "Reason",
    reasonPh: "Brief description",
    submit: "Submit",
    reset: "Reset",
    footer: "© 2026 Gov Service Center",
  },
};

const retailInventory = {
  zh: {
    header: "门店进销存管理系统",
    title: "门店进销存",
    nav: ["商品管理", "进货入库", "销售出库", "库存查询"],
    overview: "商品库存一览",
    statIn: "今日进货 +12",
    statOut: "今日销售 +8",
    statWarn: "库存预警 3",
    columns: ["商品名称", "分类", "库存", "售价"],
    rows: [
      ["可乐", "饮料", 120, "3.5"],
      ["薯片", "零食", 80, "6.0"],
      ["洗衣液", "日化", 45, "29.9"],
    ],
    product: "商品名称",
    productPh: "请输入商品名称",
    category: "分类",
    categoryOpts: ["饮料", "零食", "日化"],
    search: "查询",
    footer: "门店管理端",
  },
  en: {
    header: "Store Inventory Management",
    title: "Store Inventory",
    nav: ["Products", "Stock In", "Stock Out", "Inventory Query"],
    overview: "Inventory Overview",
    statIn: "Stock In +12 Today",
    statOut: "Stock Out +8 Today",
    statWarn: "Low Stock 3",
    columns: ["Product", "Category", "Stock", "Price"],
    rows: [
      ["Cola", "Beverage", 120, "3.5"],
      ["Chips", "Snack", 80, "6.0"],
      ["Detergent", "Daily", 45, "29.9"],
    ],
    product: "Product",
    productPh: "Enter product name",
    category: "Category",
    categoryOpts: ["Beverage", "Snack", "Daily"],
    search: "Search",
    footer: "Store Admin",
  },
};

const deviceLedger = {
  zh: {
    header: "设备台账管理",
    title: "设备台账",
    nav: ["设备列表", "维保记录", "巡检记录"],
    queryNo: "设备编号",
    queryNoPh: "请输入设备编号",
    status: "状态",
    statusOpts: ["运行中", "维修中", "停机"],
    search: "查询",
    add: "新增设备",
    columns: ["设备编号", "设备名称", "型号", "状态", "负责人"],
    rows: [
      ["SB-001", "空压机", "GA-55", "运行中", "张工"],
      ["SB-002", "数控车床", "CK6140", "维修中", "李工"],
      ["SB-003", "注塑机", "MA1600", "停机", "王工"],
    ],
    dialogTitle: "新增设备",
    eqNo: "设备编号",
    eqNoPh: "请输入设备编号",
    eqName: "设备名称",
    eqNamePh: "请输入设备名称",
    model: "型号",
    modelPh: "请输入型号",
    owner: "负责人",
    ownerPh: "请输入负责人",
    confirm: "确认",
    cancel: "取消",
    footer: "设备管理部",
  },
  en: {
    header: "Equipment Ledger",
    title: "Equipment Ledger",
    nav: ["Equipment List", "Maintenance", "Inspection"],
    queryNo: "Equipment No.",
    queryNoPh: "Enter equipment no.",
    status: "Status",
    statusOpts: ["Running", "Under Repair", "Stopped"],
    search: "Search",
    add: "Add Equipment",
    columns: ["No.", "Name", "Model", "Status", "Owner"],
    rows: [
      ["SB-001", "Air Compressor", "GA-55", "Running", "Zhang"],
      ["SB-002", "CNC Lathe", "CK6140", "Under Repair", "Li"],
      ["SB-003", "Injection Machine", "MA1600", "Stopped", "Wang"],
    ],
    dialogTitle: "Add Equipment",
    eqNo: "Equipment No.",
    eqNoPh: "Enter equipment no.",
    eqName: "Equipment Name",
    eqNamePh: "Enter equipment name",
    model: "Model",
    modelPh: "Enter model",
    owner: "Owner",
    ownerPh: "Enter owner",
    confirm: "Confirm",
    cancel: "Cancel",
    footer: "Equipment Dept.",
  },
};

const adminDashboard = {
  zh: {
    header: "Assetrackly 管理后台",
    nav: ["仪表盘", "数据分析", "客户管理", "订单管理", "商品管理", "报表", "设置"],
    pageTitle: "仪表盘",
    kpi: [
      { label: "总收入", value: "¥245,600", delta: "+12.5%", up: true },
      { label: "活跃用户", value: "1,248", delta: "+8.2%", up: true },
      { label: "新增订单", value: "356", delta: "+23.1%", up: true },
      { label: "转化率", value: "3.42%", delta: "-1.8%", up: false },
    ],
    chart1: "收入趋势",
    chart1Hint: "（可替换为图表组件）",
    chart2: "流量来源",
    chart2Hint: "（可替换为图表组件）",
    ordersTitle: "最近订单",
    orderColumns: ["订单号", "客户", "日期", "状态", "金额"],
    orderRows: [
      ["#10421", "Acme 公司", "2026-12-09", "已支付", "¥12,400"],
      ["#10420", "Globex", "2026-12-09", "待处理", "¥8,600"],
      ["#10419", "Initech", "2026-12-08", "已支付", "¥21,500"],
      ["#10418", "Umbrella", "2026-12-08", "已退款", "¥3,200"],
      ["#10417", "Stark 科技", "2026-12-07", "已支付", "¥9,400"],
    ],
    footer: "© 2026 Assetrackly · 通用后台框架模板",
  },
  en: {
    header: "Assetrackly Admin",
    nav: ["Dashboard", "Analytics", "Customers", "Orders", "Products", "Reports", "Settings"],
    pageTitle: "Dashboard",
    kpi: [
      { label: "Total Revenue", value: "$245,600", delta: "+12.5%", up: true },
      { label: "Active Users", value: "1,248", delta: "+8.2%", up: true },
      { label: "New Orders", value: "356", delta: "+23.1%", up: true },
      { label: "Conversion Rate", value: "3.42%", delta: "-1.8%", up: false },
    ],
    chart1: "Revenue Overview",
    chart1Hint: "(replace with a chart component)",
    chart2: "Traffic Sources",
    chart2Hint: "(replace with a chart component)",
    ordersTitle: "Recent Orders",
    orderColumns: ["Order ID", "Customer", "Date", "Status", "Amount"],
    orderRows: [
      ["#10421", "Acme Inc.", "Dec 09, 2026", "Paid", "$12,400"],
      ["#10420", "Globex", "Dec 09, 2026", "Pending", "$8,600"],
      ["#10419", "Initech", "Dec 08, 2026", "Paid", "$21,500"],
      ["#10418", "Umbrella", "Dec 08, 2026", "Refunded", "$3,200"],
      ["#10417", "Stark Ltd.", "Dec 07, 2026", "Paid", "$9,400"],
    ],
    footer: "© 2026 Assetrackly · Admin Dashboard Template",
  },
};

// ========== 模板 1：政务审批表单 ==========
export function buildGovApproval(): ComponentInstance[] {
  const s = govApproval[lang()];
  return [
    layout(
      { header: s.header },
      {
        header: [
          text(s.title, { fontSize: 18, fontWeight: "bold", color: "#333333" }),
        ],
        sidebar: s.nav.map((n) => text(n, { fontSize: 14, color: "#333333" })),
        content: [
          text(s.formTitle, { fontSize: 18, fontWeight: "bold" }),
          input(s.applicant, s.applicantPh),
          input(s.dept, s.deptPh),
          select(s.type, s.typeOpts),
          input(s.reason, s.reasonPh),
          grid(2, [
            [button(s.submit, "primary")],
            [button(s.reset, "info")],
          ]),
        ],
        footer: [text(s.footer, { fontSize: 12, color: "#666666" })],
      }
    ),
  ];
}

// ========== 模板 2：门店进销存 ==========
export function buildRetailInventory(): ComponentInstance[] {
  const s = retailInventory[lang()];
  return [
    layout(
      { header: s.header },
      {
        header: [
          text(s.title, { fontSize: 18, fontWeight: "bold", color: "#333333" }),
        ],
        sidebar: s.nav.map((n) => text(n, { fontSize: 14, color: "#333333" })),
        content: [
          text(s.overview, { fontSize: 18, fontWeight: "bold" }),
          grid(3, [
            [text(s.statIn, { fontSize: 14, fontWeight: "bold" })],
            [text(s.statOut, { fontSize: 14, fontWeight: "bold" })],
            [text(s.statWarn, { fontSize: 14, fontWeight: "bold", color: "#e6a23c" })],
          ]),
          table(s.columns, s.rows),
          grid(3, [
            [input(s.product, s.productPh)],
            [select(s.category, s.categoryOpts)],
            [button(s.search, "primary")],
          ]),
        ],
        footer: [text(s.footer, { fontSize: 12, color: "#666666" })],
      }
    ),
  ];
}

// ========== 模板 3：设备台账 ==========
export function buildDeviceLedger(): ComponentInstance[] {
  const s = deviceLedger[lang()];
  return [
    layout(
      { header: s.header },
      {
        header: [
          text(s.title, { fontSize: 18, fontWeight: "bold", color: "#333333" }),
        ],
        sidebar: s.nav.map((n) => text(n, { fontSize: 14, color: "#333333" })),
        content: [
          text(s.title, { fontSize: 18, fontWeight: "bold" }),
          grid(4, [
            [input(s.queryNo, s.queryNoPh)],
            [select(s.status, s.statusOpts)],
            [button(s.search, "primary")],
            [
              button(s.add, "success", {
                action: "open-dialog",
                dialogId: "device-add-dialog",
              }),
            ],
          ]),
          table(s.columns, s.rows, { id: "device-table" }),
          dialog(
            s.dialogTitle,
            [
              input(s.eqNo, s.eqNoPh),
              input(s.eqName, s.eqNamePh),
              input(s.model, s.modelPh),
              select(s.status, s.statusOpts),
              input(s.owner, s.ownerPh),
              grid(2, [
                [
                  button(s.confirm, "primary", {
                    action: "confirm-dialog",
                    dialogId: "device-add-dialog",
                    targetTableId: "device-table",
                  }),
                ],
                [
                  button(s.cancel, "info", {
                    action: "close-dialog",
                    dialogId: "device-add-dialog",
                  }),
                ],
              ]),
            ],
            {
              id: "device-add-dialog",
              trigger: "hidden",
            }
          ),
        ],
        footer: [text(s.footer, { fontSize: 12, color: "#666666" })],
      }
    ),
  ];
}

// ========== 模板 4：通用后台框架页 ==========
export function buildAdminDashboard(): ComponentInstance[] {
  const s = adminDashboard[lang()];
  return [
    layout(
      { header: s.header },
      {
        sidebar: s.nav.map((n) => text(n, { fontSize: 14, color: "#333333" })),
        content: [
          text(s.pageTitle, { fontSize: 20, fontWeight: "bold", color: "#303133" }),
          grid(
            4,
            s.kpi.map((k) => [
              text(k.label, { fontSize: 12, color: "#909399" }),
              text(k.value, { fontSize: 22, fontWeight: "bold", color: "#303133" }),
              text(k.delta, {
                fontSize: 12,
                fontWeight: "bold",
                color: k.up ? "#67c23a" : "#f56c6c",
              }),
            ])
          ),
          grid(2, [
            [
              text(s.chart1, { fontSize: 14, fontWeight: "bold", color: "#303133" }),
              text(s.chart1Hint, { fontSize: 12, color: "#909399" }),
            ],
            [
              text(s.chart2, { fontSize: 14, fontWeight: "bold", color: "#303133" }),
              text(s.chart2Hint, { fontSize: 12, color: "#909399" }),
            ],
          ]),
          text(s.ordersTitle, { fontSize: 16, fontWeight: "bold", color: "#303133" }),
          table(s.orderColumns, s.orderRows),
        ],
        footer: [text(s.footer, { fontSize: 12, color: "#666666" })],
      }
    ),
  ];
}

export interface TemplateDef {
  key: string;
  name: string;
  build: () => ComponentInstance[];
}

export const industryTemplates: TemplateDef[] = [
  { key: "admin-dashboard", name: "通用后台框架页", build: buildAdminDashboard },
  { key: "gov-approval", name: "政务审批表单", build: buildGovApproval },
  { key: "retail-inventory", name: "门店进销存", build: buildRetailInventory },
  { key: "device-ledger", name: "设备台账", build: buildDeviceLedger },
];
