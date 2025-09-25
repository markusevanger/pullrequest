(($, window) => {
  $.fn.marqueeify = function (options) {
    const settings = $.extend(
      {
        horizontal: true,
        vertical: true,
        speed: 100, // In pixels per second
        container: $(this).parent(),
        bumpEdge: () => {},
      },
      options
    );

    return this.each(function () {
      let containerWidth;
      let containerHeight;
      let elWidth;
      let elHeight;
      const $el = $(this);

      const getSizes = () => {
        containerWidth = settings.container.outerWidth();
        containerHeight = settings.container.outerHeight();
        elWidth = $el.outerWidth();
        elHeight = $el.outerHeight();
      };

      const move = {
        right: () => {
          $el.animate(
            { left: containerWidth - elWidth },
            {
              duration: (containerWidth / settings.speed) * 1000,
              queue: false,
              easing: "linear",
              complete: () => {
                settings.bumpEdge();
                move.left();
              },
            }
          );
        },
        left: () => {
          $el.animate(
            { left: 0 },
            {
              duration: (containerWidth / settings.speed) * 1000,
              queue: false,
              easing: "linear",
              complete: () => {
                settings.bumpEdge();
                move.right();
              },
            }
          );
        },
        down: () => {
          $el.animate(
            { top: containerHeight - elHeight },
            {
              duration: (containerHeight / settings.speed) * 1000,
              queue: false,
              easing: "linear",
              complete: () => {
                settings.bumpEdge();
                move.up();
              },
            }
          );
        },
        up: () => {
          $el.animate(
            { top: 0 },
            {
              duration: (containerHeight / settings.speed) * 1000,
              queue: false,
              easing: "linear",
              complete: () => {
                settings.bumpEdge();
                move.down();
              },
            }
          );
        },
      };

      getSizes();

      if (settings.horizontal) {
        move.right();
      }
      if (settings.vertical) {
        move.down();
      }

      // Make that shit responsive!
      $(window).resize(() => {
        getSizes();
      });
    });
  };
})(jQuery, window);

$(document).ready(() => {
  $(".marquee").marqueeify({
    speed: 300,
    bumpEdge: () => {
      const newColor = `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%)`;
      $(".marquee .logo").css("fill", newColor);
    },
  });
});
