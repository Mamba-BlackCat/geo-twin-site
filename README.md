# 官网前端（静态版）

线上测试版：https://mamba-blackcat.github.io/geo-twin-site/ ｜ 仓库：`Mamba-BlackCat/geo-twin-site`

发布包在 `../website-pages/`，从本目录同步，排除 `qa/`、`tools/`；改完站点后重跑同步并提交推送。

## 文档

- [企业官网设计文档](docs/企业官网设计文档.md)
- [开发文档](docs/开发文档.md)

## 启动

```bash
cd website
python3 -m http.server 8080
```

打开 http://localhost:8080 。直接双击 `index.html` 也可查看，但图片与预加载在 `file://` 下行为略有差异，建议用本地服务。

## 结构

```
website/
├─ index.html
├─ products/                 # 滑坡 / 内涝 / 台风三个产品页
├─ platform.html             # 数字孪生底座
├─ robotics.html             # 具身智能巡检
├─ solutions.html            # 解决方案（6 行业锚点）
├─ cases.html                # 案例中心（可筛选）
├─ resources.html            # 资源中心（资料 + 订阅）
├─ about.html                # 关于我们
├─ contact.html              # 联系我们（表单）
├─ 404.html                  # 未找到页（静态托管 404 指向）
├─ assets/css/tokens.css     # 设计变量，改色只改这里
├─ assets/css/base.css       # 重置 / 排版 / 按钮 / 导航 / 页脚
├─ assets/css/home.css       # 首页 11 段
├─ assets/css/product.css    # 产品页 11 段
├─ assets/css/subpage.css    # 平台页 / 具身页特有组件
├─ assets/css/pages.css      # 方案 / 案例 / 资源 / 关于 / 联系
├─ assets/js/site.js         # 导航状态 / 抽屉 / 揭示 / 计数
├─ assets/js/filter.js       # 案例与资源筛选（data-filter）
├─ assets/img/               # 已压缩的占位影像
├─ robots.txt                # 抓取规则（qa/ 不收录）
├─ tools/build_products.py   # 改产品页文案：改 DATA 后重跑
└─ qa/                       # 自检截图与测量页，不参与发布
```

## 改动约定

1. 不写死色值与字号，统一用 `tokens.css` 变量；新增变量先改 tokens 再回写设计文档。
2. 新增区块用 `.section` + `--light/--muted/--tint` 三选一，不新增深色底。
3. 深色只用于图片、平台截图与 `.dark-object`；整段页面底不允许深色。
4. 所有动效在 `prefers-reduced-motion: reduce` 下必须降级为静态。
5. 发布前删除 `qa/`，替换 `assets/img/` 中的生成图为授权实拍。
6. 产品页默认由 `tools/build_products.py` 生成；若要手工改 HTML，先决定是否停用脚本，避免下次覆盖。
7. 案例 / 资源筛选只依赖 `data-filter` 按钮组与 `data-type` 子项，新增条目照抄结构即可，不用改 JS。
8. 站内链接规则：根目录页面直接写 `xxx.html`；`products/` 下的页面一律加 `../`；当前页导航加 `is-active` 与 `aria-current="page"`。

## 验收

- 结构 / 链接：11 个内容页 + `404.html` 的 HTML 栈匹配、站内链接零 404、390 宽无横向溢出。
- 无障碍：Lighthouse 12 移动端 A11y 100；键盘焦点环全局可用，移动菜单支持 Escape 关闭。
- 性能：10 页 Performance 100，关于页 96–97（首屏图 LCP 约 2.7s）。
- 明细与问题清单见 `qa/lighthouse.md`；`qa/` 不进入发布包。

## 上线前检查

1. 替换 `assets/img/` 中的生成图与公开报道图为授权实拍；首屏 P 版地形也建议换成自制渲染或客户素材。
2. 替换占位品牌信息：电话、邮箱、备案号、证书编号、全部「示例」指标。
3. 域名确定后补：`sitemap.xml`、`robots.txt` 的 `Sitemap:` 行、每页 `canonical`、`og:url` 与绝对值 `og:image`。
4. 静态托管把 404 指向 `404.html`；发布包剔除 `qa/`、`tools/` 与未引用的旧图。
5. 发布后跑一轮 Lighthouse 与真机 Safari / 微信内置浏览器检查。
