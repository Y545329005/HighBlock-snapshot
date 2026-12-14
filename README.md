# HighBlock 原型快照（固定基线）

本仓库存放**已发布原型的冻结副本**，供研发对照实现、做代码质量评估。主预览仓库
（`HighBlock-preview`）持续演进，本仓库不动；两者内容出现差异是预期行为。

- 线上入口：https://y545329005.github.io/HighBlock-snapshot/
- 主预览站（会变）：https://y545329005.github.io/HighBlock-preview/
- 基线命名：按上线日期 `YYYY-MM-DD`，一版一个目录，目录内文件**只增不改**
- 保留策略：默认保留最近 5 版，更早的删除时在提交信息里写明

## 基线索引

| 基线 | 来源 commit | 提交时间 | 入口 | 说明 |
|---|---|---|---|---|
| 2026-12-08 | `20bba2b` | 2026-12-08 17:55 | [打开](https://y545329005.github.io/HighBlock-snapshot/2026-12-08/) | [版本卡](https://y545329005.github.io/HighBlock-snapshot/2026-12-08/SNAPSHOT.md) |

## 怎么核对

1. 打开对应基线的入口，按 hash 路由逐页对照（如 `#projects`、`#funds`、`#asset`）。
2. 每版目录下有 `SHA256SUMS`，可与线上部署文件逐字节比对，确认「看到的这一版」没有被替换。
3. 判断某功能是不是基线之后才加的：在主预览仓库执行
   `git log --oneline 20bba2b..main`，落在区间里的变更不属于本基线。

## 数据隔离

快照与主预览站同属 `y545329005.github.io`，共用 localStorage。每版 `index.html` 注入了
命名空间 shim（如 `hsnap-20261208:`），快照里的演示操作不会覆盖主站数据，反之亦然。
这是各版本相对线上产物的唯一改动，其余文件与线上部署逐字节一致。

## 新增一版

1. 确定要冻结的 commit（一般是某次上线部署对应的 HEAD）。
2. 在该 commit 的干净工作区执行 `npm ci && npm run build`。
3. 产物整包复制到 `<YYYY-MM-DD>/`，注入 storage shim，生成 `SHA256SUMS` 与本版 `SNAPSHOT.md`。
4. 更新本表与根目录 `index.html` 索引。
5. 推送到 `main`，GitHub Pages 自动发布。
