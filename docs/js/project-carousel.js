/* Project showcase — interactive project index / detail panel. */
(function () {
    "use strict";

    var items = Array.prototype.slice.call(document.querySelectorAll('.project-index__item'));
    var panel = document.getElementById('project-panel');
    if (!items.length || !panel) return;

    var data = [
        {
            kicker: '01 / SYSTEMS',
            meta: 'LINUX · PERFORMANCE',
            num: '01',
            title: 'GameStat',
            desc: 'Real-time gaming performance overlay for monitoring FPS, CPU/GPU usage and temperatures.',
            tags: ['Python', 'C++', 'Linux', 'Vulkan / OpenGL'],
            link: 'https://github.com/aamiroo/gamestat',
            linkLabel: { en: 'Explore repository', fa: 'مشاهده ریپازیتوری' },
            visualClass: 'project-card--gamestat',
            art: 'screen'
        },
        {
            kicker: '02 / WEB APP',
            meta: 'BACKEND · MESSAGING',
            num: '02',
            title: 'Anonymous Chat',
            desc: 'An anonymous messaging platform built around a bot-based flow, authentication and backend services.',
            tags: ['Python', 'FastAPI', 'SQLite', 'SQLAlchemy'],
            link: 'https://github.com/aamiroo/Anonymous',
            linkLabel: { en: 'Explore repository', fa: 'مشاهده ریپازیتوری' },
            visualClass: 'project-card--anonymous',
            art: 'chat'
        },
        {
            kicker: '03 / REAL-TIME DATA',
            meta: 'FINTECH · STREAMING',
            num: '03',
            title: 'Crypto Trading Terminal',
            desc: 'A real-time Bybit market terminal with a Node.js backend, live candle delivery and an interactive charting interface.',
            tags: ['Node.js', 'WebSocket', 'Bybit API', 'Lightweight Charts'],
            link: 'https://github.com/aamiroo',
            linkLabel: { en: 'View GitHub profile', fa: 'مشاهده پروفایل گیت‌هاب' },
            visualClass: 'project-card--crypto',
            art: 'chart'
        },
        {
            kicker: '04 / DEVELOPER TOOL',
            meta: 'LINUX · AUTOMATION',
            num: '04',
            title: 'SourcesList',
            desc: 'A Debian APT sources generator with a FastAPI backend and a lightweight web interface.',
            tags: ['Python', 'FastAPI', 'Debian', 'REST API'],
            link: 'https://github.com/aamiroo/SourcesList',
            linkLabel: { en: 'Explore repository', fa: 'مشاهده ریپازیتوری' },
            visualClass: 'project-card--sources',
            art: 'code'
        }
    ];

    var art = {
        screen: '<div class="project-visual__screen"><span>GAMESTAT</span><strong>144 <small>FPS</small></strong><i>CPU  ·  GPU  ·  FRAME TIME</i></div>',
        chat: '<div class="project-visual__chat"><span>anonymous message</span><b>••••••••••••••••</b><i>message received</i></div>',
        chart: '<div class="project-visual__chart"><span>BTC / USDT</span><strong>↗</strong><svg viewBox="0 0 320 100" role="img" aria-label="Decorative market chart"><polyline points="0,78 30,65 55,72 82,40 105,52 132,28 158,45 184,18 210,35 236,12 260,29 290,8 320,16"/></svg><i>LIVE MARKET · WEBSOCKET</i></div>',
        code: '<div class="project-visual__code"><span>$ apt-source --generate</span><b>deb https://deb.debian.org/debian</b><i>✓ configuration generated</i></div>'
    };

    var kicker = document.getElementById('project-panel-kicker');
    var visual = document.getElementById('project-panel-visual');
    var panelArt = document.getElementById('project-panel-art');
    var meta = document.getElementById('project-panel-meta');
    var num = document.getElementById('project-panel-num');
    var title = document.getElementById('project-panel-title');
    var desc = document.getElementById('project-panel-desc');
    var tags = document.getElementById('project-panel-tags');
    var link = document.getElementById('project-panel-link');
    var linkLabel = document.getElementById('project-panel-link-label');
    var count = document.querySelector('.projects__count-current');

    function lang() {
        return (window.PortfolioI18n && window.PortfolioI18n.getLanguage && window.PortfolioI18n.getLanguage()) || document.documentElement.lang || 'en';
    }

    function setActive(index, announce) {
        var d = data[index];
        if (!d) return;
        items.forEach(function (btn, i) {
            var on = i === index;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-selected', on ? 'true' : 'false');
            btn.tabIndex = on ? 0 : -1;
        });

        panel.classList.add('is-switching');
        window.requestAnimationFrame(function () {
            kicker.textContent = d.kicker;
            meta.textContent = d.meta;
            num.textContent = d.num;
            title.textContent = d.title;
            desc.textContent = d.desc;
            link.href = d.link;
            linkLabel.textContent = d.linkLabel[lang()] || d.linkLabel.en;
            if (count) count.textContent = d.num;
            tags.innerHTML = '';
            d.tags.forEach(function (t) {
                var span = document.createElement('span');
                span.textContent = t;
                tags.appendChild(span);
            });
            visual.className = 'project-panel__visual ' + d.visualClass;
            panelArt.outerHTML = art[d.art].replace('class="', 'id="project-panel-art" class="');
            panelArt = document.getElementById('project-panel-art');
            panel.classList.remove('is-switching');
        });
    }

    items.forEach(function (btn, i) {
        btn.addEventListener('click', function () { setActive(i, true); });
        btn.addEventListener('keydown', function (e) {
            var next = i;
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % items.length;
            else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + items.length) % items.length;
            else return;
            e.preventDefault();
            items[next].focus();
            setActive(next, true);
        });
    });

    window.addEventListener('languagechange', function () {
        var active = items.findIndex(function (b) { return b.classList.contains('is-active'); });
        setActive(active < 0 ? 0 : active, false);
    });

    setActive(0, false);
})();
