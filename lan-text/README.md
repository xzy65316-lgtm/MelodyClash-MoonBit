# Melody Clash · MoonBit 局域网好友对决（技术测试候选版）

本目录是上一独立同机版的可逆扩展；不修改原 GitHub 仓库，也不覆盖原离线候选版 ZIP。本技术候选版由 AI 辅助。未发布、未申报、未做许可声明，不代表符合竞赛资格或已获审核。原项目权属和参赛材料须由用户本人核对。

## 真正的双设备局域网模式
- 一台电脑运行本地 Node.js 服务，两位好友在同一可信 Wi-Fi，分别用浏览器打开房主 IP:端口。
- 一间房、两位玩家、6位房间 PIN，双方各5题，服务器负责轮换、15秒倒计时与题目权限。
- MoonBit 核心（web/core.mjs 是 MoonBit 源码的真实编译产物）完整管理抽题、状态机、出题、答题锁、得分、结算、复赛。Node.js 只负责本地 HTTP 服务、房间 PIN 和玩家身份、单调钟时间、UI传输。玩家不能靠修改浏览器倒计时或发送他人回合指令加分。
- 每人可确认准备后开答；另一位等待时看不到题面；结算后双方可看答案解析。分数、回合和结果同步。
- 临时网络中断后自动重试，刷新页面保留原座位，换设备可手动输入恢复码恢复座位；服务器未重启时保留比赛状态。剩余时间以房主服务器为准，掉线不会冻结答题计时。
- 局域网原型，不是异地互联网联机；没有注册、付费、远程 API 或服务器成本。仅48道原创文字音乐知识题，无歌曲音频/歌词/专辑图/外部素材；不是听歌猜名的受保护音频版本。

## 使用方法

需要一台安装 Node.js（建议 20 或更新）的房主电脑，两个浏览器。解压进入 `melody-clash-moonbit-lan/`。

### 先本机试验
```bash
node lan-server.mjs
```
终端显示 `http://127.0.0.1:8080` 和随机 6 位 PIN。打开该地址，用两个独立浏览器标签页或不同浏览器分别加入。房主是首位加入者。

### 同一 Wi-Fi 双设备
macOS/Linux:
```bash
HOST=0.0.0.0 PORT=8080 node lan-server.mjs
```
Windows PowerShell:
```powershell
$env:HOST="0.0.0.0"; $env:PORT="8080"; node lan-server.mjs
```
只在熟人共用的可信局域网中使用。查询房主电脑 Wi-Fi 的 IPv4 局域网地址（Mac 系统设置→Wi-Fi→详细信息→TCP/IP；Windows 可通过 ipconfig）。例如房主地址 192.168.1.23，两位玩家分别在浏览器打开 http://192.168.1.23:8080 ，使用终端 PIN 加入。**不要复制这里的例子当作真实地址。** 如两台设备不能连通，检查是否同一 Wi-Fi、访客网络的 AP 隔离、电脑防火墙；不要端口转发或关闭全局防火墙。退出服务器使用 Ctrl+C。

此原型默认仅绑定127.0.0.1，不向公网开放。HTTP 未加密，不适合不可信网络，不要发送真实身份、密码或敏感数据。随机恢复码仅用于座位重连，请勿分享给对手。若双方离开，可停止并重启服务器创建新房；本地服务停止后，当前比赛状态丢失。

## 从源码重建
官方免费工具链 https://www.moonbitlang.com/download ，本版复用已验证的同机候选版 MoonBit 源码和编译产物。无额外包依赖。

```bash
cd ..
moon check --target js
moon test --target js
moon build --target js
cp _build/js/debug/build/duel.js lan-text/web/core.mjs
cd lan-text
node qa-lan.mjs
```

## 实测验证
- 上一候选版使用官方工具链 Moon 0.1.20261218 (6ec65ea 2026-12-18)，CLI 官方压缩包 SHA256 验证通过，core archive 官方 HTTPS 但未查得单独 hash；Moon check 0 errors、Moon test 4/4 通过、Moon build 生成 JS。此 LAN 版 src/duel.mbt 和 web/core.mjs 逐字节比较一致。
- node qa-lan.mjs：真实 HTTP 回环服务、两个独立 VM 浏览器式客户端（执行实际交付 HTML 的脚本与独立模拟 DOM/本地存储）通过全10回合、PIN拒绝、房间容量、权限、对手答题内容隔离、双重提交拒绝、临时掉线恢复、刷新恢复、手动恢复码重连、胜负结算、宿主新局。
- 这是两个真实 HTTP 客户端的本机端到端验证，不是两部手机真实浏览器/真实 Wi-Fi 实测。实际局域网不同设备连接依赖用户网络、防火墙，正式对外演示前应做真机验收。
- 不声称具备互联网联网、云端部署、账号体系、端到端加密、生产级安全、持久化数据库等能力。

## 文件
- src/duel.mbt、src/bank.mbt、src/moon.pkg、moon.mod：主要语言 MoonBit（业务逻辑与题库）
- web/core.mjs：实际 MoonBit 编译的 JS 产物
- lan-server.mjs：HTTP host、座位认证和服务器时钟
- web/lan.html：适配手机的界面与通信代码
- qa-lan.mjs：双客户端与断线恢复自动验收

房主可在页面点击“结束房间，换一组好友”并确认；这会使双方旧恢复码失效、清空比赛房间，终端显示新随机PIN供下一组加入。普通玩家无权关闭房间。
