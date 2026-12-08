# 初一信息科技 · Python OJ

配套《Python 编程入门 16 周》课件的在线评测系统。纯静态网页，判题在浏览器内完成（Skulpt 解释器），**不需要服务器、不需要联网**，代码不会上传到任何地方。

## 快速开始

- 直接双击 `index.html`，或在目录内执行 `python -m http.server 8000` 后访问 `http://localhost:8000/`。
- 学生登录：填写任意「姓名 + 班级号 + 学号」即可（`js/roster.js` 为空名单时不做校验）。
- 教师端：使用姓名 `admin`、班级 `0`、学号 `0` 登录，密码 `python2026`。
- 教师端可查看各周完成情况、成绩报表，并导出 CSV；也可在「课程设置」里修改密码、站点名称与解锁策略。

## 题库规模

- 16 周，共 **128 题 / 2160 分**。
- 常规周 8 题 140 分：单选 10 + 判断 10 + 读程序 10 + 填空 10 + 编程 20 + 编程 20 + 进阶 30 + 进阶 30。
- 测评周（第 8、16 周）8 题 100 分：单选 2、判断 2、读程序 2、编程 2。
- 进阶题需先完成本周基础题并按 `a1 → a2` 顺序解锁；周与周之间可在设置中开启顺序解锁。

## 目录结构

```
index.html            页面入口
css/style.css         样式
js/data.js            题库（由构建脚本生成，勿直接改）
js/answers.js         答案数据（Base64，由构建脚本生成）
js/roster.js          学生名单（可选）
js/app.js             路由、渲染与交互
js/judge.js           判题（客观题比对 + Skulpt 编程题判题）
js/judge-worker.js    在 Web Worker 中运行学生代码
js/store.js           本地存储（localStorage）
vendor/               Skulpt 解释器（离线）
tools/weeks/wNN.js    每周题目源文件
tools/build.js        构建脚本
tools/answer-key.md   教师参考答案（构建生成）
```

## 修改题目

1. 编辑 `tools/weeks/wNN.js`（每周一个文件，字段格式可参考现有文件与 `w01.js`）。
2. 在本目录执行 `node tools/build.js`。
3. 脚本会用与网页相同的 Skulpt 解释器实跑每道编程题的标准答案，自动生成测试点期望输出，并校验读程序题答案；有任何不一致会直接报错。
4. 构建成功后得到新的 `js/data.js`、`js/answers.js` 与 `tools/answer-key.md`。

## 部署

整个目录放到任意静态托管（GitHub Pages、校内 Web 服务器、对象存储）即可，无需后端。

> 说明：判题与答案都在前端，`js/answers.js` 只是 Base64 编码而非加密，适合课堂练习使用。若用于正式考试，建议改为服务端判题。
