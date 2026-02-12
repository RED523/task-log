# 需求管理 - 浏览器插件

轻量级需求管理工具，解决需求多、杂、周期长导致的遗忘问题，快速查找 PRD、TB、分支名称，无需在多个标签页间来回切换。

## 功能

- **需求列表**：集中管理所有需求
- **名称**：点击复制到剪贴板
- **TB / PRD / 分支名称**：点击在新标签页打开（需为完整 URL）
- **进度**：点击编辑，失焦保存
- **添加需求**：点击右上角 + 按钮打开弹框

## 开发

```bash
# 安装依赖（如使用私有源失败，可加 --registry https://registry.npmjs.org/）
npm install

# 构建
npm run build

# 开发模式（监听文件变化自动构建）
npm run dev
```

### 调试时让修改即时生效

1. **终端运行** `npm run dev`，保持监听
2. **安装 Extensions Reloader**：在 Chrome 应用商店搜索并安装 [Extensions Reloader](https://chrome.google.com/webstore/detail/extensions-reloader/fimgfedafeadlieiabdeeaodndnlbhid)
3. **首次加载**：在 `chrome://extensions` 中通过「加载已解压的扩展程序」加载 `dist` 目录
4. **配置自动重载**：Extensions Reloader 会监听已加载的扩展目录，当 `dist` 内文件变化时自动重载扩展
5. **查看效果**：修改代码并保存后，Vite 会重新构建，Extensions Reloader 会重载扩展，关闭并重新打开 popup 即可看到最新效果

整体流程：编辑代码 → 保存 → 自动构建 → 扩展自动重载 → 重新打开 popup 查看

## 安装

1. 执行 `npm run build`
2. 打开 Chrome，访问 `chrome://extensions/`
3. 开启右上角「开发者模式」
4. 点击「加载已解压的扩展程序」
5. 选择项目中的 `dist` 目录

安装完成后，点击浏览器工具栏的扩展图标即可使用。
