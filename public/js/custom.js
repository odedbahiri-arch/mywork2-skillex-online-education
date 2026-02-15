// Custom initialization scripts from Webflow export
// Depends on: jQuery, Swiper, SmoothScroll, Froogaloop ($f)

(function () {
  // SmoothScroll config
  if (typeof SmoothScroll !== "undefined") {
    SmoothScroll({
      animationTime: 800,
      stepSize: 100,
      accelerationDelta: 50,
      accelerationMax: 3,
      touchpadSupport: false,
    });
  }

  // Wait for jQuery
  if (typeof $ === "undefined" && typeof jQuery === "undefined") return;
  var $ = window.jQuery;

  $(function () {
    // Vimeo video play/pause
    $("#play").click(function () {
      var iframe = $("#vimeo-player")[0];
      if (typeof $f !== "undefined") {
        var player = $f(iframe);
        player.api("play");
      }
      $("#play, #pause").toggleClass("active");
    });
    $("#pause").click(function () {
      var iframe = $("#vimeo-player")[0];
      if (typeof $f !== "undefined") {
        var player = $f(iframe);
        player.api("pause");
      }
      $("#play, #pause").toggleClass("active");
    });

    // Smooth scroll for nav links
    $(".nav__link").on("click", function (e) {
      var target = $(this).attr("href");
      if (!target || target === "#" || target.charAt(0) !== "#") return;
      var $el = $(target);
      if (!$el.length) return;
      e.preventDefault();
      $("html, body").animate(
        { scrollTop: $el.offset().top - 70 },
        800
      );
    });

    // Desktop hero person card hover interaction (>991px)
    // Uses class toggling so CSS transitions drive the animation smoothly
    if (window.innerWidth > 991) {
      var $persons = $("[data-person=main]");
      if ($persons.length) {
        var $cards = $persons.find("[data-person=card]");

        $cards.on("mouseenter", function () {
          var $card = $(this);
          // Skip if already the expanded card
          if ($card.hasClass("is-expanded")) return;

          // Remove expanded from all
          $cards.removeClass("is-expanded");

          // Expand the hovered card
          $card.addClass("is-expanded");
        });

        $persons.on("mouseleave", function () {
          $cards.removeClass("is-expanded");
        });
      }
    }

    // Mobile-specific behavior
    if (window.innerWidth <= 991) {
      $(".nav__link").on("click", function () {
        $(".header__btn-menu").click();
      });

      $(".swiper__nav-arrow").removeClass("mod--active");
      $(".swiper__nav-arrow").on("click", function () {
        $(this).addClass("mod--active");
        setTimeout(function () {
          $(".swiper__nav-arrow").removeClass("mod--active");
        }, 500);
      });

      $("[data-achieve=mob]").children("div").removeClass("active done");
      var active = 1;
      window.setInterval(function () {
        active++;
        if (active > 1) {
          active = 0;
        }
        $("[data-achieve=mob]").children("div").eq(active).addClass("active");
        $("[data-achieve=mob]")
          .children("div")
          .not(":eq(" + active + ")")
          .addClass("done");
        setTimeout(function () {
          $("[data-achieve=mob]")
            .children("div")
            .not(":eq(" + active + ")")
            .removeClass("active done");
        }, 400);
      }, 3000);

      // Mobile persons swiper
      if (typeof Swiper !== "undefined") {
        new Swiper("[data-swiper=persons]", {
          speed: 500,
          spaceBetween: 24,
          slidesPerView: "auto",
        });
      }
    }

    // Reviews swiper (all breakpoints)
    if (typeof Swiper !== "undefined") {
      new Swiper("[data-swiper=reviews]", {
        speed: 500,
        navigation: {
          nextEl: "[data-swiper=reviews-next]",
          prevEl: "[data-swiper=reviews-prev]",
        },
        breakpoints: {
          992: {
            slidesPerGroup: 4,
            slidesPerView: 4,
            spaceBetween: 32,
          },
          320: {
            slidesPerView: "auto",
            spaceBetween: 24,
          },
        },
      });
    }
  });
})();
