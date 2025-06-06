//Открывашки
$(function () {

    $('.system_requirements-about').hide();

    $('.system_requirements-moto').click(function () {
        $(this).next('.system_requirements-about').slideToggle({ diration: 300 });
    });
});

//Галлерея
$(document).ready(function() {
  $('.description').hide();
  
  $('.gallery').on('click', '.btn', function(e) {
    e.preventDefault();
    console.log('Кнопка нажата');
    
    var infoBlock = $(this).closest('.info');
    var description = infoBlock.find('.description');
    
    $('.description').not(description).slideUp('normal');
    $('.btn').not(this).removeClass('active');
    
    description.slideToggle('normal');
    
    $(this).toggleClass('active');
  });
});

