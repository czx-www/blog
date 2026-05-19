const app = document.getElementById("app");

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" });
}

function renderPostList() {
  const html = posts.length === 0
    ? `<div class="empty-state">
        <div class="icon">📭</div>
        <p>还没有文章，快来写第一篇吧。</p>
      </div>`
    : `<div class="post-list">
        ${posts
          .map(
            (p) => `
          <article class="post-card" data-id="${p.id}">
            <h2>${escapeHtml(p.title)}</h2>
            <div class="post-meta">
              <span>📅 ${formatDate(p.date)}</span>
            </div>
            <p class="post-excerpt">${escapeHtml(p.excerpt)}</p>
            <div class="post-tags">
              ${p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </article>`
          )
          .join("")}
      </div>`;

  app.innerHTML = html;

  // Bind click to card — navigate to detail
  app.querySelectorAll(".post-card").forEach((card) => {
    card.addEventListener("click", () => {
      location.hash = `#/post/${card.dataset.id}`;
    });
  });
}

function renderPostDetail(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) {
    renderNotFound();
    return;
  }

  app.innerHTML = `
    <a href="#" class="back-link">← 返回首页</a>
    <article class="post-detail">
      <h1>${escapeHtml(post.title)}</h1>
      <div class="post-meta">
        <span>📅 ${formatDate(post.date)}</span>
        <span>🏷️ ${post.tags.map((t) => escapeHtml(t)).join(" / ")}</span>
      </div>
      <div class="post-body">${post.body}</div>
    </article>
  `;
}

function renderAbout() {
  app.innerHTML = `
    <div class="about-section">
      <h1>关于我</h1>
      <p>👋 你好！这是一个使用原生 HTML、CSS 和 JavaScript 搭建的轻量级博客。</p>
      <p>没有框架，没有构建工具，没有依赖——打开浏览器就能运行。</p>
      <p>喜欢的话，可以直接修改 <code>js/posts.js</code> 来添加你自己的文章。样式变量都在 <code>css/style.css</code> 顶部的 <code>:root</code> 中，改几个颜色就能换主题。</p>
    </div>
  `;
}

function renderNotFound() {
  app.innerHTML = `
    <div class="empty-state">
      <div class="icon">🔍</div>
      <p>找不到这篇文章。</p>
    </div>
  `;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function updateActiveNav(view) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.view === view);
  });
}

function route() {
  const hash = location.hash.slice(1) || "/";

  if (hash === "/" || hash === "") {
    updateActiveNav("home");
    renderPostList();
  } else if (hash.startsWith("/post/")) {
    updateActiveNav(null);
    const id = parseInt(hash.split("/post/")[1], 10);
    renderPostDetail(id);
  } else if (hash === "/about") {
    updateActiveNav("about");
    renderAbout();
  } else {
    updateActiveNav(null);
    renderNotFound();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);

// Handle nav clicks (prevent default for hash links)
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    const view = link.dataset.view;
    if (view === "about") {
      e.preventDefault();
      location.hash = "#/about";
    }
  });
});

// Logo click returns home
document.querySelector(".logo").addEventListener("click", (e) => {
  e.preventDefault();
  location.hash = "#/";
});
