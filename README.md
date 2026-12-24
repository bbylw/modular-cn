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

想在自己的项目中使用 MAX 与 Mojo？请参阅
[MAX 快速入门指南](https://max.modular.com/get-started) 与
[Mojo 快速入门指南](https://mojolang.org/docs/manual/quickstart/)。

想试用 MAX 或 Mojo 的新功能？可以直接在本仓库中开发：

- 用 `mojo` 运行文件：

  ```bash
  ./bazelw run //Mojo:mojo -- Mojo/examples/hello.mojo
  ```

- 用 `max` 调用模型生成文本（需要
  [兼容的 GPU](https://max.modular.com/system-requirements/#gpu-compatibility)）：

  ```bash
  ./bazelw run //max/python/max/_entrypoints:pipelines -- generate \
    --model Qwen/Qwen3.5-0.8B --max-batch-size 1 --max-length 8000 \
    --prompt "The sky is blue because"
  ```

## 关于本仓库

我们正在持续将 Modular 平台的更多部分开源。

目前可获取源码的主要组件包括：

- Mojo 编译器：[/Mojo](https://github.com/modular/modular/tree/main/Mojo)（自
  2026 年 8 月起）
- Mojo 标准库：
  [/Mojo/stdlib](https://github.com/modular/modular/tree/main/Mojo/stdlib)（自
  2024 年 3 月起）
- MAX GPU 编程抽象：[/max/mojo/max/gpu](https://github.com/modular/modular/tree/main/max/mojo/max/gpu)（用
  Mojo 编写 GPU 程序，自 2025 年 5 月起）
- MAX 加速库：[/max/kernels](https://github.com/modular/modular/tree/main/max/kernels)（Mojo
  计算内核，自 2025 年 5 月起）
- MAX 图编译器：[/GraphCompiler](https://github.com/modular/modular/tree/main/GraphCompiler)
- MAX 运行时：[/MLRT](https://github.com/modular/modular/tree/main/MLRT)
- MAX 驱动：[/max/driver](https://github.com/modular/modular/tree/main/max/driver)
- MAX AI 框架：[/max/python/max](https://github.com/modular/modular/tree/main/max/python/max)（用
  Python 编写模型，自 2025 年 11 月起）
- MAX 模型流水线：[/max/python/max/pipelines](https://github.com/modular/modular/tree/main/max/python/max/pipelines)
  （基于该框架构建的模型，自 2025 年 5 月起）
- MAX 推理服务：[/max/python/max/serve](https://github.com/modular/modular/tree/main/max/python/max/serve)
  （兼容 OpenAI 的接口端点，自 2025 年 5 月起）
- 代码示例：[/max/examples](https://github.com/modular/modular/tree/main/max/examples) 与
  [/Mojo/examples](https://github.com/modular/modular/tree/main/Mojo/examples)

## 参与贡献

我们同时接受对 Mojo（[Mojo 贡献指南](https://mojolang.org/community/contributing/)）
与 MAX（[MAX 贡献指南](https://github.com/modular/modular/blob/main/max/docs/contributing/README.md)）
的贡献。关于不同领域接受哪些改动，请参阅
[Mojo 贡献领域](https://mojolang.org/community/contributing/contribution-areas/)
与 [MAX 贡献领域](https://github.com/modular/modular/blob/main/max/docs/contributing/contribution-areas.md)。

我们也欢迎你提交 Bug 报告。如果你发现了 Bug，请[在此提交
issue](https://github.com/modular/modular/issues/new/choose)。

## 许可证

Mojo 及其贡献内容基于 Apache License v2.0（附加 LLVM 例外条款）授权。
详见
[Licenses/APACHE_LICENSE](https://github.com/modular/modular/blob/main/Licenses/APACHE_LICENSE)。

MAX 的部分源码及其二进制分发包基于
[Licenses/MAX_LICENSE](https://github.com/modular/modular/blob/main/Licenses/MAX_LICENSE)
授权，其余源码基于 Apache License v2.0（附加 LLVM 例外条款）授权。详见
[Licenses/APACHE_LICENSE](https://github.com/modular/modular/blob/main/Licenses/APACHE_LICENSE)。

### 第三方许可证

你有完全的责任去核查并确认所下载相关软件与库的第三方（例如 Hugging Face）
许可证情况。

## 社区与活动

参与方式有很多，详情请参阅 [Modular 社区页面][community]。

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
[community]: https://www.modular.com/open-source/community
