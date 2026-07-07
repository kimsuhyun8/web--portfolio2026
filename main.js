//dark mode

const toggleBtn = document.getElementById('toggle');
const body = document.querySelector('body');

function switchTheme(e) {
    if (e.target.checked) {
        // 체크박스가 체크되면 라이트 모드 실행
        body.classList.add('light'); 
    } else {
        // 체크가 해제되면 다크 모드 (디폴트)로 복귀
        body.classList.remove('light'); 
    }
}

// 체크박스 상태가 변할 때마다 switchTheme 함수를 호출하는 이벤트 리스너 추가
toggleBtn.addEventListener('change', switchTheme);



//hero section animation

const heroSection = document.querySelector('.hero');
const heroInner = document.querySelector('.hero-inner');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    /*
        0 ~ 1 사이의 진행률
        숫자가 1에 가까워질수록 1번 섹션이 사라짐
    */
    const progress = Math.min(scrollY / window.innerHeight, 1);

    /*
        크기만 줄어들게 처리
        1 → 0.82까지 작아짐
    */
    const scale = 1 - progress * 0.18;

    /*
        살짝 위로 올라가게 하고 싶으면 사용
        싫으면 translateY를 0으로 바꾸면 됨
    */
    const translateY = -progress * 80;

    /*
        투명도
        1 → 0으로 사라짐
    */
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

    // 스크롤 감지 범위 (섹션 진입 ~ 섹션 탈출)
    const startRange = sectionTop - viewportHeight;
    const endRange = sectionTop + sectionHeight;

    if (currentScroll >= startRange && currentScroll <= endRange) {
        // 0 ~ 1 사이의 진행률 환산
        const progress = (currentScroll - startRange) / (endRange - startRange);

        // [위치 설정 수정] 
        const startRight = 13; // 시작 위치 (우측 13%)
        const endRight = 75;   // 최종 도착 위치 (기존 호버 위치였던 우측 75%로 고정!)
        
        // 진행률에 따른 실시간 right 값 계산
        const currentRight = startRight + (progress * (endRight - startRight));
        
        // 공룡 위치 반영
        dino.style.right = `${currentRight}%`;

    } else if (currentScroll < startRange) {
        // 스킬 섹션에 도달하기 전에는 출발선에 대기
        dino.style.right = '13%';
    } else if (currentScroll > endRange) {
        // 스킬 섹션을 완전히 지나치면 설정한 목적지(75%)에 멈춤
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
        // 1. 복사할 이메일 텍스트 가져오기 (공백 및 팝업 텍스트 제거)
        const emailText = emailBtn.textContent.replace('복사완료!', '').trim();

        // 2. 클립보드에 복사 수행
        navigator.clipboard.writeText(emailText).then(() => {
            // 3. 복사 성공 시 토스트 팝업 띄우기
            toastMsg.classList.add('active');

            // 4. 1초 후에 사라지게 하기
            setTimeout(() => {
                toastMsg.classList.remove('active');
            }, 1000);
        }).catch(err => {
            console.error('복사 실패했습니다.', err);
        });
    });
}