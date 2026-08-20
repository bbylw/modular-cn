<!-- rumdl-disable-file MD033 MD041 MD075 -->

<div align="center">
    <img src="https://modular-assets.s3.us-east-1.amazonaws.com/images/modular-banner-github.png">

[关于 Modular] | [MAX 文档] | [Mojo 文档] | [贡献指南]

</div>

---

# Modular 平台

本仓库托管了 Modular 平台的开源组件，这是一个用于 AI 开发与部署的统一平台，
包含 **MAX 框架**🧑‍🚀 与 **Mojo 语言**🔥。

## 快速开始

若要开始使用 Modular 平台并通过 MAX 框架部署模型，请参阅
[MAX 快速入门指南](https://max.modular.com/get-started)。

若要开始使用 Mojo 语言，请参阅
[Mojo 快速入门指南](https://mojolang.org/docs/manual/quickstart/)。

## 关于本仓库

我们正在持续将 Modular 平台的更多部分开源，你可以在这里找到全部内容。

主要组件包括：

- Mojo 编译器：[/KGEN](https://github.com/modular/modular/tree/main/KGEN)
- Mojo 标准库：[/mojo/stdlib](https://github.com/modular/modular/tree/main/mojo/stdlib)
- MAX 加速库：[/max/kernels](https://github.com/modular/modular/tree/main/max/kernels)
- MAX 推理服务：[/max/python/max/serve](https://github.com/modular/modular/tree/main/max/python/max/serve)
  （兼容 OpenAI 的接口端点）
- MAX 模型流水线：[/max/python/max/pipelines](https://github.com/modular/modular/tree/main/max/python/max/pipelines)
  （基于 Python 的计算图）
- 代码示例：[/max/examples](https://github.com/modular/modular/tree/main/max/examples) +
  [/mojo/examples](https://github.com/modular/modular/tree/main/mojo/examples)

## 参与贡献

我们接受对 [Mojo 标准库](https://github.com/modular/modular/tree/main/mojo)、[MAX
加速库](https://github.com/modular/modular/tree/main/max/kernels)、[MAX 模型
架构](https://github.com/modular/modular/tree/main/max/python/max/pipelines/architectures)、代码示例、Mojo
文档等的贡献。目前我们暂不接收对 Mojo 编译器的贡献。

首先，请阅读 [贡献指南](https://github.com/modular/modular/blob/main/CONTRIBUTING.md)，然后参考
以下关于如何在仓库中开发的文档：

- [`/max/docs`](https://github.com/modular/modular/tree/main/max/docs)：面向在 MAX 框架代码库中
  开发的开发者文档。
- [`/mojo/stdlib/docs`](https://github.com/modular/modular/tree/main/mojo/stdlib/docs)：面向在
  Mojo 标准库中开发的开发者文档。

我们也欢迎你提交 Bug 报告。如果你发现了 Bug，请[在此提交
issue](https://github.com/modular/modular/issues/new/choose)。

## 许可证

本仓库及其贡献内容基于 Apache License v2.0（附加 LLVM 例外条款）授权。
详见 [LICENSE](https://github.com/modular/modular/blob/main/LICENSE)。

MAX 的使用与分发基于
[Modular 社区许可证](https://www.modular.com/legal/community) 授权。

### 第三方许可证

你有完全的责任去核查并确认所下载相关软件与库的第三方（例如 Hugging Face）
许可证情况。

## 社区与活动

从社区成员那里获取帮助、收听社区会议，或加入本地线下聚会。

| 渠道               | 链接                                            |
|-----------------------|-------------------------------------------------|
| 💬 Discord            | [discord.gg/modular][discord]                   |
| 💬 论坛              | [forum.modular.com][forum]                      |
| 📅 聚会小组       | [meetup.com/modular-meetup-group][meetup-group] |
| 🎦 社区会议 | [即将到来的社区通话][public-com-meet-doc] |
| 📺 YouTube            | [youtube.com/@modularinc][youtube]              |

**即将举行的活动** 将发布在我们的 [Meetup 页面][meetup-group] 和
[Discord][discord] 上。社区会议的录像将发布在我们的
[YouTube][youtube] 上。

## 感谢我们的贡献者

<a href="https://github.com/modular/modular/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=modular/modular" />
</a>

<!-- Link references -->

<!-- Header navigation links -->
[关于 Modular]: https://www.modular.com/
[MAX 文档]: https://max.modular.com/
[贡献指南]: https://github.com/modular/modular/blob/main/CONTRIBUTING.md
[Mojo 文档]: https://mojolang.org/docs/

<!-- Community & Events links -->
[discord]: https://discord.gg/modular
[forum]: https://forum.modular.com/
[meetup-group]: https://www.meetup.com/modular-meetup-group/
[youtube]: https://www.youtube.com/@modularinc
[public-com-meet-doc]: https://modul.ar/community-meeting-doc
