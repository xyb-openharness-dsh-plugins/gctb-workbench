# Schema 冻结契约（M3）

- **主 DDL 文件**：`schema/0001_initial.sql`
- **SHA-256**：`47c92bb7a2eb6455877b4a19cd389cea8bec0fcefc7c2f584130ef46f3fc21c9`
- **表数量**：17 张核心事实与流程状态表
- **零判读列门禁**：已通过 `node scripts/check-schema-words.mjs .` 校验，不含 `diagnosis`、`risk_level`、`eligible` 等任何判读/定级/资格字段。
- **变更规则**：任何结构调整必须新增迁移脚本或同步更新本冻结契约与 `G3-自动签认.md`。
