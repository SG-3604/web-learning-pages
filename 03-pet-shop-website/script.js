// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // ===================== 1. 轮播图功能 =====================
  const bannerSlides = document.getElementById('bannerSlides');
  const slides = bannerSlides.querySelectorAll('.slide');
  const indicators = document.getElementById('bannerIndicators').querySelectorAll('.indicator');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentSlide = 0;
  let slideInterval;

  // 初始化轮播
  function initCarousel() {
    // 自动轮播
    slideInterval = setInterval(nextSlide, 4000);

    // 鼠标悬停暂停轮播
    bannerSlides.addEventListener('mouseenter', () => clearInterval(slideInterval));
    bannerSlides.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 4000));

    // 绑定按钮事件
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // 绑定指示器事件
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => goToSlide(index));
    });
  }

  // 切换到上一张
  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  // 切换到下一张
  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  // 跳转到指定幻灯片
  function goToSlide(index) {
    // 处理循环
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    // 移除当前激活状态
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');

    // 更新当前索引
    currentSlide = index;

    // 添加新激活状态
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  // ===================== 2. 导航栏交互 =====================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navbar = document.querySelector('.navbar');

  // 汉堡菜单切换
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // 滚动时导航栏样式变化
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ===================== 3. 商品加入购物车功能 =====================
  const addToCartBtns = document.querySelectorAll('.add-to-cart');
  const cartCount = document.getElementById('cartCount');
  let cartNumber = 0;

  // 创建提示框
  const toast = document.createElement('div');
  toast.className = 'toast';
  document.body.appendChild(toast);

  addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 更新购物车数量
      cartNumber++;
      cartCount.textContent = cartNumber;

      // 显示提示
      toast.textContent = '已加入购物车！';
      toast.classList.add('show');

      // 3秒后隐藏提示
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2000);
    });
  });

  // ===================== 4. 评价轮播功能 =====================
  const reviewsWrapper = document.getElementById('reviewsWrapper');
  const prevReviewBtn = document.getElementById('prevReview');
  const nextReviewBtn = document.getElementById('nextReview');
  const reviewCards = document.querySelectorAll('.review-card');
  let reviewIndex = 0;
  const reviewCardWidth = reviewCards[0].offsetWidth + 30; // 卡片宽度 + 间距

  // 评价切换
  function moveReviews(direction) {
    // 计算最大滚动距离
    const maxScroll = (reviewCards.length - getVisibleReviews()) * reviewCardWidth;

    // 更新索引
    reviewIndex += direction;

    // 边界处理
    if (reviewIndex < 0) reviewIndex = 0;
    if (reviewIndex * reviewCardWidth > maxScroll) reviewIndex = Math.floor(maxScroll / reviewCardWidth);

    // 移动轮播
    reviewsWrapper.style.transform = `translateX(-${reviewIndex * reviewCardWidth}px)`;
  }

  // 获取可视区域显示的评价数量
  function getVisibleReviews() {
    const width = window.innerWidth;
    if (width >= 768) return 4;
    if (width >= 480) return 2;
    return 1;
  }

  // 绑定评价切换按钮
  prevReviewBtn.addEventListener('click', () => moveReviews(-1));
  nextReviewBtn.addEventListener('click', () => moveReviews(1));

  // 窗口大小变化时重置评价轮播
  window.addEventListener('resize', () => {
    reviewIndex = 0;
    reviewsWrapper.style.transform = 'translateX(0)';
  });

  // ===================== 5. 平滑滚动 =====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      // 关闭汉堡菜单（移动端）
      navLinks.classList.remove('active');

      // 平滑滚动到目标位置
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // ===================== 6. 订阅功能 =====================
  const subscribeForm = document.getElementById('subscribeForm');
  const emailInput = document.getElementById('emailInput');
  const subscribeTip = document.getElementById('subscribeTip');

  subscribeForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // 邮箱验证正则
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const email = emailInput.value.trim();

    if (emailRegex.test(email)) {
      subscribeTip.textContent = '订阅成功！我们会及时推送新品和优惠信息~';
      subscribeTip.style.color = '#4CAF50';
      emailInput.value = '';
    } else {
      subscribeTip.textContent = '请输入正确的邮箱地址！';
      subscribeTip.style.color = '#f44336';
    }

    // 5秒后清空提示
    setTimeout(() => {
      subscribeTip.textContent = '';
    }, 5000);
  });

  // ===================== 7. 图片懒加载 =====================
  // 检测浏览器是否原生支持懒加载，不支持则手动实现
  if (!('loading' in HTMLImageElement.prototype)) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src; // 加载图片
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => {
      imageObserver.observe(img);
    });
  }

  // 初始化轮播图
  initCarousel();
});
