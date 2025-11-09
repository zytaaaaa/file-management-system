        $(document).ready(function() {
            var scrollToTopBtn = $("#scrollToTop");

            $(window).scroll(function() {
                if ($(window).scrollTop() > 300) {
                    scrollToTopBtn.fadeIn();
                } else {
                    scrollToTopBtn.fadeOut();
                }
            });

            scrollToTopBtn.click(function() {
                $('html, body').animate({scrollTop : 0}, 800);
                return false;
            });
        });
        function checkScroll() {
            var elements = document.querySelectorAll('.scroll-animate');
            elements.forEach(function(element) {
                var position = element.getBoundingClientRect();
                if(position.top < window.innerHeight - 100) {
                    element.classList.add('show');
                }
            });
        }

        window.addEventListener('scroll', checkScroll);
        window.addEventListener('load', checkScroll);