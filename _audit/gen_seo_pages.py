# -*- coding: utf-8 -*-
"""冰雪诗词 · 首页改造测试版：从 data/library.js 生成全部静态诗页。

只写 poem/*.html；测试版全站 noindex，不写 sitemap、不写 canonical/og/JSON-LD，
不引用 poem-dynamic.js（上下篇与同月同日已预计算，避免每页加载全库）。
仅使用 Python 标准库，在 首页改造测试版 目录内运行：
  python _audit/gen_seo_pages.py
"""
import collections
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIBRARY = os.path.join(ROOT, "data", "library.js")
POEM_DIR = os.path.join(ROOT, "poem")
IMAGES = os.path.join(ROOT, "data", "images_index.js")
R2 = "https://pub-1f89bdd823e748d3b468bb1566f0c2a5.r2.dev"
AUDIO = "https://audio.bingxue2026.com"
EXCLUDED_SAME_DAY = 19

CSS = """body{margin:0;background:#faf6ec;color:#2b2a26;font:16px/1.8 "Songti SC",STSong,SimSun,serif}
*{box-sizing:border-box}
.wrap{max-width:820px;margin:0 auto;padding:20px 18px 40px}
.top{display:flex;gap:12px;align-items:center;border-bottom:1px solid #ded5c2;padding-bottom:14px;margin-bottom:24px}
.seal{background:#b23a2e;color:#fff;padding:5px 12px}
.poem{background:#fffdf7;border:1px solid #e6ddc8;border-radius:10px;padding:28px 32px}
h1{margin:0 0 12px;color:#1e5b3a;font-size:30px}
.meta,.top span,.author,footer{color:#6b6455;font-size:13px}
.meta{display:flex;flex-wrap:wrap;gap:8px 14px;border-bottom:1px dashed #ded5c2;padding-bottom:10px}
.themes{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.tag{font-size:12px;color:#1e5b3a;background:#eaf3ec;border:1px solid #d2e5d7;border-radius:9px;padding:2px 10px}
.body{margin:22px 0 0;padding:0 0 8px 20px;border-left:3px solid #b23a2e}
.body p{margin:0 0 8px;font-size:19px}
.author{margin:18px 0 0;border-top:1px dashed #ded5c2;padding-top:12px}
.tools{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}
audio{height:36px;max-width:100%}
button{background:#1e5b3a;color:#fff;border:0;border-radius:6px;padding:8px 18px;font-size:14px}
button:disabled{opacity:.6}
.ana{margin-top:16px;background:#f4f0e4;border-left:3px solid #1e5b3a;padding:12px 16px;white-space:pre-wrap}
nav{margin-top:20px;background:#fffdf7;border:1px solid #e6ddc8;border-radius:8px;padding:14px 18px}
.img-grid[hidden]{display:none}
.img-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}
.img-cell{display:block;border:1px solid rgba(0,0,0,.08);border-radius:12px;overflow:hidden;background:#f4f1e8}
.img-cell img{display:block;width:100%;height:auto;max-height:360px;object-fit:contain;background:#f4f1e8}
.edit-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;z-index:200}
.edit-overlay[hidden]{display:none}
.edit-dialog{background:#fffdf7;border-radius:12px;max-width:600px;width:100%;max-height:90vh;overflow:auto;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.25)}
.edit-dialog h2{margin:0 0 12px;font-size:18px;color:#1e5b3a}
.edit-dialog label{display:block;margin:10px 0 0;font-size:14px;color:#6b6455}
.edit-dialog input,.edit-dialog textarea{width:100%;box-sizing:border-box;margin-top:4px;border:1px solid #d9cfb8;border-radius:8px;padding:8px 10px;font:inherit;background:#fff;color:#2b2a26}
.edit-dialog textarea{min-height:180px;line-height:1.8}
.edit-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.edit-row button{padding:8px 18px}
.edit-row button.secondary{background:#eef2ec;color:#1e5b3a;border:1px solid #cddccf}
.edit-msg{color:#b23a2e;font-size:14px;margin:8px 0 0}
.toast-inline{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#1e5b3a;color:#fff;padding:10px 20px;border-radius:999px;font-size:14px;z-index:300;box-shadow:0 8px 24px rgba(0,0,0,.2)}
h2{margin:0 0 10px;font-size:16px;color:#1e5b3a}
.links{display:flex;flex-wrap:wrap;gap:8px}
a{color:#1e5b3a;text-decoration:none}
.links a{border:1px solid #d2e5d7;background:#f2f8f3;border-radius:6px;padding:4px 10px;font-size:13px}
.pager{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px}
footer{margin-top:26px;padding-top:14px;border-top:1px solid #ded5c2;display:flex;flex-wrap:wrap;gap:8px 18px}
@media(max-width:600px){.wrap,.poem{padding:16px}h1{font-size:24px}.body{padding-left:14px}audio{width:100%}.img-grid{grid-template-columns:1fr}.img-cell img{max-height:60vh}}"""
CSS = re.sub(r"\s*([{}:;,])\s*", r"\1", CSS).replace("\n", "")

def esc(text):
    return html.escape(str(text), quote=True)


def load_poems():
    with open(LIBRARY, "r", encoding="utf-8") as f:
        raw = f.read()
    start = raw.index("{")
    end = raw.rindex("}") + 1
    data = json.loads(raw[start:end])
    poems = data["poems"]
    for p in poems:
        p["pid"] = int(p["poem_id"])
        y, m, d = p["date"].split(".")
        p["iso"] = "%s-%s-%s" % (y, m, d)
        p["cn_date"] = "%s年%s月%s日" % (y, m, d)
        p["mmdd"] = (m, d)
        p["year"] = y
        p["lines"] = [ln.strip() for ln in p["body"].replace("\r", "").split("\n") if ln.strip()]
    poems.sort(key=lambda p: p["pid"])
    return poems


def load_images():
    if not os.path.exists(IMAGES):
        return {}
    with open(IMAGES, "r", encoding="utf-8") as f:
        raw = f.read()
    try:
        start = raw.index("{")
        end = raw.rindex("}") + 1
        data = json.loads(raw[start:end])
        return {str(k): list(v) for k, v in data.items() if isinstance(v, list) and v}
    except Exception:
        return {}


def excerpt(poem, maxlen=36):
    segs = [re.sub(r"[，。！？；、\s]+$", "", ln) for ln in poem["lines"][:2]]
    text = "，".join(s for s in segs if s)
    if len(text) > maxlen:
        text = re.sub(r"[，。！？；、\s]+$", "", text[:maxlen]) + "…"
    return text


def build_page(p, same_day_map, prev_id, next_id, poem_by_id, images_by_id):
    pid = p["pid"]
    title = p["title"]
    desc = "《%s》创作于%s，作者冰雪。诗句节选：%s。" % (title, p["cn_date"], excerpt(p))
    lines = "".join("<p>%s</p>" % esc(ln) for ln in p["lines"])
    imgs = images_by_id.get(str(pid), [])
    img_btn = '<button type="button" id="btnImgs">查看图片(%d)</button>' % len(imgs) if imgs else ""
    images_attr = esc(json.dumps(imgs, ensure_ascii=False))

    others = [o for o in same_day_map.get(p["mmdd"], []) if o["year"] != p["year"] and o["pid"] != EXCLUDED_SAME_DAY and o["pid"] != pid]
    if others:
        links = "".join('<a href="%d.html">%s %s</a>' % (o["pid"], esc(o["title"]), o["iso"][:4]) for o in others)
        same_block = '\n<nav class="same" id="tfSameDay" aria-label="同月同日 · 往日今朝"><h2>同月同日 · 往日今朝</h2><div class="links">%s</div></nav>' % links
    else:
        same_block = '\n<nav class="same" id="tfSameDay" aria-label="同月同日 · 往日今朝" hidden></nav>'

    prev_txt = '<a href="%d.html" title="%s">%s</a>' % (prev_id, esc(poem_by_id[prev_id]["title"]), esc(poem_by_id[prev_id]["title"])) if prev_id else "无"
    next_txt = '<a href="%d.html" title="%s">%s</a>' % (next_id, esc(poem_by_id[next_id]["title"]), esc(poem_by_id[next_id]["title"])) if next_id else "无"

    return """<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · 冰雪诗词（测试版）</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex,nofollow">
<link rel="icon" type="image/svg+xml" href="../assets/seal.svg">
<style>{css}</style>
<link rel="stylesheet" href="../assets/mobile-enhance.css?v=2">
</head>
<body>
<div class="wrap">
<header class="top"><a class="seal" href="../index.html">冰雪诗词</a><span>原创诗词数字馆 · 测试版</span></header>
<main>
<article class="poem">
<h1>{title}</h1>
<div class="meta"><span>第 {pid} 首</span><span>{genre}</span><time class="time" datetime="{iso}">{cn_date}</time></div>
<div class="body">{lines}</div>
<p class="author">作者：冰雪（冰雪，写诗十余年）</p>
<div class="tools"><audio controls preload="none"><source src="{audio}/recite/{pid}_poem.mp3" type="audio/mpeg"><source src="{r2}/recite/{pid}_poem.mp3" type="audio/mpeg">您的浏览器不支持音频播放。</audio><button type="button" id="btnAna">赏析</button>{img_btn}<button type="button" id="btnEdit">✏️ 编辑诗词</button></div>
<div id="ana" class="ana" hidden></div>
<div id="imgBox" class="img-grid" hidden></div>
</article>{same_block}
<nav class="pager" id="tfPrevNext" aria-label="上下篇"><span>上一篇：{prev_txt}</span><span>下一篇：{next_txt}</span></nav>
</main>
<footer><a href="../index.html">返回首页</a><a href="../index.html#calendar">创作日历</a><a href="../index.html#library">诗词总览</a><span>冰雪诗词 · 测试版</span></footer>
</div>
<div id="editOverlay" class="edit-overlay" hidden>
<div class="edit-dialog" role="dialog" aria-modal="true" aria-labelledby="editHead">
<h2 id="editHead">编辑诗词 · 第 {pid} 首</h2>
<div id="editAuthStep">
<label>编辑口令<input id="editPwd" type="password" autocomplete="current-password" placeholder="请输入编辑口令"></label>
<div class="edit-row"><button type="button" id="editAuthBtn">验证</button><button type="button" id="editAuthCancel" class="secondary">取消</button></div>
<p class="edit-msg" id="editAuthMsg"></p>
</div>
<div id="editFormStep" hidden>
<label>标题<input id="editTitle" type="text"></label>
<label>日期（如 2019.12.25）<input id="editDate" type="text"></label>
<label>正文<textarea id="editBody"></textarea></label>
<div class="edit-row"><button type="button" id="editSaveBtn">保存</button><button type="button" id="editCancelBtn" class="secondary">取消</button></div>
<p class="edit-msg" id="editMsg"></p>
</div>
</div>
</div>
<script src="../data/media_index.js?v=1"></script>
<script src="../assets/bridge.js?v=8"></script>
<script src="../assets/poem-page.js?v=1" data-pid="{pid}" data-images="{images_attr}"></script>
<script src="../assets/mobile-enhance.js?v=2"></script>
</body>
</html>
""".format(
        title=esc(title), desc=esc(desc), iso=p["iso"], css=CSS, pid=pid, genre=esc(p["genre"]), cn_date=p["cn_date"],
        img_btn=img_btn, lines=lines, audio=AUDIO, r2=R2, same_block=same_block,
        prev_txt=prev_txt, next_txt=next_txt, images_attr=images_attr,
    )


def generate():
    poems = load_poems()
    os.makedirs(POEM_DIR, exist_ok=True)
    by_mmdd = collections.defaultdict(list)
    for p in poems:
        by_mmdd[p["mmdd"]].append(p)
    poem_by_id = {p["pid"]: p for p in poems}
    images_by_id = load_images()
    ids = [p["pid"] for p in poems]
    sizes = []
    for i, p in enumerate(poems):
        pid = p["pid"]
        prev_id = ids[i - 1] if i > 0 else None
        next_id = ids[i + 1] if i + 1 < len(ids) else None
        text = build_page(p, by_mmdd, prev_id, next_id, poem_by_id, images_by_id)
        path = os.path.join(POEM_DIR, "%d.html" % pid)
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
        sizes.append(len(text.encode("utf-8")))
    dates = sorted(p["iso"] for p in poems)
    print("诗词测试版静态页:", len(sizes), "首；日期:", dates[0], "—", dates[-1], "；单页字节:", min(sizes), "-", max(sizes))
    print("测试版不生成 sitemap.xml，全站 noindex；未引用 poem-dynamic.js")


if __name__ == "__main__":
    generate()
