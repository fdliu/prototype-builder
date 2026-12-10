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

function link(
  content: string,
  extra: Record<string, any> = {}
): ComponentInstance {
  return node("link", {
    content,
    href: "https://",
    color: "主要",
    fontSize: 14,
    textAlign: "left",
    fontWeight: "normal",
    ...extra,
  });
}

// 认证表单字段：仅占位符（无标签），更像真实登录 / 注册页
function authField(placeholder: string): ComponentInstance {
  return node("input", {
    label: "",
    placeholder,
    labelPosition: "left",
    labelWidth: "",
    labelPrefixIcon: "",
    labelSuffixIcon: "",
  });
}

// 单个勾选项（如「记住我」「同意条款」）
function checkboxSingle(option: string): ComponentInstance {
  return node("checkbox", {
    label: "",
    options: option,
    value: "",
    direction: "horizontal",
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

// 认证卡片：用 layout 作为卡片容器（标题栏 + 表单内容 + 底部）
function authCard(
  title: string,
  headerBg: string,
  content: ComponentInstance[],
  footerText: string
): ComponentInstance {
  return layout(
    {
      header: title,
      showSidebar: "false",
      headerHeight: "44px",
      headerFontSize: 16,
      headerColor: "#ffffff",
      headerBgColor: headerBg,
      headerPadding: "0 16px",
      headerFontWeight: "bold",
      headerTextAlign: "center",
    },
    {
      content,
      footer: [
        text(footerText, { fontSize: 12, color: "#909399", textAlign: "center" }),
      ],
    }
  );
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

const saasAuth = {
  zh: {
    title: "SaaS Auth 认证模板",
    subtitle: "登录 / 注册 / 找回密码 / 邮箱验证",
    login: {
      title: "登录",
      sub: "欢迎回来，请登录您的账号",
      emailPh: "请输入邮箱",
      passwordPh: "请输入密码",
      remember: "记住我",
      forgot: "忘记密码？",
      submit: "登录",
      foot: "没有账号？注册",
    },
    register: {
      title: "注册",
      sub: "创建一个新账号",
      namePh: "请输入姓名",
      emailPh: "请输入邮箱",
      passwordPh: "请设置密码",
      agree: "我已阅读并同意服务条款",
      submit: "创建账号",
      foot: "已有账号？登录",
    },
    forgot: {
      title: "找回密码",
      sub: "输入邮箱，我们将发送重置链接",
      emailPh: "请输入注册邮箱",
      submit: "发送重置链接",
      foot: "返回登录",
    },
    verify: {
      title: "邮箱验证",
      sub: "验证码已发送至您的邮箱",
      codePh: "请输入6位验证码",
      submit: "验证",
      resend: "重新发送验证码",
      foot: "返回登录",
    },
    footer: "© 2026 Assetrackly",
  },
  en: {
    title: "SaaS Auth Templates",
    subtitle: "Sign In / Sign Up / Forgot Password / Email Verification",
    login: {
      title: "Sign In",
      sub: "Welcome back, sign in to your account",
      emailPh: "Enter email",
      passwordPh: "Enter password",
      remember: "Remember me",
      forgot: "Forgot password?",
      submit: "Sign In",
      foot: "No account? Sign up",
    },
    register: {
      title: "Sign Up",
      sub: "Create a new account",
      namePh: "Enter name",
      emailPh: "Enter email",
      passwordPh: "Set a password",
      agree: "I agree to the Terms of Service",
      submit: "Create Account",
      foot: "Already have an account? Sign in",
    },
    forgot: {
      title: "Forgot Password",
      sub: "Enter your email and we'll send a reset link",
      emailPh: "Enter registered email",
      submit: "Send Reset Link",
      foot: "Back to Sign In",
    },
    verify: {
      title: "Email Verification",
      sub: "A verification code has been sent to your email",
      codePh: "Enter 6-digit code",
      submit: "Verify",
      resend: "Resend code",
      foot: "Back to Sign In",
    },
    footer: "© 2026 Assetrackly",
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

// ========== 模板 5：SaaS 认证（登录/注册/找回密码/邮箱验证） ==========
export function buildSaaSAuth(): ComponentInstance[] {
  const s = saasAuth[lang()];
  const loginCard = authCard(
    s.login.title,
    "#409eff",
    [
      text(s.login.sub, { fontSize: 13, color: "#909399", textAlign: "center" }),
      authField(s.login.emailPh),
      authField(s.login.passwordPh),
      grid(2, [
        [checkboxSingle(s.login.remember)],
        [link(s.login.forgot, { fontSize: 13 })],
      ]),
      button(s.login.submit, "primary"),
      link(s.login.foot, { fontSize: 13 }),
    ],
    s.footer
  );
  const registerCard = authCard(
    s.register.title,
    "#67c23a",
    [
      text(s.register.sub, { fontSize: 13, color: "#909399", textAlign: "center" }),
      authField(s.register.namePh),
      authField(s.register.emailPh),
      authField(s.register.passwordPh),
      checkboxSingle(s.register.agree),
      button(s.register.submit, "success"),
      link(s.register.foot, { fontSize: 13 }),
    ],
    s.footer
  );
  const forgotCard = authCard(
    s.forgot.title,
    "#e6a23c",
    [
      text(s.forgot.sub, { fontSize: 13, color: "#909399", textAlign: "center" }),
      authField(s.forgot.emailPh),
      button(s.forgot.submit, "warning"),
      link(s.forgot.foot, { fontSize: 13 }),
    ],
    s.footer
  );
  const verifyCard = authCard(
    s.verify.title,
    "#7c4dff",
    [
      text(s.verify.sub, { fontSize: 13, color: "#909399", textAlign: "center" }),
      authField(s.verify.codePh),
      button(s.verify.submit, "primary"),
      link(s.verify.resend, { fontSize: 13 }),
      link(s.verify.foot, { fontSize: 13 }),
    ],
    s.footer
  );
  return [
    text(s.title, { fontSize: 22, fontWeight: "bold", color: "#303133", textAlign: "center" }),
    text(s.subtitle, { fontSize: 14, color: "#909399", textAlign: "center" }),
    grid(2, [[loginCard], [registerCard]]),
    grid(2, [[forgotCard], [verifyCard]]),
  ];
}

export interface TemplateDef {
  key: string;
  name: string;
  build: () => ComponentInstance[];
}

export const industryTemplates: TemplateDef[] = [
  { key: "admin-dashboard", name: "通用后台框架页", build: buildAdminDashboard },
  { key: "saas-auth", name: "认证模板", build: buildSaaSAuth },
  { key: "gov-approval", name: "政务审批表单", build: buildGovApproval },
  { key: "retail-inventory", name: "门店进销存", build: buildRetailInventory },
  { key: "device-ledger", name: "设备台账", build: buildDeviceLedger },
];
