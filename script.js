        function showPage(pageId) {
            document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
            document.getElementById(pageId).classList.add('active');
            document.getElementById('navLinks').classList.remove('show');
            window.scrollTo({top: 0, behavior: 'smooth'});
        }

        function toggleMenu() {
            document.getElementById('navLinks').classList.toggle('show');
        }

        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => {
            const body = document.body;
            if (body.getAttribute('data-theme') === 'dark') {
                body.removeAttribute('data-theme');
                themeToggle.innerText = '🌙';
            } else {
                body.setAttribute('data-theme', 'dark');
                themeToggle.innerText = '☀️';
            }
        });

        window.addEventListener('resize', () => {
            if(window.innerWidth > 768) {
                document.getElementById('navLinks').classList.remove('show');
            }
        });