const MenuModule = {
    init: (containerId, menuData, activeId) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        const ul = document.createElement('ul');
        ul.className = 'menu-list';

        menuData.forEach(item => {
            const li = document.createElement('li');
            li.className = 'menu-item' + (item.id === activeId ? ' active' : '');

            const a = document.createElement('a');
            a.className = 'menu-link';
            a.dataset.id = item.id;

            if (item.url !== '#') {
                a.href = item.url;
                a.onclick = (e) => {
                    e.preventDefault();
                    MenuModule.loadPage(item.url, item.id);
                };
            } else {
                a.href = 'javascript:void(0)';
            }

            a.textContent = item.name;
            li.appendChild(a);

            if (item.children) {
                const subUl = document.createElement('ul');
                subUl.className = 'sub-menu';
                item.children.forEach(sub => {
                    const subLi = document.createElement('li');
                    subLi.className = 'menu-item' + (sub.id === activeId ? ' active' : '');
                    const subA = document.createElement('a');
                    subA.className = 'menu-link';
                    subA.dataset.id = sub.id;
                    subA.href = sub.url;
                    subA.onclick = (e) => {
                        e.preventDefault();
                        MenuModule.loadPage(sub.url, sub.id);
                    };
                    subA.textContent = sub.name;
                    subLi.appendChild(subA);
                    subUl.appendChild(subLi);
                });
                li.appendChild(subUl);
            }

            ul.appendChild(li);
        });

        container.appendChild(ul);
    },

    loadPage: async (url, pageId, pushState = true) => {
        if (window.LoadingModule) window.LoadingModule.show();

        try {
            const response = await fetch(url);
            const html = await response.text();

            // PJAX Pattern: Extract the specific content from the full page
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const newContent = doc.getElementById('ajax-content');

            const currentContent = document.getElementById('ajax-content');
            if (newContent && currentContent) {
                currentContent.innerHTML = newContent.innerHTML;

                // Update active state in menu
                document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
                const newActive = document.querySelector(`.menu-link[data-id="${pageId}"]`);
                if (newActive) {
                    newActive.parentElement.classList.add('active');
                }

                // Update title
                document.title = doc.title;

                if (pushState) {
                    history.pushState({ page: pageId }, '', url);
                }
            } else {
                // Fallback to full page reload if wrapper is missing
                window.location.href = url;
            }
        } catch (error) {
            console.error('Failed to load page:', error);
            window.location.href = url; // Fallback
        } finally {
            if (window.LoadingModule) window.LoadingModule.hide();
        }
    }
};

window.MenuModule = MenuModule;
