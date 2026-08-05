/* ============================================================
   鹿耘河套实践团 — 交互脚本 v2.0
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

  // ============================================================
  // 1. 回到顶部按钮
  // ============================================================
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // 2. 图片灯箱（Lightbox）
  // ============================================================
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxCounter = document.getElementById('lightboxCounter');

  let currentImages = [];
  let currentIndex = 0;
  let lightboxTrigger = null;

  // 为所有 .photo-item 和 .photo-full 内的图片添加点击事件
  function initLightbox() {
    document.querySelectorAll('.photo-item img, .photo-full img, .grid-card img').forEach(function(img) {
      img.style.cursor = 'pointer';
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', '放大查看：' + (img.getAttribute('alt') || '纪实照片'));
      img.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          img.click();
        }
      });
      img.addEventListener('click', function(e) {
        e.stopPropagation();
        lightboxTrigger = img;
        // 收集当前容器中的所有图片
        var parent = img.closest('.row') || img.closest('.photo-item') || img.closest('.photo-full') || document;
        var siblings;
        if (parent.classList.contains('row')) {
          siblings = parent.querySelectorAll('.photo-item img, .photo-full img');
        } else {
          siblings = [img];
        }
        // 如果siblings太少，扩大搜索范围
        if (siblings.length <= 1) {
          siblings = img.closest('section') ? img.closest('section').querySelectorAll('.photo-item img, .photo-full img') : [img];
        }

        currentImages = [];
        siblings.forEach(function(s) {
          currentImages.push(s.getAttribute('src'));
        });

        // 去重
        currentImages = currentImages.filter(function(src, idx) {
          return currentImages.indexOf(src) === idx;
        });

        currentIndex = currentImages.indexOf(img.getAttribute('src'));
        if (currentIndex === -1) currentIndex = 0;
        openLightbox(currentIndex);
      });
    });
  }

  function openLightbox(index) {
    if (!currentImages.length) return;
    currentIndex = index;
    lightboxImg.src = currentImages[currentIndex];
    lightboxOverlay.classList.add('active');
    lightboxOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    updateCounter();
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    lightboxOverlay.classList.remove('active');
    lightboxOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lightboxTrigger) lightboxTrigger.focus();
  }

  function prevImage() {
    if (currentImages.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    lightboxImg.src = currentImages[currentIndex];
    updateCounter();
  }

  function nextImage() {
    if (currentImages.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentImages.length;
    lightboxImg.src = currentImages[currentIndex];
    updateCounter();
  }

  function updateCounter() {
    if (lightboxCounter && currentImages.length > 1) {
      lightboxCounter.textContent = (currentIndex + 1) + ' / ' + currentImages.length;
      lightboxCounter.style.display = 'block';
    } else if (lightboxCounter) {
      lightboxCounter.style.display = 'none';
    }
  }

  if (lightboxOverlay) {
    lightboxOverlay.setAttribute('role', 'dialog');
    lightboxOverlay.setAttribute('aria-modal', 'true');
    lightboxOverlay.setAttribute('aria-label', '照片放大查看');
    lightboxOverlay.setAttribute('aria-hidden', 'true');
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', function(e) {
      if (e.target === lightboxOverlay) closeLightbox();
    });
    if (lightboxPrev) lightboxPrev.addEventListener('click', function(e) { e.stopPropagation(); prevImage(); });
    if (lightboxNext) lightboxNext.addEventListener('click', function(e) { e.stopPropagation(); nextImage(); });

    // 键盘导航
    document.addEventListener('keydown', function(e) {
      if (!lightboxOverlay.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    });
  }

  initLightbox();

  // ============================================================
  // 3. 滚动淡入动画（Intersection Observer）
  // ============================================================
  var fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .stagger-item');

  if (fadeElements.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    fadeElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // 降级：直接显示
    fadeElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // ============================================================
  // 4. 数字递增动画
  // ============================================================
  var countElements = document.querySelectorAll('.count-up');
  if (countElements.length && 'IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-target')) || 0;
          var duration = parseInt(el.getAttribute('data-duration')) || 1500;
          var startTime = null;

          function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            // easeOutExpo
            var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            var current = Math.round(eased * target);
            el.textContent = current;
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              el.textContent = target;
            }
          }

          requestAnimationFrame(animate);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    countElements.forEach(function(el) {
      countObserver.observe(el);
    });
  }

  // ============================================================
  // 5. 悬浮目录高亮（子页面）
  // ============================================================
  var tocLinks = document.querySelectorAll('.toc-nav a');
  var sections = [];
  tocLinks.forEach(function(link) {
    var href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      var section = document.querySelector(href);
      if (section) sections.push({ link: link, section: section });
    }
  });

  if (sections.length) {
    window.addEventListener('scroll', function() {
      var scrollPos = window.scrollY + 120;
      var currentId = '';

      sections.forEach(function(item) {
        var top = item.section.offsetTop;
        var bottom = top + item.section.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          currentId = item.section.id;
        }
      });

      sections.forEach(function(item) {
        item.link.classList.remove('active');
        if (item.section.id === currentId) {
          item.link.classList.add('active');
        }
      });
    });
  }

  // ============================================================
  // 6. 复制链接功能
  // ============================================================
  var copyBtns = document.querySelectorAll('.share-btn.copy');
  copyBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var url = window.location.href;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function() {
          var original = btn.innerHTML;
          btn.innerHTML = '✅ 已复制';
          setTimeout(function() {
            btn.innerHTML = original;
          }, 2000);
        });
      } else {
        // 降级
        var textarea = document.createElement('textarea');
        textarea.value = url;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        var original = btn.innerHTML;
        btn.innerHTML = '✅ 已复制';
        setTimeout(function() {
          btn.innerHTML = original;
        }, 2000);
      }
    });
  });

  // ============================================================
  // 7. 技巧：平滑滚动到锚点（兼容所有浏览器）
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('🌟 鹿耘河套实践团网站已加载完成！');
});
