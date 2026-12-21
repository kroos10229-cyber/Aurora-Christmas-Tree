# Aurora Christmas Tree · 会随手势变化的圣诞树

[打开互动圣诞树](https://kroos10229-cyber.github.io/Aurora-Christmas-Tree/?v=orbit3)

![极光之夜界面预览](preview.png)

点祝福文字或底部的「改文字」，写上名字和想说的话。选择自己喜欢的照片和音乐，点「从头播放」，就能看到从礼盒到星树的开场。可选极光之夜、粉色初恋、星河之约三种主题。

## 怎么玩

- 拖动旋转，点树散开或聚合。点照片放大，再点一次还原。支持最多 16 张照片，编辑面板里可以移除照片。
- 电脑上按 R 重播，空格切换散开与聚合。纯享模式隐藏界面，按 Esc 恢复。
- 开启手势后，张手散开，握拳聚合，比 V 左右移动旋转。散开时，单张或多张照片都会跟着手势环绕移动，也可以用鼠标拖动。伸出食指指向照片，等绿框亮起，再用拇指和食指捏合放大，松手还原。
- 打开页面时会尝试播放《Last Christmas》。如果浏览器限制自动播放，点击「有声重播」即可从头观看，或直接操作页面开启音乐。首次开启摄像头要加载手势识别模型，请稍等。无需摄像头也可以玩。

## 隐私和分享

网页在浏览器中处理照片、音乐和摄像头画面，没有上传接口。自定义内容仅保留在当前页面，刷新会清空。分享网页链接会打开初始场景，想保留自己的演示可以录屏。

## 本地运行

下载并解压仓库，在项目目录中执行

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

浏览器打开 http://127.0.0.1:8080/ 。在线部署请用 HTTPS，以便开启摄像头。无需打包或配置 API 密钥。

## 项目结构与素材

- `scene.js` 绘制树形、照片和摄像头关键点，处理点击、拖动与手势。
- `effects.js` 管理主题、礼盒开场、星轨、背景音乐和照片读取。
- `personal.js` 处理标题、祝福语、照片管理和本机换曲。
- `sky.png` 为生成的极光雪山背景。默认音乐为《Last Christmas》的循环片段（约 18 秒）。
- Great Vibes 来自 [Google Fonts](https://github.com/google/fonts/tree/main/ofl/greatvibes)，附 [OFL](GreatVibes-OFL.txt)。
- 手势识别使用 Google [MediaPipe Tasks Vision](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/0.10.22-rc.20250304) 的 JavaScript 和 WebAssembly 运行文件及 [Hand Landmarker 模型](https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task)，附 [MediaPipe 许可](MediaPipe-LICENSE.txt)。

小七说 AI
