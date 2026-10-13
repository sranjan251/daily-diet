(function ($) {

  "use strict";

    // PRE LOADER
    $(window).load(function(){
      $('.preloader').fadeOut(1000); // set duration in brackets
    });


    //Navigation Section
    $('.navbar-collapse a').on('click',function(){
      $(".navbar-collapse").collapse('hide');
    });


    // Owl Carousel
    $('.owl-carousel').owlCarousel({
      animateOut: 'fadeOut',
      items:1,
      loop:true,
      autoplay:true,
    })


    // SMOOTHSCROLL (only for in-page anchors, so tel:/mailto:/external links work normally)
    $(function() {
      $('a.smoothScroll').on('click', function(event) {
        var $anchor = $(this);
          $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top - 49
          }, 1000);
            event.preventDefault();
      });
    });


    // WOW ANIMATION
    new WOW({ mobile: false }).init();


    // BOOK A CONSULTATION -> send details via WhatsApp (static site, no backend)
    $('#appointment-form').on('submit', function (event) {
      event.preventDefault();

      var lines = [
        'New consultation request from dailydiet.site:',
        'Name: ' + $('#name').val(),
        'Email: ' + $('#email').val(),
        'Preferred date: ' + $('#date').val(),
        'Service: ' + $('#service-select').val(),
        'Phone: ' + $('#phone').val(),
        'Message: ' + $('#message').val()
      ];

      var text = encodeURIComponent(lines.join('\n'));
      window.location.href = 'https://wa.me/918668711889?text=' + text;
    });

})(jQuery);
