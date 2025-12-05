$(function () {

  // ハンバーガーを押したとき（開く／閉じる）
  $(".hamburger").on("click", function () {
    $(".hamburger").toggleClass("open");
    $(".nav-menu").toggleClass("open");
    $("#mask").toggleClass("open");     // ← ここで mask も一緒にON/OFF
  });

  // mask をクリックしたとき（全部閉じる）
  $("#mask").on("click", function () {
    $(".hamburger").removeClass("open");
    $(".nav-menu").removeClass("open");
    $("#mask").removeClass("open");
  });

  // メニューのリンクをクリックしたとき（全部閉じる）
  $(".nav-menu a").on("click", function () {
    $(".hamburger").removeClass("open");
    $(".nav-menu").removeClass("open");
    $("#mask").removeClass("open");     // ← ここも一緒に閉じる
  });

});

// titleとtext
// スクロールして見えたら active を付ける
const fadeTargets = document.querySelectorAll('.fadein');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, {
  threshold: 0.2 // どれくらい見えたら発動するか
});

fadeTargets.forEach(target => {
  fadeObserver.observe(target);
});

// room

$(function(){
  $('.slick-area').slick({
    dots: false,
    arrows: true,
    prevArrow: $('.slider-prev'), // ← back ボタンを前へ
    nextArrow: $('.slider-next'), 
    autoplay: false,
    autoplaySpeed: 3000,
  });
});


// activity
document.addEventListener("DOMContentLoaded", () => {
  const switchers = document.querySelectorAll(".switcher");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target;

      if (entry.isIntersecting) {
        if (!el.classList.contains("is-active")) {

          // ① 入った瞬間 1枚目を表示
          el.classList.add("is-active");

          // ② 1.2秒後に2枚目に切り替え
          setTimeout(() => {
            el.classList.add("is-second");
          }, 1200);
        }
      }
    });
  }, {
    threshold: 0.4
  });

  switchers.forEach((el) => observer.observe(el));
});