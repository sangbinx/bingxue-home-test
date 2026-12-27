# 冰雪诗词 · 首页改造测试版

独立测试版，只包含新版首页；**不改原站、不改原主脚本、不改 冰雪诗词_规范格式.txt**。

## 打开方式

1. 直接双击本目录的 启动测试版.bat，或在本目录执行：

   python -m http.server 8770 --bind 127.0.0.1

   然后浏览器打开 http://127.0.0.1:8770/

2. 也可以直接双击 index.html（数据已打包为 data/library.js，file:// 也能显示首页；云端修订在联网且浏览器允许时后台同步，失败则使用本地数据）。

## 当前内容（2026-12-27 版）

- **往日今朝**：按当天月-日匹配创作日期，多首可点「下一首」轮换；左侧显示完整诗词（不再截断），按钮为 听朗诵 / 赏解析 / 复制全文 / 收藏 / 下一首；右侧诗词卡片显示全文并提供「分享卡片」。手机端顶部为「冰雪诗词与印章」第一行、5 个完整导航名第二行、放大镜与原站入口第三行，不再使用汉堡菜单与抽屉。
- **主题诗词**：按主站固定顺序展示全部 10 个主题及各自首数，桌面 5 列×2 行、手机 2 列×5 行；点击主题后隐藏「诗词总览」区块头，改为主题专属提示：你选择了主题「…」、共 N 首诗词、还可以从下列条件中筛选，并重置范围/体裁/关键词后展示该主题全部诗词；主题视图只保留范围（优选/精品/优秀）、体裁与词牌子筛选，隐藏返回按钮、搜索框、结果数、全部标签、我的收藏、排序下拉、已筛选与清除按钮；排序固定为最新创作；点击顶部/底部「诗词总览」可退出主题视图；再次点击已选范围/体裁可取消。
- **词牌子筛选**：在主题结果或诗词总览中选择体裁「词牌」后，下方出现「具体词牌」一行，列出按全库词作数排序的前 21 个常用词牌、「全部词牌」与其余词牌的「其他词牌」下拉菜单（当前数据 91 个词牌，其余 70 个）；选择后按具体词牌过滤，可清除。
- **诗词总览**：2103 首，全部 / 优选 398 / 精品 185 / 优秀 213 / 我的收藏；按体裁、关键词、主题、排序筛选，每次 12 首「再看」；搜索框可按诗号（1–2111）、标题、正文或主题搜索。
- **诗词优选**：精品与优秀两个榜单，可「换一批」并进入完整优选榜。
- **统一详情弹窗**：诗库卡片和优选卡片都可以打开；弹窗只保留访客向内容：全文、听朗诵、赏解析、复制全文、收藏、分享卡片；已移除主题标签和「视频播放厅 / 原站诗页 / 原站编辑修订」链接。
- **赏解析**：读取 R2 的 recite/<诗号>_analysis.txt，优先自定义域，失败回退公共域；解析文字下方提供「听解析」按钮，播放 recite/<诗号>_analysis.mp3（同样双域回退）；没有解析时提示「暂无解析」且不显示听解析。
- **分享卡片**：用 Canvas 生成 1080×1440 PNG，弹窗提供「复制图片 / 保存图片 / 系统分享」；手机还可长按图片保存。不依赖第三方库。
- **原站功能入口（继续探索冰雪诗词）**：诗词优选、诗词目录、视频播放厅（爷孙诗语 / 爷孙健身两个入口）、学习中心、原站首页、AI写诗（移除编辑修订）。AI写诗调用 https://poem.bingxue2026.com，表单字段与原站一致（韵律 / 体裁 / 词牌名 / 关键词），生成结果可复制。
- **云端修订**：页面打开时仍会请求 https://poem-edit.bingxue2026.com/ 的公开 GET / 并合并 title/date/body，失败回退本地数据；但**不再在页面向访客展示修订/快照/测试状态提示**。
- **挑战古诗词**：顶部新增「挑战古诗词」导航（原放大镜按钮取消），点击懒加载 data/poemQuiz.js（合并学习中心语文下小学+初中古诗词题库，共 1885 题），固定每轮 10 题、三选一即时判分并展示解析，10 题后出成绩、历史最好成绩和错题回顾，可再来一轮；抽题用完一轮才重复。
- 导航：电脑端往日今朝 / 诗词总览 / 诗词优选 / 主题诗词 / 诗词探索 / 挑战古诗词；右侧保留原站入口。手机端第一行品牌+原站入口、第二行完整显示 6 个导航名（不再简化），底部栏仍用短名 今朝 / 总览 / 优选 / 主题 / 探索。

## 配色与手机适配（2026-12-27 调整）

- 顶部大标题栏使用深绿渐变 `#2e7d32` → `#1b5e20` + 白字；其余页面以浅白为主，各区域用很淡的粉/蓝/绿区分，卡片按体裁使用不同浅色，文字保持高对比度。页脚也改为浅色背景深色文字。
- 手机端（≤680px）：顶部第一行品牌+印章+原站入口、第二行 6 个完整导航（不再有放大镜），不吸顶、不显示汉堡与抽屉；固定底部 5 项快捷导航（今朝 / 总览 / 优选 / 主题 / 探索，滚动联动高亮）；首屏操作按钮 2 列，最后「下一首」通栏；主题卡 2 列×5 行；「继续探索」6 卡紧凑 2 列×3 行；诗卡单列；筛选条横向滑动；详情为底部弹出面板；底部导航、播放器和 toast 适配安全区。
- 已在 390×844（dsf 2）验证无横向溢出（scrollWidth = innerWidth = 390）：顶部三行、菜单按钮/抽屉数量 0、探索卡片 2 列、详情弹窗无标签/无多余链接、解析听播放、AI 表单单列；桌面 1280×900 验证通过：探索卡片视频双入口、AI 写诗真实生成成功、解析文字与解析录音加载成功（audio.bingxue2026.com 206）。
- 手机访问（同一 WiFi）：http://192.168.0.103:8770/ （服务绑定 0.0.0.0:8770；IP 随网络变化时以本机当前局域网 IP 为准）。

## 数据来源

- 诗词：从 C:\Users\Lenovo\Desktop\诗词馆\index.html 的 const POEMS 同步提取 2103 首（新增 2108–2111 等，按主站最新内容及修订同步），去零宽字符后写入 data/library.js。
- 榜单：poem_rankings_final.json，精品 185 + 优秀 213，去重 398。
- 页面上的数量、标题与搜索提示均由脚本按实际数据动态生成；未修改规范格式库、未修改诗词馆任何文件、未推送 GitHub、未部署线上。

## 接入原站的接口（assets/bridge.js，version 1.2.0）

页面启动前可在 index.html 的 bridge.js 之前插入：

    <script>
      window.BX_PROTO_CONFIG = {
        originalOrigin: 'https://bingxue2026.com',
        routes: { home: '/', youxuan: '/youxuan.html', poems: '/poems.html', player: '/player.html', study: 'https://study.bingxue2026.com/', poemPage: '/poem/{pid}.html', edit: '/?edit=1' },
        hooks: {
          openPoem: function (pid, opts) { /* 返回 true 表示已接管 */ },
          openFeature: function (name, url, opts) { /* 返回 false 则走默认新窗口 */ },
          openEditor: function (pid, url) { /* 返回 true 表示已接管 */ },
          navigate: function (url, opts) { /* 返回 false 走默认；可拦截所有外链 */ },
          onDataLoaded: function (poems, meta) { /* 数据加载完毕，可注入原站 handler */ }
        }
      };
    </script>

常用 API：

- BXBridge.urlFor(name, params)
- BXBridge.openFeature(name, opts)（home / youxuan / poems / player / study / ai / edit；原型内 AI 与视频双入口由页面直接处理）
- BXBridge.openPoem(pid, opts)（默认打开原站静态诗页 /poem/<pid>.html）
- BXBridge.openEdit(pid, opts)（默认打开原站首页 ?edit=<pid> 作为接口占位，后续原站实现 query 接管后可无缝替换）
- BXBridge.audioUrls(pid)（新录音优先、旧朗诵回退，共 4 路）
- BXBridge.analysisUrls(pid)（解析文本：自定义域优先，公共域回退）
- BXBridge.analysisAudioUrls(pid)（解析录音：自定义域优先，公共域回退）
- BXBridge.fetchAnalysis(pid, timeoutMs)（依次请求两域，无解析时 reject Error('no-analysis')）
- BXBridge.config.aiWorkerUrl（默认 https://poem.bingxue2026.com）
- BXBridge.fetchCloudEdits(timeoutMs)（后台同步修订，不向访客展示状态）

后续接入时，只需在宿主页面注入 hooks 或修改 bridge.js 默认路由；首页内部不需要改动。

## 测试记录

第二轮截图见 视频制作/_cache：home_r2_mobile_top.png、home_r2_mobile_services.png、home_r2_mobile_detail.png、home_r2_mobile_analysis.png、home_r2_mobile_ai.png、home_r2_ai_desktop.png、home_r2_desktop.png；第一轮截图 home_proto_*.png 保留。测试脚本 视频制作/_cache/_test_home_round2.mjs；本测试版未改动任何原站文件。

- 第三轮（主题专属头部 + 词牌子筛选）实测通过（桌面 1280×900 / 手机 390×844 dsf2）：
  - 10 个主题全部验证：点击主题后隐藏「诗词总览」区块头，显示「你选择了主题：「…」 / 共 N 首诗词 / 还可以从下列条件中筛选」且各主题总数正确（家国 305、山水 1274、亲情 1099、四时 258、羁旅 1457、感怀 1527、咏物 536、怀古 221、节日 179、唱和 470）；体裁、排序（最新创作/最早创作/按诗号/随机漫读）、搜索与「返回诗词总览」保留。
  - 词牌细分：全库 91 个词牌，前 21 个常用词牌（踏莎行 131、蝶恋花 107、鹧鸪天 80、清平乐 76、采桑子 69、浣溪沙 61、太常引 50、朝中措 49、减字木兰花 27、菩萨蛮 26、长相思 24、临江仙 24、卜算子 24、西江月 24、破阵子 21、渔家傲 20、江城子 18、南乡子 17、点绛唇 16、浪淘沙 16、如梦令 15）加「全部词牌」，其余 70 个在「其他词牌（70）」下拉。主题「怀古咏史与读文有感」+ 词牌 共 140 首，选踏莎行 10 首、选其他词牌满江红 5 首，计数与筛选一致；清除词牌、切换体裁（词牌切七绝自动清空词牌过滤）、返回总览（全部 2103）正常。
  - 手机 390 宽度下页面无横向溢出；主题头可见可读，词牌 chips 横向滑动不撑宽页面，下拉占满容器；桌面/手机截图：视频制作/_cache/home_r3_desktop_theme.png、home_r3_desktop_tune.png、home_r3_mobile_theme.png、home_r3_mobile_tune.png；测试脚本 视频制作/_cache/_test_home_round3.mjs。浏览器控制台无脚本错误。

- 第四轮（主题视图精简 + 挑战古诗词 + 取消放大镜）实测通过（桌面 1280×900 / 手机 390×844 dsf2）：
  - 主题视图隐藏搜索框、排序、已筛选/清除、全部与我的收藏标签、全部体裁以及返回按钮；保留优选 398/精品 185/优秀 213 与五种体裁、词牌子筛选；点精品 29 首、再点取消回 221 首；点顶部「诗词总览」退出主题视图并恢复总览控件。
  - 顶部 6 项导航含「挑战古诗词」；放大镜按钮移除；点击挑战懒加载 data/poemQuiz.js（1885 题：接句 531 / 补句 531 / 作者 209 / 诗题 209 / 朝代 209 / 诗意理解 196），每轮固定 10 题、即时判分和解析、成绩页、错题回顾、历史最好成绩、再来一轮、Esc 关闭均正常；手机 390 无横向溢出，闯关弹窗从底部展开可用。
  - 截图：视频制作/_cache/home_r4_desktop_theme.png、home_r4_desktop_theme_tune.png、home_r4_desktop_quiz.png、home_r4_desktop_quiz_result.png、home_r4_mobile_top.png、home_r4_mobile_theme.png、home_r4_mobile_quiz.png；测试脚本 视频制作/_cache/_test_home_round4.mjs。控制台无项目脚本错误。

## 公网测试发布（test.bingxue2026.com）

- 线上地址：https://test.bingxue2026.com/
- 独立仓库：https://github.com/sangbinx/bingxue-home-test（Cloudflare Workers 静态资源，wrangler.toml 绑定自定义域 test.bingxue2026.com）。
- 日常更新：改完本目录文件后，在本目录执行 git add -A、git commit -m "..."、git push origin main，Cloudflare Workers Builds 会自动重新部署。
- 测试期禁止搜索引擎收录：robots.txt 与 _headers 的 X-Robots-Tag: noindex, nofollow；资源与数据 Cache-Control: no-cache, must-revalidate，手机刷新即可看到新版。
- 主站 bingxue2026.com 与主脚本在测试期不改动；计划 2027-01-01 用户验收后再合并。
