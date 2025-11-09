$(document).ready(function() {
    $.ajax({
        url: '/api/data',
        method: 'GET',
        success: function (dataArray) {
            console.log(dataArray);

            const userEntriesContainer = $('#userEntries');
            userEntriesContainer.empty();

            dataArray.forEach(function(data) {
                const entryHtml = `
                    <div class="entry-container">
                        <div class="bbg">
                            <img src="${data.avatar.replace('github.com', 'raw.githubusercontent.com').replace('/blob/', '/')}" alt="User Avatar" class="bb">
                            <div class="xyd">
                                <p><span class="bold-label">Name:</span> ${data.name}</p>
                                <p><span class="bold-label">Age:</span> ${data.age}</p>
                                <p><span class="bold-label">Occupation:</span> ${data.occupation}</p>
                                <p><span class="bold-label">Pet:</span> ${data.pet}</p>
                                <p><span class="bold-label">Pet Name:</span> ${data.petName}</p>
                                <br>
                                <br>
                                <br>
                            </div>
                        </div>
                        <div class="xtd">
                            <div class="ppc">
                                <div class="text-container">
                                    <p class="xingtai">Experience:</p>
                                    <p>${data.experience}</p>
                                    <br>
                                    <p class="xingtai">Pet Photos:</p>
                                    <div class="image-grid ${data.petPhotos.length <= 2 ? 'few-images' : ''}">
                                        ${data.petPhotos.map(photoUrl => {
                                            const imageUrl = photoUrl.replace('github.com', 'raw.githubusercontent.com').replace('/blob/', '/');
                                            return `<div class="image-wrapper"><img src="${imageUrl}" alt="Pet Photo"></div>`;
                                        }).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                userEntriesContainer.append(entryHtml);
            });
        },
        error: function (error) {
            console.error(error);
        }
    });

    $(document).on('click', '.image-wrapper img', function() {
        var modal = $('<div class="image-modal"><span class="close">&times;</span><img class="modal-content"></div>');
        $('body').append(modal);
        
        $('.modal-content').attr('src', $(this).attr('src'));
        $('.image-modal').fadeIn();

        $('.close, .image-modal').click(function() {
            $('.image-modal').fadeOut(function() {
                $(this).remove();
            });
        });

        $('.modal-content').click(function(e) {
            e.stopPropagation();
        });
    });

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