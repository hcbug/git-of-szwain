// 全局通用JavaScript函数

// 导航菜单功能
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    document.querySelectorAll('.has-dropdown .more-link').forEach(item => {
        item.addEventListener('click', function (e) {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                const parentLi = this.parentElement;
                const isActive = parentLi.classList.contains('more-active');
                
                // 先移除所有其他下拉菜单的激活状态
                document.querySelectorAll('nav ul li.has-dropdown').forEach(li => {
                    if (li !== parentLi) {
                        li.classList.remove('more-active');
                    }
                });
                
                // 切换当前菜单的状态
                if (isActive) {
                    parentLi.classList.remove('more-active');
                } else {
                    parentLi.classList.add('more-active');
                }
            }
        });
    });

    document.addEventListener('click', function (e) {
        if (window.innerWidth <= 992) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                navMenu.classList.remove('active');
            }
            if (!e.target.closest('.dropdown-menu') && !e.target.closest('.more-link')) {
                document.querySelectorAll('nav ul li.has-dropdown').forEach(li => li.classList.remove('more-active'));
            }
        }
    });
}

// 平滑滚动功能
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// 头部固定效果
function initHeaderEffect() {
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 50) {
                header.style.padding = '0.5rem 0';
                header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            } else {
                header.style.padding = '1rem 0';
                header.style.boxShadow = 'none';
            }
        }
    });
}

// B站链接响应式处理
function initBilibiliLink() {
    document.addEventListener('DOMContentLoaded', function() {
        const bilibiliLink = document.getElementById('bilibili-link');
        if (bilibiliLink) {
            bilibiliLink.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    window.open('https://m.bilibili.com/space/3546923357178301', '_blank');
                }
            });
        }
    });
}

// 图片查看器功能
function initImageViewer() {
    document.addEventListener('DOMContentLoaded', function() {
        const modal = document.getElementById("imageModal");
        const modalImg = document.getElementById("modalImage");
        const currentImageIndex = document.getElementById("currentImageIndex");
        const totalImages = document.getElementById("totalImages");
        const closeBtn = document.querySelector(".close");
        const zoomInBtn = document.getElementById("zoomIn");
        const zoomOutBtn = document.getElementById("zoomOut");
        const prevBtn = document.querySelector(".prev");
        const nextBtn = document.querySelector(".next");
        const imageAltText = document.getElementById("imageAltText");

        if (!modal) return; // 如果不存在模态框则退出

        let currentScale = 1;
        let currentIndex = 0;
        let imageSources = [];
        let currentGallery = '';
        
        // 拖动相关变量
        let isDragging = false;
        let startX, startY;
        let startTranslateX = 0, startTranslateY = 0;
        let transform = { x: 0, y: 0, scale: 1 };

        function collectImages(galleryType) {
            imageSources = [];
            currentGallery = galleryType;

            if (galleryType === 'gallery') {
                document.querySelectorAll('.gallery-item img').forEach(img => {
                    imageSources.push({
                        src: img.src,
                        alt: img.alt
                    });
                });
            } else if (galleryType === 'about') {
                document.querySelectorAll('.about-image img').forEach(img => {
                    imageSources.push({
                        src: img.src,
                        alt: img.alt
                    });
                });
            }

            totalImages.textContent = imageSources.length;
        }

        function openModal(index, galleryType) {
            collectImages(galleryType);
            currentIndex = index;
            updateModalImage();
            modal.style.display = "block";
            document.body.style.overflow = "hidden";
            resetTransform();
        }

        function updateModalImage() {
            if (imageSources.length > 0 && currentIndex >= 0 && currentIndex < imageSources.length) {
                modalImg.src = imageSources[currentIndex].src;
                modalImg.alt = imageSources[currentIndex].alt;
                currentImageIndex.textContent = currentIndex + 1;
                imageAltText.textContent = imageSources[currentIndex].alt || '';
                imageAltText.style.display = imageSources[currentIndex].alt ? "block" : "none";
            }
        }

        function resetTransform() {
            transform = { x: 0, y: 0, scale: 1 };
            modalImg.style.transform = `translate(0px, 0px) scale(1)`;
            modalImg.style.cursor = 'grab';
        }

        function updateTransform() {
            modalImg.style.transform = `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`;
        }

        function zoomIn() {
            transform.scale = Math.min(transform.scale + 0.2, 3); // 限制最大放大3倍
            updateTransform();
        }

        function zoomOut() {
            transform.scale = Math.max(transform.scale - 0.2, 0.5); // 限制最小缩小到0.5倍
            if (transform.scale <= 1) {
                transform.x = 0;
                transform.y = 0;
            }
            updateTransform();
        }

        function showPrevImage() {
            if (imageSources.length > 0) {
                currentIndex = (currentIndex - 1 + imageSources.length) % imageSources.length;
                updateModalImage();
                resetTransform();
            }
        }

        function showNextImage() {
            if (imageSources.length > 0) {
                currentIndex = (currentIndex + 1) % imageSources.length;
                updateModalImage();
                resetTransform();
            }
        }

        function closeModal() {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
            resetTransform();
        }

        // 图片拖动功能
        function handleMouseDown(e) {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            startTranslateX = transform.x;
            startTranslateY = transform.y;
            modalImg.style.cursor = 'grabbing';
            e.preventDefault();
        }

        function handleMouseMove(e) {
            if (!isDragging) return;
            
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            
            transform.x = startTranslateX + dx;
            transform.y = startTranslateY + dy;
            updateTransform();
        }

        function handleMouseUp() {
            if (isDragging) {
                isDragging = false;
                modalImg.style.cursor = 'grab';
            }
        }

        function handleTouchStart(e) {
            if (transform.scale <= 1) return;
            
            isDragging = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            startTranslateX = transform.x;
            startTranslateY = transform.y;
            modalImg.style.cursor = 'grabbing';
            e.preventDefault();
        }

        function handleTouchMove(e) {
            if (!isDragging) return;
            
            const dx = e.touches[0].clientX - startX;
            const dy = e.touches[0].clientY - startY;
            
            transform.x = startTranslateX + dx;
            transform.y = startTranslateY + dy;
            updateTransform();
            e.preventDefault();
        }

        function handleTouchEnd() {
            if (isDragging) {
                isDragging = false;
                modalImg.style.cursor = 'grab';
            }
        }

        // 绑定事件
        if (modalImg) {
            modalImg.addEventListener('mousedown', handleMouseDown);
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
            
            modalImg.addEventListener('touchstart', handleTouchStart);
            document.addEventListener('touchmove', handleTouchMove);
            document.addEventListener('touchend', handleTouchEnd);
        }

        // 点击图片区域外关闭模态框
        modal.addEventListener('click', function(e) {
            if (e.target === modal && !isDragging) {
                closeModal();
            }
        });

        // 绑定导航事件
        document.querySelectorAll('.gallery-item').forEach((item, index) => {
            item.addEventListener('click', function() {
                openModal(index, 'gallery');
            });
        });

        document.querySelectorAll('.about-image').forEach((item, index) => {
            item.addEventListener('click', function() {
                openModal(index, 'about');
            });
        });

        // 按钮事件
        if (closeBtn) closeBtn.onclick = closeModal;
        if (zoomInBtn) zoomInBtn.onclick = zoomIn;
        if (zoomOutBtn) zoomOutBtn.onclick = zoomOut;
        if (prevBtn) prevBtn.onclick = showPrevImage;
        if (nextBtn) nextBtn.onclick = showNextImage;

        // 键盘事件
        document.addEventListener('keydown', function(event) {
            if (modal && modal.style.display === "block") {
                switch(event.key) {
                    case "Escape":
                        closeModal();
                        break;
                    case "ArrowLeft":
                        showPrevImage();
                        break;
                    case "ArrowRight":
                        showNextImage();
                        break;
                    case "+":
                    case "=":
                        zoomIn();
                        break;
                    case "-":
                        zoomOut();
                        break;
                }
            }
        });

        // 鼠标滚轮缩放
        if (modalImg) {
            modalImg.addEventListener('wheel', function(event) {
                event.preventDefault();
                if (event.deltaY < 0) {
                    zoomIn();
                } else {
                    zoomOut();
                }
            });
        }
    });
}


// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', initAllFeatures);