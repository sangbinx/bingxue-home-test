# 冰雪诗词 · 网站测试版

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
- 导航：电脑端往日今朝 / 诗词总览 / 诗词优选 / 主题诗词 / 诗词探索 / 挑战古诗词；右侧保留原站入口。手机端第一行品牌+原站入口、第二行完整显示 6 个导航名（不再简化），底部栏为纯文字无图标：往日今朝 / 总览 / 优选 / 主题 / 探索。

## 配色与手机适配（2026-12-27 调整）

- 顶部大标题栏使用深绿渐变 `#2e7d32` → `#1b5e20` + 白字；其余页面以浅白为主，各区域用很淡的粉/蓝/绿区分，卡片按体裁使用不同浅色，文字保持高对比度。页脚也改为浅色背景深色文字。
- 手机端（≤680px）：顶部第一行品牌+印章+原站入口、第二行 6 个完整导航（不再有放大镜），不吸顶、不显示汉堡与抽屉；固定底部 5 项文字快捷导航（往日今朝 / 总览 / 优选 / 主题 / 探索，无图标，滚动联动高亮）；首屏操作按钮 2 列，最后「下一首」通栏；主题卡 2 列×5 行；「继续探索」6 卡紧凑 2 列×3 行；诗卡单列；筛选条横向滑动；详情为底部弹出面板；底部导航、播放器和 toast 适配安全区。
- 已在 390×844（dsf 2）验证无横向溢出（scrollWidth = innerWidth = 390）：顶部三行、菜单按钮/抽屉数量 0、探索卡片 2 列、详情弹窗无标签/无多余链接、解析听播放、AI 表单单列；桌面 1280×900 验证通过：探索卡片视频双入口、AI 写诗真实生成成功、解析文字与解析录音加载成功（audio.bingxue2026.com 206）。
- 手机访问（同一 WiFi）：http://192.168.0.103:8770/ （服务绑定 0.0.0.0:8770；IP 随网络变化时以本机当前局域网 IP 为准）。

## 数据来源

- 诗词：从 C:\Users\Lenovo\Desktop\诗词馆\index.html 的 const POEMS 同步提取 2103 首（新增 2108–2111 等，按主站最新内容及修订同步），去零宽字符后写入 data/library.js。
- 榜单：poem_rankings_final.json，精品 185 + 优秀 213，去重 398。

## 节庆诗词与再看12首（2027-01-01）

- 顶部导航、页脚、手机快捷条中「节气节日」统一改为「节庆诗词」。
- `assets/tangfeng.js` 的节气轴（`initSolar`）与节庆轴（`initFestival`）各增加分页状态与「再看 12 首」按钮（`data-tf-solar-more` / `data-tf-festival-more`），每次点击追加 12 首，全部显示后按钮隐藏；切换所选节气/节庆时重置为 12 首；版本 `tangfeng.js?v=4`。
- `assets/mobile-enhance.js?v=5` 快捷条同步文案；`index.html` 同步版本号。
- 本地无头 Edge 测试 `视频制作/_cache/节庆诗词与再看12首_20270101/_test_celebrate_more.mjs`：测试站与生产 feature 本地副本均通过 22 项检查（标签、版本、节气/节庆分页加载与重置、手机快捷条、无横向溢出）。
- 页面上的数量、标题与搜索提示均由脚本按实际数据动态生成；未修改规范格式库、未修改诗词馆任何文件、未推送 GitHub、未部署线上。

## 接入原站的接口（assets/bridge.js，version 1.3.0）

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
- BXBridge.editAuth(token)（GET /auth Bearer 校验编辑口令，成功返回 ok:true）
- BXBridge.saveCloudEdit(pid, edited, token)（POST /edit 保存云端修订，edited={title,date,body}，请求体 poem_id + edited_body JSON 字符串）
- BXBridge.changeEditPassword(token, newPassword)（POST /change-password 修改编辑口令）
- BXBridge.editTokenKey（当前为 bx_poem_edit_token_v1，页面用 sessionStorage 保存口令）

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

## 第五轮（2026-12-27）：诗词交流区（方案二）与首页四项精简

### 首页精简
- 顶部导航取消「往日今朝」（打开首页即进入往日今朝；桌面导航保留 诗词总览 / 诗词优选 / 主题诗词 / 诗词探索 / 挑战古诗词）；顶部右侧新增「诗词交流」入口按钮，保留「原站入口」。
- 删除首屏「BINGXUE POETRY · 往日今朝」整行。
- 手机端日期改点号显示（如 2026.12.27 · 星期日），桌面端保留原中文日期。
- 取消每首诗词上方体裁小标题（首屏、诗库/优选卡片、详情弹窗与赏解析弹窗同步去掉）；诗库筛选用的体裁按钮与词牌筛选保留。
- 「继续探索」6 卡中的原站首页卡替换为「诗词交流区」（原站入口仍保留在顶部与页脚）。

### 诗词交流区（独立 Worker + D1 + R2）
- 后端目录：talkworker/（src/index.js、schema.sql、wrangler.toml）；Worker 名 bingxue-talk-api，自定义域 https://talk-api.bingxue2026.com/。
- D1 测试库：poem_talk_test（id 5bf0ff1c-8bfd-490e-ab72-23ff02749305），表 posts / comments / likes / favorites / reports / users / rates。
- R2：复用 poem-audio-cache 桶的 talk/ 前缀（talk/image/YYYY/MM/、talk/audio/YYYY/MM/），访问域名 https://audio.bingxue2026.com。
- 前端模块：assets/talk.js（IIFE，window.BXTalk.open/close）；服务器基址默认 https://talk-api.bingxue2026.com（可用 window.BX_TALK_API_BASE 覆盖）。
- 用户身份：昵称即可（访客标识 localStorage bx_talk_client_id_v1）；审核：先发后审，含链接/敏感词自动转待审；图片最多 9 张（客户端压缩 1400px JPEG），语音录制最长 180 秒，图片与语音一期同时上线。
- 入口：顶部「诗词交流」按钮、探索区「诗词交流区」卡、页脚「诗词交流区」、诗词详情「留言交流」按钮（自动关联该诗号并预填关联）。
- 功能：交流区/留言板切换；最新/热门/精选排序；话题筛选（每日一诗/同题诗/格律探讨/朗诵配图/诗友问答/随心聊）；发帖（标题、正文、图片、语音、关联诗词）、评论、点赞、收藏、举报、九宫格看图；管理后台（口令登录，帖子审核通过/隐藏/删除/置顶/加精/管理员回复，评论审核，举报处理，用户禁言）。管理口令保存在 Worker Secret，不写入仓库、README 或前端文件。
- API：GET /api/health；GET|POST /api/posts；GET|POST /api/posts/:id/comments；POST /api/posts/:id/like；POST /api/posts/:id/favorite；POST /api/comments/:id/like；POST /api/reports；POST /api/upload；管理接口 GET /api/admin/data、POST /api/admin/action、POST /api/admin/reply（需 X-Admin-Token）。
- 部署：talkworker/ 下用 wrangler（账户 ID 06a6c984e40a23f9b5ab5dada763654b，token 读用户环境变量 D1_API_TOKEN）执行 d1 execute schema.sql --remote、deploy、secret put ADMIN_TOKEN；主站测试站静态发布仍由根目录 wrangler.toml 自动构建，.assetsignore 已排除 talkworker/。
- 备份：视频制作/_cache/首页改造测试版_备份_第五轮_20261227/。
- 主站 bingxue2026.com、诗词馆、诗词网站.py 与 冰雪诗词_规范格式.txt 均未改动。

### 第五轮验证与测试数据清理（2026-12-27）
- 桌面 1280×900 与手机 390×844（dsf 2）实测通过：顶部无「往日今朝」、右侧「诗词交流」+「原站入口」保留、首屏无 BINGXUE POETRY 行、手机日期点号显示、诗词体裁小标题已移除、探索区 6 卡为诗词优选/诗词目录/视频播放厅/诗词交流区/学习中心/AI写诗；诗词详情「留言交流」可带入诗号。
- 交流区功能闭环：发帖（纯文字/带图）、评论、点赞、收藏、举报、九宫格看图、管理后台与举报处理均验证通过；管理接口 hide/approve 评论、resolve 举报、ban/unban 用户全部通过（禁言时发帖返回 403）。
- 图片问题定位与修复：audio.bingxue2026.com 开启防盗链后，本地 8770 Referer 请求返回 403 text/plain，被浏览器判为 net::ERR_BLOCKED_BY_ORB；已在 assets/talk.js 为交流区图片与语音加 referrerpolicy="no-referrer" 与公共域 r2.dev 回退（error 时自动切换一次），复测测试图 naturalWidth=800、点击九宫格正常。
- 语音录制闭环：用带虚拟麦克风的 headless Edge 9224 实测录制 3 秒（42 KB webm）→ 上传 R2 → 提交新帖成功，语音地址为 audio.bingxue2026.com/talk/audio/...；录制、停止、试听、发布全流程无脚本错误。
- 测试数据清理：D1 poem_talk_test 的 posts/comments/likes/favorites/reports/users/rates 全部删除并确认 0 行，R2 poem-audio-cache 的 talk/ 前缀 4 个测试对象已删除并确认列表为空；测试后不再创建留言。

## 第六轮（2026-12-27）：手机导航按钮、首屏精简、交流区精简与读题语音

### 首页
- 手机顶部导航五项（诗词总览 / 诗词优选 / 主题诗词 / 诗词探索 / 挑战古诗词）改为浅色描边圆角药丸按钮，与右侧「诗词交流」「原站入口」标识一致；390px 宽度下仍保持同一行，无横向溢出。
- 手机首屏按钮区：「听朗诵 / 赏解析」各占半行；下一行「复制全文 / 收藏」收窄，将「下一首 →」放在收藏右侧同一行。
- 删除首屏下方「每天一首 · 诗画古今 · 第N首」和右侧诗词卡片下方「每日一诗 · 第N首」；分享卡片上的日期行同步去掉「第N首」。

### 诗词交流区
- 发帖区精简：保留昵称（必填）+ 正文输入 + 图片/语音/发布；隐藏标题输入框、上方话题按钮、「先发后审 · 昵称即可发言」提示语以及下方话题筛选行，保留范围（全部诗友/诗词留言/自由交流）与排序（最新/热门/精选）。
- 录音停止后音频行增加「发送语音」按钮；仅录制语音、不填正文也可发布（正文自动填为「语音留言」）。

### 挑战古诗词读题语音
- assets/quiz.js 接入学习中心预生成朗读语音：沿用 speechClean 与 FNV-1a64 哈希规则（音色 edge-zh-CN-XiaoxiaoNeural），先请求 https://audio.bingxue2026.com/TTS/zh/<hash>.mp3，失败回退 https://pub-1f89bdd823e748d3b468bb1566f0c2a5.r2.dev/TTS/zh/<hash>.mp3，再失败回退浏览器 speechSynthesis。
- 题面新增「🔊 读题」按钮（播放中显示「⏹ 停止」可重读/停止）；每道新题自动读题，选择答案后不重复读题，改用本地语音播报「回答正确 / 正确答案是…」；关闭弹窗、查看成绩或切换题目时停止旧朗读。

### 第六轮验证（2026-12-27）
- 测试脚本：视频制作/_cache/_test_home_round6.mjs（Edge 9222 + 本地 8770，桌面 1280×900 / 手机 390×844 dsf2）。
- 桌面：heroNote/art-caption/slipNum 均不存在；交流区标题输入框、话题区、提示语、话题筛选 DOM 均为 0，范围/排序各 3 项保留；模拟录音停止后出现「发送语音」，仅语音提交 payload 为 content=语音留言、tags=[]、带 audio_url（fetch 被本地 stub，不产生线上数据）。
- 手机：五项导航药丸均 999px 圆角、26px 高、14% 透明白底、390 宽溢出 0；「听朗诵/赏解析」各 177px 一行，「复制全文 78px / 收藏 69px / 下一首 199px」同一行且下一首在收藏右侧；无横向溢出。
- 挑战古诗词：自动读题生成的 URL 与学习中心哈希算法一致（示例「床前明月光」的下一句 → https://audio.bingxue2026.com/TTS/zh/70a80c97a43662f2.mp3），读题中按钮显示「⏹ 停止」；答题后下一题自动切换新语音 URL；控制台无项目错误。
- 截图：视频制作/_cache/home_r6_desktop.png、home_r6_mobile_top.png、home_r6_mobile_actions.png、home_r6_talk_desktop.png、home_r6_talk_voice.png、home_r6_mobile_talk.png、home_r6_quiz.png、home_r6_quiz2.png。
- 备份：视频制作/_cache/首页改造测试版_备份_第六轮_20261227/。


## 第七轮（2026-12-27）：唐诗三百首检索页、宋词入口与分享/交流区修复

### 用户要求
- 挑战古诗词副标题去掉「小学+初中合并」，保留「共 1885 题 · 每轮 10 题」。
- 隐藏交流区帖子与评论的举报按钮。
- 改进分享卡片：系统分享在手机无反应、复制图片提示成功但微信输入框无法粘贴；保存图片可用，需补充可用路径与清晰提示。
- 修复手机从顶部「诗词交流」按钮打开时，退出/管理按钮被地址栏遮挡的问题（从「诗词探索」入口打开正常）。
- 「诗词探索」新增「唐诗300首」「宋词300首」入口；唐诗读取工作区 唐诗三百首.txt 做独立检索页；宋词入口先占位，待后续提供选本文件。

### 首页与挑战古诗词
- 顶栏「挑战古诗词」弹窗副标题改为「共 1885 题 · 每轮 10 题」，加载文案同步简化。
- 交流区帖子卡片、评论行移除举报按钮渲染；举报后端与管理逻辑保留，页面不再展示入口。
- 手机端顶部「诗词交流」弹窗（#talkModal）改为全屏安全区布局：隐藏背景遮罩、padding 0、100dvh 高度，顶部加入 safe-area-inset-top，标题栏自动换行，关闭按钮贴顶，确保从任意入口打开时「刷新 / 管理 / ×」可见可点。
- 探索区新增 8 张卡：诗词优选、诗词目录、视频播放厅（爷孙诗语/爷孙健身）、唐诗300首、宋词300首（即将上线）、学习中心、诗词交流区、AI写诗。宋词卡片带 is-coming 虚线样式，点击提示「宋词300首即将上线，等宋词选本文件补齐后开放。」。

### 分享卡片改进
- 根因：微信内置浏览器/输入框通常不支持粘贴图片，部分浏览器也不支持 navigator.share 文件分享；原按钮禁用或静默失败让用户以为功能坏掉。
- 分享弹窗按钮顺序改为：复制文字、保存图片、系统分享、复制图片。
- 新增「复制文字」：复制标题+作者+日期+正文全文到剪贴板，toast「已复制文字，可到微信输入框粘贴」。
- 「保存图片」toast 改为「已保存分享卡片，可到手机「下载」或相册中发送」。
- 「系统分享」仅在实际调用时不支持或失败才给出明确提示；存在 navigator.share 但缺少 navigator.canShare 时允许尝试（catch 后提示），避免误判禁用。
- 「复制图片」提示同时说明微信输入框通常仅支持粘贴文字，发图优先用「保存图片」或「复制文字」。

### 唐诗三百首检索页
- 新文件：tangshi.html、assets/tangshi.js、assets/tangshi.css、data/tangshi.js；数据生成脚本 视频制作/_cache/build_tangshi.py。
- 数据源：工作区 唐诗三百首.txt（320 首，保留原文，第 243 首玉台体缺字「莫是□砧归。」保留 □）。统计：320 首、77 位诗人；五绝 36、七绝 60、五律 92、七律 55、古体 77；作者按作品数排序：杜甫 39、李白 34、王维 29、李商隐 24、孟浩然 15 等。
- 功能：按编号 1–320/标题/作者/诗句搜索；诗体筛选（全部/五绝/七绝/五律/七律/古体）；作者筛选（全部 + 常用作者 tags + 「全部诗人 (77)」展开作者索引，含作品数）；排序（诗号/作者等）；本地收藏 localStorage bx_tangshi_favorites_v1；每页 24 首加载更多；详情弹窗全文、复制全文、上一首/下一首、Esc/方向键关闭、随机一首、hash 深链；移动端作者 tags 横向滚动、作者索引单独一行，页面无横向溢出。
- 入口：探索区「唐诗300首」卡和首页链接均跳转 tangshi.html；页面顶部「← 返回诗词探索」返回首页。

### 第七轮测试与截图（2026-12-27）
- 测试脚本：视频制作/_cache/_test_home_round7.mjs（Edge 9222 + 本地 8770，桌面 1280×900、手机 390×844 dsf2），全部通过，控制台 errors=[]。
- 桌面：探索区 8 卡；挑战弹窗副标题「共 1885 题 · 每轮 10 题」并可关闭；分享弹窗 4 按钮均可用，stub clipboard 验证复制文字 toast、复制图片 toast、系统分享缺失提示、保存图片 download 文件名；交流区 reportButtons=0、昵称保留、范围/排序各 3 项、无横向溢出；唐诗页 320 首/77 作者、李白搜索结果 37 首、七绝 60 首、作者杜甫 39 首、月下独酌/春眠/001 均命中 1 首、作者索引 77、收藏/详情/复制/下一首/关闭均正常。
- 手机：390 宽首页/唐诗页/详情无横向溢出；从顶部入口和探索卡打开交流区时关闭与管理按钮 top=12/24、均可见可点。
- 截图：视频制作/_cache/home_r7_desktop.png、home_r7_desktop_share.png、home_r7_mobile_talk_header.png、home_r7_tangshi_desktop.png、home_r7_tangshi_mobile.png、home_r7_tangshi_detail.png、home_r7_mobile_top.png。
- 备份：视频制作/_cache/首页改造测试版_备份_第七轮_20261227/。
- 主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt 与 唐诗三百首.txt 原文均未改动。

## 第八轮（2026-12-28）：诗词编辑入口/修改口令、交流管理改口令、唐诗完善

### 用户要求
- 首页诗词详情恢复编辑entry；输入口令后提供修改口令小窗；交流管理登录后同样提供修改口令入口。
- 唐诗三百首：全部诗人(77)默认隐藏、点击才展开；详情两句一行节省空间；每首详情增加「听录音」（本轮补上音频）和「赏解析」（先加按钮，解析内容后续提供）。

### 首页诗词编辑与修改口令
- assets/bridge.js 升 1.3.0：新增 editAuth / saveCloudEdit / changeEditPassword，请求 Worker poem-edit.bingxue2026.com，带 Bearer 口令；editTokenKey 为 bx_poem_edit_token_v1。
- index.html：加载 style.css / bridge.js / app.js / quiz.js / talk.js 均改 ?v=8；新增 #editModal。
- assets/app.js：诗词详情新增「✏️ 编辑诗词」按钮；两步弹窗（口令验证 → 标题/日期/正文编辑）；保存后更新 editsMap/全页与详情弹窗；修改口令小面板（新口令 8–64 位，两次一致）；401 提示口令失效回登录步；Esc/Enter 处理。
- Worker poem-edit-worker（src/index.js 298 行）改为 PBKDF2-SHA256(100000, 16B salt) 存 D1 admin_settings.password_hash，无哈希回退 env.EDIT_TOKEN；新增 POST /change-password；D1 poem_edits 已建 admin_settings 表；wrangler deploy 成功（Version ID 1795eef5-0a9f-476a-8fd2-239256625e4e）。

### 交流区管理改口令
- assets/talk.js：管理后台头部新增「修改口令」按钮 #adminPwdBtn 与口令面板（#adminNewPwd/#adminNewPwd2/#adminPwdSaveBtn/#adminPwdCancelBtn）；POST /api/admin/password 带 X-Admin-Token 与 {new_password}，成功后更新 sessionStorage token。
- talkworker/src/index.js + schema.sql：admin_settings 表与服务端改口令接口；wrangler deploy 成功（Version ID fcb991b8-e7a6-4fdb-8c7f-8be254c85e5d）；D1 poem_talk_test 已建 admin_settings 表。

### 唐诗三百首完善
- 作者索引：.ts-author-index[hidden]{display:none} 修复 hidden 被 display:grid 覆盖；默认隐藏（77 项），点「全部诗人(77)」展开，选作者或再次点击收起。
- 详情正文两句一行（pairedBodyText：每两句合并一行、奇数末句单独），复制仍逐句；详情字号 19px/行高 1.85（手机 17px/1.8）。
- 详情按钮：▶ 听录音（主色）、赏解析（蓝色）、复制全文、收藏；切换/关闭详情停止上一首音频。
- 听录音：audioUrls 双域 https://audio.bingxue2026.com/tangshi/<id>_poem.mp3 优先，失败回退 https://pub-1f89bdd823e748d3b468bb1566f0c2a5.r2.dev/tangshi/<id>_poem.mp3；播放/暂停切换、loading 状态、onended 复位。
- 320 首唐诗 TTS 已生成并上传 R2 前缀 tangshi/（320/320 成功，ContentType audio/mpeg），公网抽检 001/320 两个域名均 206 audio/mpeg。
- 赏解析按钮当前 toast：「这首唐诗的解析内容正在整理中，稍后再来查看。」解析内容待用户提供后再接入。

### 第八轮验证（2026-12-28）
- Node --check：assets/app.js、bridge.js、talk.js、tangshi.js、quiz.js 全部通过。
- 本地 Edge 9222 + 8770 CDP 测试（_test_home_round8.mjs）exit 0、errors []：
  - 首页详情出现「✏️ 编辑诗词」；口令步 → 表单显示原标题/日期/正文；改口令面板存在且 payload 正确；保存 payload {poem_id:"2111", edited_body:"{title,date,body}"}、Bearer 口令正确（测试用 fetch stub，不改线上数据）；toast「已保存云端修订」。
  - 交流管理「修改口令」面板存在，payload {new_password}、X-Admin-Token 正确（同样 fetch stub）；toast「管理口令已修改」。
  - 唐诗作者索引初始 hidden=true、display:none、77 项；点击展开 grid、aria-expanded=true；选作者后收起且找到 39 首（杜甫）。
  - 唐诗 001《感遇四首之一》正文 10 句显示 5 行（两句一行：孤鸿海上来，池潢不敢顾；…）；按钮顺序 听录音/赏解析/复制全文/收藏/上一首/下一首。
  - 听录音加载 https://audio.bingxue2026.com/tangshi/001_poem.mp3，按钮变「⏸ 暂停」，再点变回「▶ 听录音」；赏解析 toast 正确。
  - 手机 390×844：无横向溢出（overflow 0），详情正文 17px/30.6px、5 行。
- 线上 Worker 抽查：poem-edit.bingxue2026.com 根 200；错误口令 /auth 与 /change-password 均 401；talk-api.bingxue2026.com 错误口令 /api/admin/data 与 /api/admin/password 均 401，原管理口令 /api/admin/data 200（口令哈希未写入前回退 env 管理模式正常）。
- 截图：视频制作/_cache/home_r8_edit_form.png、home_r8_edit_saved.png、home_r8_talk_admin_pwd.png、home_r8_tangshi_authors.png、home_r8_tangshi_detail.png、home_r8_tangshi_detail_mobile.png。
- 备份：视频制作/_cache/首页改造测试版_备份_第八轮_20261228/。
- 主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、唐诗三百首.txt 原文均未改动。

## 第九轮（2026-12-28）：手机底部栏、唐诗复制与 320 首赏析

### 用户要求
- 手机底部标签去掉图标只留文字；今朝改为「往日今朝」，其余名称不变；按钮尽量下排贴近系统导航，减少占屏。
- 唐诗三百首复制文本改为一句一行→两句一行（与详情显示一致）。
- 接入工作区「唐诗三百首解析」目录 320 个 txt，点赏解析显示第几首、体裁、题目、作者与赏析；由实现方决定是否保留原文。

### 改动
- index.html：.mobile-tabbar 5 个 a 去掉 <svg>，只留文字「往日今朝 / 总览 / 优选 / 主题 / 探索」；样式引用改 assets/style.css?v=9。
- assets/style.css：底部导航压缩为纯文字小按钮（padding 2px 4px + 安全区，12px 高 1.15 行高，去除图标列与间距）；680px 下 body 底部留白/播放器/提示 toast 基线从 48px 级降到 36px（+ env(safe-area-inset-bottom)）。
- assets/tangshi.js：copyPoem 改用 pairedBodyText(p)，复制正文与显示一致（两句一行，奇数末句单独）；新增研究视图：openAnalysis / renderAnalysis / closeAnalysis，赏解析按钮改为打开 #tsAnalysis，而不是提示占位；关闭详情同步关闭赏析；Esc 优先关赏析。
- tangshi.html：新增 #tsAnalysis 弹窗；按顺序加载 data/tangshi.js、data/tangshi_analysis.js?v=9、assets/tangshi.js?v=9、assets/tangshi.css?v=9。
- assets/tangshi.css：赏析弹窗样式（原文 17px/1.8 楷体、赏析 16px/1.95、手机 15px/1.9），操作区提供「← 返回原文」。
- 决策：赏析内容多处引用诗句，弹窗保留原文（两句一行）在「原文」区，下方「赏析」区；头部显示「第 N 首 · 体裁 · 唐诗三百首」、题目、作者。
- 数据：源目录 唐诗三百首解析（实为「三百」而非「300」），320 个 txt（001–320）全部非空，无 HTML 特殊字符；生成脚本 视频制作/_cache/build_tangshi_analysis.mjs 输出 首页改造测试版/data/tangshi_analysis.js（window.BX_TANGSHI_ANALYSIS，320 条，140439 字节）。源 txt 只读未改动。

### 第九轮验证（2026-12-28）
- Node --check assets/tangshi.js、data/tangshi_analysis.js 通过。
- 本地 Edge 9222 + 8770 CDP 测试 _test_home_round9.mjs exit 0、errors []：
  - 手机 390×844：底栏 labels 往日今朝/总览/优选/主题/探索、svg 0、bar top 819 height 25 bottom 844（贴近视口底）、无横向溢出。
  - 唐诗 analysisMap 320 条全部非空；001 详情正文 10 句显示 5 行；复制文本正文 5 行（两句一行），标题+作者+空行+正文格式。
  - 001 赏解析弹窗：meta「第 001 首 | 古体 | 唐诗三百首」、标题「感遇（四首之一）」、作者张九龄、原文 5 行、赏析全文加载；「← 返回原文」回详情；Esc 先关赏析再关详情。
  - 手机 #320：第 320 首 | 七绝 | 唐诗三百首、金缕衣、杜秋娘、赏析可读、overflow 0。
- 线上验证：提交 948da75 推送后 Cloudflare 自动部署，_test_home_round9_live.mjs 对 https://test.bingxue2026.com/ 实测全部通过（底栏 5 项无图标、复制两句一行、001/320 赏析与原文、返回与 Esc 层级、手机无溢出），errors []。
- 截图：视频制作/_cache/home_r9_mobile_nav.png、home_r9_tangshi_analysis.png、home_r9_tangshi_analysis_mobile.png。
- 备份：视频制作/_cache/首页改造测试版_备份_第九轮_20261228/。
- 主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、唐诗三百首.txt、唐诗三百首解析/*.txt 均未改动。

## 第十轮（2026-12-28）：宋词三百首页面与录音

### 用户要求
- 已把《宋词三百首.txt》放入工作区，参照唐诗三百首完善文字展示与听录音；赏解析下一轮再做。

### 数据与决策
- 源文件 宋词三百首.txt（只读）：实际收录 **280 首**（编号 001–280，连续），83 位词人、167 个词牌；页面如实显示 280 首，并注明来源。
- 宋词正文每行是长短不一的词句，详情/卡片/复制统一「一行一句」保留原文（不套用唐诗两句一行，避免长句拼接超长行）；复制格式同唐诗：标题\n作者\n\n正文。
- 赏解析本轮为占位提示：「这首宋词的解析内容正在整理中，稍后再来查看。」

### 改动
- 新增 首页改造测试版/songci.html（宋词三百首页面：搜索、词牌筛选、词人筛选、排序、收藏、随机、卡片列表每页 24、详情弹窗、听录音、复制全文、赏解析占位、hash 深链）。
- 新增 首页改造测试版/data/songci.js（由 视频制作/_cache/build_songci_data.mjs 解析 宋词三百首.txt 生成，window.BX_SONGCI：source/total 280/authorCount 83/tuneCount 167/genres/authors/tunes/poems；约 171KB）。
- 新增 首页改造测试版/assets/songci.js（与唐诗页同体验：词牌/词人 chips 各显示前 10 + 「全部词牌（167）」「全部词人（83）」可展开索引、初始隐藏、选后收起；AUDIO_BASES 自定义域优先、r2.dev 回退，录音路径 /songci/<id>_poem.mp3；播放防串音、切首自动停止；收藏 key bx_songci_favorites_v1）。
- 首页改造测试版/assets/songci.css（以 tangshi.css 的 ts-/ts 前缀改为 sc-/sc 生成，追加宋词卡片配色 --accent:#b23a2e;--tint:#fff3ef）。
- 首页改造测试版/assets/app.js：FEATURES 中 songci 去掉 comingSoon，desc 改「280 首 · 83 位词人 · 按词牌与作者检索」；openFeature songci 改为跳转 songci.html（原 toast 占位删除）。
- 首页改造测试版/index.html：assets/app.js?v=8 升为 ?v=10。
- 录音：视频制作/_cache/gen_songci_audio.py（edge-tts zh-CN-XiaoxiaoNeural rate -5%，文本「《标题》，作者。」+正文按行 \n 拼接）生成 280 个 MP3 到 视频制作/_cache/songci_audio/songci/<id>_poem.mp3 + 视频制作/_cache/songci_audio_manifest.jsonl；视频制作/_cache/upload_songci_audio.py 上传 R2 前缀 songci/，280/280 成功（Content-Type audio/mpeg）。
- 备份：视频制作/_cache/首页改造测试版_备份_第十轮_20261228/（index.html、assets/app.js、README.md）。

### 第十轮验证（2026-12-28）
- Node --check assets/songci.js、data/songci.js、assets/app.js 通过。
- 音频双域抽查（Range 0-1023）：https://audio.bingxue2026.com/songci/001_poem.mp3、.../280_poem.mp3 与 r2.dev 对应地址均 HTTP 206、audio/mpeg。
- 本地 Edge 9222 + 8770 CDP 测试 视频制作/_cache/_test_home_round10.mjs exit 0、errors []：
  - 首页服务卡「宋词300首」desc「280 首 · 83 位词人 · 按词牌与作者检索」，点击跳转 /songci.html。
  - 页面数据 280 首/83 词人/167 词牌；统计「280 首 83 位词人 167 个词牌」；初始显示 24 张卡片，找到 280 首（已显示 24 首）；搜索占位「按词号 1–280、词牌、作者或词句搜索…」。
  - #scAuthorIndex / #scTuneIndex 初始 hidden 且 display:none；点「全部词人（83）」展开 grid 83 项，选吴文英索引收起、找到 25 首；点「全部词牌（167）」展开 167 项，选贺新郎索引收起、找到 9 首。
  - 搜索「苏轼」找到 10 首，作者均为苏轼；001《湘春夜月》黄孝迈正文 9 句显示 9 行（一行一句）、meta「第 001 首 | 宋词 | 宋词三百首」、按钮顺序 ▶听录音/赏解析/复制全文/♡收藏/上一首/下一首。
  - 复制正文 9 行与原文数组完全一致；赏解析显示占位 toast「这首宋词的解析内容正在整理中，稍后再来查看。」且不打开赏析弹窗。
  - 001 听录音按钮变「⏸ 暂停」（audio.bingxue2026.com/songci/001_poem.mp3 真实播放）；点下一首切到 002《瑞鹤仙》并停止播放（按钮回到 ▶ 听录音，hash #002）。
  - 手机 390×844：直达 #280《念奴娇》张孝祥正文 8 句显示 8 行、无横向溢出（overflow 0）；听录音变 ⏸ 暂停；列表无横向溢出。
- 截图：视频制作/_cache/home_r10_songci_authors.png、home_r10_songci_detail.png、home_r10_songci_mobile_detail.png、home_r10_songci_mobile_list.png。
- 主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、宋词三百首.txt 原文均未改动。


## 第十一轮（2026-12-28）：宋词三百首赏析接入（首批 20 首）

### 用户要求
- 先把工作区现有的 20 首宋词赏析接入上线，跑通完整流程；剩余 260 首以后补传文件再统一重跑。

### 数据与决策
- 源目录 宋词三百首_赏析/（只读）现有 001–020 共 20 个 txt；每篇结构：首行编号+标题、第二行作者、空行、四段【创作背景】【名句与难词】【意象与意境】【作者心怀】、空行、`—— 原词 ——` 及原词。
- 比对 首页改造测试版/data/songci.js：20 篇的编号、标题、作者与现有宋词数据 20/20 一致。
- 解析只取四段赏析文字（去掉开头编号/标题/作者行与末尾原词段），原文继续用 data/songci.js 的正文展示，避免重复；赏析弹窗比照唐诗：顶部 meta「第 N 首 · 宋词 · 宋词三百首」+ 标题 + 作者 + 「原文」区（一行一句）+「赏析」区（多行保留四段换段）+「← 返回原文」按钮；没有赏析的 021–280 显示占位「这首宋词的解析内容正在整理中，稍后再来查看。」。
- 交互：Esc 先关赏析再关详情；返回按钮/遮罩/关闭叉只关赏析并回焦点到详情「赏解析」；关闭详情同时关闭赏析。

### 改动
- 新增 视频制作/_cache/build_songci_analysis.mjs（读 宋词三百首_赏析/*.txt，校验编号三位数字、`—— 原词 ——` 分隔、四段标题齐全、去重，生成 data/songci_analysis.js 为 window.BX_SONGCI_ANALYSIS = { "001": "...", ... }；当前 20 条 001–020，14703 字节）。
- 新增 首页改造测试版/data/songci_analysis.js（window.BX_SONGCI_ANALYSIS，20 条）。
- 首页改造测试版/songci.html：新增 #scAnalysis 弹窗（跟唐诗 #tsAnalysis 同结构），加载 data/songci_analysis.js?v=1、assets/songci.js?v=2、assets/songci.css?v=2；页脚注明「赏析内容分批整理中（首批 20 首已上线）」。
- 首页改造测试版/assets/songci.js：state 加 analysisId；新增 renderAnalysis/openAnalysis/closeAnalysis；赏解析由占位 toast 改为打开 #scAnalysis；closeDetail 调 closeAnalysis；Esc/方向键优先处理赏析弹窗。
- 首页改造测试版/assets/songci.css：沿用第十轮已随 tangshi.css 带入的 .sc-analysis-label/.sc-analysis-poem/.sc-analysis-text/.sc-analysis-actions（仅升版本号）。
- 备份：视频制作/_cache/首页改造测试版_备份_第十一轮_20261228/（songci.html、assets/songci.js、assets/songci.css、README.md）。

### 第十一轮验证（2026-12-28）
- Node --check assets/songci.js 通过。
- 本地 Edge 9222 + 8770 CDP 测试 视频制作/_cache/_test_home_round11.mjs exit 0、errors []：
  - window.BX_SONGCI_ANALYSIS 20 条，001–020，001 文本 237 字符。
  - 桌面 001《湘春夜月》黄孝迈：meta「第 001 首 | 宋词 | 宋词三百首」，原文 9 句显示 9 行且与 data 一致，赏析四段【创作背景】【名句与难词】【意象与意境】【作者心怀】齐全，无「原词」重复段，有「← 返回原文」按钮。
  - 点返回按钮：赏析关闭、详情仍开；再开赏析按 Esc：先关赏析详情仍在，再按 Esc 关详情。
  - #020《临江仙》晏几道有赏析（含【作者心怀】）；#021《蝶恋花》无数据，显示占位「这首宋词的解析内容正在整理中，稍后再来查看。」。
  - 手机 390×844：001 赏析无横向溢出（overflow 0），赏析 15px/28.5px，弹窗宽 390。
- 截图：视频制作/_cache/home_r11_songci_analysis.png、home_r11_songci_analysis_mobile.png。
- 主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、宋词三百首.txt、宋词三百首_赏析/*.txt 均未改动。




## 第十二轮（2026-12-28）：宋词赏析 280 首全部上线 + 两页空状态块修复 + 词牌/词人筛选行统一

### 用户要求
- 宋词三百首赏析 280 首全部解析内容已在工作区，接入上线；
- 唐诗三百首、宋词三百首在未筛选时第一页 24 首后仍冒出「没有找到相应…清除筛选」空状态块（位于「再显示 N 首」按钮上方），应只在真的无结果时显示；
- 宋词三百首「词牌：全部 280 … 全部词牌（167）」与「词人：全部 … 全部词人（83）」的表述与排布改成一致。

### 改动
- 运行 视频制作/_cache/build_songci_analysis.mjs（源 宋词三百首_赏析/*.txt 280 个只读）：生成 首页改造测试版/data/songci_analysis.js，window.BX_SONGCI_ANALYSIS 共 280 条（001–280），236351 字节；每篇均含四段【创作背景】【名句与难词】【意象与意境】【作者心怀】。
- 首页改造测试版/assets/tangshi.css：新增 .ts-empty[hidden]{display:none} 与 .ts-active[hidden]{display:none}（原 .ts-empty 写 display:flex 覆盖了 hidden 属性）。
- 首页改造测试版/assets/songci.css：新增 .sc-empty[hidden]{display:none} 与 .sc-active[hidden]{display:none}；.sc-author-row 扩展到 .sc-tune-row（桌面 flex-wrap:wrap、chips flex:1；手机 390 两行均为 grid：标签+c 横滑 chips 第一行、全部词牌/全部词人按钮第二行左对齐）。
- 首页改造测试版/assets/songci.js：renderTuneChips 的「全部 280」改为「全部」，与词人行一致（总数仍由「找到 280 首」与页面统计展示）。
- 首页改造测试版/songci.html：#scTuneChips 加 class sc-tune-chips；页脚改为「赏析内容已全部上线（共 280 首）」；版本号升级：songci.css?v=3、data/songci_analysis.js?v=2、assets/songci.js?v=3。
- 首页改造测试版/tangshi.html：tangshi.css?v=10。
- 备份：视频制作/_cache/首页改造测试版_备份_第十二轮_20261228/（songci.html、tangshi.html、assets/songci.css、assets/songci.js、assets/tangshi.css、data/songci_analysis.js、README.md）。
- 测试脚本：视频制作/_cache/_test_home_round12.mjs（内置本地 8770 静态服务 + 无头 Edge 9223 CDP；BASE 环境变量可切线上）。

### 第十二轮验证
- 本地（http://127.0.0.1:8770/）通过 ok:true、errors []：
  - 唐诗：初始 24 卡，「没有找到」块 hidden=true 且 computed display=none，再显示按钮可见（「再显示 24 首（还剩 296 首）」）；点更多变 48 卡且空块仍 none；无结果搜索时才显示空块（flex）并隐藏更多按钮；清除筛选恢复 24 卡。
  - 宋词：初始 24 卡，空状态块 hidden/display:none，再显示按钮可见（「再显示 24 首（还剩 256 首）」）；无结果时才显示空块；window.BX_SONGCI_ANALYSIS 280 条 001–280；#280《念奴娇》张孝祥赏析四段齐全无占位、#021 有赏析无占位；页脚显示已全部上线（280 首）。
  - 筛选行：桌面与手机 390 下词牌行与词人行的 display/flexWrap/alignItems/gap/位置/«chips» 滚动属性完全一致，首枚均为「全部」，按钮为「全部词牌（167）」「全部词人（83）」；手机无横向溢出（overflow 0），词牌/词人 chips 均 nowrap + overflow-x:auto，按钮在第二行左对齐（更多按钮 top 41、left 0）。
  - 唐诗手机 390 无横向溢出。
- 线上（https://test.bingxue2026.com/，commit b7bf919 部署后实测）通过 ok:true、errors []：与本地结果一致（唐诗/宋词初始空块 display:none、24 首可连续加载、无结果才显示空块且可清除恢复；宋词 280 条赏析 001–280，#280《念奴娇》张孝祥与 #021 均无占位；词牌/词人筛选行桌面与手机 390 布局一致、手机无横向溢出）。
- 截图：视频制作/_cache/home_r12_tangshi_desktop.png、home_r12_songci_desktop.png、home_r12_songci_mobile.png、home_r12_tangshi_mobile.png。
- 主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、宋词三百首.txt、宋词三百首_赏析/*.txt 均未改动。

## 第十三轮（2026-12-28）：改造版首页全面审查三遍 + 修正小问题

### 用户要求（m20149）
- 把整个改造版网页文件从头到尾逐行认真审查三遍；
- 连同第十二轮发现的 songci.css 畸形 CSS 一并解决；
- 过程中再发现类似小问题一并解决；涉及功能改变或大版面调整的大问题必须先汇报、等同意再改。

### 审查方式
- 第一遍：逐行读完 首页改造测试版/ 下全部前端文件与配置：index.html、tangshi.html、songci.html、assets/{app.js,bridge.js,quiz.js,talk.js,tangshi.js,songci.js,style.css,tangshi.css,songci.css,seal.svg}、data/*.js（数据文件做结构与字段抽检）、talkworker/src/index.js、talkworker/schema.sql、poem-edit-worker/src/index.js、wrangler.toml、_headers、.assetsignore、robots.txt、README.md。
- 第二遍：逐行复读全部 JS 与 HTML/弹窗标记，核对数据字段与事件绑定（如 #navChallenge 的 click 绑定、songci poems.title 即词牌名、两站弹窗 data-* 属性）。
- 第三遍：对照全部修改点与关联代码（modal 状态、异步竞态、分页/收藏、hash 同步、CSS 生效）复核，并用自动化脚本回归。

### 小问题修复（已改）
- assets/songci.css:196 畸形选择器：`.sc-card[data-genre=" 宋词]{--accent:#b23a2e;--tint:#fff3ef}` → `.sc-card[data-genre="宋词"]{--accent:#b23a2e;--tint:#fff3ef}`（宋词卡片恢复红色强调 #b23a2e / 暖底 #fff3ef）。
- assets/app.js：
  - 「再看 N 首」按钮文案用 Math.max(0, filtered.length - state.visible) 防止负数；
  - anyModalOpen() 列表补 '#quizModal'，避免其他弹窗关闭时把挑战弹窗的 modal-open 去掉；
  - 新增 editModalVisible()，doEditAuth / doEditSave / doChangeEditPassword 回调在弹窗已关闭时不再调用 renderEditModal / focus（doEditSave 成功的云端更新、localStorage、renderAll、toast 仍照常执行）。
- assets/quiz.js：state 加 openToken；closeQuiz 递增；openQuiz 的 loadData().then/catch 首行判断 `token !== state.openToken || modal.hidden` 直接返回，修复关闭后仍抽题并自动播报的问题。
- assets/talk.js：
  - loadFeed 改请求 token 机制（reset 可抢占、旧响应丢弃），closeModal 递增 feedToken；修复切换 scope/sort/tag 时旧请求覆盖新筛选结果、关弹窗后仍渲染的问题；
  - sendComment 第二段评论加载补 .catch；
  - open() 重置 state.admin.pwdOpen / pwdError；
  - onModalChange 图片压缩 Promise 在弹窗关闭或 pending 被替换后 revoke 并放弃写入。
- assets/tangshi.js、assets/songci.js：
  - applyFilters(keepVisible) / renderAll(keepVisible)：toggleFavorite 重渲染时保留已加载页数不再缩回 24 首；
  - 「再显示 N 首（还剩 M 首）」文案用 Math.max(0, ...) 防负数；
  - 详情键盘 ←/→ 切首时同步 history.replaceState('#'+id)，与按钮行为一致。
- 版本号升级：index.html（app.js?v=11、quiz.js?v=9、talk.js?v=9）；tangshi.html（tangshi.js?v=10）；songci.html（songci.css?v=4、songci.js?v=4）。

### 备份与测试
- 备份：视频制作/_cache/首页改造测试版_备份_第十三轮_20261228/（改动前 index.html、tangshi.html、songci.html、assets/app.js、quiz.js、talk.js、tangshi.js、songci.js、songci.css、tangshi.css、style.css、README.md）。
- 测试脚本：视频制作/_cache/_test_home_round13.mjs（本地 8775 静态服务 + 无头 Edge 9223 profile _edge_r13_profile；BASE 环境变量切线上）。
- 本地结果 ok:true、errors []：挑战弹窗打开即关闭后 800ms hidden 且 innerHTML 为空、重开有题、Esc 关闭；诗词编辑弹窗打开/Esc 关闭；唐诗与宋词初始 24、再显示两次到 72、点收藏仍 72、再显示文案「再显示 24 首（还剩 248 首）」、详情 ArrowRight 后 hash #001→#002；宋词卡片 --accent = #b23a2e；手机 390×844 三页横向溢出 0。

### 遗留观察（未改，涉及功能/加固，需用户决定）
- 分享卡片超长正文（编辑正文上限 12000 字）字号下限 15px，极端长文可能超出 1080×1440 画布。
- talkworker 上传仅按客户端 file.type 校验类型（未校验文件头/魔数）。
- poem-edit-worker 与 talkworker 的改口令/鉴权接口没有限流。
- talkworker adminData 的 includeAll 参数未使用；举报接口无去重/限流。
- 唐诗 copyPoem 采用两句一行文本（与详情展示一致，设计如此）。
- 已提交 9591fcc 并 push origin main，Cloudflare 自动部署后线上 https://test.bingxue2026.com/ 用 BASE=https://test.bingxue2026.com/ 跑 _test_home_round13.mjs 通过 ok:true、errors []（结果与本地一致：quiz 关闭/重开/Esc、编辑弹窗、唐诗宋词 24→72→收藏仍 72、更多文案、方向键 hash #001→#002、宋词卡 #b23a2e、手机三页无溢出）。
- 主站/诗词馆/诗词网站.py/冰雪诗词_规范格式.txt/宋词三百首.txt/宋词三百首_赏析/*.txt 均未触碰。

## 第十四轮（2026-12-28）：改进第十三轮遗留的第 1-4 个大问题（第 5 个不改）

### 用户要求（m20436）
- 第十三轮发现的 5 个较大问题中，第 5 个（唐诗复制两句一行）不改；
- 第 1-4 个按建议加以改进。

### 改动
- 分享卡片超长正文（首页改造测试版/assets/app.js drawShareCard）：
  - 正文字号下限由 15 提到 minFontSize=18；最小字号仍放不下时（totalH > bodyH=770），按行高累加保留能放下的节选，去掉尾部空行，追加提示行「……（篇幅较长，仅展示节选，全文见网站）」（灰色 #7a857c），不再溢出 bodyBottom=1150 到页脚印章/slogan 区。
  - 首页改造测试版/index.html 升级 app.js?v=12。
- talkworker 上传魔数校验（talkworker/src/index.js handleUpload）：
  - kind 只接受 image/audio；按上限先做 413；
  - 声明类型白名单归一化（image/jpg|pjpeg→jpeg；audio/x-m4a|m4a→mp4；audio/mp3→mpeg；x-wav|wave|vnd.wave→wav）；
  - 读取字节后按文件头识别 jpg/png/gif/webp 与 wav/ogg/webm/mp4(m4a)/mp3，识别失败或与声明不一致返回 400；
  - R2 对象 key 扩展名与 httpMetadata.contentType 一律用嗅探结果。
- 两个 Worker 鉴权失败限流：
  - 常量 AUTH_WINDOW_MS=10 分钟、AUTH_MAX_FAILS=8；
  - talkworker 复用 rates 表 action='admin_fail'（按 CF-Connecting-IP）：/api/admin/* 先查 isAuthBlocked，失败且带了 token 才 recordAuthFailure；缺 token 不计数；超限返回 429「口令尝试次数过多，请稍后再试」；
  - poem-edit-worker 新增 auth_failures 表（首次失败时 CREATE TABLE IF NOT EXISTS + 索引，waitUntil 清理 7 天前记录）；authenticate() 无 Authorization 401 不计数，8 次失败后 429 且带 Retry-After: 600；GET /auth 与 POST/DELETE /edit 均走新鉴权；
  - 单测覆盖了「被封 IP 即使带正确口令仍 429，其他 IP 正确口令 200」。
- 举报去重限流 + adminData：talkworker createReport 先去重（同 target_type+target_id+client_id+status='open' 返回 200 幂等提示且不 +report_count）；再按 client_id（匿名按 ip:）限流（10 分钟 3 次、24 小时 20 次，复用 rates 表 action='report'）；adminData(env, origin) 去掉未使用的 includeAll 参数。
- 第 5 个问题（唐诗 copyPoem 两句一行）按要求未改。

### 验证
- Worker 单测：视频制作/_cache/_test_workers_round14.mjs，36 条断言全部通过（ok:true）：上传 12 种类型/别名嗅探、假 png 拒绝、声明/内容不一致拒绝、未知 kind 拒绝、超 8MB 图 413；admin 缺 token 不计数、8 次错 401、第 9 次 429、被封 IP 正确口令仍 429、其他 IP 200；举报首次成功、重复幂等不增计数、不同 client 增计数、10 分钟第 4 次 429、匿名按 IP 限流、不存在目标 404；poem-edit 缺 auth 401 不计数、公开 GET 200、8 次错后 429+Retry-After=600、被封 IP 正确口令 429、其他 IP 200、change-password 错口令计数。
- 分享卡片长文浏览器测试：视频制作/_cache/_test_home_round14.mjs（本地 8776 + 无头 Edge 9226 profile _edge_r14_profile；拦截 poem-edit fetch 注入 12000 字正文）ok:true、errors []：1080×1440；长文用例页脚区（y 1150..1235）深色像素 0，正文区有字，出现灰色节选提示；截图 视频制作/_cache/home_r14_share_long.png、home_r14_share_normal.png（人工确认提示行与页脚不重叠）。
- 本地回归：_test_home_round13.mjs 通过 ok:true、errors []（挑战弹窗/编辑弹窗/唐诗宋词加载收藏/手机三页无溢出）。
- 线上：两个 Worker 已部署（bingxue-talk-api 版本 65e865f9-f52c-4d61-b983-9e7ef38dc779；poem-edit-worker 版本 4f9b12f7-be75-4786-a8c4-e62fb9bee631）；验证 poem-edit GET / 200、GET /auth 无口令 401「缺少编辑口令」、talk-api /api/health 200、/api/admin/data 无 token 401、/api/posts 200。
- 前端提交 fca639d「第十四轮：分享卡片长文节选 + 上传魔数校验 + 鉴权/举报限流 + adminData清理」并 push origin main，Cloudflare 自动部署后线上验证：index.html 引用 app.js?v=12，线上 app.js 含 minFontSize 与节选提示；线上跑 _test_home_round13.mjs ok:true、errors []；线上跑 _test_home_round14.mjs（BASE=https://test.bingxue2026.com/，拦截 poem-edit fetch 注入 12000 字正文）ok:true、errors []（长文卡片 1080×1440、页脚区深色像素 0、出现节选提示，截图 home_r14_share_long.png）。
- 未触碰主站/诗词馆/诗词网站.py/冰雪诗词_规范格式.txt/宋词三百首.txt/宋词三百首_赏析/*.txt。



## 第十五轮（2026-12-29）：毛泽东诗词与纳兰词接入首页改造版

### 用户要求（m20933）
- 把工作区新放入的毛泽东诗词、纳兰词「比照唐诗300首和宋词300首加入对应的位置」；
- 先做毛泽东诗词，再做纳兰词词文；纳兰词赏析当时仍在生成（348 首已解析 260 多首），等操作完成后再接入。

### 数据与解析
- 源文件（只读，未改动）：
  - 毛泽东诗词/毛泽东诗词全集.txt（23,092 B）：74 题 78 首（正编、副编、附录合计；3 组组诗《十六字令三首》《七律二首·送瘟神》《七绝二首·纪念鲁迅八十寿辰》按一题收录），体裁：七律 21、七绝 10、五律 4、古体 6、词 33。
  - 纳兰词/纳兰词全集.txt（90,971 B）：348 首，作者纳兰性德，按标题「词牌·题」提取 101 个词牌；高频词牌浣溪沙 40、菩萨蛮 27、采桑子 18、忆江南 16、清平乐 14、临江仙 12。
- 解析脚本：视频制作/_cache/build_mao_nalan_data.mjs（校验编号连续、正文非空、作者一致；从独立编号行读取，区别于唐诗/宋词的同行「001 标题」）。
- 生成数据：
  - 首页改造测试版/data/mao.js（40,679 B，BX_MAO：count/entryCount=74、poemCount=78、authorCount=1、genres、poems）。
  - 首页改造测试版/data/nalan.js（183,130 B，BX_NALAN：total/count/entryCount=348、authorCount=1、tuneCount=101、tunes、poems 含 tune 字段）。
  - 首页改造测试版/data/mao_analysis.js、data/nalan_analysis.js 为空占位（window.BX_MAO_ANALYSIS / window.BX_NALAN_ANALYSIS = {}）。

### 页面与首页入口
- 新增 首页改造测试版/mao.html（ms- 前缀，标题「毛泽东诗词全集 · 冰雪诗词」）：统计显示「78 首 / 74 题 / 各体裁数」；按体裁、诗句检索、排序、收藏、随机、深链 #014、详情、复制全文、听录音、赏解析占位；作者筛选行保留但隐藏；组诗详情保留「其一/其二/其三」逐行换行。
- 新增 首页改造测试版/nalan.html（nl- 前缀，标题「纳兰词全集 · 冰雪诗词」）：348 首、101 个词牌、词牌 chips + 全部词牌索引；按词牌/词题/正文检索、排序（词号/词牌）、详情、收藏、复制、听录音、赏解析占位；作者筛选行隐藏。
- 新增资源：assets/mao.js（23,943 B）、assets/nalan.js（24,930 B）、assets/mao.css（15,159 B）、assets/nalan.css（15,312 B）；均按唐诗/宋词页面结构克隆并改前缀、字段与文案。
- 首页 assets/app.js：FEATURES 在宋词后新增「毛泽东诗词」（74 题 78 首 · 按诗体与词牌检索）与「纳兰词」（348 首 · 101 个词牌 · 按词牌与词题检索）；openFeature 增加 mao→mao.html、nalan→nalan.html；index.html 引用 app.js?v=13，服务区说明补入两集名称。
- 修复过程中发现并修正的小问题：mao.js 继承唐诗的两种正文函数导致重复声明，组诗显示被合并成「其一山，」→ 改为逐行 bodyText；mao.js 统计「74 首」→ data.poemCount 78 首；mao.html/nalan.html 静态占位「共 320 首/共 280 首」→ 共 74 题/共 348 首。

### 音频（听录音）
- 沿用唐诗/宋词做法：视频制作/_cache/gen_mao_nalan_audio.py 用 edge_tts（zh-CN-XiaoxiaoNeural，rate -5%，并发 6，失败重试 4 次）生成并写入 manifest；视频制作/_cache/upload_mao_nalan_audio.py 上传 R2。
- 生成结果：maoshi 74/74 个 mp3（12,236,832 B）；nalanci 348/348 个 mp3（49,865,184 B）；manifest：mao_audio_manifest.jsonl、nalan_audio_manifest.jsonl。
- 上传 R2：maoshi/ 74/74、nalanci/ 348/348（DONE）；实测 https://audio.bingxue2026.com/maoshi/001_poem.mp3、maoshi/074_poem.mp3、nalanci/001_poem.mp3、nalanci/348_poem.mp3 及 r2.dev 回退域均 200 audio/mpeg。

### 测试与部署
- 测试脚本：视频制作/_cache/_test_home_round15.mjs（本地 8777 静态服务 + 无头 Edge 9227；BASE 环境变量切线上）。
- 本地 ok:true、errors []：首页 10 张服务卡含毛泽东诗词/纳兰词；点击进入两页；毛 24→74 题加载；体裁筛选词 33、正文搜索「沁园春」得 2 题；详情/赏析占位/Esc 分层；014 组诗正文逐行「其一\n山，」「其三\n山，」；纳 24→72 首加载；浣溪沙 40、正文搜索「人生若只如初见」命中 1 首；#348 郊游联句含陈维崧；手机 390 两页及详情弹窗横向溢出均为 0。
- 前端提交 fa73fcf「第十五轮：毛泽东诗词（74题78首）与纳兰词（348首）接入首页」并 push origin main；Cloudflare 自动部署后线上测试（BASE=https://test.bingxue2026.com/）ok:true、errors []（实际路径为 /mao、/nalan 的 pretty URL；测试已兼容 .html 与无扩展名）。
- 截图：视频制作/_cache/home_r15_services.png、home_r15_mao_desktop.png、home_r15_nalan_desktop.png、home_r15_mao_mobile.png、home_r15_nalan_mobile.png、home_r15_mao_mobile_detail.png、home_r15_nalan_mobile_detail.png。

### 未接入/遗留
- 毛泽东诗词解析文件夹与纳兰词解析文件夹在本轮开始与结束时均未在工作区、桌面或 E:\古诗词学习 中找到（根目录只有 毛泽东诗词/毛泽东诗词全集.txt、纳兰词/纳兰词全集.txt；现有解析目录只有唐诗三百首解析、唐诗三百首解析副本、宋词三百首_赏析）；两页赏析按钮目前显示占位「这首…的解析内容正在整理中，稍后再来查看。」。等文件夹出现后按唐诗/宋词方式接入 analysis.js 并去掉占位。
- 鼠标 CDP 点击首页卡在测试中不触发导航（element.click() 正常，线上实际点击页面能正常跳转；原因未查明），测试改用 element.click()。
- 未改动主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、唐诗三百首.txt、宋词三百首.txt、宋词三百首_赏析/*.txt、毛泽东诗词全集.txt、纳兰词全集.txt 等只读源文件。


## 第十六轮（2026-12-29）：毛泽东诗词与纳兰词赏析接入

### 来源与校验
- 用户指出解析位于 E 盘；实际定位：
  - E:\近代诗词\毛泽东诗词赏析：74 个 txt，001–074，文件名格式「三位编号_标题_….txt」。
  - E:\近代诗词\纳兰词赏析：348 个 txt，001–348。
- 这是只读来源，未复制或改写 E 盘原文件（工作区根仍只有对应的全集 txt）。
- 新增脚本 视频制作/_cache/build_mao_nalan_analysis.mjs，生成前逐条校验：
  - 文件数 74/348、三位编号连续无缺号、无重复；
  - 首行标题与 data/mao.js、data/nalan.js 的 title 完全一致；
  - 第二行作者与数据 author 完全一致；
  - 「—— 原词 ——」分隔存在，后续原词与 poem.body 逐行一致；
  - 【创作背景】【名句与难词】【意象与意境】【作者心怀】四段齐全，无空赏析。
- 校验结果：毛泽东诗词 74/74 全部通过；纳兰词 348/348 全部通过。

### 生成数据与页面修改
- 覆盖空占位并生成：
  - 首页改造测试版/data/mao_analysis.js：window.BX_MAO_ANALYSIS，74 条，60,002 字节。
  - 首页改造测试版/data/nalan_analysis.js：window.BX_NALAN_ANALYSIS，348 条，286,201 字节。
- 修改 首页改造测试版/mao.html：页脚「赏析内容陆续整理中」→「赏析内容已全部上线（共 74 题）」；mao_analysis.js?v=1→v=2。
- 修改 首页改造测试版/nalan.html：页脚「赏析内容陆续整理中」→「赏析内容已全部上线（共 348 首）」；nalan_analysis.js?v=1→v=2。
- 页面 JS 的赏解析逻辑原本已读取 BX_MAO_ANALYSIS / BX_NALAN_ANALYSIS，无需改动；有数据时展示原文 + 赏析，无数据时才显示占位。

### 测试与部署
- 新增测试 视频制作/_cache/_test_home_round16.mjs（本地 8780 + 无头 Edge 9230，BASE 切线上）。
- 本地与线上均 ok:true、errors []：
  - 毛泽东诗词：74 条赏析全覆盖、无「整理中」；#001 贺新郎·别友、#074 七律·读《封建论》呈郭老均能打开赏析；页脚含「已全部上线」；原有列表/搜索/组诗逐行/手机溢出检查仍通过。
  - 纳兰词：348 条赏析全覆盖、无「整理中」；#001 忆江南·昏鸦尽、#348 浣溪沙·郊游联句均能打开赏析；页脚含「已全部上线」；原有词牌筛选/搜索/排序/手机检查仍通过。
  - 桌面截图：home_r16_mao_analysis.png、home_r16_nalan_analysis.png（视频制作/_cache/）。
- 提交 a5fbc45「第十六轮：毛泽东诗词74题与纳兰词348首赏析接入」，push origin main 成功；线上 /mao、/nalan 引用 analysis.js?v=2，线上 data/mao_analysis.js 与 data/nalan_analysis.js 大小与内容条目正确。
- 备份：视频制作/_cache/首页改造测试版_备份_第十六轮_20261229/（mao.html、nalan.html、data/mao_analysis.js、data/nalan_analysis.js、README.md）。
- 源文件与只读范围：未改 E:\近代诗词\*、主站、诗词馆、规范格式库、唐诗三百首.txt、宋词三百首.txt、毛泽东诗词全集.txt、纳兰词全集.txt。

## 第十七轮（2026-12-29）：红楼梦诗词、清代诗词、唐前诗词接入

### 来源与校验
- 红楼梦：工作区根 红楼梦诗词曲赋全集.txt（只读）123 篇 001–123；赏析 E:\古诗词学习\红楼梦诗词曲赋赏析 123 个 txt（001_题目.txt），全量校验标题/作者/正文/四段一致。
- 清代：清代诗词\清代诗词全集.txt 5293 首，47 作者，诗 2991/词 2302（按六标准前缀判诗 2989，另 2517、2522 两首七绝归诗；词 2302）；保留原编号。
- 唐前：唐代以前\唐代以前诗词全集.txt 4291 首，5 时代（先秦 373、两汉 112、魏晋 1128、南北朝 2489、隋 189），127 个署名；跨时代同名署名用「时代+作者」区分。
- 未改任何源 txt/xlsx；清/唐前无逐首赏析/音频，按要求只做总目录式检索页。

### 数据与页面
- 新增脚本 视频制作/_cache/build_round17_data.mjs、build_round17_analysis.mjs；数据：
  - data/hongloumeng.js（41,605 B，BX_HONGLOUMENG，123 篇，31 作者）
  - data/hongloumeng_analysis.js（108,309 B，123 条四段赏析）
  - data/qingdai.js（2,366,448 B，BX_QINGDAI，5293 首，47 作者）
  - data/tangqian.js（1,906,624 B，BX_TANGQIAN，4291 首，5 时代）
- 新增页面与资源：
  - hongloumeng.html + assets/hongloumeng.js/.css（hlm- 前缀）：123 篇卡片页（每页 24），搜索、作者筛选/全量作者索引、排序、收藏、随机、深链、详情（逐行原文）、听录音、赏析（原文+四段，全部 123 篇，无占位）、复制、收藏、上一篇/下一篇；音频前缀 hongloumeng/。
  - qingdai.html + assets/qingdai.js/.css（qd- 前缀）：5293 首总目录，搜索、诗/词筛选、作者目录（前 12 + 全部 47 索引）、我的收藏、列表 60/页、详情全文、复制、收藏、同作者其他作品、上一篇/下一篇；无赏析/音频/随机/排序。作者目录移动端为横向滚动 chips +「全部作者」第二行。
  - tangqian.html + assets/tangqian.js/.css（tq- 前缀）：4291 首总目录，搜索、时代目录（全部/5 时代）、选时代后作者目录（按「时代+作者」）、我的收藏、列表 60/页、详情全文、复制、收藏、同作者其他作品、上一篇/下一篇；无赏析/音频/随机/排序。
- 首页 assets/app.js FEATURES 新增「红楼梦诗词」「清代诗词」「唐前诗词」三卡并 openFeature 跳转；index.html app.js?v=14，服务区说明补充三集名称；首页服务卡 13 张。

### 音频（红楼梦）
- 新增 视频制作/_cache/gen_hlm_audio.py、upload_hlm_audio.py；edge_tts zh-CN-XiaoxiaoNeural rate -5%，生成 123 条（16,152,912 B），manifest hlm_audio_manifest.jsonl；上传 R2 hongloumeng/ 123/123。
- 实测 audio.bingxue2026.com 与 r2.dev 的 hongloumeng/001_poem.mp3、123_poem.mp3 均 200 audio/mpeg（001 62496 B、123 58608 B）。

### 测试
- 新增 视频制作/_cache/_test_home_round17.mjs（本地 8781 + 无头 Edge 9231，BASE 切线上）；本地 ok:true、errors []：首页 13 卡及三页跳转；红楼梦 123 篇/31 作者/123 赏析、24→123、曹雪芹 23、葬花吟 1、详情/赏析/音频/复制/收藏/深链/手机溢出 0；清代 5293/47、诗 2991/词 2302、作者目录 47、顾炎武 266、词 2302、详情/同作者/复制/收藏/上下篇/深链/手机溢出 0；唐前 4291、5 时代、魏晋 1128 作者项 36、曹植 137、白马篇 28 行、关雎搜索、深链、手机溢出 0。
- 截图：视频制作/_cache/home_r17_home_services.png、home_r17_hlm_desktop.png、home_r17_hlm_mobile.png、home_r17_hlm_analysis.png、home_r17_qingdai_desktop.png、home_r17_qingdai_mobile.png、home_r17_tangqian_desktop.png、home_r17_tangqian_mobile.png。
- 修复：assets/hongloumeng.js 弹窗标题 id tsDetailTitle/tsAnalysisTitle → hlmDetailTitle/hlmAnalysisTitle；清代作者目录移动端布局调整 + qingdai.css?v=2；红楼梦 hero 文案缩短避免孤行。
- 备份：视频制作/_cache/首页改造测试版_备份_第十七轮_20261229/（index.html、assets/app.js、README.md 修改前）。
- 只读未改：主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、红楼梦诗词曲赋全集.txt、清代诗词全集.txt、唐代以前诗词全集.txt、古诗词全集总目录.xlsx、诗词源赏析文件。

### 部署与线上验证
- commit 96972cd「第十七轮：红楼梦诗词（123篇+赏析+朗读）、清代诗词5293首、唐前诗词4291首接入」push origin main 成功；Cloudflare 自动部署后线上 https://test.bingxue2026.com/ 引用 app.js?v=14、qingdai.css?v=2；data/qingdai.js 2,366,448 B、data/tangqian.js 1,906,624 B、data/hongloumeng_analysis.js 108,309 B 与本地一致。
- BASE=https://test.bingxue2026.com/ 线上测试 ok:true、errors []（Cloudflare 把 .html 重定向为 clean URL，测试已兼容）；首页 13 卡及三页跳转、三页搜索/目录/详情/复制/收藏/同作者/上下篇/深链/赏析/朗读/手机溢出 0 全部通过。

## 第十八轮（2026-12-29）：清代并入元明清诗词（23666 首） + 详情两句一行

### 用户需求与处理口径
- 用户提出把元代（8289 首/62 作者）、明代（10084 首/55 作者）与清代（5293 首/47 作者）合并为一个「元明清」卡片，按朝代/作者检索，风格比照唐前页；详情品读正文改成两句一行。
- 处理：首页「清代诗词」卡替换为「元明清诗词」，新建 yuanmingqing.html；旧的 qingdai.html 保留为跳转页（?era=清代，旧 #编号 映射为 #清-编号）；三朝各自保留原书编号；不做逐首赏析与音频。
- 两句一行：新的元明清页详情正文与复制全文、唐前页详情正文与复制全文均按相邻两行拼为一行（奇数末行单留）；其他既有页面本轮未改。

### 来源与数据校验
- 源文件只读：E:\近代诗词\元代诗词\元代诗词全集.txt（8289 首/62 家）、E:\近代诗词\明代诗词\明代诗词全集.txt（10084 首/55 家）、工作区 清代诗词\清代诗词全集.txt（5293 首/47 家）。
- 生成脚本 视频制作/_cache/build_round18_data.mjs：编号 001..N 连续校验；元/明/清作者无跨朝重复；合计 23666 首、164 位作者、诗 19808/词 3858。
- 新增数据：
  - data/yuandai.js（3,210,887 B，window.BX_YUANDAI，8289 首，62 作者，诗 6999/词 1290）
  - data/mingdai.js（3,933,524 B，window.BX_MINGDAI，10084 首，55 作者，诗 9818/词 266）
  - data/qingdai.js 继续复用（2,366,448 B，5293 首，47 作者，诗 2991/词 2302）
- 新增只读校验脚本 视频制作/_cache/_check_round18_data.mjs：unique authors=164、dups=[]。

### 页面与交互
- 新增 yuanmingqing.html + assets/yuanmingqing.js + assets/yuanmingqing.css（ymq- 前缀）：
  - 头部统计 23666 首、3 朝代、164 位作者、19808 诗、3858 词；搜索、诗/词体裁筛选、我的收藏。
  - 朝代目录（全部朝代 / 元代 8289·62 / 明代 10084·55 / 清代 5293·47）；只有选中具体朝代才显示该朝作者目录（全部作者 + 各作者作品数）。
  - 列表 60 首/页；卡片显示朝代标签、体裁/词牌标签、前两句摘录、星标收藏；详情显示第 N 首、朝代、体裁、标题、作者、两句一行正文、复制全文、收藏、同时代同作者其他作品（最多 8 条 + 查看全部）、上一首/下一首；收藏 localStorage bx_yuanmingqing_favorites_v1（自动迁移旧 bx_qingdai_favorites_v1）。
  - 深链 #元-001 / #明-001 / #清-001；?era=清（短名也可）直接进入该朝；搜索支持「清 001」按原书序号精确匹配（纯数字 001 返回三朝 001 共 3 首），其余关键词仍为全文子串匹配。
- 首页 assets/app.js：FEATURES 清代诗词 → 元明清诗词（23666 首 · 164 位作者 · 按朝代与作者检索），openFeature 跳转 yuanmingqing.html，旧 qingdai key 仍跳转带 ?era=清代；index.html 服务区说明更新、app.js?v=15。
- 清代旧页 qingdai.html 改为跳转页：meta refresh + location.replace 到 yuanmingqing.html?era=清代，旧 #001 会转为 #清-001 并直接打开详情；保留 fallback 链接。旧 assets/qingdai.js/.css 保留未删。
- 唐前 assets/tangqian.js 新增 pairedBodyText/pairedBodyHtml，详情与复制全文改为两句一行；tangqian.html tangqian.js?v=1→v=2。

### 测试
- 新增 视频制作/_cache/_test_home_round18.mjs（本地 Node 8782 + 无头 Edge 9232，BASE 可切线上）。
- 本地 ok:true、errors []：首页 13 卡含元明清诗词且无清代诗词，点卡跳转；元明清 23666/164/3、元 8289·62 作者、明 10084·55、清 5293·47，作者目录/作者筛选（范梈 300）/诗 19808/词 3858/搜索（清 001=1 首、001=3 首、元好问=270 首）；详情两句一行、复制配对、收藏/仅看收藏/下一首/深链 #清-001、?era=清、旧 qingdai.html#001 跳转并保留详情、手机 390 溢出 0、详情弹窗溢出 0；唐前关雎详情 10 行（原文 20 行两两一行）与复制配对通过。
- 修复：yuanmingqing.js 初始搜索「清 001」按子串会命中 1001 等，已改为朝代+序号精确匹配（并保留关键词全文搜索）。测试脚本首次报 eval 引号转义语法错误已修。
- 截图（视频制作/_cache/）：home_r18_home_services.png、home_r18_ymq_desktop.png、home_r18_ymq_era_desktop.png、home_r18_ymq_mobile.png、home_r18_ymq_mobile_author.png、home_r18_ymq_mobile_detail.png、home_r18_tangqian_detail.png。

### 备份与只读范围
- 备份：视频制作/_cache/首页改造测试版_备份_第十八轮_20261229/（index.html、qingdai.html、tangqian.html、README.md、assets/app.js、assets/tangqian.js、assets/tangqian.css 修改前）。
- 只读未改：E:\近代诗词\*、工作区 清代诗词\、主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、宋词三百首.txt、宋词三百首_赏析 等。


### 部署与线上验证（2026-12-29）
- 已提交 commit 1ffdc83 并 push origin main；Cloudflare 自动部署，轮询至第 5 次后线上生效：https://test.bingxue2026.com/yuanmingqing 返回 200，首页引用 app.js?v=15。
- 线上测试：`BASE=https://test.bingxue2026.com/ node 视频制作/_cache/_test_home_round18.mjs` → exit 0、ok:true、errors []，全部断言通过（数据 23666/164/3、元 8289·62、明 10084·55、清 5293·47、诗 19808/词 3858；作者/搜索/两句一行/复制/收藏/收藏筛/深链/旧页跳转/手机与详情溢出 0，唐前关雎 10 行）。
- 资源一致性（Node fetch + sha256，本地=线上）：data/yuandai.js 3,210,887 B、data/mingdai.js 3,933,524 B、data/qingdai.js 2,366,448 B、assets/yuanmingqing.js 22,658 B、assets/yuanmingqing.css 17,558 B。yuanmingqing.html 线上比本地多 1,419 B，经核对仅为 Cloudflare 注入的 cdn-cgi 隐藏链接与 challenge-platform 脚本，页面源码无其他差异。

## 第十九轮（2026-12-30）：吸收唐风宋雨改版进首页测试版

### 用户要求与边界
- 用户 m22471 批准推荐方案：在 首页改造测试版 内实施，以不影响原有主站为标准；唐风宋雨只读不改；测试站继续保持 noindex；首页编辑入口保留；诗词填空/飞花令只用唐诗宋词，不用冰雪原创；安全 P0/P1 另立一轮。
- 备份：视频制作/_cache/首页改造测试版_备份_第十九轮_20261230/（改前全目录，不含 .git）。

### 新增与吸收的功能
- **首页新版区块**：近期原创、创作日历、跨年同月同日、二十四节气、节庆日、原文／赏析／朗诵双栏对照、A4 诗笺打印、趣味互动（每日一题/诗句填空/飞花令）、主题退出、手机增强（返回顶部/快捷胶囊/日历抽屉/移动适配）、品牌介绍与页脚文案。
- **节气**：24 节气用常用近似公式推算日期并标「约」；按标题、正文与主题关键词匹配原创诗，显示「共 N 首，展示前 12 首」，不再把 12 当成总数。
- **节庆**：春节/中秋节/重阳节使用 2019–2026 真实农历对照表 + 关键词匹配；固定公历节日按创作日期与关键词；显示共 N 首展示前 12 首，并注明口径。
- **趣味互动**：每日一题沿用古诗词题库（data/poemQuiz.js，1885 题，懒加载）；诗句填空与飞花令改为只用《唐诗三百首》（320 首）《宋词三百首》（280 首）共 600 首经典诗词（懒加载 data/tangshi.js / data/songci.js），题目/反馈/飞花令均标注出处并链接 tangshi.html#编号 / songci.html#编号；飞花令同字重复不计分、句子去重。
- **双栏对照**：原文/赏析/朗诵跟随今日诗笺（首页 setHero 后同步）；与首页朗诵、赏析、对照三套音频互斥暂停；赏析缺失诗号（由 data/media_index.js 提供）不发起请求，直接显示整理中。
- **首页编辑**：删除唐风宋雨对编辑按钮的拦截，保留 ✏️ 编辑诗词入口与云端修订（测试版既有安全改造沿用）。
- **static 诗页**：新增 _audit/gen_seo_pages.py（测试版专用，_audit/ 已加入 .assetsignore 不部署），生成 poem/2103 页（noindex,nofollow；无 canonical/og/JSON-LD/sitemap；不加载全库 library 与 poem-dynamic.js；上下篇/同月同日预计算；排除诗 19；媒体索引缺失 2111 等隐藏并禁用赏析按钮；音频双域）。已运行生成 2103 页（日期 2019-09-02—2026-12-26，单页 5184–7596 B）。
- **子页**：tangshi/songci/mao/nalan/hongloumeng/tangqian/yuanmingqing 7 页补 mobile-enhance.css/js 与 data/media_index.js、修正 icon 类型 image/svg+xml；qingdai.html 保留跳转页。
- **动态统计与资源**：assets/dynamic-stats.js 去掉测试站覆盖 hero 与 .tf-fun-desc 数字、SITE 随 location；测试站无 production canonical/og/JSON-LD；新增资源均带 ?v=1，app.js?v=17。

### 本轮修复（实施中发现的真实问题）
- tangfeng.js 修复 blankState 未声明导致严格模式下空题库加载失败（ReferenceError），在 newBlank 前增加 var blankState = null。
- 双栏对照在 2111（无赏析）时不再请求 recite/2111_analysis.txt（之前双域 404）。
- app.js 新增 window.BXApp={setHero,getHero,getPoem,getSharePoem,stopAllAudio,resetFilters} 并派发 bx:hero / bx:audio:play|pause 事件，解决唐风宋雨只改 DOM、状态不同步、重名按标题查错和音频不互斥问题。

### 本地测试
- 脚本：视频制作/_cache/_test_home_round19.mjs（本地 Node 8777 + 无头 Edge 9227）。
- 结果：exit 0、ok:true、errors []。验证项：首页 head 测试版标题 + noindex,nofollow + 无 canonical/JSON-LD/og；BXApp/BXTangFeng 存在；heroId≠19；setHero(19) 被 guard 替换为 116；setHero(110) 双栏 select/orig/link 同步；节气/节庆显示「共 N 首，展示前 12 首」；填空选项来自唐诗三百首/宋词三百首且反馈带出处；飞花令显示「字令」、含经典链接、无「原创」字样、同字重复分数不变（270）；弹窗编辑按钮可打开 #editModal 无阻挡；静态页 poem/110 无 canonical/JSON-LD/poem-dynamic、有上下篇、有 BX_MEDIA_INDEX；poem/2111 赏析按钮「暂无赏析」且 disabled；手机 390 无横向溢出。
- 截图：视频制作/_cache/home_r19_mobile.png。

### 收尾修复（真实鼠标点击回归）
- 回归测试 _test_home_round13.mjs 用真实 CDP 鼠标坐标点击「编辑诗词」超时，定位到 tangfeng.css 仍残留从唐风宋雨复制的规则：.poem-modal [data-modal-action="edit"], .poem-modal [data-edit-entry] { display: none !important; }。已删除该规则，index.html 引用 tangfeng.css?v=2；round19 测试的 modalEdit 断言补充按钮可见性（display 不为 none 且宽度 > 0）。
- 修复后本地复测：_test_home_round19.mjs exit 0、ok:true、errors []；_test_home_round13.mjs exit 0、ok:true、errors []（编辑弹窗可真实点击打开并关闭）。待 commit/push 后线上复测。
- 未改：唐风宋雨、主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、宋词三百首.txt 及赏析源文件。

## 第二十轮（2026-12-30）：首页用户文案全部生效、注释飞花令、删除 7 页统计胶囊

### 用户要求与边界
- 用户 m23062：按本地 index1.html（改前备份）对照 index.html（用户改完），让首页文案全部真正生效；飞花令接诗先注释不删除；删除唐诗/宋词/毛诗/纳兰/红楼/唐前/元明清 7 页顶部统计胶囊。
- 本轮只改 `首页改造测试版`，未改主站、诗词馆、唐风宋雨、规范格式库等；用户本地 `index1.html` 保持未跟踪、不提交。

### 改动
- `index.html`：保留用户全部文案；趣味互动描述去掉飞花令；`tfFunFeihua` 卡片整段用 HTML 注释包住；`dynamic-stats.js?v=2`、`tangfeng.js?v=2`。
- `assets/dynamic-stats.js`：`applyIntroAndBand` 不再覆盖 `.tf-intro-text`，4 项数据条只更新 `strong` 数字；`applyCalendar` 不再覆盖 `#calendar`/`#crossyears` 的 `.section-desc`；`applyCounts` 不再覆盖 about 段落、`.footer-note`、`.footer-bottom span`（仅保留 `#aboutTotal`/`#footerTotal` 更新）。
- `assets/tangfeng.js`：注释 `safe(initFunFeihua)` 保留代码；题库不可用文案去掉飞花令。
- 7 个子页删除统计胶囊容器：`ts-stats/sc-stats/ms-stats/nl-stats/hlm-stats/tq-stats/ymq-stats`，对应 JS/CSS 保留。
- 备份：`视频制作/_cache/首页改造测试版_备份_第二十轮_20261230/`。

### 测试与部署
- 本地与线上（`BASE=https://test.bingxue2026.com/`）运行 `视频制作/_cache/_test_home_round20.mjs`：exit 0、ok:true、errors []；首页用户文案生效、飞花令卡片/输入不存在且趣味区不显示飞花令、7 子页统计胶囊 0、桌面无横向溢出、测试站仍 `noindex,nofollow`。
- 提交 `df798ec` 已 push `origin main`；Cloudflare 测试站已自动部署并生效。
- 未改主站 bingxue2026.com、诗词馆、唐风宋雨、规范格式库、宋词三百首.txt 及赏析源文件。


## 第二十一轮（2026-12-30）：手机顶部精简与滑动按钮、首屏两排、卡片三行、静态诗页编辑与配图、日历横滑

### 用户要求
- 手机版首页顶部绿底区不再显示固定导航/按钮，只保留居中的印章与「冰雪诗词 / 原创诗词 · 每天一首」品牌；下方横向滑动按钮条补「主题诗词」「诗词探索」「诗词交流」「原站入口」，并加深按钮底色。
- 首屏往日今朝诗文下方按钮由三排改两排：第一排「听朗诵 / 赏解析 / 复制全文」，第二排「收藏 / 下一首 / 打印 A4 诗笺」，缩小听朗诵/赏解析宽度。
- 所有诗词卡片只显示前 2~3 句，点击「品读全文与朗诵」进入；详情恢复「✏️ 编辑诗词」与有图才显示的「查看图片(N)」，去掉详情里的主题标签。
- 「那年那天那首诗」年份 2019-2026、月份改为两条左右滑动按钮条；「往日今朝 · 跨年对照」保持原卡片形式不变。

### 改动文件
- index.html：style.css?v=10、tangfeng.css?v=3、mobile-enhance.css?v=2、dynamic-stats.js?v=3、app.js?v=18、mobile-enhance.js?v=2；引入 data/images_index.js?v=1；新增 #imageModal；近期原创 12 张卡片静态截为前 3 行。
- assets/mobile-enhance.js：quickbar 补 #themes/#services，新增「诗词交流」「原站入口」按钮（点击触发 #headerTalkBtn/#headerOriginalBtn）。
- assets/mobile-enhance.css：≤720px 隐藏 .main-nav/.header-actions、品牌居中；quickbar 背景 #edf2ec、按钮背景 #cfe2d3 / 边框 #9dbca5 / 文字 #174d1c；hero-actions 3 列 2 排；年份/月份 nowrap 横向滚动 + scroll-snap。
- assets/app.js：picks/诗词卡片底栏改「品读全文与朗诵」；新增 poemImages/openImageModal/closeImageModal（audio.bingxue2026.com 优先、r2.dev 回退），详情按有图条件插入「查看图片(N)」，Esc/遮罩关闭；无图诗词不显示该按钮；详情无主题标签。
- assets/dynamic-stats.js：applyRecentGrid 节选由 8 行/200 字改为 3 行/90 字；不再覆盖用户文案（沿用第二十轮）。
- assets/style.css：新增 .img-grid/.img-cell 图片弹窗样式（手机 1 列、max-height 60vh）。
- assets/tangfeng.css：.tf-recent-body 行数 clamp 3 + min-height。
- data/images_index.js（新建）：由只读 诗词馆/index.html 的 const POEMS 提取，仅存非空 pid→image_files，2103 首中 1775 首有图共 2972 张；测试版源数据未改。
- _audit/gen_seo_pages.py：静态诗页去掉 .themes 主题标签；tools 增加有图才显示的「查看图片(N)」与「✏️ 编辑诗词」；新增 #imgBox 与编辑弹窗 #editOverlay（口令 → 标题/日期/正文表单）；底部引用 ../assets/poem-page.js?v=1（data-pid/data-images）+ ../assets/bridge.js?v=8 + ../data/media_index.js?v=1；重新生成 2103 页（6965–9169 字节，保持 noindex,nofollow、无 canonical/og/JSON-LD/sitemap）。
- assets/poem-page.js（新建）：静态诗页共享脚本：赏析双域 fetch（缺失赏析直接禁用/暂无赏析）、配图双域回退、编辑口令与保存（BXBridge.editAuth/saveCloudEdit，sessionStorage bx_poem_edit_token_v1）、加载时 fetchCloudEdits 应用云端修订、Esc/遮罩关闭。
- README.md：本记录。

### 测试与部署
- 备份：视频制作/_cache/首页改造测试版_备份_第二十一轮_20261230/。
- 本地测试：视频制作/_cache/_test_home_round21.mjs（本地 8781 + 无头 Edge 9234）exit 0、ok:true、errors []。验证：手机 390 顶部导航/动作隐藏、品牌居中（delta 0）；quickbar 13 项（往日今朝…诗词优选、主题诗词、诗词探索、挑战答题、诗词交流、原站入口）；按钮底色 #cfe2d3；hero 6 按钮两排（3+3）；年份 8 个/月份 12 个横滑；12 张近期卡片 3 行 + 品读全文与朗诵；弹窗和静态诗页均有编辑入口、有图显示查看图片、无图诗 2111 不显示且赏析为「暂无赏析」；编辑表单 mock 保存成功（不触碰生产 D1）；无横向溢出。
- 提交 5516990 已 push origin main（经 视频制作/_cache/_ghproxy.mjs）。Cloudflare 线上部署后 BASE=https://test.bingxue2026.com/ 复跑 _test_home_round21.mjs 同样 exit 0、ok:true、errors []。
- 未改：唐风宋雨、主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、宋词三百首.txt 及赏析源文件；用户本地 index1.html 未跟踪未改动。

## 第二十二轮（2026-12-30）：数量日期全站动态、节气节日、卡片扶正、A4 竖排修复、六一、本地优选榜、视频卡文案

### 用户要求
- m23541：①全站涉及诗词库数量与创作日期的文案全部从诗词库实际数据动态取值（指出优选处仍显示旧的 2042）；②首页顶部横滑按钮「节气诗词」改「节气节日」；③往日今朝下方的分享卡片不要倾斜，打开即扶正；④A4 打印横排/竖排，竖排长诗不能溢出界面；⑤节庆轴「五一」与「七一」之间补「六一」；⑥「查看完整优选榜」里点「欣赏」不得跳回旧主站首页；⑦视频播放厅卡片加「更多视频，搜抖音号，爷孙诗语」。

### 改动文件
- index.html：introduction/about/footer/calendar/crossyears 的数字与日期改为 data-dyn 占位（firstDateCn/total/tuneCount/firstDotDate/firstYear/lastYear/yearRange/yearSpanCn）；tfFestivalRail 五一后插入六一；资源版本 style.css?v=11、tangfeng.css?v=4、mobile-enhance.css?v=3、collection_stats.js?v=1、dynamic-stats.js?v=4、app.js?v=19、tangfeng.js?v=3、mobile-enhance.js?v=3。
- assets/dynamic-stats.js：compute 新增 tuneCount（按实际 genre 去除五古/七古等诗体后统计词牌，当前 90）、yearSpanCn、yearRange、firstDotDate；新增 applyBoundSpans 按 [data-dyn] 只更新数据片段，保留用户手写文案；firstDateCn 规范为「2019 年 9 月 2 日」。
- assets/page-stats.js（新建）+ 7 子页（tangshi/songci/mao/nalan/hongloumeng/tangqian/yuanmingqing.html）末尾接入：按各页实际数据全局变量动态更新 lead、全部 X（N）按钮、空状态、页脚、搜索 placeholder 与 meta description。
- data/collection_stats.js（新建）+ index.html 引入 + assets/app.js fillFeatureCounts()：首页诗词探索服务卡的数量从由实际子页数据汇总的 BX_COLLECTION_STATS 填入（唐诗 320/77、宋词 280/83/167、毛泽东 74 题 78 首、纳兰 348/101、红楼 123/31、唐前 4291/5/127、元明清 23666/164）。
- assets/app.js：openFeature('youxuan') 优先跳本地 youxuan.html；renderServices 的视频播放厅卡片增加「更多视频，搜抖音号，爷孙诗语」。
- youxuan.html / assets/youxuan.js / assets/youxuan.css（新建）：测试版本地完整优选榜，读取 data/library.js 实时显示 398（精品 185 + 优秀 213）与全库 2103 首、创作日期范围；支持精品/优秀切换、搜索、体裁筛选、排序、分页；卡片「欣赏」打开本页弹窗，品读/赏析/朗诵/独立诗页均留在测试站，不再跳主站旧 youxuan。
- assets/tangfeng.js：FESTIVALS 增加六一（06.01，含儿童节/孩子/孩童/孙儿等关键词），节庆年份注释改为从 POEMS 实际日期动态汇总；新增 fitPrintSheet()，竖排时按可用宽度自动缩小字号防溢出，切方向/窗口尺寸变化时重算。
- assets/tangfeng.css：竖排打印修复——@page A4 margin 0，打印时 html/body/对话框/纸张统一 210mm，sheet 保持 16mm 18mm 内边距、min-height 297mm，竖排正文沿用 flex 可用高度并 overflow visible；打印媒体仿真下长诗 #171（644 字）sheetW=793.69、bodySW=550=bodyCW=550、sheetH=1122.52（一页 A4 内）。
- assets/style.css：.poem-slip 与 .hero-art::before 去掉倾斜旋转（transform:none），手机端同步不旋转；新增 .service-video-note 样式。
- assets/mobile-enhance.js：顶部横滑按钮文案「节气诗词」→「节气节日」。

### 测试
- 新增 视频制作/_cache/_test_home_round22.mjs（本地 8782 + 无头 Edge 9235，BASE 可切线上）：本地 exit 0、ok:true、errors []。验证首页动态 2019 年 9 月 2 日/2103/90 个词牌、8 年 2103 首；about/footer/日历/跨年/搜索 placeholder 动态；.poem-slip transform none；节气节日按钮；节庆顺序 五一→六一→七一、点六一有匹配；视频卡文案；本地 youxuan 398/185/213、无 2042、点「欣赏」弹窗且 URL 仍为 youxuan.html、独立诗页链接 poem/857.html；7 子页 lead/按钮/footer/meta 全部正确；长诗 #171 竖排屏幕与 print 媒体仿真均无横向溢出且打印纸高 ≤ A4；手机 390 无溢出。
- 回归：_test_home_round21.mjs 更新横滑按钮旧断言为「节气节日」后本地 ok:true；_test_home_round20.mjs 更新词牌 94→90 后本地 ok:true；均 errors []。

### 备份与只读范围
- 备份：视频制作/_cache/首页改造测试版_备份_第二十二轮_20261230/（14 个已跟踪改动文件改前 HEAD 版本 + new_files/ 中 5 个新建文件副本 + README）。
- 未改：唐风宋雨、主站 bingxue2026.com、诗词馆、诗词网站.py、冰雪诗词_规范格式.txt、宋词三百首.txt 及赏析源文件；用户本地 index1.html 未跟踪未改动。

### 提交与线上验证
- 提交 97e0e6d「第二十二轮：全站数量日期动态化、节气节日、扶正分享卡片、A4竖排修复、六一、本地优选榜、视频卡文案」（20 files changed, +807/-34）已 push origin main，Cloudflare 自动部署到 test.bingxue2026.com。
- 线上 BASE=https://test.bingxue2026.com/ 实测 exit 0、ok:true、errors []：首页 intro 动态显示「2019 年 9 月 2 日 / 2103 / 90 个词牌」，about/footer/calendar/crossyears/服务卡文案全部动态；节气节日按钮、五一→六一→七一（点击六一匹配 146 首展示前 12 首）；.poem-slip 扶正；视频卡「更多视频，搜抖音号，爷孙诗语」；youxuan 首页入口与探索卡均到 https://test.bingxue2026.com/youxuan（youxuan.html 经 Workers 307 到 clean URL），398/185/213、无 2042，点欣赏开弹窗 URL 留在 /youxuan，独立诗页链接 poem/857.html；7 个子页数量/日期动态正确；长诗 #171 竖排屏幕与打印媒体仿真均无横向溢出（sheetW=793.69、bodySW=550=bodyCW、sheetH=1122.52 ≤ A4）；手机 390 无溢出、quickbar 13 项含节气节日、卡片 3 行。测试脚本期望同步兼容 clean URL，本地同样 exit 0、ok:true。
- 本地/线上测试脚本：视频制作/_cache/_test_home_round22.mjs；回归 _test_home_round21.mjs、_test_home_round20.mjs 本地均通过。


## 前期准备（2026-12-31，正式切换前）

### 用户要求
- m24410：正式切换先不着急，先做两类前期准备并分别推线上供电脑/手机测试。旧网站首页三件：隐藏快捷方式安装提示、访客留言接入新开发的诗词交流系统、编辑按钮切到新编辑系统（新口令）并恢复显示。新首页两件：手机顶部加安装提示、页脚加回访客统计且旧/新页今后都保留访客统计。

### 改动
- `index.html`：head 加 `<link rel="manifest" href="manifest.json">`，style.css 升 v12；加 `#bxInstallTip`（手机顶部安装提示）；页脚加访客统计（`#todayVisitorCount`/`#totalVisitorCount`）；尾部加载 `assets/install-tip.js?v=1`、`assets/visitor-stats.js?v=1`。
- `assets/install-tip.js`（新建）：仅 <=720px 且非 standalone 显示；微信/百度/头条 webview 提示用浏览器打开；iOS Safari 提示添加到主屏幕；支持 beforeinstallprompt 安装按钮；关闭状态记 sessionStorage `bx_install_tip_dismissed_v1`。
- `assets/visitor-stats.js`（新建，与主站 feature 同源）：生产域 `bingxue2026.com`/`www` 才 POST +1，测试/本地只 GET 展示。
- `manifest.json`、`icon-512.png`（新建，从主站 feature 复制）。
- `assets/style.css`：升 v12；末尾追加 `.footer-visitors` 与 `.bx-install-tip` 手机顶部样式。
- `talkworker/wrangler.toml`：DB 改绑 `poem_talk_prod`（969886be-3a90-45e6-a502-b696ef56e515），新增 `DB_TEST` 绑 `poem_talk_test`（5bf0ff1c-8bfd-490e-ab72-23ff02749305）。
- `talkworker/src/index.js`：fetch 按 Origin 分流，test.bingxue2026.com/localhost/127.0.0.1/192.168.*/dsh-market 走 DB_TEST，生产域及无 Origin 默认走 DB。

### 测试与部署
- 本地脚本 视频制作/_cache/_test_prep_20261231.mjs（测试版 8773）：桌面安装提示隐藏、手机显示 flex、点击关闭后 sessionStorage=1 且刷新不显示；页脚访客统计显示。
- 本地脚本 视频制作/_cache/_test_prep_old_20261231.mjs（旧首页 8776）：18 个编辑按钮可见、#installTip/#browserTip display none、无 twikoo 脚本、BXTalk 弹窗打开/关闭正常、单诗留言带上下文、编辑口令弹窗出现、修改口令面板展开、旧编辑弹窗仍有保存按钮。
- 线上脚本 视频制作/_cache/_test_prep_online_20261231.mjs exit 0 ok:true errors []：test.bingxue2026.com 桌面安装提示 none、手机 flex、页脚访客统计有值；bingxue2026.com 旧首页编辑按钮可见、安装提示 none、交流弹窗打开（生产库空，显示还没有人留言）、单诗留言弹窗正常、编辑口令弹窗正常。
- 线上 API 验证：`GET /api/posts` Origin `https://bingxue2026.com` 返回 items [] total 0；Origin `https://test.bingxue2026.com` 返回测试库 2 条测试帖。
- 部署：talk-api 版本 c01a4afd-6201-412c-a06a-81605b66b9c1（DB=poem_talk_prod、DB_TEST=poem_talk_test）；测试站 main push 8bab51b；主站旧首页 master push bdf16fe（feature 同步 964412b）。正式切换 S3/S4 未开始。
- 备份：视频制作/_cache/前期准备_20261231/{test_before,feature_before,master_before}。
- 未改：主站新首页 feature 仅同步安装提示（964412b）；旧/新首页均保留访客统计；规范库/源 txt 等只读。

## 域名迁移第一步（2026-12-31）

- 旧站 Cloudflare Pages 项目 `bingxue-shici` 新增自定义域 `old.bingxue2026.com`；DNS 新增 `old` CNAME `bingxue-shici.pages.dev`（proxied）。Pages API 域名状态 active，`https://old.bingxue2026.com/` 返回 200，核心旧路由 /youxuan /poems /player /poem/2 /?edit=1 均 200（自动 clean URL 重定向）。
- 测试新首页原站入口改指旧子域：`assets/bridge.js` `originalOrigin: 'https://old.bingxue2026.com'`；`index.html` 关于区直链改为 `https://old.bingxue2026.com/` 并显示 `old.bingxue2026.com ↗`；`bridge.js` 引用升 `?v=9`；页脚品牌仍 `bingxue2026.com`。
- 测试脚本 `视频制作/_cache/_test_old_entry_20261231.mjs` 本地 8774 与线上 https://test.bingxue2026.com/ 均通过（ok:true、errors []）：桌面原站入口/关于区按钮/页脚按钮，手机关于区/页脚/快捷条原站按钮，全部打开 `https://old.bingxue2026.com/`；直链 href 正确；手机无横向溢出；`routes.study` 仍为独立 study 域。
- 提交 d6fc5ad 已 push origin main，测试站部署生效。按用户决定：测试通过后暂不切主域，等待下一步决定（www 301、主域绑定、CORS/SEO 配套未做）。
- 备份：视频制作/_cache/域名迁移准备_20261231/{index.html,bridge.js}。未改主站 bingxue2026.com、诗词馆、规范格式库、宋词三百首等只读文件。

## 安装提示修复（2026-12-31）

- 问题：顶部「📱 点击这里安装冰雪诗词到桌面」提示本身不是可点击元素，只有延迟出现的「安装」按钮可点；图标重复，iOS/微信/无 prompt 浏览器显示假提示。
- 修复：
  - 顶部 banner（#bxInstallTip）重构为单图标 + 可点击按钮（beforeinstallprompt 到达时显示「安装冰雪诗词到桌面」）或无 prompt 时的真实平台指引（Android 菜单 / iOS 分享 / 微信等 webview 先在浏览器打开），文案不再重复拼 📱；关闭按钮记录 sessionStorage `bx_install_tip_dismissed_v2`（仅手机）。
  - 新增 192 图标 `icon-192.png` 并写入 `manifest.json`（保留 512）。
  - 电脑端在页脚「关于冰雪诗词」列新增「安装到桌面」按钮（#bxInstallDeskBtn，仅桌面显示，不自动显示 banner）；有安装事件时直接触发安装，否则显示地址栏/浏览器菜单指引。
  - 版本：`assets/style.css?v=13`、`assets/install-tip.js?v=2`。
- 测试脚本 `视频制作/_cache/安装提示修复_20261231/_test_install.mjs`（本地 8778/8779 + 无头 Edge 9241）全部 22 项通过、ok:true、errors []：桌面入口/指引/单图标/无溢出/真实 prompt 触发/不自动弹 banner；手机 Android 指引与 prompt 后可点按钮/点击隐藏/关闭 v2 持久化/无 prompt 保持指引；微信、iOS 指引；manifest 192/512 与 icon-192；生产 feature 本地入口/资源/图标。截图在 `视频制作/_cache/安装提示修复_20261231/screenshots/`。
- 备份：`视频制作/_cache/安装提示修复_20261231/{test_site,prod_feature}/`。未改主站 master/old 旧站、诗词馆源文件、规范库。
- 线上验证（2026-12-31）：生产 Worker 版本 `182558ed-77aa-4602-96db-c02daed2edbd`，测试站 main `8d1530e`、生产 feature/home-v2 `7abb4c2` 已推送。脚本 `视频制作/_cache/安装提示修复_20261231/_test_install_online.mjs` 输出 `online_out.json`：ok:true、errors []，10 项全部通过——生产桌面页脚入口出现、点击显示指引；手机 Android 无 prompt 显示指引、关闭写入 v2 且刷新保持；prompt 到达后显示可点按钮并触发；测试站入口正常；manifest 含 192/512 且 icon-192 200；生产 title/robots/canonical 正常。




## 安装指引与挑战快捷入口修复（2027-01-01）

- 问题：手机安装提示旧文案写死「点右上角菜单小方括弧里三个点」，不同浏览器菜单位置不同（Edge 手机在右下角），且滚动时顶部菜单可能隐藏；底部横向滑动快捷条「挑战答题」是 `<a href="#challenge">`，但 quiz.js 只绑定了顶部 `#navChallenge`，点击只改 hash 不弹窗。
- 修复：`assets/install-tip.js` 手机指引改为「点浏览器菜单「⋮/≡」→「添加到主屏幕/安装应用」（Edge 在右下角；菜单隐藏时先滑到顶部）」；微信 webview 文案改为「在浏览器打开，再在浏览器菜单里添加到主屏幕」；桌面文案改为地址栏安装图标或浏览器菜单「安装应用/安装冰雪诗词」。`assets/quiz.js` 改为 document 级点击委托匹配 `a[href="#challenge"]`，覆盖顶部与快捷条两处入口；版本升 `quiz.js?v=11`、`install-tip.js?v=3`。
- 测试：`视频制作/_cache/安装提示与挑战修复_20270101/_test_fix_20270101.mjs` 本地 7/7 通过（ok:true、errors []）：通用指引/Edge 指引、快捷条与顶部挑战弹窗、生产 feature 本地版本号与两个入口；`_test_fix_online_20270101.mjs` 线上（生产+测试站）6/6 通过：手机指引、快捷条挑战、顶部挑战均正常，无横向溢出。截图：`screenshots/prod_mobile_guide.png`、`prod_mobile_challenge.png`。
- 备份：`视频制作/_cache/安装提示与挑战修复_20270101/{test_site,prod_feature}/`。
- 部署：测试站 main `fd949a4`、生产 feature/home-v2 `f50a0e8` 已 push；生产 Worker `bingxue-home` 版本 `8089a31e-b42b-4de8-992b-83c9eb28714d`，域名 bingxue2026.com、old.bingxue2026.com、test.bingxue2026.com 均正常。

## 菜单文案调整、趣味互动入口暂时隐藏与品牌 SEO 优化（2027-01-01）

- 首页菜单与快捷条（同时改测试站与生产 feature/home-v2）：
  - 「创作日历」→「诗词日历」；「挑战答题」→「挑战古诗词」。
  - 暂时隐藏「趣味互动」：桌面/手机顶部导航的 `#fun` 链接用 `style="display:none"` 隐藏（保留 #fun 区块与手机快捷条初始化依赖，不删区块）；手机横向快捷条不再生成「趣味互动」项；离线提示与关于介绍不再列趣味互动。
  - 原站入口统一更名「原网站入口」：顶部按钮、关于区「访问原网站首页」、页脚「返回原网站」；手机快捷条动作同步。链接仍指 https://old.bingxue2026.com/ 。
- 品牌 SEO（生产首页）：title 改为「冰雪诗词网 - 冰雪诗词官网｜诗人冰雪原创诗词数字馆 · 每天一首」；动态标题「冰雪诗词网 - 冰雪诗词官网｜N 年 M 首原创诗词，每天一首」；description/keywords/OG/Twitter/JSON-LD（alternateName 冰雪诗词网（冰雪诗词数字图书馆））、H1、导语、关于区、页脚统一出现「冰雪诗词网／冰雪诗词官网」；版本升 dynamic-stats.js?v=5、mobile-enhance.js?v=4。
- 测试：本地 `视频制作/_cache/菜单与SEO_20270101/_test_menu_seo.mjs` 15/15 通过，线上 `_test_menu_seo_online.mjs` 15/15 通过（生产+测试站桌面与 390px 手机：菜单/快捷条文案、趣味互动入口隐藏而 #fun 仍在、原网站入口、动态 title/desc、JSON-LD、版本号、手机无横向溢出、挑战弹窗正常；errors []）。截图在 `视频制作/_cache/菜单与SEO_20270101/screenshots*`。
- 提交：测试站 main `90d83de`、生产 feature/home-v2 `5abcbed` 已 push；生产 Worker `bingxue-home` 版本 `60bb2d42-42d7-4362-a4d2-08b1cbc3c313`，sitemap.xml 首页 lastmod 更新为 2027-01-01。
- 线上核查：主域 200 无 noindex、old 200 带 X-Robots-Tag noindex,nofollow、www 301 到主域；robots.txt 仍允许 Baiduspider/Baiduspider-mobile 并声明 sitemap；两个百度验证文件 200；Baiduspider UA 访问首页 200。百度 app 搜「冰雪/冰雪诗词」暂未见本站，后续需在百度站长平台验证、提交 sitemap/主动推送；不能保证「冰雪」单词排名。
- 备份：`视频制作/_cache/菜单与SEO_20270101/{test_site,prod_feature}/`。未改诗词馆 master、规范格式库、诗词源文件。
- 数据更新流程（当前）：新增诗词需同步规范库、library.js（当前无现成一键脚本）、poem/<id>.html、poems.html、sitemap.xml 并重新部署 bingxue-home Worker；建议下一步做一键更新脚本。

## 节气/节庆诗词严格匹配（2027-01-01）

- 用户确认规则：节气与节日都按创作日期前后 3 天匹配，内容只认标题/正文中的精确名称或专属强相关词；旧站暂不动。已同步修改测试站与生产 feature/home-v2 的 `assets/tangfeng.js`、`index.html`（`tangfeng.js?v=5`）。
- 实现：`SOLAR_DATES` 2019–2030 香港天文台节气日期表，表外年份回退旧算法；`solarMatches` 要求创作日期与节气日相差 ≤3 天且命中标题/正文强词（不再按主题或单字泛词命中）；`FESTIVALS` 改为严格强词，农历表扩展至 2030，毛主席纪念日/诞辰日补入「主席/缅怀主席/纪念主席」等词；`festivalMatches` 要求农历/固定日期 ±3 天且标题/正文命中强词。页面说明改为「按创作日期前后 3 天、标题与正文强相关词匹配」。保留节气/节庆「再看 12 首」分页与切换重置。
- 严格匹配计数（测试站与生产一致）：节气 小寒5、大寒10、立春4、雨水7、惊蛰5、春分8、清明12、谷雨3、立夏5、小满7、芒种5、夏至7、小暑4、大暑5、立秋12、处暑3、白露8、秋分9、寒露3、霜降4、立冬10、小雪5、大雪6、冬至7；节庆 元旦16、春节15、五一8、六一12、七一9、八一10、教师节7、毛主席纪念日7、中秋节18、十一10、重阳节13、毛主席诞辰日14。立春不再含 2022《新年乐》《新年感怀》、2020《防疫迎春》。
- 本地测试 `视频制作/_cache/节庆严格匹配_20270101/_test_strict.mjs` 20 项全过（两站桌面/手机、立春4、再看12、毛主席纪念日/诞辰日、手机无横向溢出）；线上测试 `_test_strict_online.mjs` 24 项全过、errors []（测试站+生产、版本 v5、严格计数、再看12、手机快捷条「节庆诗词」、old noindex、www 301）。截图在 `screenshots/`、`screenshots_online/`，结果 `test_out.json`、`test_out_online.json`。
- 提交与部署：测试站 main `d1137ec`、生产 feature/home-v2 `09ffffb` 已 push；生产 Worker `bingxue-home` 版本 `dc5e706a-9d4e-4542-a58f-453b940d6a01`。
- 2103 个静态诗页（`poem/<id>.html`）目前仍是旧式简洁模板，已随站点部署且有 SEO 基础，但未按新版首页统一视觉/交互升级；后续单独规划。
- 备份：`视频制作/_cache/节庆严格匹配_20270101/{test_site,prod_feature}/`。未改旧站 master、规范格式库、诗词源 txt。




## 测试站改名与分类库测试页（2027-01-01）

- 工作区目录由 `首页改造测试版` 改名为 `网站测试版`，测试站仍部署在 https://test.bingxue2026.com/ （Cloudflare Workers 项目 bingxue-home-test，git 仓库 main 分支）。
- 新增 `fenlei/` 目录：`fenlei/index.html` 与 `fenlei/data.js` 为诗词分类库只读预览页（SQLite 主库导出，2103 首、18 个一级主题、78 个二级标签、3011 条二级关系）；线上地址 https://test.bingxue2026.com/fenlei/ ，保持 noindex/nofollow。
- 首页页脚「关于冰雪诗词网」栏新增内部入口「分类库测试台（内部）」。
- `视频制作/诗词分类库.py` 已改：源 library 路径指向 `网站测试版/data/library.js`；`export` 时同步写出 `成品/诗词分类库/网页/` 与 `网站测试版/fenlei/`（data.js 与 index.html）。
- 历史轮次记录/备份目录中仍保留原「首页改造测试版」名称，属历史归档，未批量改名。
