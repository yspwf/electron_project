# electron_project


set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ 的核心作用是：
让 Electron（以及 electron-builder）在下载官方 Electron 二进制 zip 时，改用 npmmirror 镜像，而不是直接从 GitHub Releases 下载。
这可以绕开国内访问 GitHub 不稳定、慢、甚至下载失败的问题，以及某些缓存损坏的情况
electronjs.org
。

它不是必须配置项，只是“网络有问题时用来救急/加速”的可选手段。

1. 这个环境变量到底起什么作用？
Electron 安装 / 打包时，底层会用 @electron/get 这类库去下载对应平台的 Electron zip 包。
默认下载地址类似：

https://github.com/electron/electron/releases/download/v$VERSION/electron-v$VERSION-$PLATFORM-$ARCH.zip

ELECTRON_MIRROR 的官方定义是：
自定义镜像的“基础 URL”，最终拼接规则为
electronjs.org
+1
：

url = ELECTRON_MIRROR + ELECTRON_CUSTOM_DIR + '/' + ELECTRON_CUSTOM_FILENAME

例如：


# 官方推荐的中国镜像示例
ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
拼接出来就是：

https://npmmirror.com/mirrors/electron/v8.0.0/electron-v8.0.0-linux-x64.zip

所以：

从 GitHub → 改成 npmmirror CDN；
对 npm install electron、electron .、electron-builder 下载 Electron 二进制都有效
electronjs.org
。
2. 对 electron-builder 来说，是不是必须？
不是必须，只是推荐在国内网络环境下使用。

Electron 官方文档把它归类在 Custom mirrors and caches / Mirror，属于“自定义镜像”的可选配置
electronjs.org
。
如果你：
能正常访问 GitHub Releases；
公司有内部镜像；
或者你提前把 zip 放进了本地缓存目录；
那就可以不用这个环境变量。
什么时候建议设置？

国内网络环境：访问 GitHub 很慢、经常超时；
CI / 打包机经常报：
ETIMEDOUT
ECONNRESET
ELIFECYCLE 之类网络错误
electronjs.org
；
已经出现过 Electron 缓存损坏，需要重新下载。
3. 和 electron-builder 的关系：环境变量 vs electronDownload 配置
3.1 直接用环境变量
在 Windows CMD 里：


set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
pnpm run package:win
PowerShell：


$env:ELECTRON_MIRROR = "https://npmmirror.com/mirrors/electron/"
pnpm run package:win
或在项目根目录创建 .npmrc：


# .npmrc
electron_mirror=https://npmmirror.com/mirrors/electron/
Electron 官方和 @electron/get 都承认这个环境变量
electronjs.org
+1
。

但要注意：
electron-builder 曾经有个 issue，说明 ELECTRON_MIRROR/ELECTRON_CUSTOM_DIR 在某些版本中对 electron-builder 的下载路径拼接并不完全按预期工作，需要用 electronDownload 配置来精确控制
github.com
。

3.2 electron-builder 自己的配置方式（更“官方”）
electron-builder 文档推荐在 build 配置里用：


// package.json
{
  "build": {
    "electronDownload": {
      "mirror": "https://npmmirror.com/mirrors/electron/"
    }
  }
}
或者在 electron-builder.yml：


electronDownload:
  mirror: https://npmmirror.com/mirrors/electron/
这个配置项就是专门给 electron-builder 用的“下载选项”，用来指定从哪个镜像拿 Electron zip
mintlify.app
。

小结：

简单快速救急：临时加环境变量 ELECTRON_MIRROR 就能解决“GitHub 下不动”的问题；
长期稳定配置：更推荐在 package.json / electron-builder.yml 里写 electronDownload.mirror，避免不同工具版本行为差异。
4. 你这个命令里的具体含义

set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
"package:win": "pnpm run new:build && electron-builder --win"
含义拆解：

set ELECTRON_MIRROR=...
在当前 CMD 环境里，把 ELECTRON_MIRROR 设置成 npmmirror 的 Electron 镜像根路径；
后续所有 Electron 下载动作都会优先从这个镜像拉 zip。
"package:win": "pnpm run new:build && electron-builder --win"
先执行你自己的构建脚本（new:build）；
再调用 electron-builder --win 打包 Windows 安装包；
在打包过程中，electron-builder 需要下载对应版本的 Electron zip，此时就会使用上面设置的镜像。
5. 什么时候可以去掉这个配置？
只要满足下面之一，就可以不用：

GitHub 下载稳定、速度可以接受；
公司有内部镜像，你已经配置好了；
你已经提前把需要的 Electron zip 放进了缓存目录，比如：
Windows：%LOCALAPPDATA%\electron\Cache
electronjs.org
。
此时脚本可以简化成：


"scripts": {
  "package:win": "pnpm run new:build && electron-builder --win"
}
6. 总结（一句话）
作用：把 Electron 二进制的下载地址从 GitHub 换成 npmmirror 镜像，解决国内访问 GitHub 不稳定/慢的问题
electronjs.org
。
是否必须：不是必须，只是“网络有问题时的推荐优化项”。
长期做法：更推荐在 build.electronDownload.mirror 中配置，而不是每次手动 set ELECTRON_MIRROR
