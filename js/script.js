$(function(){

 $('.menu > li').on({
  mouseenter: function () {
    $('.menu > li').removeClass('active');
    $('.submenu').removeClass('active');
    $('header').removeClass('active'); 

    $(this).addClass('active');
    $(this).find('.submenu').addClass('active');

     $('header').addClass('active');

    if ($('.header_bg').length === 0) {
      $('header').prepend('<div class="header_bg"></div>');
    }

    $('.header_bg').css({
      'position': 'fixed',
      'top': '115px',
      'left': '0',
      'width': '100%',
      'background-color': 'rgba(255,255,255,0.95)',
      'z-index': '990',
      'transition': '0.3s'
    }).show();

    $('.submenu_bg').addClass('active');
  }
});


$('header').on('mouseleave', function () {
  $('.menu > li').removeClass('active');
  $('.submenu').removeClass('active');
  $('.submenu_bg').removeClass('active');
  $('.header_bg').hide();
  $('header').removeClass('active');
});


$('.product .button').on('mouseenter', function() {
  var $text = $(this).find('p');
  var $icon = $(this).find('figure');

  $text.hide();


  $(this).css({
    'display': 'block',
    'width': '100px',
    'height': '50px',
    'padding': '0',
    'position': 'relative',
    'transition': 'all 0.3s ease' 
  });


  $icon.css({
    'position': 'absolute',
    'top': '50%',
    'left': '50%',
    'transform': 'translate(-50%, -50%) scale(1)',
    'transition': 'all 0.3s ease' 
  });
});

$('.product .button').on('mouseleave', function() {
  var $text = $(this).find('p');
  var $icon = $(this).find('figure');

  $text.show();

 
  $(this).css({
    'transition': 'all 0.3s ease'
  });
  $icon.css({
    'transition': 'all 0.3s ease'
  });

  $(this).removeAttr('style');
  $icon.removeAttr('style');
});


  $('.esg .allbox .box').on('mouseenter', function(){
    $(this).find('.icon img').css({
      "transform":"scale(1.1)",
      "transition":"all 0.3s ease"
    });
    $(this).find('h2').css({
      "transform":"scale(1.06)",
      "transition":"all 0.3s ease"
    });
    $(this).find('p, .go').css({
      "display":"none"
    });
  });

  $('.esg .allbox .box').on('mouseleave', function(){
    $(this).find('.icon img').css({
      "transform":"scale(1)",
      "transition":"all 0.3s ease"
    });
    $(this).find('h2').css({
      "transform":"scale(1)",
      "transition":"all 0.3s ease"
    });
    $(this).find('p, .go').css({
      "display":"block"
    });
  });

 



  $('.media .media_i .allbox .box').hover(
    function(){ 
      const $box = $(this);

      $box.find('figure img').css({
        filter: 'brightness(50%)',
        transition: '0.3s'
      });

      const overlay = $('<div class="hover_overlay"></div>').css({
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        'flex-direction': 'column',
        'align-items': 'center',
        gap: '10px',
        'text-align': 'center',
        color: '#fff',
        opacity: 0
      });

      const img = $('<img>').attr('src', './img/index/f_insta.png');
      const text = $('<p>insta <br> 바로가기</p>').css({
        margin: 0,
        'font-size': '20px',
        'font-family':'GMarketSans_m',
        'margin-bottom': '10px'
      });

      overlay.append(img).append(text);
      $box.css('position', 'relative');
      $box.append(overlay);
      overlay.animate({opacity: 1}, 300);
    },
    function(){ 
      const $box = $(this);

      $box.find('figure img').css({
        filter: 'brightness(100%)',
        transition: '0.3s'
      });

      $box.find('.hover_overlay').animate({opacity: 0}, 300, function(){
        $(this).remove();
      });
    }
  );

  $(document).ready(function() {
    $('#top_btn').click(function(e) {
      e.preventDefault(); 
      $('html, body').animate({ scrollTop: 0 }, 500); 
    });
  });

}); 