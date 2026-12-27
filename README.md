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
