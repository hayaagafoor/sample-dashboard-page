$(document).ready(function () {

  /* Sidebar active highlight */
  $('.side-navbar a').on('click', function () {
    $('.side-navbar a').removeClass('active');
    $(this).addClass('active');
  });

  /* Top Navigation Bar toggle */
  $('#toggle1').on('change', function () {
    $('.top-navbar').toggle(!this.checked);
  });

  /* Side Navigation Bar toggle */
  $('#toggle2').on('change', function () {
    $('.side-navbar-section').toggle(!this.checked);
  });

  /* Dashboard Content toggle */
  $('#toggle3').on('change', function () {
    $('.content-section').toggle(!this.checked);
  });

});
