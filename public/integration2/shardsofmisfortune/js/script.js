const hoverImage = document.querySelector('.hover__shards');
const originalSrc = hoverImage.src;
const hoverSrc = './assets/LuckyCharms.svg';

const dragShards = document.querySelector('.drag__shards');
const mosaicImage = document.querySelector('.mosaic__image');

const mosaicImages = [
    './assets/Mosaic2.svg',
    './assets/Mosaic3.svg'
];

let dropCount = 0;

const fadeSwap = (newSrc) => {
    hoverImage.style.opacity = '0';

    setTimeout(() => {
        hoverImage.src = newSrc;
        hoverImage.style.opacity = '1';
    }, 500);
};

const handleMouseEnter = () => fadeSwap(hoverSrc);

const handleMouseLeave = () => fadeSwap(originalSrc);

const changeMosaicImage = () => {
    if (dropCount < mosaicImages.length) {
        mosaicImage.src = mosaicImages[dropCount];
        dropCount++;
    }
};

const init = () => {
    hoverImage.addEventListener('mouseenter', handleMouseEnter);
    hoverImage.addEventListener('mouseleave', handleMouseLeave);

    dragShards.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', 'dragging shards');
    });

    mosaicImage.addEventListener('dragover', (e) => e.preventDefault());

    mosaicImage.addEventListener('drop', (e) => {
        e.preventDefault();
        changeMosaicImage();
    });

    mosaicImage.addEventListener('click', () => changeMosaicImage());

    const rotatingBackground = document.querySelector('.rotating__background');
    const floatingObjects = document.querySelector('.floating__objects');

    let angle = 0;
    let rotationSpeed = 0.06;   
    const fastSpeed = 1.5;       

    function rotate() {
        angle = (angle + rotationSpeed) % 360;
        rotatingBackground.style.transform = `rotate(${angle}deg)`;
        requestAnimationFrame(rotate);
    }

    rotate();

    floatingObjects.addEventListener('mouseenter', () => {
        rotationSpeed = fastSpeed;
    });

    floatingObjects.addEventListener('mouseleave', () => {
        rotationSpeed = 0.06;
    });
};

init();
