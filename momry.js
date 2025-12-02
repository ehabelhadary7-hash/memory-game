
document.addEventListener('DOMContentLoaded', () => {
    const backgroundImg = document.querySelector('.background-img');
    const image = ['image/a-100.jpg', 'image/Asset 1-100.jpg', 'image/Asset 2-100.jpg', 'image/bb-100.jpg', 'image/ff-100.jpg', 'image/oo-100.jpg', 'image/ss-100.jpg', 'image/t-100.jpg', 'image/vv-100.jpg', 'image/ww-100.jpg'];
    let currentIndex = 0;

    image.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Animated wallpaper';
        backgroundImg.appendChild(img);
    });

    const imgImage = document.querySelectorAll('.background-img img');

    function changeBackground () {
        imgImage[currentIndex].classList.remove('active');

        currentIndex = (currentIndex +1) % imgImage.length;

        imgImage[currentIndex].classList.add('active');
    }

    imgImage[currentIndex].classList.add('active');

    setInterval(changeBackground, 2000);

    const startBtn = document.querySelector('.start-btn');
    startBtn.addEventListener('click', () => {
        window.location.href = 'the-game/index.html';
    });
});