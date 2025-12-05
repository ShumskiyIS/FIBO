document.addEventListener('DOMContentLoaded', function(){

    const buttonWindow = document.querySelector('.choice');
    const buttonCloseWindow = document.querySelector('.delivery-time__close');
    const timeWindow = document.querySelector('.delivery-time');

    if (buttonWindow) {
        buttonWindow.addEventListener('click', function(){
            timeWindow.classList.add('delivery-time--show');
            setTimeout(function(){
                timeWindow.classList.add('delivery-time--active');
            }, 100);
        });
    }
    if (buttonCloseWindow) {
        buttonCloseWindow.addEventListener('click', function(){
            timeWindow.classList.remove('delivery-time--active');
            setTimeout(function(){
                timeWindow.classList.remove('delivery-time--show');
            }, 100);
        });
    }   
});