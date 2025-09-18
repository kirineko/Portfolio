# 个人作品集网站

一个现代化的响应式个人作品集网站，展示个人技能、项目和联系方式。

## 项目概述

这是一个基于HTML5、CSS3和JavaScript构建的个人作品集网站，具有以下特点：

- 🎨 现代化设计风格
- 📱 完全响应式布局
- ⚡ 流畅的动画效果
- 🎯 用户友好的交互体验
- 🔧 易于定制和扩展

## 文件结构

```
lab04/
├── index.html          # 主页面文件
├── styles.css          # 样式表文件
├── main.js            # JavaScript交互功能
├── images/            # 图片资源文件夹
│   └── README.md      # 图片资源说明
└── README.md          # 项目说明文档
```

## 功能特性

### 页面结构
- **首页** - 欢迎区域和主要介绍
- **关于我** - 个人简介和技能展示
- **项目展示** - 作品集和项目链接
- **联系方式** - 联系表单和联系信息

### 交互功能
- 响应式导航菜单（移动端汉堡菜单）
- 平滑滚动导航
- 滚动动画效果
- 表单验证和提交
- 项目卡片悬停效果

### 技术特点
- CSS Grid和Flexbox布局
- CSS动画和过渡效果
- Intersection Observer API
- 表单验证和处理
- 移动端优先的响应式设计

## 运行说明

### 本地运行

1. **克隆或下载项目**
   ```bash
   git clone <repository-url>
   # 或直接下载ZIP文件并解压
   ```

2. **打开网站**
   - 最简单的方法：双击 `index.html` 文件，在浏览器中打开
   - 或者使用本地服务器（推荐用于开发）

### 使用本地服务器（推荐）

#### 方法1：使用Python
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### 方法2：使用Node.js
```bash
# 安装http-server（如果尚未安装）
npm install -g http-server

# 运行服务器
http-server -p 8000
```

#### 方法3：使用Live Server（VS Code扩展）
1. 在VS Code中安装"Live Server"扩展
2. 右键点击`index.html`
3. 选择"Open with Live Server"

### 访问网站

运行服务器后，在浏览器中访问：
```
http://localhost:8000
```

## 自定义指南

### 修改个人信息

1. **基本信息** - 编辑 `index.html` 中的标题和描述
2. **个人简介** - 修改 "关于我" 部分的文本内容
3. **技能标签** - 更新 `.skill-tag` 元素
4. **联系信息** - 修改联系方式部分的内容

### 添加项目

1. 在 `images/` 文件夹中添加项目截图
2. 在 `index.html` 的 `.projects-grid` 中添加新的 `.project-card`
3. 更新项目标题、描述和链接

### 样式定制

- **颜色主题** - 修改 `styles.css` 中的颜色变量
- **字体** - 更新 `body` 元素的字体族
- **动画效果** - 调整 `@keyframes` 和 `transition` 属性

### 图片优化

1. 将个人照片命名为 `profile-placeholder.jpg`
2. 项目截图命名为 `project1-placeholder.jpg` 等
3. 建议使用WebP格式以获得更好的性能

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 开发建议

1. **性能优化**
   - 压缩图片文件
   - 使用CSS和JavaScript压缩工具
   - 考虑使用CDN加载字体库

2. **SEO优化**
   - 完善meta标签内容
   - 添加结构化数据
   - 优化图片alt属性

3. **可访问性**
   - 确保良好的键盘导航
   - 提供足够的颜色对比度
   - 添加ARIA标签

## 许可证

此项目为开源项目，可自由使用和修改。

## 联系方式

如有问题或建议，欢迎通过以下方式联系：
- 邮箱: example@email.com
- GitHub: [您的GitHub链接]

---

**祝您使用愉快！** 🚀