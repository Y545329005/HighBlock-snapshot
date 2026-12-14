# 基线 2026-12-08

| 项 | 值 |
|---|---|
| 基线名 | `2026-12-08` |
| 来源仓库 | `Y545329005/HighBlock-preview` |
| 来源 commit | `20bba2b9d265d7d7b3c82eca6c11cb81d633cac8` |
| 提交时间 | 2026-12-08 17:55:52 +0800 |
| 提交摘要 | fix(auth): 获取验证码按钮固定宽度，倒计时不挤动输入框 |
| 线上原址 | https://y545329005.github.io/HighBlock-preview/ |
| 本版入口 | https://y545329005.github.io/HighBlock-snapshot/2026-12-08/ |
| 冻结时间 | 2026-12-14 |
| 构建 | `npm run build`（check-copy + vite build，vite 6） |
| 可复现性 | 296 个文件与线上部署逐字节一致（sha256 全量比对通过） |
| 状态版本 | `STATE_VERSION = 74` |
| 文件数 / 体积 | 296 / 约 7.4MB |

> 本版是「评审当时线上的那一版」的完整克隆。本地 prototype 在 12-09 之后又推进了
> 16 个提交（探索四段一滚、自托管钱包安全闭环、对客文案统一等），**不在本基线内**。

## 路由范围

### 探索 / 项目
`projects`、`project/:id`、`search`、`sector/:id`、`insights`、`insight/:id`、
`favorites`、`compare`、`history`、`events`、`event/:id`、`my-events`、
`my-subscription/:id`、`consult`、`inquiries`

### 投资 / 认购
`invest`、`risk-assessment`、`payment-plan`、`subscription-doc/:id`、`distribution/:id`

### 基金
`funds`、`fund/:id`、`fund-subscribe/:id`、`fund-redeem/:id`、`fund-orders`、
`fund-statements`、`fund-statement/:id`、`fund-statement-exports`、`fund-period-statement`、
`receipt/:type/:id`、`mail-preview/:type/:id`、`holding/:id`

### 资产 / 资金
`asset`、`asset-trend`、`wealth-overview`、`idle-cash`、`exchange`、`bank-cards`、
`bank-card-add/:ccy`、`transactions`、`transaction/:id`、`fund-operation/:mode`、
`fund-request/:id`、`crypto`、`crypto-deposit/:ccy`、`crypto-withdraw`、
`crypto-addresses`、`crypto-records`、`pledge`（锁态）、`pledge-preview`、
`calendar/:view`、`cashflow`、`documents`、`advisor`、`annual-review`、
`fee-calculator`、`briefing`、`planning`、`portfolio-health`、`entities`、`tax`

### 委托账户
`mandate-detail/:id`、`mandate-withdraw`、`mandate-trades`、`mandate-advice/:id`、
`mandate-statements`、`mandate-report/:id`、`mandate-agreement`、`mandate-holdings`、
`mandate-cash`、`daily-statement/:id`

### 账户 / 合规 / 服务
`profile`、`personal-info`、`settings`、`security-center`、`change-email`、
`notifications`、`support`、`help`、`about`、`privacy-list`、`pi-services`、
`kyc-start`、`kyc-id-upload`、`kyc-address-proof`、`kyc-submitted`、`kyc-pi`、
`pi-submitted`、`coming-soon/:key`、`ui-kit`（设计基座评审，仅深链）

### 后台 `#admin/<sub>`
`home`、`projects`、`events`、`registrations`、`my-clients`、`subscriptions`、
`project-orders`、`fund-products`、`fund-trades`、`mandate`、`mandate-daily`、
`mandate-monthly`、`statement-issue`、`funds`、`kyc`、`pi`、`users`、`audit`、
`roles`、`admins`、`broadcast`、`messages`、`config`、`leads`、`crypto`、
`material-requests`、`publish`

## 本版边界

- 全部数据为前端 mock（`src/mock`），无后端；刷新回到种子，演示操作写 localStorage。
- 自托管钱包尚未上线：本版只有托管式数字资产（`#crypto*`），且需先完成开通确认。
- 质押额度为锁态（`#pledge` 走 ComingSoon，`#pledge-preview` 只读试算）。
- 项目详情的内容块富文本（2026-12-14 试点）不在本版；正文仍是 label-value 结构。
- 不包含 12-09 起的探索四段一滚、对客文案香港用词统一、钱包安全闭环等改动。

## 数据隔离

本版 `index.html` 注入 storage 命名空间 shim（`hsnap-20261208:`），与主预览站互不影响。
除该处外，其余 295 个文件与线上部署逐字节一致，见 `SHA256SUMS`。
