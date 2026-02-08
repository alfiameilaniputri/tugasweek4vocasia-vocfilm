document.addEventListener('DOMContentLoaded', function () {
    const searchBar = document.getElementById('movie-search-bar');
    const movieItems = document.querySelectorAll('.film-item');
    const sectionTitleTrending = document.getElementById('section-title-trending');
    const sectionTitleLatest = document.getElementById('section-title-latest');
    const noResultMessage = document.getElementById('no-film-message');
    const menuIcon = document.getElementById('menu-icon');
    const navList = document.querySelector('nav ul');

    function searchMovies() {
        const searchText = searchBar.value.trim().toLowerCase();
        let foundAnyMovie = false;

        movieItems.forEach(movie => {
            const movieTitle = movie.querySelector('p').textContent.toLowerCase();
            if (movieTitle.includes(searchText)) {
                movie.style.display = 'block';
                foundAnyMovie = true;
            } else {
                movie.style.display = 'none';
            }
        });

        if (searchText !== '') {
            sectionTitleTrending.textContent = 'Results';
            sectionTitleLatest.textContent = '';
        } else {
            sectionTitleTrending.textContent = 'Trending';
            sectionTitleLatest.textContent = 'Latest';
        }

        if (foundAnyMovie) {
            noResultMessage.style.display = 'none';
        } else {
            noResultMessage.style.display = 'block';
        }
    }

    searchBar.addEventListener('input', searchMovies);

    // Toggle Hamburger Menu
    menuIcon.addEventListener('click', function () {
        navList.classList.toggle('menu-active');
        menuIcon.classList.toggle('menu-open');
    });

    
    navList.querySelectorAll('li a').forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 780) {
                navList.classList.remove('menu-active');
                menuIcon.classList.remove('menu-open');
            }
        });
    });
});

