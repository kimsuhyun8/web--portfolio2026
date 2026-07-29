//dark mode

const toggleBtn = document.getElementById('toggle');
const body = document.querySelector('body');

function switchTheme(e) {
    if (e.target.checked) {
        body.classList.add('light'); 
    } else {
        body.classList.remove('light'); 
    }
}

toggleBtn.addEventListener('change', switchTheme);



//hero section animation

const heroSection = document.querySelector('.hero');
const heroInner = document.querySelector('.hero-inner');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const progress = Math.min(scrollY / window.innerHeight, 1);
    const scale = 1 - progress * 0.18;
    const translateY = -progress * 80;
    const opacity = 1 - progress;

    heroInner.style.transform = `
        translateY(${translateY}px)
        scale(${scale})
    `;

    heroSection.style.opacity = opacity;
});


// about me

const aboutMe = document.querySelector('.about-me');
const infottl = document.querySelector('.info-title');
const infoTxt = document.querySelector('.info-desc');
const records = document.querySelector('.records');

window.addEventListener('scroll', () => {
    const triggerPoint = aboutMe.offsetTop - window.innerHeight * 0.5;

    if (window.scrollY > triggerPoint) {
        infottl.classList.add('active');

        setTimeout(() => {
            infoTxt.classList.add('active');
            records.classList.add('active');
        }, 300);
    }
});




//dino

const skillsSection = document.getElementById('skills');
const dino = document.querySelector('.dino');

window.addEventListener('scroll', () => {
    if (!skillsSection || !dino) return;

    const currentScroll = window.scrollY;
    const sectionTop = skillsSection.offsetTop;
    const sectionHeight = skillsSection.offsetHeight;
    const viewportHeight = window.innerHeight;

    const startRange = sectionTop - viewportHeight;
    const endRange = sectionTop + sectionHeight;

    if (currentScroll >= startRange && currentScroll <= endRange) {
        const progress = (currentScroll - startRange) / (endRange - startRange);

        const startRight = 13; 
        const endRight = 75;
        
        const currentRight = startRight + (progress * (endRight - startRight));
        
        dino.style.right = `${currentRight}%`;

    } else if (currentScroll < startRange) {
        dino.style.right = '13%';
    } else if (currentScroll > endRange) {
        dino.style.right = '75%';
    }
});



// marquee 

let track = document.querySelector('.track');
track.innerHTML = track.innerHTML + track.innerHTML;

let move = 0;

function marqueeMove() {
    move = move -1;
    
    if (move <= -track.scrollWidth / 2) {
        move = 0;
    }

    track.style.transform = `translateX(${move}px)`;

    requestAnimationFrame(marqueeMove);
}

marqueeMove();


//project 

const projectSection = document.querySelector('.project');
const line1 = document.querySelector('.line1');
const pathLength = line1.getTotalLength();

line1.style.strokeDasharray = pathLength;
line1.style.strokeDashoffset = pathLength;

function calcDashoffset(scrollY, element, length) {
    const ratio = (scrollY - element.offsetTop) / element.offsetHeight;
    const value = length - (length * ratio);
    return value < 0 ? 0: value > length ? length : value; 
}

function scrollHandler() {
    const scrollY = window.scrollY + (window.innerHeight * 0.8);
    line1.style.strokeDashoffset = calcDashoffset(scrollY, projectSection, pathLength);
}

window.addEventListener('scroll', scrollHandler);


//contact 

const emailBtn = document.getElementById('copy-email');
const toastMsg = document.querySelector('.copied-toast');

if (emailBtn && toastMsg) {
    emailBtn.addEventListener('click', () => {
        const emailText = emailBtn.textContent.replace('복사완료!', '').trim();

        navigator.clipboard.writeText(emailText).then(() => {
            toastMsg.classList.add('active');

            setTimeout(() => {
                toastMsg.classList.remove('active');
            }, 1000);
        }).catch(err => {
            console.error('복사 실패했습니다.', err);
        });
    });
}