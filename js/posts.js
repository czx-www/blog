const posts = [
  {
    id: 1,
    title: "使用纯 HTML/CSS/JS 搭建博客",
    date: "2026-05-15",
    tags: ["前端", "教程"],
    excerpt: "不需要框架，用原生技术一样可以做出漂亮的博客。本文从零开始，带你一步步搭建一个简洁实用的个人博客。",
    body: `
<h2>为什么选择原生技术</h2>
<p>在这个前端框架层出不穷的时代，很多人忽视了原生 HTML、CSS 和 JavaScript 的力量。对于一个博客这样的内容型网站，使用框架往往是大材小用——增加了构建复杂度、引入了大量依赖，却并没有为读者带来更好的阅读体验。</p>

<p>原生技术的优势在于：</p>
<ul>
  <li><strong>零依赖</strong>——不需要 npm install，不需要 node_modules</li>
  <li><strong>即开即用</strong>——用任何浏览器打开 HTML 文件就能看到效果</li>
  <li><strong>极致的性能</strong>——没有虚拟 DOM，没有运行时开销</li>
  <li><strong>易于维护</strong>——标准就是标准，十年后依然能运行</li>
</ul>

<h2>项目结构</h2>
<p>整个博客只需要几个文件：</p>

<pre><code>blog/
├── index.html      # 主页面
├── css/
│   └── style.css   # 样式文件
└── js/
    ├── posts.js    # 文章数据
    └── main.js     # 路由与渲染</code></pre>

<p>文章内容以 JavaScript 对象的形式存储在 <code>posts.js</code> 中，通过简单的 hash 路由来实现页面切换——<code>#/</code> 显示文章列表，<code>#/post/1</code> 显示文章详情。</p>

<h2>CSS 变量让主题定制变得简单</h2>
<p>通过 CSS 自定义属性（变量），你可以轻松修改整个博客的颜色主题。所有颜色值都定义在 <code>:root</code> 中，修改几行就能换一个全新的配色方案。</p>

<pre><code>:root {
  --color-bg: #fafafa;
  --color-surface: #ffffff;
  --color-text: #2c2c2c;
  --color-primary: #2563eb;
  --radius: 8px;
}</code></pre>

<h2>总结</h2>
<p>搭建一个博客并不需要复杂的技术栈。用原生 HTML/CSS/JS，加上一点设计感，就能做出一个既好看又实用的个人网站。希望这篇文章对你有所启发。</p>
    `
  },
  {
    id: 2,
    title: "CSS Grid 布局完全指南",
    date: "2026-05-10",
    tags: ["CSS", "布局"],
    excerpt: "Grid 是现代 CSS 中最强大的布局系统。本文通过实际案例，让你快速掌握 Grid 布局的核心概念和常用技巧。",
    body: `
<h2>什么是 CSS Grid</h2>
<p>CSS Grid Layout 是一个二维布局系统，它可以同时处理行和列。与 Flexbox 的一维布局不同，Grid 让你能够精确控制元素在平面上的位置。</p>

<h2>基本概念</h2>
<p>Grid 布局有两个核心概念：</p>
<ul>
  <li><strong>Grid Container（网格容器）</strong>——设置了 <code>display: grid</code> 的元素</li>
  <li><strong>Grid Items（网格项目）</strong>——容器的直接子元素</li>
</ul>

<h2>定义行列</h2>
<p>使用 <code>grid-template-columns</code> 和 <code>grid-template-rows</code> 来定义网格结构：</p>

<pre><code>.container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 16px;
}</code></pre>

<p>上面的代码创建了三列布局，中间列是两侧宽度的两倍。<code>fr</code> 单位代表「可用空间的一份」。</p>

<h2>响应式布局</h2>
<p>配合 <code>auto-fit</code> 和 <code>minmax()</code>，Grid 可以实现无媒体查询的响应式布局：</p>

<pre><code>.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}</code></pre>

<p>当容器宽度不足以放下 280px 的卡片时，Grid 会自动换行，不需要写任何 <code>@media</code> 查询。</p>

<h2>小结</h2>
<p>CSS Grid 是现代 Web 布局的基石。掌握它之后，那些曾经需要各种 hack 才能实现的复杂布局，现在几行 CSS 就能搞定。</p>
    `
  },
  {
    id: 3,
    title: "写好 JavaScript 的 5 个习惯",
    date: "2026-05-03",
    tags: ["JavaScript", "最佳实践"],
    excerpt: "好的代码习惯能让你的 JavaScript 更清晰、更健壮、更易于维护。分享我在日常开发中总结的 5 个实用技巧。",
    body: `
<h2>1. 尽早返回，减少嵌套</h2>
<p>多层嵌套是代码可读性的头号杀手。使用「卫语句」（guard clause）尽早处理异常情况，让主逻辑保持在最外层。</p>

<pre><code>// ❌ 深层嵌套
function getDiscount(user) {
  if (user) {
    if (user.isVip) {
      if (user.years > 2) {
        return 0.3;
      } else {
        return 0.1;
      }
    } else {
      return 0;
    }
  } else {
    return 0;
  }
}

// ✅ 尽早返回
function getDiscount(user) {
  if (!user || !user.isVip) return 0;
  return user.years > 2 ? 0.3 : 0.1;
}</code></pre>

<h2>2. 用解构让参数更清晰</h2>
<p>当函数参数超过两个时，使用对象参数配合解构，让调用者明确知道每个值的含义。</p>

<pre><code>// ✅ 一目了然
function createPost({ title, content, tags = [], published = false }) {
  // ...
}

createPost({
  title: "新文章",
  content: "正文...",
  tags: ["前端"],
  published: true
});</code></pre>

<h2>3. 使用可选链避免空引用</h2>
<p>可选链操作符 <code>?.</code> 可以安全地访问深层嵌套的属性，不用写一堆 <code>&&</code> 判断。</p>

<pre><code>const authorName = post?.author?.name ?? "匿名";
const firstTag = post?.tags?.[0];</code></pre>

<h2>4. 善用数组方法替代 for 循环</h2>
<p><code>map</code>、<code>filter</code>、<code>reduce</code>、<code>find</code> 等方法让数据转换逻辑更声明式、更易读。</p>

<pre><code>const publishedTitles = posts
  .filter(p => p.status === "published")
  .map(p => p.title);</code></pre>

<h2>5. 保持函数短小，只做一件事</h2>
<p>一个函数超过 20 行就该考虑拆分。每个函数应该只做一件事，并且做好这件事。这不仅是 Clean Code 的原则，也让测试和调试变得简单。</p>

<h2>总结</h2>
<p>好的代码不是写出来的，是改出来的。养成这些习惯，坚持 Code Review，你的 JavaScript 质量一定会不断提升。</p>
    `
  }
];
