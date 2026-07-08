const button = document.getElementById("startBtn");
const music = document.getElementById("music");

const hero = document.querySelector(".hero");

const giftScreen = document.getElementById("giftScreen");

const gift = document.getElementById("gift");

const gallery = document.getElementById("gallery");
const letter=document.getElementById("letter");

const typing=document.getElementById("typing");

const continueBtn=document.getElementById("continueBtn");

button.onclick = () => {

    music.play();

    hero.style.display="none";

    giftScreen.style.display="flex";

};

gift.onclick = () => {

    gift.classList.add("open");

    // 🎉 Confetti Burst
    confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: 0.6 }
    });

    setTimeout(() => {

        giftScreen.style.display = "none";
letter.style.display="flex";

startTyping();

    }, 1500);

};
const message=`Dear Brother,

Happy Birthday! 🎉❤️

Today is a special day because God blessed our family with an incredible person. Every day, I thank Him for giving me a brother like you.

Whenever I felt like giving up or thought I couldn't move forward, you were always there to encourage me. Your words gave me strength, your support gave me hope, and your faith reminded me that God is always with us. Even in the middle of every storm, I see the love and character of Christ reflected in you.

You have taught me so much through the way you live.

🌸 Your patience reminds me that good things come to those who trust God's timing.

🙏 Your prayerful heart inspires me to put every situation into God's hands.

📚 Your love for learning motivates me to keep growing every single day.

🤝 Your caring and generous nature teaches me the true meaning of kindness.

Thank you for believing in me, supporting me, and standing beside me through every season of life. I am truly blessed to have you as my brother.

So today, I just want to say—

🎂 Happy Birthday to the most patient brother.

🎂 Happy Birthday to the strongest prayer warrior.

🎂 Happy Birthday to an endless learner.

🎂 Happy Birthday to the kindest and most caring soul.

May God bless you with good health, endless joy, success, and a life filled with His peace and love.

Keep smiling, keep inspiring, and keep being the amazing person you are.

Happy Birthday once again! ❤️🎉

With lots of love,

Your Little Sister ❤️
`;

let index=0;

function startTyping(){

    typing.innerHTML="";

    index=0;

    continueBtn.style.display="none";

    type();

}

function type(){

    if(index<message.length){

        typing.innerHTML+=message.charAt(index);

        index++;

       setTimeout(type,18);

    }

    else{

        continueBtn.style.display="block";

    }

}
continueBtn.onclick = () => {

    letter.style.display = "none";

    gallery.style.display = "flex";

    showSlide(0);

};
const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

document.getElementById("next").onclick = ()=>{

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

document.getElementById("prev").onclick = ()=>{

    currentSlide--;

    if(currentSlide < 0){
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}
const nextBtn = document.getElementById("next");

nextBtn.onclick = () => {

    if(currentSlide < slides.length - 1){

        currentSlide++;
        showSlide(currentSlide);

    } else {

        // Hide gallery
        gallery.style.display = "none";

        // Show credits page
        document.getElementById("credits").style.display = "flex";

        // Celebration 🎉
        confetti({
            particleCount: 300,
            spread: 180,
            origin: { y: 0.6 }
        });
    }

};