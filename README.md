# 后台原型生成器 MVP

一个简单的拖拽式后台原型搭建工具，支持组件拖拽、属性编辑、导出 HTML/JSON。

## 运行

```bash
npm install
npm run dev

##--------------------------------------------------------------------------##
## 左侧组件列表拖拽到画布

## 画布内拖拽排序

## 点击选中组件，右侧编辑属性

## 导出 JSON 和 HTML

## 自动保存到 localStorage


## 查看环境id
cloudbase env list

## 构建部署
npm run build && cloudbase hosting deploy dist -e 环境ID
