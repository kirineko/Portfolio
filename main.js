// DOM 操作示例和交互功能

// 多语言翻译数据
const translations = {
    zh: {
        title: "我的作品集",
        nav: {
            home: "首页",
            about: "关于我",
            projects: "项目",
            contact: "联系"
        },
        hero: {
            title: "欢迎来到我的作品集",
            subtitle: "我是一名充满激情的开发者，专注于创造优秀的数字体验",
            cta: "查看我的作品"
        },
        about: {
            title: "关于我",
            description1: "我是一名专注于Python开发的软件工程师，拥有丰富的消息中间件、实时数据处理和高可用架构设计经验。我热爱技术创新，享受解决复杂问题的过程。",
            description2: "在技术之外，我喜欢Rust编程语言，同时也是《幸运星》、《孤独摇滚》、《摇曳露营》等作品的粉丝。我相信技术与艺术的结合能够创造出更美好的产品。",
            skills: "技能专长",
            achievements: "个人成就",
            achievement1: "🏆 清华大学优秀毕业生",
            achievement2: "🎯 微软MVP",
            achievement3: "🚀 华为开发者认证",
            experience: "专业经历",
            company1: "OpenAI",
            position1: "软件工程师",
            company2: "Google", 
            position2: "软件工程师",
            university1: "斯坦福大学",
            degree1: "计算机科学硕士",
            university2: "清华大学",
            degree2: "计算机科学与技术学士"
        },
        projects: {
            title: "我的项目",
            demo: "查看演示",
            code: "查看代码",
            project1: {
                title: "电商平台重构",
                description: "使用React和Node.js重构的现代化电商平台，实现了响应式设计、支付集成、库存管理等功能。支持多种支付方式，用户体验大幅提升。"
            },
            project2: {
                title: "响应式企业官网",
                description: "为中小企业设计的现代化响应式官网，采用Bootstrap框架，完美适配各种设备。包含产品展示、新闻发布、在线客服等功能模块。"
            },
            project3: {
                title: "数据可视化平台",
                description: "基于Vue.js和D3.js开发的数据可视化平台，支持多种图表类型、实时数据更新、用户权限管理。为企业提供直观的数据分析解决方案。"
            }
        },
        contact: {
            title: "联系我",
            social: "社交媒体",
            website: "个人网站",
            email: "邮箱联系",
            form: {
                title: "发送消息",
                name: "姓名",
                email: "邮箱",
                message: "留言",
                placeholder: "请留下您的消息...",
                submit: "发送消息"
            }
        },
        footer: {
            copyright: "© 2024 我的作品集. 保留所有权利."
        }
    },
    en: {
        title: "My Portfolio",
        nav: {
            home: "Home",
            about: "About",
            projects: "Projects",
            contact: "Contact"
        },
        hero: {
            title: "Welcome to My Portfolio",
            subtitle: "I am a passionate developer focused on creating excellent digital experiences",
            cta: "View My Work"
        },
        about: {
            title: "About Me",
            description1: "I am a software engineer focused on Python development, with extensive experience in message middleware, real-time data processing, and high-availability architecture design. I love technological innovation and enjoy solving complex problems.",
            description2: "Beyond technology, I like the Rust programming language and am also a fan of works like 'Lucky Star', 'Bocchi the Rock', and 'Laid-Back Camp'. I believe the combination of technology and art can create better products.",
            skills: "Skills",
            achievements: "Achievements",
            achievement1: "🏆 Outstanding Graduate of Tsinghua University",
            achievement2: "🎯 Microsoft MVP",
            achievement3: "🚀 Huawei Developer Certification",
            experience: "Professional Experience",
            company1: "OpenAI",
            position1: "Software Engineer",
            company2: "Google",
            position2: "Software Engineer",
            university1: "Stanford University",
            degree1: "Master of Computer Science",
            university2: "Tsinghua University",
            degree2: "Bachelor of Computer Science and Technology"
        },
        projects: {
            title: "My Projects",
            demo: "View Demo",
            code: "View Code",
            project1: {
                title: "E-commerce Platform Reconstruction",
                description: "A modern e-commerce platform reconstructed using React and Node.js, implementing responsive design, payment integration, inventory management and other functions. Supports multiple payment methods and significantly improves user experience."
            },
            project2: {
                title: "Responsive Corporate Website",
                description: "A modern responsive website designed for SMEs, using Bootstrap framework, perfectly adapted to various devices. Includes product display, news release, online customer service and other functional modules."
            },
            project3: {
                title: "Data Visualization Platform",
                description: "A data visualization platform developed based on Vue.js and D3.js, supporting multiple chart types, real-time data updates, and user permission management. Provides intuitive data analysis solutions for enterprises."
            }
        },
        contact: {
            title: "Contact Me",
            social: "Social Media",
            website: "Personal Website",
            email: "Email Contact",
            form: {
                title: "Send Message",
                name: "Name",
                email: "Email",
                message: "Message",
                placeholder: "Please leave your message...",
                submit: "Send Message"
            }
        },
        footer: {
            copyright: "© 2024 My Portfolio. All rights reserved."
        }
    }
};

// 当前语言状态
let currentLang = 'zh';

// 初始化语言切换功能
function initLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
}

// 切换语言函数
function switchLanguage(lang) {
    if (lang === currentLang) return;
    
    currentLang = lang;
    
    // 更新按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    
    // 更新HTML lang属性
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    document.documentElement.setAttribute('data-lang', lang);
    
    // 更新页面文本
    updatePageLanguage();
    
    // 保存语言偏好
    localStorage.setItem('preferredLanguage', lang);
    
    console.log(`语言已切换至: ${lang === 'zh' ? '中文' : 'English'}`);
}

// 更新页面语言
function updatePageLanguage() {
    const translation = translations[currentLang];
    
    // 更新所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const value = getNestedValue(translation, key);
        if (value) {
            element.textContent = value;
        }
    });
    
    // 更新所有带有 data-i18n-placeholder 属性的元素
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const value = getNestedValue(translation, key);
        if (value) {
            element.placeholder = value;
        }
    });
    
    // 更新页面标题
    document.title = translation.title;
}

// 获取嵌套对象的值
function getNestedValue(obj, key) {
    return key.split('.').reduce((current, keyPart) => current && current[keyPart], obj);
}

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM已加载完成');
    
    // 检查保存的语言偏好
    const savedLang = localStorage.getItem('preferredLanguage') || 'zh';
    if (savedLang !== 'zh') {
        switchLanguage(savedLang);
    }
    
    // 初始化所有功能
    initMobileMenu();
    initSmoothScroll();
    initScrollEffects();
    initFormHandling();
    initProjectCards();
    initLanguageSwitcher();
});

// 移动端菜单功能
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            console.log('移动端菜单切换');
        });
        
        // 点击菜单项后关闭菜单
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// 平滑滚动功能
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // 考虑固定导航栏的高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                console.log(`平滑滚动到: ${targetId}`);
            }
        });
    });
}

// 滚动效果
function initScrollEffects() {
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                console.log(`元素进入视口: ${entry.target.id}`);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// 处理联系表单提交
function initFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleSubmit);
    }
}

// 表单提交处理函数
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    console.log('表单数据:', data);
    
    // 简单的表单验证
    if (!data.name || !data.email || !data.message) {
        alert('请填写所有必填字段！');
        return;
    }
    
    // 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('请输入有效的邮箱地址！');
        return;
    }
    
    // 模拟表单提交
    simulateFormSubmission(data, form);
}

// 模拟表单提交
function simulateFormSubmission(data, form) {
    const submitButton = form.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    
    // 显示加载状态
    submitButton.textContent = '发送中...';
    submitButton.disabled = true;
    
    // 模拟异步提交
    setTimeout(() => {
        alert(`感谢您的留言，${data.name}！\n\n我会尽快回复您的邮件: ${data.email}\n\n留言内容: ${data.message}`);
        
        // 重置表单
        form.reset();
        
        // 恢复按钮状态
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        console.log('表单提交成功:', data);
    }, 2000);
}

// 项目卡片交互
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        // 添加点击事件
        card.addEventListener('click', function() {
            const projectTitle = this.querySelector('h3').textContent;
            console.log(`点击了项目: ${projectTitle}`);
            
            // 添加点击动画效果
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-5px)';
            }, 150);
        });
        
        // 添加鼠标悬停效果
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
        
        // 添加延迟动画效果
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // 初始化项目卡片样式
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
}

// 技能标签动画
function animateSkillTags() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach((tag, index) => {
        setTimeout(() => {
            tag.style.transform = 'scale(1.05)';
            setTimeout(() => {
                tag.style.transform = 'scale(1)';
            }, 200);
        }, index * 100);
    });
}

// 滚动到指定部分（供HTML调用）
function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        console.log(`滚动到部分: ${sectionId}`);
    }
}

// 页面加载完成后的额外效果
window.addEventListener('load', function() {
    console.log('页面完全加载完成');
    
    // 为技能标签添加动画
    setTimeout(animateSkillTags, 1000);
    
    // 添加页面滚动监听
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 导航栏滚动效果
        const header = document.querySelector('.header');
        if (scrollTop > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#fff';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
});

// 错误处理
window.addEventListener('error', function(e) {
    console.error('JavaScript错误:', e.error);
});

// 导出函数供全局使用
window.scrollToSection = scrollToSection;
window.handleSubmit = handleSubmit;