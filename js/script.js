
$(document).ready(function () {
    const $menuButton = $(".menu-toggle");
    const $navigation = $(".site-nav");

    $menuButton.on("click", function () {
        const isOpen = $navigation.toggleClass("is-open")
                                  .hasClass("is-open");

        $menuButton.attr("aria-expanded", isOpen);
    });
});
// Photography Lightbox
$(document).ready(function () {
    const photos = $(".photo-item img");

    if (!photos.length) return;

    let currentIndex = 0;

    $("body").append(`
        <dialog class="photo-lightbox" aria-label="Photography viewer">
            <button type="button" class="lightbox-close"
                aria-label="Close photograph">×</button>

            <button type="button" class="lightbox-prev"
                aria-label="Previous photograph">←</button>

            <figure>
                <img class="lightbox-image" src="" alt="">
                <figcaption class="lightbox-caption"></figcaption>
            </figure>

            <button type="button" class="lightbox-next"
                aria-label="Next photograph">→</button>
        </dialog>
    `);

    const lightbox = $(".photo-lightbox")[0];

    function showPhoto(index) {
        currentIndex = (index + photos.length) % photos.length;

        const photo = photos.eq(currentIndex);

        $(".lightbox-image").attr({
            src: photo.attr("src"),
            alt: photo.attr("alt")
        });

        $(".lightbox-caption").text(
            photo.closest("figure").find("figcaption").text()
        );
    }

    photos.each(function (index) {
        $(this).wrap('<button type="button" class="photo-trigger"></button>');

        $(this).parent().on("click", function () {
            showPhoto(index);
            lightbox.showModal();
        });
    });

    $(".lightbox-close").on("click", function () {
        lightbox.close();
    });

    $(".lightbox-prev").on("click", function () {
        showPhoto(currentIndex - 1);
    });

    $(".lightbox-next").on("click", function () {
        showPhoto(currentIndex + 1);
    });

    $(document).on("keydown", function (event) {
        if (!lightbox.open) return;

        if (event.key === "ArrowLeft") {
            showPhoto(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            showPhoto(currentIndex + 1);
        }
    });

    $(lightbox).on("click", function (event) {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });
});