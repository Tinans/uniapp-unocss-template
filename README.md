# 基于 vue3 的 uni-app 模板

## 安装

使用`pnpm`安装

```
pnpm i
```

## 启动

uni-app 提供了多种环境的启动方式，可以根据`package.json`的`script`字段，来选择执行

比如编译微信小程序的方式

```sh
npm run dev:mp-weixin
```

## 打包

```bash
npm run build:mp-weixin
```

## 集成功能

-   unocss 原子 CSS 引擎
-   esLint、prettier 自动检查代码和格式化
-   lint-staged、husky 等 git 代码提交代码格式校验
-   stylelint css 代码风格统一校验

## 相关文档地址

-   [uni-app 官方文档](https://zh.uniapp.dcloud.io/)
-   [vue3 官方文档](https://cn.vuejs.org/)
-   [vite 官方文档](https://cn.vitejs.dev/)
-   [unocss 官方文档](https://unocss.jiangruyi.com/)
-   [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)

## Git 提交规范

-   参考 [vue](https://github.com/vuejs/vue/blob/dev/.github/COMMIT_CONVENTION.md) 规范 ([Angular](https://github.com/conventional-changelog/conventional-changelog/tree/master/packages/conventional-changelog-angular))

    -   `feat` 增加新功能
    -   `fix` 修复问题/BUG
    -   `style` 代码风格相关无影响运行结果的
    -   `perf` 优化/性能提升
    -   `refactor` 重构
    -   `revert` 撤销修改
    -   `test` 测试相关
    -   `docs` 文档/注释
    -   `chore` 依赖更新/脚手架配置修改等
    -   `workflow` 工作流改进
    -   `ci` 持续集成
    -   `types` 类型定义文件更改
    -   `wip` 开发中
