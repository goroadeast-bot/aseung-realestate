(function () {
  "use strict";

  // ===== Mobile menu =====
  var menuBtn = document.getElementById("menuBtn");
  var closeBtn = document.getElementById("menuCloseBtn");
  var mobileMenu = document.getElementById("mobileMenu");

  function openMenu() {
    mobileMenu.classList.add("open");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    document.body.classList.add("menu-open");
  }
  function closeMenu() {
    mobileMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    document.body.classList.remove("menu-open");
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  // ===== Hero video: respect reduced motion =====
  var heroVideo = document.querySelector(".hero-video");
  if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
  }

  // ===== Listing modal =====
  var OILJANG_LINK = "https://www.jejuall.com/CProperty/myHome/params/num/165834";
  var PAGE_SIZE = 6;

  // 2026-09-30: 오일장·제주교차로 최신 유형별 순위로 갱신.
  // 2026-10-12: 오일장·제주교차로 최신 유형별 순위를 반영.
  // 2026-10-18: 5일장·제주교차로 최신 유형별 순위를 반영.
  // 2026-11-06: 5일장·제주교차로 최신 유형별 순위를 반영.
  // 2026-11-15: 5일장·제주교차로 최신 유형별 순위를 반영.
  // 2026-11-17: 5일장·제주교차로 최신 유형별 순위를 반영.
  // 2026-11-19: 5일장·제주교차로 최신 유형별 순위를 반영.
  // 2026-11-25: 5일장·제주교차로 최신 유형별 순위를 반영.
  // 2026-11-30: 5일장·제주교차로 최신 유형별 순위를 반영.
  var LISTING_DATA = {
  "nohyeong-apt": {
    "title": "\uc544\ud30c\ud2b8",
    "items": [
      {
        "photo": "images/listings/apartment/apt-oil-6712573.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud6152\ucc28\uc544\uc774\ud30c\ud06c/\ubc294\uac1c/\ub178\ud615\ub3d9\uc544\ud30c\ud2b8\ub9e4\ub9e4/\uc800\uce35",
        "link": "https://www.jejuall.com/CProperty/detail?num=6712573"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6710766.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc6a9\ub2f4\uc0bc\ub3d9 \u00b7 \ucd94\ucc9c/\uc6a9\ub450\uc554\ud604\ub3001\ucc28\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\ub9ac\ubaa8\ub378\ub9c1\uc138\ub300/\ubc294\uac1c",
        "link": "https://www.jejuall.com/CProperty/detail?num=6710766"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6115382.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc774\ud638\uc774\ub3d9 \u00b7 \uc774\ud638\uc131\uc9c0\ud734\uce90\uc2ac\uc544\ud30c\ud2b8\ub9e4\ub9e4/\ub178\ud615\ub3d9\uc0dd\ud65c\uad8c/\ud22c\ub8f8\uc544\ud30c\ud2b8/\uac00\uc804\uc635\uc158",
        "link": "https://www.jejuall.com/CProperty/detail?num=6115382"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6700399.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud615\ubca8\ub77c\uc2dc\ud2f0/\uc4f0\ub9ac\ub8f8/\uace0\uce35/\ub178\ud615\uc2e0\ucd95\uc544\ud30c\ud2b8\ub9e4\ub9e4/\ub178\ud615\ub3d9\uc544\ud30c\ud2b8",
        "link": "https://www.jejuall.com/CProperty/detail?num=6700399"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6670184.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud615\uc911\ud765\uc5d0\uc2a4-\ud074\ub798\uc2a4\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\ud0d1\uce35\uc758\ubcf5\uce35\uad6c\uc870/\uc62c\ub9ac\ubaa8\ub378\ub9c1",
        "link": "https://www.jejuall.com/CProperty/detail?num=6670184"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6669962.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc6a9\ub2f4\uc0bc\ub3d9 \u00b7 \uc6a9\ub450\uc554\ud604\ub3001\ucc28\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\uc989\uc2dc\uc785\uc8fc\uac00\ub2a5/\uc77c\ubd80\ub9ac\ubaa8\ub378\ub9c1",
        "link": "https://www.jejuall.com/CProperty/detail?num=6669962"
      }
    ]
  },
  "presale": {
    "title": "\ubd84\uc591",
    "emptyMessage": "\ud604\uc7ac \ub4f1\ub85d\ub41c \ubd84\uc591\uad8c \ub9e4\ubb3c\uc774 \uc5c6\uc2b5\ub2c8\ub2e4.",
    "items": []
  },
  "samhwa-house": {
    "title": "\uc8fc\ud0dd",
    "items": [
      {
        "photo": "images/listings/house/house-oil-6710765.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\uacbd\uba74 \ud310\ud3ec\ub9ac \u00b7 \ud55c\uacbd\uba74\ub2e8\ub3c5\uc8fc\ud0dd\ub9e4\ub9e4/\ud310\ud3ec\ub9ac\ub2e8\ub3c5\uc8fc\ud0dd/\uc81c\uc8fc\ub3c4\uad6c\uc625\ub9e4\ub9e4",
        "link": "https://www.jejuall.com/CProperty/detail?num=6710765"
      },
      {
        "photo": "images/listings/house/house-oil-6701598.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc870\ucc9c\uc74d \ubd81\ucd0c\ub9ac \u00b7 \uc870\ucc9c\uc74d\ubd81\ucd0c\uc601\uc624\uc624\uc158\ube4c\ub9ac\uc9c02\ucc28\ub144\uc138/\uc870\ucc9c\ud0c0\uc6b4\ud558\uc6b0\uc2a4\ub144\uc138/\ubd81\ucd0c\ub2e8\ub3c5\uc8fc\ud0dd",
        "link": "https://www.jejuall.com/CProperty/detail?num=6701598"
      },
      {
        "photo": "images/listings/house/house-oil-6696987.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\ub9bc\uc74d \uba85\uc6d4\ub9ac \u00b7 *\ud55c\ub9bc\uc62c\ub9ac\ubaa8\ub378\ub9c1\ub2e8\ub3c5\uc8fc\ud0dd*\ud55c\ub9bc\ubbfc\ubc15\uc9d1\uc6b4\uc601*\uba85\uc6d4\uad50\ucc28\ub85c\uc778\uadfc",
        "link": "https://www.jejuall.com/CProperty/detail?num=6696987"
      },
      {
        "photo": "images/listings/house/house-oil-6102922.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc870\ucc9c\uc74d \uc640\uc0b0\ub9ac \u00b7 \uc870\ucc9c\uc74d\uc640\uc0b0\ub9ac\ub2e8\ub3c5\uc8fc\ud0dd/\uc81c\uc8fc\ub3c4\uc804\uc6d0\uc8fc\ud0dd/\uba3c\ubc14\ub2e4\uc870\ub9dd/\uc81c\uc8fc\uc2dc\uc804\uc6d0\uc8fc\ud0dd",
        "link": "https://www.jejuall.com/CProperty/detail?num=6102922"
      },
      {
        "photo": "images/listings/house/house-oil-6684532.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\ub9bc\uc74d \ud611\uc7ac\ub9ac \u00b7 \ud55c\ub9bc\ud55c\uc218\ud480\ud0c0\uc6b4\ud558\uc6b0\uc2a4/\ud611\uc7ac\ud480\uc635\uc158\ub144\uc138/\uc81c\uc8fc\ub2e8\ub3c5\uc8fc\ud0dd\ub144\uc138/\ud0c0\uc6b4\ud558\uc6b0\uc2a4\ub144\uc138/\ub2e8\uae30\uac00\ub2a5",
        "link": "https://www.jejuall.com/CProperty/detail?num=6684532"
      },
      {
        "photo": "images/listings/house/house-oil-6684528.jpg",
        "desc": "\uc11c\uadc0\ud3ec\uc2dc \uc11c\ud64d\ub3d9 \u00b7 \uc11c\uadc0\uc11c\ucd08\ub4f1\uc778\uadfc/\uc11c\uadc0\ud3ec\ub2e8\ub3c5\uc8fc\ud0dd/\uc11c\uadc0\ud3ec2\uce35\ub2e8\ub3c5/\uc11c\uadc0\ud3ec\uc2dc\uccad\uc778\uadfc",
        "link": "https://www.jejuall.com/CProperty/detail?num=6684528"
      }
    ]
  },
  "villa": {
    "title": "\ube4c\ub77c",
    "items": [
      {
        "photo": "images/listings/villa/villa-oil-6712101.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc560\uc6d4\uc74d \ud558\uadc02\ub9ac \u00b7 \ub9c8\ud06c\ud790\uc560\uc6d46\ucc28/\ud558\uadc0\uc2e0\ucd95/\ud558\uadc0\ucd08\uadc0\uc77c\uc911/\uc804\uc138\ub300\ud0dc\uc591\uad11\uc2dc\uc124",
        "link": "https://www.jejuall.com/CProperty/detail?num=6712101"
      },
      {
        "photo": "images/listings/villa/villa-oil-6704316.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc601\ud3c9\ub3d9 \u00b7 \uc601\ud3c9\ucd08\uc778\uadfc/\uc5d0\ube44\ub274\ube4c\ub9e4\ub9e4/\ud0d1\uce35/\uc2e0\uc131\uc5ec\uc911\uc5ec\uace0\uc778\uadfc",
        "link": "https://www.jejuall.com/CProperty/detail?num=6704316"
      },
      {
        "photo": "images/listings/villa/villa-oil-6704295.jpg",
        "desc": "\uc11c\uadc0\ud3ec\uc2dc \uc548\ub355\uba74 \uc0ac\uacc4\ub9ac \u00b7 \uc548\ub355\uba74\uc624\uc158\uce90\uc2ac\ub9e4\ub9e4/\ub3c4\ubc30\uc644\ub8cc/\uad6d\uc81c\ud559\uad50/\uc11c\uadc0\ud3ec\uc4f0\ub9ac\ub8f8\ub9e4\ub9e4",
        "link": "https://www.jejuall.com/CProperty/detail?num=6704295"
      },
      {
        "photo": "images/listings/villa/villa-oil-6704282.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc624\ub4f1\ub3d9 \u00b7 \uc624\ub4f1\ud734\uc5482\ucc28\uc804\uc138/\uc544\ub77c\ucd08\ud559\uad70/\uc81c\uc8fc\uc2dc\uc4f0\ub9ac\ub8f8\uc804\uc138/\uc81c\uc8fc\ub3c4\ube4c\ub77c\uc804\uc138",
        "link": "https://www.jejuall.com/CProperty/detail?num=6704282"
      },
      {
        "photo": "images/listings/villa/villa-oil-6701525.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud6152\uc9c0\uad6c\ubd84\ub9ac\ud615\uc6d0\ub8f8/\ub178\ud615\ub3d9\ubc18\uc804\uc138/\ubd84\ub9ac\ud615\uc6d0\ub8f8\ubc18\uc804\uc138",
        "link": "https://www.jejuall.com/CProperty/detail?num=6701525"
      },
      {
        "photo": "images/listings/villa/villa-oil-6697919.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud615\ud3a0\ub9ac\uccb4/\ub178\ud615\ub3d9\uc4f0\ub9ac\ub8f8\ube4c\ub77c/\ubc31\ub85d\ucd08",
        "link": "https://www.jejuall.com/CProperty/detail?num=6697919"
      }
    ]
  },
  "nohyeong-oneroom": {
    "title": "\ub531 \ud544\uc694\ud55c \ub9cc\ud07c \uc6d0\ub8f8 \ud22c\ub8f8",
    "items": [
      {
        "photo": "images/listings/oneroom/oneroom-oil-6709396.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub3c4\ub450\uc774\ub3d9 \u00b7 \ub3c4\ub450\uc774\ub3d9\ub2e8\ub3c5\uc8fc\ud0dd/\uc5f0\ub3d9\ud22c\ub8f8/\uc81c\uc8fc\ub2e8\ub3c5\uc8fc\ud0dd/\uc81c\uc8fc\uacf5\ud56d\uc778\uadfc",
        "link": "https://www.jejuall.com/CProperty/detail?num=6709396"
      },
      {
        "photo": "images/listings/oneroom/oneroom-oil-6698264.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\ub9bc\uc74d \ud55c\ub9bc\ub9ac \u00b7 \ud55c\ub9bc\uc624\ud53c\uc2a4\ud154/\ud55c\ub9bc\ucd08\ub4f1/\ud55c\ub9bc\ud22c\ub8f8/\ud480\uc635\uc158/\uc989\uc2dc\uc785\uc8fc/\uc6d4\uc138/\uc804\uc138",
        "link": "https://www.jejuall.com/CProperty/detail?num=6698264"
      },
      {
        "photo": "images/listings/oneroom/oneroom-kcr-89849907.jpg",
        "desc": "\ub3c4\ub450\uc774\ub3d9 \u00b7 \ub2e4\uac00\uad6c\ud615 \ud22c\ub8f8 \ub3c4\ub450\uc774\ub3d9\ub2e8\ub3c5\uc8fc\ud0dd/\uc5f0\ub3d9\ud22c\ub8f8/\uc81c\uc8fc\ub2e8\ub3c5\uc8fc\ud0dd/\uc81c\uc8fc\uacf5\ud56d\uc778\uadfc 49/49",
        "link": "https://land.jejukcr.com/offer/89849907"
      },
      {
        "photo": "images/listings/oneroom/oneroom-kcr-89849897.jpg",
        "desc": "\uc544\ub77c\uc77c\ub3d9 \u00b7 \ub2e4\uac00\uad6c\ud615 \ud22c\ub8f8 \uc544\ub77c\uc77c\ub3d9\ud22c\ub8f8\ub144\uc138/\uc635\uc158\uc788\uc74c/\uc544\ub77c\ub3d9\ud22c\ub8f8\ub144\uc138/ 60/59",
        "link": "https://land.jejukcr.com/offer/89849897"
      },
      {
        "photo": "images/listings/oneroom/oneroom-kcr-89849891.jpg",
        "desc": "\ud55c\ub9bc\uc74d \ud611\uc7ac\ub9ac \u00b7 \uc544\ud30c\ud2b8\ud615 \ud22c\ub8f8 \ud55c\ub9bc\ud22c\ub8f8\ub144\uc138/\ud55c\ub9bc\ud22c\ub8f8\uc544\ud30c\ud2b8\ub144\uc138/\ud55c\ub9bc\ud480\uc635\uc158/j\ube14\ub8e8\uc624\uc158\uc544\ud30c\ud2b8/\uc62c\ub9ac\ubaa8\ub378\ub9c1 72/59",
        "link": "https://land.jejukcr.com/offer/89849891"
      },
      {
        "photo": "images/listings/oneroom/oneroom-kcr-89849886.jpg",
        "desc": "\uc5f0\ub3d9 \u00b7 \uc544\ud30c\ud2b8\ud615 \ud22c\ubca0\uc774(1.5\ub8f8) \uccad\ubaa9\ub354\uc6f0\uc5f0\ub3d9\uc6d4\uc138/\uc5f0\ub3d9\uc6d0\ub8f8\uc6d4\uc138/\ud480\uc635\uc158/\ub09c\ubc29\ub3c4\uc2dc\uac00\uc2a4 20/17",
        "link": "https://land.jejukcr.com/offer/89849886"
      },
      {
        "photo": "images/listings/oneroom/oneroom-kcr-89849879.jpg",
        "desc": "\uc5f0\ub3d9 \u00b7 \uc624\ud53c\uc2a4\ud154\ud615 \ud22c\ubca0\uc774(1.5\ub8f8) \uc5f0\ub3d9\uc0bc\ubb34\uacf5\uc6d0\uc778\uadfc/\uba54\uc885\ud504\ub77c\uc784/\uc81c\uc8fc\uacf5\ud56d\uc778\uadfc\ub113\uc740\ubd84\ub9ac\ud615\uc6d0\ub8f8\uc784\ub300/\uc5f0\ub3d9\uc624\ud53c\uc2a4\ud154\uc784\ub300 41/26",
        "link": "https://land.jejukcr.com/offer/89849879"
      },
      {
        "photo": "images/listings/oneroom/oneroom-kcr-89849871.jpg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \ub2e4\uc138\ub300\ud615 \uc6d0\ub8f8 \ub178\ud615\ub3d9\uc6d0\ub8f8\uc784\ub300/\ud55c\ub77c\ub300/\ud480\uc635\uc158/\ub113\uc740\uc6d0\ub8f8 62/51",
        "link": "https://land.jejukcr.com/offer/89849871"
      }
    ]
  },
  "sinsigaji-sanga": {
    "title": "\uc0c1\uac00",
    "items": [
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud615\uc774\ud3b8\ud55c\uc138\uc0c1\uc544\ud30c\ud2b8\uc778\uadfc/\ubbf8\ub9ac\ub0b4\ub9c8\uc744\uc544\ud30c\ud2b8\uc778\uadfc/\uae54\ub054\ud55c1\uce35\uc0c1\uac00\uc784\ub300/\ubd84\ud560\uac00\ub2a5",
        "link": "https://www.jejuall.com/CProperty/detail?num=6703224"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6701534.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc774\ub3c4\uc774\ub3d9 \u00b7 \uc81c\uc8fc\uc2dc\uccad\uc0c1\uac00\uc784\ub300/\uc774\ub3c4\uc774\ub3d9\uc0c1\uac00\uc784\ub300/",
        "link": "https://www.jejuall.com/CProperty/detail?num=6701534"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6697007.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc6a9\ub2f4\uc0bc\ub3d9 \u00b7 \uc6a9\ub2f4\ud574\uc548\ub3c4\ub85c\uc0c1\uac00/\uc0c1\uac00\uac74\ubb3c\uc784\ub300/\ud574\uc548\ub3c4\ub85c/\uc81c\uc8fc\uacf5\ud56d\uc778\uadfc/\uc18c\ud488\uc0f5/\uc1fc\ub8f8",
        "link": "https://www.jejuall.com/CProperty/detail?num=6697007"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6695116.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub3c4\ub450\uc774\ub3d9 \u00b7 \ub3c4\ub450\ud574\uc548\ub3c4\ub85c\uc0c1\uac00\uc784\ub300/\uc81c\uc8fc\uc624\uc158\ubdf0\uc0c1\uac00\uc784\ub300/\ubbf8\uc6a9\uc2e4/\uc6e8\ub529\uc0f5/\uc2a4\ud29c\ub514\uc624",
        "link": "https://www.jejuall.com/CProperty/detail?num=6695116"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6695115.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc870\ucc9c\uc74d \uc2e0\ucd0c\ub9ac \u00b7 \uc870\ucc9c\ucd08\uc778\uadfc/\uc2e0\ubd81\ub85c\uc811\uc0c1\uac00\uc784\ub300/\uc870\ucc9c\uc0c1\uac00\uc784\ub300/\uc2e0\ucd0c\uc0c1\uac00\uc784\ub300",
        "link": "https://www.jejuall.com/CProperty/detail?num=6695115"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6691363.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc5f0\ub3d9 \u00b7 \uc5f0\ub3d9\uc720\ud765\uc8fc\uc810/\uc81c\uc6d0/\uc5f0\ub3d9\uc0c1\uac00\uc784\ub300/\ub178\ud615\ub3d9\uc0c1\uac00\uc784\ub300",
        "link": "https://www.jejuall.com/CProperty/detail?num=6691363"
      }
    ]
  },
  "land": {
    "title": "\ud1a0\uc9c0",
    "items": [
      {
        "photo": "images/listings/land/land-oil-6123352.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc678\ub3c4\uc77c\ub3d9 \u00b7 *\uc678\ub3c4\ucd95\uad6c\uc7a5\uc778\uadfc*\ucc3d\uace0&\ub2e8\ub3c5\uc8fc\ud0dd\uc9c0\ucd94\ucc9c*",
        "link": "https://www.jejuall.com/CProperty/detail?num=6123352"
      },
      {
        "photo": "images/listings/land/land-oil-6123421.jpg",
        "desc": "\uc11c\uadc0\ud3ec\uc2dc \uc131\uc0b0\uc74d \uc2e0\uc0b0\ub9ac \u00b7 *\uc131\uc0b0\uc74d\uc2e0\uc0b0\ub9ac\ud1a0\uc9c0\ub9e4\ub9e4*\uc81c\uc8fc\ub3c4\ud1a0\uc9c0\ub9e4\ub9e4",
        "link": "https://www.jejuall.com/CProperty/detail?num=6123421"
      },
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\uc11c\uadc0\ud3ec\uc2dc \ud45c\uc120\uba74 \uc131\uc74d\ub9ac \u00b7 *\ud45c\uc120\uc131\uc74d\ubbfc\uc18d\ub9c8\uc744\uc778\uadfc*\ud45c\uc120\ud1a0\uc9c0\ub9e4\ub9e4*",
        "link": "https://www.jejuall.com/CProperty/detail?num=6123446"
      },
      {
        "photo": "images/listings/land/land-oil-6124481.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc560\uc6d4\uc74d \ud558\uadc02\ub9ac \u00b7 *\uc560\uc6d4\ud574\uc548\ub3c4\ub85c\uc778\uadfc*\ub300\uc9c01\ud544\uc9c0\ud3ec\ud568*\uac00\ubb38\ub3d9\ud3ec\uad6c\uc778\uadfc\ud1a0\uc9c0\ubc0f\uac74\ucd95\ubb3c\ub9e4\ub9e4*",
        "link": "https://www.jejuall.com/CProperty/detail?num=6124481"
      },
      {
        "photo": "images/listings/land/land-oil-6710767.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\ub9bc\uc74d \ud55c\ub9bc\ub9ac \u00b7 \ud55c\ub9bc\ub3d9\uba85\ud1a0\uc9c0\ub9e4\ub9e4/\uc11c\ubd80\uc18c\ubc29\uc11c\uc778\uadfc",
        "link": "https://www.jejuall.com/CProperty/detail?num=6710767"
      },
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\uc81c\uc8fc\uc2dc \ud654\ubd81\uc774\ub3d9 \u00b7 \ud654\ubd81\ud1a0\uc9c0\uc784\ub300/\uac74\ucd95\uac00\ub2a5/\ud55c\uc77c\ubca0\ub77c\uccb4\uc778\uadfc/\uc5f0\ubd81\ub85c\uc811",
        "link": "https://www.jejuall.com/CProperty/detail?num=6100825"
      }
    ]
  },
  "warehouse": {
    "title": "\uc0ac\uc5c5\ud655\uc7a5\uc758 \uc5f4\uc1e0 \uc54c\uc9dc \ucc3d\uace0 \ub9e4\ubb3c",
    "items": [
      {
        "photo": "images/listings/warehouse/warehouse-oil-6685297.png",
        "desc": "\uc81c\uc8fc\uc2dc \uc624\ub4f1\ub3d9 \u00b7 *\uc560\uc870\ub85c\uc778\uadfc*\ucc3d\uace0\uc2dc\uc124\ub9e4\ub9e4*",
        "link": "https://www.jejuall.com/CProperty/detail?num=6685297"
      },
      {
        "photo": "images/listings/warehouse/warehouse-oil-6570478.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc560\uc6d4\uc74d \uc2e0\uc5c4\ub9ac \u00b7 \uc2e0\uc5c4\ub9ac\uc2e0\ucd95\uae09\ucc3d\uace0\uc784\ub300/\uc911\uc0b0\uac04\ub3c4\ub85c\uc778\uadfc/\uc560\uc6d4\ucc3d\uace0\uc784\ub300",
        "link": "https://www.jejuall.com/CProperty/detail?num=6570478"
      },
      {
        "photo": "images/listings/warehouse/warehouse-oil-6404017.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc870\ucc9c\uc74d \uc640\ud758\ub9ac \u00b7 \uc81c\uc8fc\ub3c4\uacf5\uc7a5\ub9e4\ub9e4/\uc870\ucc9c\uacf5\uc7a5\ub9e4\ub9e4/3306m2\uacf5\uc7a5\uc6a9\uc9c0",
        "link": "https://www.jejuall.com/CProperty/detail?num=6404017"
      },
      {
        "photo": "images/listings/warehouse/warehouse-oil-6328388.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc560\uc6d4\uc74d \uc560\uc6d4\ub9ac \u00b7 \uc560\uc6d4\ucc3d\uace0\ub9e4\ub9e4/\uc560\uc6d4\uc2e0\ucd95\uae09\ucc3d\uace0",
        "link": "https://www.jejuall.com/CProperty/detail?num=6328388"
      },
      {
        "photo": "images/listings/warehouse/warehouse-kcr-89803442.jpg",
        "desc": "\uc560\uc6d4\uc74d \uc2e0\uc5c4\ub9ac \u00b7 \ucc3d\uace0 \uc2e0\uc5c4\ub9ac\uc2e0\ucd95\uae09\ucc3d\uace0\uc784\ub300/\uc911\uc0b0\uac04\ub3c4\ub85c\uc778\uadfc 661/166",
        "link": "https://land.jejukcr.com/offer/89803442"
      },
      {
        "photo": "images/listings/warehouse/warehouse-kcr-89747243.jpg",
        "desc": "\uc870\ucc9c\uc74d \uc640\ud758\ub9ac \u00b7 \uacf5\uc7a5 \uc81c\uc8fc\ub3c4\uacf5\uc7a5\ub9e4\ub9e4/\uc870\ucc9c\uacf5\uc7a5\ub9e4\ub9e4/ 6,384/311",
        "link": "https://land.jejukcr.com/offer/89747243"
      },
      {
        "photo": "images/listings/warehouse/warehouse-kcr-89747224.jpg",
        "desc": "\uc560\uc6d4\uc74d \uc560\uc6d4\ub9ac \u00b7 \ucc3d\uace0 \uc560\uc6d4\ucc3d\uace0\ub9e4\ub9e4/\uc560\uc6d4\ucc3d\uace0\uadfc\uc0dd\ub9e4\ub9e4/\uc2e0\ucd95\uae09 398/158",
        "link": "https://land.jejukcr.com/offer/89747224"
      },
      {
        "photo": "images/listings/warehouse/warehouse-kcr-89131263.png",
        "desc": "\uc624\ub4f1\ub3d9 \u00b7 \ucc3d\uace0 \uc560\uc870\ub85c\uc778\uadfc/\ucc3d\uace0\uc2dc\uc124\ub9e4\ub9e4 1,157/230",
        "link": "https://land.jejukcr.com/offer/89131263"
      }
    ]
  },
  "featured-apt": {
    "title": "\uc778\uae30\ub9cc\uc810 \uc81c\uc8fc \uc544\ud30c\ud2b8",
    "items": [
      {
        "photo": "images/listings/apartment/apt-oil-6712573.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud6152\ucc28\uc544\uc774\ud30c\ud06c/\ubc294\uac1c/\ub178\ud615\ub3d9\uc544\ud30c\ud2b8\ub9e4\ub9e4/\uc800\uce35",
        "link": "https://www.jejuall.com/CProperty/detail?num=6712573"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6710766.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc6a9\ub2f4\uc0bc\ub3d9 \u00b7 \ucd94\ucc9c/\uc6a9\ub450\uc554\ud604\ub3001\ucc28\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\ub9ac\ubaa8\ub378\ub9c1\uc138\ub300/\ubc294\uac1c",
        "link": "https://www.jejuall.com/CProperty/detail?num=6710766"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6115382.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc774\ud638\uc774\ub3d9 \u00b7 \uc774\ud638\uc131\uc9c0\ud734\uce90\uc2ac\uc544\ud30c\ud2b8\ub9e4\ub9e4/\ub178\ud615\ub3d9\uc0dd\ud65c\uad8c/\ud22c\ub8f8\uc544\ud30c\ud2b8/\uac00\uc804\uc635\uc158",
        "link": "https://www.jejuall.com/CProperty/detail?num=6115382"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6700399.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud615\ubca8\ub77c\uc2dc\ud2f0/\uc4f0\ub9ac\ub8f8/\uace0\uce35/\ub178\ud615\uc2e0\ucd95\uc544\ud30c\ud2b8\ub9e4\ub9e4/\ub178\ud615\ub3d9\uc544\ud30c\ud2b8",
        "link": "https://www.jejuall.com/CProperty/detail?num=6700399"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6670184.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud615\uc911\ud765\uc5d0\uc2a4-\ud074\ub798\uc2a4\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\ud0d1\uce35\uc758\ubcf5\uce35\uad6c\uc870/\uc62c\ub9ac\ubaa8\ub378\ub9c1",
        "link": "https://www.jejuall.com/CProperty/detail?num=6670184"
      },
      {
        "photo": "images/listings/apartment/apt-oil-6669962.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc6a9\ub2f4\uc0bc\ub3d9 \u00b7 \uc6a9\ub450\uc554\ud604\ub3001\ucc28\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\uc989\uc2dc\uc785\uc8fc\uac00\ub2a5/\uc77c\ubd80\ub9ac\ubaa8\ub378\ub9c1",
        "link": "https://www.jejuall.com/CProperty/detail?num=6669962"
      }
    ]
  },
  "featured-house": {
    "title": "\uc81c\uc8fc\ub85c\ub9dd \uc804\uc6d0\uc8fc\ud0dd/\ud0c0\uc6b4\ud558\uc6b0\uc2a4",
    "items": [
      {
        "photo": "images/listings/house/house-oil-6710765.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\uacbd\uba74 \ud310\ud3ec\ub9ac \u00b7 \ud55c\uacbd\uba74\ub2e8\ub3c5\uc8fc\ud0dd\ub9e4\ub9e4/\ud310\ud3ec\ub9ac\ub2e8\ub3c5\uc8fc\ud0dd/\uc81c\uc8fc\ub3c4\uad6c\uc625\ub9e4\ub9e4",
        "link": "https://www.jejuall.com/CProperty/detail?num=6710765"
      },
      {
        "photo": "images/listings/house/house-oil-6701598.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc870\ucc9c\uc74d \ubd81\ucd0c\ub9ac \u00b7 \uc870\ucc9c\uc74d\ubd81\ucd0c\uc601\uc624\uc624\uc158\ube4c\ub9ac\uc9c02\ucc28\ub144\uc138/\uc870\ucc9c\ud0c0\uc6b4\ud558\uc6b0\uc2a4\ub144\uc138/\ubd81\ucd0c\ub2e8\ub3c5\uc8fc\ud0dd",
        "link": "https://www.jejuall.com/CProperty/detail?num=6701598"
      },
      {
        "photo": "images/listings/house/house-oil-6696987.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\ub9bc\uc74d \uba85\uc6d4\ub9ac \u00b7 *\ud55c\ub9bc\uc62c\ub9ac\ubaa8\ub378\ub9c1\ub2e8\ub3c5\uc8fc\ud0dd*\ud55c\ub9bc\ubbfc\ubc15\uc9d1\uc6b4\uc601*\uba85\uc6d4\uad50\ucc28\ub85c\uc778\uadfc",
        "link": "https://www.jejuall.com/CProperty/detail?num=6696987"
      },
      {
        "photo": "images/listings/house/house-oil-6102922.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc870\ucc9c\uc74d \uc640\uc0b0\ub9ac \u00b7 \uc870\ucc9c\uc74d\uc640\uc0b0\ub9ac\ub2e8\ub3c5\uc8fc\ud0dd/\uc81c\uc8fc\ub3c4\uc804\uc6d0\uc8fc\ud0dd/\uba3c\ubc14\ub2e4\uc870\ub9dd/\uc81c\uc8fc\uc2dc\uc804\uc6d0\uc8fc\ud0dd",
        "link": "https://www.jejuall.com/CProperty/detail?num=6102922"
      },
      {
        "photo": "images/listings/house/house-oil-6684532.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ud55c\ub9bc\uc74d \ud611\uc7ac\ub9ac \u00b7 \ud55c\ub9bc\ud55c\uc218\ud480\ud0c0\uc6b4\ud558\uc6b0\uc2a4/\ud611\uc7ac\ud480\uc635\uc158\ub144\uc138/\uc81c\uc8fc\ub2e8\ub3c5\uc8fc\ud0dd\ub144\uc138/\ud0c0\uc6b4\ud558\uc6b0\uc2a4\ub144\uc138/\ub2e8\uae30\uac00\ub2a5",
        "link": "https://www.jejuall.com/CProperty/detail?num=6684532"
      },
      {
        "photo": "images/listings/house/house-oil-6684528.jpg",
        "desc": "\uc11c\uadc0\ud3ec\uc2dc \uc11c\ud64d\ub3d9 \u00b7 \uc11c\uadc0\uc11c\ucd08\ub4f1\uc778\uadfc/\uc11c\uadc0\ud3ec\ub2e8\ub3c5\uc8fc\ud0dd/\uc11c\uadc0\ud3ec2\uce35\ub2e8\ub3c5/\uc11c\uadc0\ud3ec\uc2dc\uccad\uc778\uadfc",
        "link": "https://www.jejuall.com/CProperty/detail?num=6684528"
      }
    ]
  },
  "featured-sanga": {
    "title": "\uc0c8\ucd9c\ubc1c \ub4e0\ub4e0\ud55c \uc0c1\uac00",
    "items": [
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\uc81c\uc8fc\uc2dc \ub178\ud615\ub3d9 \u00b7 \ub178\ud615\uc774\ud3b8\ud55c\uc138\uc0c1\uc544\ud30c\ud2b8\uc778\uadfc/\ubbf8\ub9ac\ub0b4\ub9c8\uc744\uc544\ud30c\ud2b8\uc778\uadfc/\uae54\ub054\ud55c1\uce35\uc0c1\uac00\uc784\ub300/\ubd84\ud560\uac00\ub2a5",
        "link": "https://www.jejuall.com/CProperty/detail?num=6703224"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6701534.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc774\ub3c4\uc774\ub3d9 \u00b7 \uc81c\uc8fc\uc2dc\uccad\uc0c1\uac00\uc784\ub300/\uc774\ub3c4\uc774\ub3d9\uc0c1\uac00\uc784\ub300/",
        "link": "https://www.jejuall.com/CProperty/detail?num=6701534"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6697007.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc6a9\ub2f4\uc0bc\ub3d9 \u00b7 \uc6a9\ub2f4\ud574\uc548\ub3c4\ub85c\uc0c1\uac00/\uc0c1\uac00\uac74\ubb3c\uc784\ub300/\ud574\uc548\ub3c4\ub85c/\uc81c\uc8fc\uacf5\ud56d\uc778\uadfc/\uc18c\ud488\uc0f5/\uc1fc\ub8f8",
        "link": "https://www.jejuall.com/CProperty/detail?num=6697007"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6695116.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \ub3c4\ub450\uc774\ub3d9 \u00b7 \ub3c4\ub450\ud574\uc548\ub3c4\ub85c\uc0c1\uac00\uc784\ub300/\uc81c\uc8fc\uc624\uc158\ubdf0\uc0c1\uac00\uc784\ub300/\ubbf8\uc6a9\uc2e4/\uc6e8\ub529\uc0f5/\uc2a4\ud29c\ub514\uc624",
        "link": "https://www.jejuall.com/CProperty/detail?num=6695116"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6695115.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc870\ucc9c\uc74d \uc2e0\ucd0c\ub9ac \u00b7 \uc870\ucc9c\ucd08\uc778\uadfc/\uc2e0\ubd81\ub85c\uc811\uc0c1\uac00\uc784\ub300/\uc870\ucc9c\uc0c1\uac00\uc784\ub300/\uc2e0\ucd0c\uc0c1\uac00\uc784\ub300",
        "link": "https://www.jejuall.com/CProperty/detail?num=6695115"
      },
      {
        "photo": "images/listings/sanga/sanga-oil-6691363.jpg",
        "desc": "\uc81c\uc8fc\uc2dc \uc5f0\ub3d9 \u00b7 \uc5f0\ub3d9\uc720\ud765\uc8fc\uc810/\uc81c\uc6d0/\uc5f0\ub3d9\uc0c1\uac00\uc784\ub300/\ub178\ud615\ub3d9\uc0c1\uac00\uc784\ub300",
        "link": "https://www.jejuall.com/CProperty/detail?num=6691363"
      }
    ]
  },
  "hero-apt": {
    "title": "\uc778\uae30\uc788\ub294 \uc81c\uc8fc\ub3c4 \uc544\ud30c\ud2b8",
    "items": [
      {
        "photo": "images/listings/apartment/apt-kcr-89850320.jpg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \ub178\ud615\ubca8\ub77c\uc2dc\ud2f0 1\ub3d9 \ub178\ud615\ubca8\ub77c\uc2dc\ud2f0/\uc4f0\ub9ac\ub8f8/\uace0\uce35/\ub178\ud615\uc2e0\ucd95\uc544\ud30c\ud2b8\ub9e4\ub9e4/\ub178\ud615\ub3d9\uc544\ud30c\ud2b8 115/84",
        "link": "https://land.jejukcr.com/offer/89850320"
      },
      {
        "photo": "images/listings/apartment/apt-kcr-89850223.jpg",
        "desc": "\uc678\ub3c4\uc77c\ub3d9 \u00b7 \ucc28\ubc0d1\ucc28 1\ub3d9 \uc678\ub3c4\uc77c\ub3d9\ucc28\ubc0d1\ucc28\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\uc678\ub3c4\uc544\ud30c\ud2b8\ub9e4\ub9e4/ 98/84",
        "link": "https://land.jejukcr.com/offer/89850223"
      },
      {
        "photo": "images/listings/apartment/apt-kcr-89850165.jpg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \ub178\ud615\uc911\ud765\uc5d0\uc2a4\ud074\ub798\uc2a4(\ubbf8\ub9ac\ub0b4\ub9c8\uc744) 107\ub3d9 \ub178\ud615\uc911\ud765\uc5d0\uc2a4-\ud074\ub798\uc2a4\uc544\ud30c\ud2b8/\uc911\ud765\uc5d0\uc2a4\ud074\ub798\uc2a4\ubbf8\ub9ac\ub0b4\ub9c8\uc744/\uc62c\ub9ac\ubaa8\ub378\ub9c1 173/149",
        "link": "https://land.jejukcr.com/offer/89850165"
      },
      {
        "photo": "images/listings/apartment/apt-kcr-89850130.jpg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \ub178\ud615\uc911\ud765\uc5d0\uc2a4\ud074\ub798\uc2a4(\ubbf8\ub9ac\ub0b4\ub9c8\uc744) 107\ub3d9 \ub178\ud615\uc911\ud765\uc5d0\uc2a4-\ud074\ub798\uc2a4\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\ud0d1\uce35/\uc62c\ub9ac\ubaa8\ub378\ub9c1/\ubbf8\ub9ac\ub0b4\ub9c8\uc744/\uc911\ud765\uc5d0\uc2a4 173/149",
        "link": "https://land.jejukcr.com/offer/89850130"
      },
      {
        "photo": "images/listings/apartment/apt-kcr-89850115.jpg",
        "desc": "\uc6a9\ub2f4\uc0bc\ub3d9 \u00b7 \uc6a9\ub450\uc554\ud604\ub3001\ucc28 104\ub3d9 \ucd94\ucc9c/\uc6a9\ub450\uc554\ud604\ub3001\ucc28\uc544\ud30c\ud2b8 \ub9e4\ub9e4/\ub9ac\ubaa8\ub378\ub9c1\uc138\ub300/\ubc294\uac1c 161/134",
        "link": "https://land.jejukcr.com/offer/89850115"
      },
      {
        "photo": "images/listings/apartment/apt-kcr-89850324.jpg",
        "desc": "\uc774\ub3c4\uc774\ub3d9 \u00b7 \uc131\uc6d0 1\ub3d9 \uc774\ub3c4\uc131\uc6d0\uc544\ud30c\ud2b8/\uc774\ub3c4\uc8fc\uacf5\uc778\uadfc/\uc774\ub3c4\uc774\ub3d9\uc544\ud30c\ud2b8/\ub9ac\ubaa8\ub378\ub9c1/\ub0a8\uad11\ucd08/\uc81c\uc8fc\uc77c\uc911 93/84",
        "link": "https://land.jejukcr.com/offer/89850324"
      }
    ]
  },
  "hero-sanga": {
    "title": "\uc0ac\uc5c5\uc798\ub418\ub294 \uc0c1\uac00 \uc18c\uac1c",
    "items": [
      {
        "photo": "images/listings/sanga/sanga-kcr-89803961.jpg",
        "desc": "\uc678\ub3c4\uc77c\ub3d9 \u00b7 \uc77c\ubc18\uc0c1\uac00 (\ucc3d\uace0) \uc678\ub3c4\uc77c\ub3d9\ucc3d\uace0\uc784\ub300/\uc81c\uc8fc\uc2dc\ucc3d\uace0\uc784\ub300 125/125",
        "link": "https://land.jejukcr.com/offer/89803961"
      },
      {
        "photo": "images/listings/sanga/sanga-kcr-89803918.jpg",
        "desc": "\ub3c4\ub450\uc774\ub3d9 \u00b7 \uc77c\ubc18\uc0c1\uac00 (\ubbf8\uc6a9\uc2e4/\ud654\uc7a5\ud488) \ub3c4\ub450\ud574\uc548\ub3c4\ub85c\uc0c1\uac00\uc784\ub300/\uc81c\uc8fc\uc624\uc158\ubdf0\uc0c1\uac00\uc784\ub300/\ubbf8\uc6a9\uc2e4/\uc6e8\ub529\uc0f5/\uc2a4\ud29c\ub514\uc624 169/169",
        "link": "https://land.jejukcr.com/offer/89803918"
      },
      {
        "photo": "images/listings/sanga/sanga-kcr-89803718.jpg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \uc77c\ubc18\uc0c1\uac00 (\ub2e4\uc6a9\ub3c4/\ube48\uc810\ud3ec) \ucd94\ucc9c/\ub178\ud615\ub3d9\uc0c1\uac00\ub9e4\ub9e4/\ub178\ud615\uc624\uac70\ub9ac\uc778\uadfc/\uc8fc\ucc28\uc7a5\uc644\ube44/ 177/177",
        "link": "https://land.jejukcr.com/offer/89803718"
      },
      {
        "photo": "images/listings/sanga/sanga-kcr-89803587.jpg",
        "desc": "\uc678\ub3c4\uc77c\ub3d9 \u00b7 \uc77c\ubc18\uc0c1\uac00 (\ub2e4\uc6a9\ub3c4/\ube48\uc810\ud3ec) \uc678\ub3c4\uc0c1\uac00\uc784\ub300/\uc678\ub3c4\uc0ac\ubb34\uc2e4\uc784\ub300/\uc678\ub3c4\ud559\uc6d0\ubcd1\uc6d0\uc784\ub300\uc6b0\ub300\ud61c\ud0dd\uc788\uc74c/\ud3b8\ub9ac\ud55c\uc804\uc6a9\uc8fc\ucc28/ 171/171",
        "link": "https://land.jejukcr.com/offer/89803587"
      },
      {
        "photo": "images/listings/sanga/sanga-kcr-89850747.jpg",
        "desc": "\uc5f0\ub3d9 \u00b7 \uc77c\ubc18\uc0c1\uac00 (\uc74c\uc2dd\uc810/\uc2dd\ub2f9) \uc720\uc790\uc0ac\uc6b0\ub098\uc778\uadfc/\uc2e0\ucd95\uc0c1\uac00\uc784\ub300/\ub9c8\ud2b8\uc785\uc810\ud655\uc815/\uc74c\uc2dd\uc810/\uc0ac\ubb34\uc2e4/\ubbf8\uc6a9\uc2e4 167/157",
        "link": "https://land.jejukcr.com/offer/89850747"
      },
      {
        "photo": "images/listings/sanga/sanga-kcr-89804081.jpg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \uc77c\ubc18\uc0c1\uac00 (\ubbf8\uc6a9\uc2e4/\ud654\uc7a5\ud488) \ub178\ud615\uc624\uac70\ub9ac\uc778\uadfc/\uae54\ub054\ud55c\uc2dc\uc124\ubbf8\uc6a9\uc2e4/\ub300\ud615\uc0c1\uac00/ 231/231",
        "link": "https://land.jejukcr.com/offer/89804081"
      }
    ]
  },
  "hero-house": {
    "title": "\ub9c8\ub2f9\uc788\ub294 \uc0b6 \ub2e8\ub3c5\uc8fc\ud0dd",
    "items": [
      {
        "photo": "images/listings/house/house-kcr-89585630.jpg",
        "desc": "\ud55c\ub9bc\uc74d \ud611\uc7ac\ub9ac \u00b7 \ub2e8\ub3c5 \ud55c\ub9bc\ud55c\uc218\ud480\ud0c0\uc6b4\ud558\uc6b0\uc2a4/\ud611\uc7ac\ud480\uc635\uc158\ub144\uc138/\uc81c\uc8fc\ub2e8\ub3c5\uc8fc\ud0dd\ub144\uc138/\ud0c0\uc6b4\ud558\uc6b0\uc2a4\ub144\uc138 359",
        "link": "https://land.jejukcr.com/offer/89585630"
      },
      {
        "photo": "images/listings/house/house-kcr-89585314.jpg",
        "desc": "\uc0bc\ub3c4\uc774\ub3d9 \u00b7 \ub2e8\ub3c5 \uae09\ub9e4/\uc0bc\ub3c4\uc774\ub3d9\ub2e8\ub3c5\uc8fc\ud0dd\ub9e4\ub9e4/\uc911\uc559\uc5ec\uc911\uc778\uadfc/\ub9c8\ub2f9\uc788\ub294\ub2e8\ub3c5\uc8fc\ud0dd\ub9e4\ub9e4 149",
        "link": "https://land.jejukcr.com/offer/89585314"
      },
      {
        "photo": "images/listings/house/house-kcr-89519822.jpg",
        "desc": "\uc870\ucc9c\uc74d \uc2e0\ucd0c\ub9ac \u00b7 \ub2e8\ub3c5 \uc2e0\ucd0c\ucd08\uc778\uadfc/\ub2e8\ub3c5\uc8fc\ud0dd2\ub3d9/\ub18d\uc9c0\ud3ec\ud568/\uc81c\uc8fc\ub3c4\ub2e8\ub3c5\uc8fc\ud0dd/\uc804\uc6d0\uc8fc\ud0dd 1,051/132",
        "link": "https://land.jejukcr.com/offer/89519822"
      },
      {
        "photo": "images/listings/house/house-kcr-89358582.jpg",
        "desc": "\uc560\uc6d4\uc74d \uc720\uc218\uc554\ub9ac \u00b7 \ub2e8\ub3c5 \uc560\uc6d4\uc81c\ub2c8\uc2a4\uce74\uc6b4\ud2f0/\uc560\uc6d4\ud0c0\uc6b4\ud558\uc6b0\uc2a4/\uc720\uc218\uc554\ub9ac\ub2e8\ub3c5\uc8fc\ud0dd/\ud1a0\uc9c0\uac1c\ubcc4\ub4f1\uae30 313/67",
        "link": "https://land.jejukcr.com/offer/89358582"
      },
      {
        "photo": "images/listings/house/house-kcr-89803293.jpg",
        "desc": "\ud55c\ub9bc\uc74d \uba85\uc6d4\ub9ac \u00b7 \ub2e8\ub3c5 \ud55c\ub9bc\uc62c\ub9ac\ubaa8\ub378\ub9c1\ub2e8\ub3c5\uc8fc\ud0dd/\ud55c\ub9bc\ubbfc\ubc15\uc9d1\uc6b4\uc601/\uba85\uc6d4\uad50\ucc28\ub85c\uc778\uadfc 238/92",
        "link": "https://land.jejukcr.com/offer/89803293"
      },
      {
        "photo": "images/listings/house/house-kcr-89723413.jpg",
        "desc": "\uc870\ucc9c\uc74d \ubd81\ucd0c\ub9ac \u00b7 \ub2e8\ub3c5 \uc870\ucc9c\uc74d\ubd81\ucd0c\uc601\uc624\uc624\uc158\ube4c\ub9ac\uc9c02\ucc28\ub144\uc138/\uc870\ucc9c\ud0c0\uc6b4\ud558\uc6b0\uc2a4\ub144\uc138/\ubd81\ucd0c\ub2e8\ub3c5\uc8fc\ud0dd 215",
        "link": "https://land.jejukcr.com/offer/89723413"
      }
    ]
  },
  "hero-villa": {
    "title": "\uba4b\uacfc \uc2e4\uc18d \ud504\ub9ac\ubbf8\uc5c4 \ube4c\ub77c",
    "items": [
      {
        "photo": "images/listings/villa/villa-kcr-89891473.jpg",
        "desc": "\uc624\ub77c\uc0bc\ub3d9 \u00b7 \ub2e4\uc138\ub300 - \uc9c4\uc544\ud0c0\uc6b42\ucc28 \uac00\ub3d9 \uc624\ub77c\uc0bc\ub3d9\uacf5\ub3d9\uc8fc\ud0dd/\uc624\ub77c\ucd08/\uc624\ub77c\ub3d9\uc4f0\ub9ac\ub8f8\ube4c\ub77c/\uc9c4\uc544\ud0c0\uc6b42\ucc28\ub9e4\ub9e4/ 82/71",
        "link": "https://land.jejukcr.com/offer/89891473"
      },
      {
        "photo": "images/listings/villa/villa-kcr-89872532.jpg",
        "desc": "\uc560\uc6d4\uc74d \ud558\uadc02\ub9ac \u00b7 \ub2e4\uc138\ub300 - \ub9c8\ud06c\ud790\uc560\uc6d46\ucc28 102\ub3d9 \ub9c8\ud06c\ud790\uc560\uc6d46\ucc28/\ud558\uadc0\uc2e0\ucd95/\ud558\uadc0\ucd08\uadc0\uc77c\uc911/\uc804\uc138\ub300\ud0dc\uc591\uad11\uc2dc\uc124 108/84",
        "link": "https://land.jejukcr.com/offer/89872532"
      },
      {
        "photo": "images/listings/villa/villa-kcr-89803369.jpg",
        "desc": "\uc624\ub4f1\ub3d9 \u00b7 \ub2e4\uc138\ub300 - \uc624\ub4f1\ud734\uc5482\ucc28 101\ub3d9 \uc624\ub4f1\ud734\uc5482\ucc28\uc804\uc138/\uc544\ub77c\ucd08\ud559\uad70/\uc81c\uc8fc\uc2dc\uc4f0\ub9ac\ub8f8\uc804\uc138/\uc81c\uc8fc\ub3c4\ube4c\ub77c\uc804\uc138 82/72",
        "link": "https://land.jejukcr.com/offer/89803369"
      },
      {
        "photo": "images/listings/villa/villa-kcr-89803237.jpg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \uc5f0\ub9bd - \ub178\ud615\ud3a0\ub9ac\uccb4 102\ub3d9 \ub178\ud615\ud3a0\ub9ac\uccb4/\ub178\ud615\ub3d9\uc4f0\ub9ac\ub8f8\ube4c\ub77c/\ubc31\ub85d\ucd08 84/58",
        "link": "https://land.jejukcr.com/offer/89803237"
      },
      {
        "photo": "images/listings/villa/villa-kcr-89700640.jpg",
        "desc": "\uc0bc\ub3c4\uc77c\ub3d9 \u00b7 \ub2e4\uc138\ub300 - \uc11c\uc544\ube4c\ub77c 1\ub3d9 \uc911\uc559\ucd08\ub4f1\uc778\uadfc/\uc0bc\ub3c4\uc774\ub3d9\uc11c\uc544\ube4c\ub77c/\uc0bc\ub3c4\uc774\ub3d9\ubcf5\uce35\ud615\ud22c\ub8f8\ub9e4\ub9e4/ 82/58",
        "link": "https://land.jejukcr.com/offer/89700640"
      },
      {
        "photo": "images/listings/villa/villa-kcr-89661767.jpg",
        "desc": "\uc624\ub4f1\ub3d9 \u00b7 \ub2e4\uc138\ub300 - \uc624\ub4f1\ud734\uc5482\ucc28 101\ub3d9 \uc624\ub4f1\ud734\uc5482\ucc28/\uc544\ub77c\ucd08\ud559\uad70/\uc81c\uc8fc\uc2dc\uc4f0\ub9ac\ub8f8\ub9e4\ub9e4/\uc81c\uc8fc\ube4c\ub77c\ub9e4\ub9e4 82/72",
        "link": "https://land.jejukcr.com/offer/89661767"
      }
    ]
  },
  "hero-presale": {
    "title": "\ud22c\uc790\uc790\uac00 \uba3c\uc800 \uc544\ub294 \uc2e0\ucd95 \ubd84\uc591",
    "emptyMessage": "\ud604\uc7ac \ub4f1\ub85d\ub41c \ubd84\uc591\uad8c \ub9e4\ubb3c\uc774 \uc5c6\uc2b5\ub2c8\ub2e4.",
    "items": []
  },
  "hero-land": {
    "title": "\ub9c8\uc74c\uc5d0 \uc3d9 \uc81c\uc8fc\ud1a0\uc9c0",
    "items": [
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\uc560\uc6d4\uc74d \uad11\ub839\ub9ac \u00b7 \uc7a1\uc885\uc9c0 \ud3c9\ud654\ub85c\uc778\uadfc/\uad11\ub839\ub9ac\uc7a1\uc885\uc9c0/\uc560\uc6d4\ud1a0\uc9c0\ub9e4\ub9e4/\uc560\uc6d4\uc57c\uc801\uc7a5/\uacc4\ud68d\uad00\ub9ac\uc9c0\uc5ed 3,967",
        "link": "https://land.jejukcr.com/offer/89408840"
      },
      {
        "photo": "images/listings/land/land-kcr-89747618.jpg",
        "desc": "\ud55c\ub9bc\uc74d \ub3d9\uba85\ub9ac \u00b7 \uc804 \ud55c\ub9bc\ub3d9\uba85\ud1a0\uc9c0\ub9e4\ub9e4/\uc11c\ubd80\uc18c\ubc29\uc11c\uc778\uadfc 1,802",
        "link": "https://land.jejukcr.com/offer/89747618"
      },
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\ub178\ud615\ub3d9 \u00b7 \ub300 \ub178\ud615\ub3d9\ud1a0\uc9c0\ub9e4\ub9e4/\ub178\ud615\ub3d9\ub300\uc9c0\ub9e4\ub9e4/\ub300\ub3c4\ub85c\uc811/\uc0c1\uac00\uac74\ubb3c\ud1a0\uc9c0\ub9e4\ub9e4 296",
        "link": "https://land.jejukcr.com/offer/89747604"
      },
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\ud55c\uacbd\uba74 \ub099\ucc9c\ub9ac \u00b7 \uc804 \ub300\uc9c0\ud3ec\ud568\ud55c \ub18d\uc9c0\ub9e4\ub9e4/\ud55c\uacbd\uba74\ud1a0\uc9c0\ub9e4\ub9e4/\ub099\ucc9c\ub9ac/ 6,003",
        "link": "https://land.jejukcr.com/offer/89747590"
      },
      {
        "photo": "images/listings/photo-unavailable.svg",
        "desc": "\uc624\ub77c\uc774\ub3d9 \u00b7 \uacfc\uc218\uc6d0 \uc624\ub77c\uc774\ub3d9\ud1a0\uc9c0\ub9e4\ub9e4/\uacf5\ub3d9\uc8fc\ud0dd\uc9c0\uc778\uadfc 972",
        "link": "https://land.jejukcr.com/offer/89446638"
      },
      {
        "photo": "images/listings/land/land-kcr-89416872.jpg",
        "desc": "\ud574\uc548\ub3d9 \u00b7 \uacfc\uc218\uc6d0 \ud574\uc548\ub3d9\uacfc\uc218\uc6d0\ub9e4\ub9e4/\ud574\uc548\ub3d9\ub2e8\ub3c5\uc8fc\ud0dd\uc9c0\ucd94\ucc9c/\ud574\uc548\ucd08\ucabd 992",
        "link": "https://land.jejukcr.com/offer/89416872"
      }
    ]
  }
};

  // 매물유형별 사진 저장 폴더 — 시트엔 파일명만 적으면 이 폴더에서 자동으로 찾음
  var CATEGORY_LABEL_TO_FOLDER = {
    "아파트": "apartment",
    "분양": "presale",
    "주택": "house",
    "빌라": "villa",
    "원룸·투룸": "oneroom",
    "원룸투룸": "oneroom",
    "상가": "sanga",
    "토지": "land",
    "창고": "warehouse"
  };

  function parseCsv(text) {
    var rows = [];
    var row = [];
    var field = "";
    var inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (inQuotes) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else { inQuotes = false; }
        } else {
          field += c;
        }
      } else if (c === '"') {
        inQuotes = true;
      } else if (c === ",") {
        row.push(field);
        field = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field);
        field = "";
        if (row.length > 1 || row[0] !== "") rows.push(row);
        row = [];
      } else {
        field += c;
      }
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }
    return rows;
  }

  function syncLiveListings() {
    if (typeof SHEET_CSV_URL === "undefined" || !SHEET_CSV_URL) return;
    fetch(SHEET_CSV_URL)
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var rows = parseCsv(text);
        if (rows.length < 2) return;
        var header = rows[0].map(function (h) { return h.trim(); });
        function findCol(needles, exclude) {
          for (var i = 0; i < header.length; i++) {
            if (exclude && exclude.indexOf(i) > -1) continue;
            var h = header[i].replace(/\s+/g, "");
            for (var j = 0; j < needles.length; j++) {
              if (h.indexOf(needles[j]) > -1) return i;
            }
          }
          return -1;
        }
        var idxType = findCol(["매물유형"]);
        var idxDesc = findCol(["한줄특징", "특징"]);
        // "사진"이 들어간 칸을 먼저 확정한 뒤, 그 칸은 제외하고 오일장/교차로 링크 칸을 찾음
        // (사진 칸 이름이 "사진 링크"이어도 "링크"라는 단어 때문에 서로 헷갈리지 않도록)
        var idxPhoto = findCol(["사진링크", "사진URL", "사진주소", "드라이브", "사진파일명", "사진"]);
        var idxLink = findCol(["오일장", "교차로", "상세페이지", "링크"], idxPhoto > -1 ? [idxPhoto] : null);
        var idxLocation = findCol(["노출위치", "노출"]);
        if (idxType === -1 || idxDesc === -1) return;

        var grouped = {};
        for (var r = 1; r < rows.length; r++) {
          var cols = rows[r];
          if (!cols || !cols.length) continue;
          var typeLabel = (cols[idxType] || "").trim();
          var locationMap = TYPE_LOCATION_TO_KEY[typeLabel];
          var desc = (cols[idxDesc] || "").trim();
          if (!locationMap || !desc) continue;
          var photoRaw = idxPhoto > -1 ? (cols[idxPhoto] || "").trim() : "";
          var folder = CATEGORY_LABEL_TO_FOLDER[typeLabel];
          var link = idxLink > -1 ? (cols[idxLink] || "").trim() : "";
          var locationRaw = idxLocation > -1 ? (cols[idxLocation] || "") : "";
          // 체크박스 항목은 "전문분야, 대표매물" 처럼 쉼표로 여러 개 들어옴
          var locations = locationRaw.split(",").map(function (s) { return s.trim(); }).filter(Boolean);

          locations.forEach(function (loc) {
            var key = locationMap[loc];
            if (!key || !LISTING_DATA[key]) return;
            if (!grouped[key]) grouped[key] = [];
            grouped[key].push({
              photo: LISTING_DATA[key].items[0].photo, // 링크/파일이 없거나 못 찾을 때 쓸 기본 사진
              photoRaw: photoRaw,
              photoFolder: folder,
              desc: desc,
              link: link || OILJANG_LINK
            });
          });
        }
        Object.keys(grouped).forEach(function (key) {
          if (LISTING_DATA[key] && grouped[key].length) {
            LISTING_DATA[key].items = grouped[key];
          }
        });
      })
      .catch(function () {
        // 네트워크/시트 오류 시 기존 예시 데이터를 그대로 유지
      });
  }
  syncLiveListings();

  var modal = document.getElementById("listingModal");
  if (modal) {
    var modalTitle = document.getElementById("listingModalTitle");
    var modalGrid = document.getElementById("listingModalGrid");
    var modalPagination = document.getElementById("listingModalPagination");
    var lastFocusedEl = null;
    var currentItems = [];
    var currentPage = 0;
    var currentEmptyMessage = "현재 등록된 매물이 없습니다.";

    function linkSiteLabel(url) {
      if (url.indexOf("jejukcr.com") > -1) return "제주교차로에서 보기";
      if (url.indexOf("jejuall.com") > -1) return "오일장에서 보기";
      return "매물 보기";
    }

    // 시트에 파일명 적을 때 확장자를 빠뜨려도(예: "apt1") 자동으로 .jpg/.jpeg/.png/.webp를 순서대로 시도해서 찾아줌
    // (구버전 "로컬 폴더" 방식 — 링크 방식으로 전환한 뒤에도 하위 호환용으로 남겨둠)
    var PHOTO_EXTS = [".jpg", ".jpeg", ".png", ".webp"];
    function resolveLocalPhoto(path, thumbEl) {
      if (/\.(jpe?g|png|webp)$/i.test(path)) {
        thumbEl.style.backgroundImage = "url('" + path + "')";
        return;
      }
      var i = 0;
      function tryNext() {
        if (i >= PHOTO_EXTS.length) return; // 못 찾으면 빈 상태로 둠 (사이트는 안 깨짐)
        var candidate = path + PHOTO_EXTS[i++];
        var img = new Image();
        img.onload = function () { thumbEl.style.backgroundImage = "url('" + candidate + "')"; };
        img.onerror = tryNext;
        img.src = candidate;
      }
      tryNext();
    }

    // 구글 드라이브 공유 링크 → 이미지로 바로 쓸 수 있는 직링크로 자동 변환
    function toDirectImageUrl(url) {
      var m = url.match(/drive\.google\.com\/file\/d\/([^/]+)/) || url.match(/[?&]id=([^&]+)/);
      if (m) return "https://lh3.googleusercontent.com/d/" + m[1] + "=w1000";
      return url; // 이미 직링크(imgur, 블로그 이미지 등)면 그대로 사용
    }

    // 시트의 "사진 링크" 값 하나를 실제 화면에 적용 — URL이면 링크로, 아니면(구버전) 로컬 파일명으로 처리
    function resolvePhoto(raw, folder, thumbEl, fallbackPhoto) {
      var val = (raw || "").trim();
      if (!val) {
        thumbEl.style.backgroundImage = "url('" + fallbackPhoto + "')";
        return;
      }
      if (/^https?:\/\//i.test(val)) {
        thumbEl.style.backgroundImage = "url('" + toDirectImageUrl(val) + "')";
        return;
      }
      resolveLocalPhoto("images/listings/" + folder + "/" + val, thumbEl);
    }

    function renderPage(page) {
      currentPage = page;
      modalGrid.innerHTML = "";
      var start = page * PAGE_SIZE;
      var pageItems = currentItems.slice(start, start + PAGE_SIZE);
      if (!pageItems.length) {
        var emptyMessage = document.createElement("p");
        emptyMessage.className = "listing-modal-empty";
        emptyMessage.setAttribute("role", "status");
        emptyMessage.textContent = currentEmptyMessage;
        modalGrid.appendChild(emptyMessage);
      }
      pageItems.forEach(function (item) {
        var el = document.createElement("a");
        el.className = "listing-modal-item";
        var href = item.link || OILJANG_LINK;
        el.href = href;
        el.target = "_blank";
        el.rel = "noopener";
        el.innerHTML =
          '<div class="thumb"></div>' +
          '<div class="info"><div class="desc">' + item.desc + '</div><div class="arrow">' + linkSiteLabel(href) + ' →</div></div>';
        resolvePhoto(item.photoRaw, item.photoFolder, el.querySelector(".thumb"), item.photo);
        modalGrid.appendChild(el);
      });

      modalPagination.innerHTML = "";
      var pageCount = Math.ceil(currentItems.length / PAGE_SIZE);
      if (pageCount > 1) {
        for (var i = 0; i < pageCount; i++) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "listing-modal-page-btn" + (i === page ? " active" : "");
          btn.textContent = String(i + 1);
          btn.addEventListener("click", (function (idx) {
            return function () { renderPage(idx); };
          })(i));
          modalPagination.appendChild(btn);
        }
      }
    }

    function openModal(categoryKey) {
      var data = LISTING_DATA[categoryKey];
      if (!data) return;
      lastFocusedEl = document.activeElement;
      modalTitle.textContent = data.title;
      currentItems = data.items || [];
      currentEmptyMessage = data.emptyMessage || "현재 등록된 매물이 없습니다.";
      renderPage(0);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      var closeBtn = modal.querySelector(".listing-modal-close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastFocusedEl) lastFocusedEl.focus();
    }

    document.querySelectorAll("[data-listing-category]").forEach(function (el) {
      el.addEventListener("click", function () {
        openModal(el.getAttribute("data-listing-category"));
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(el.getAttribute("data-listing-category"));
        }
      });
    });

    modal.querySelectorAll("[data-modal-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });

    // ===== Site search: local category match + external fallback =====
    // num=165834 은 아승공인중개사 제주오일장 프로필 ID — 이 값으로 검색 범위를 대표님 매물로만 한정함
    var OILJANG_SEARCH_URL = "https://www.jejuall.com/CProperty/myHome?num=165834&gubun=1&dong_chk=NO&dong=NO&keyword=";
    var searchForm = document.getElementById("siteSearchForm");
    var searchInput = document.getElementById("siteSearchInput");
    var searchResults = document.getElementById("siteSearchResults");

    function externalSearchUrl(query) {
      return OILJANG_SEARCH_URL + encodeURIComponent(query);
    }

    function renderSearchResults(query) {
      var q = query.trim();
      searchResults.innerHTML = "";
      if (!q) {
        searchResults.hidden = true;
        return;
      }
      var matches = Object.keys(LISTING_DATA).filter(function (key) {
        return LISTING_DATA[key].title.indexOf(q) !== -1;
      });

      matches.slice(0, 5).forEach(function (key) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "discover-search-item";
        btn.innerHTML = LISTING_DATA[key].title + '<span class="hint">예시 보기</span>';
        btn.addEventListener("click", function () {
          openModal(key);
          searchResults.hidden = true;
          searchInput.value = "";
        });
        searchResults.appendChild(btn);
      });

      var extBtn = document.createElement("button");
      extBtn.type = "button";
      extBtn.className = "discover-search-item is-external";
      extBtn.innerHTML = '제주오일장에서 "' + q + '" 검색<span class="hint">전체 매물 ↗</span>';
      extBtn.addEventListener("click", function () {
        window.open(externalSearchUrl(q), "_blank", "noopener");
        searchResults.hidden = true;
      });
      searchResults.appendChild(extBtn);

      searchResults.hidden = false;
    }

    if (searchForm && searchInput && searchResults) {
      searchInput.addEventListener("input", function () {
        renderSearchResults(searchInput.value);
      });
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var q = searchInput.value.trim();
        if (!q) return;
        window.open(externalSearchUrl(q), "_blank", "noopener");
        searchResults.hidden = true;
      });
      document.addEventListener("click", function (e) {
        if (!searchForm.parentElement.contains(e.target)) {
          searchResults.hidden = true;
        }
      });
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Escape") searchResults.hidden = true;
      });
    }
  }

  // ===== Phone consult: dial on mobile, popup on desktop =====
  function isMobileDevice() {
    return /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);
  }

  var phoneModal = document.getElementById("phoneModal");
  var phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  if (phoneModal && phoneLinks.length) {
    var phoneLastFocused = null;

    function openPhoneModal() {
      phoneLastFocused = document.activeElement;
      phoneModal.classList.add("open");
      phoneModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      var closeBtn = phoneModal.querySelector(".listing-modal-close");
      if (closeBtn) closeBtn.focus();
    }
    function closePhoneModal() {
      phoneModal.classList.remove("open");
      phoneModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (phoneLastFocused) phoneLastFocused.focus();
    }

    phoneLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (!isMobileDevice()) {
          e.preventDefault();
          openPhoneModal();
        }
        // 모바일: 기본 동작(전화 앱 연결)을 그대로 둠
      });
    });

    phoneModal.querySelectorAll("[data-phone-modal-close]").forEach(function (el) {
      el.addEventListener("click", closePhoneModal);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && phoneModal.classList.contains("open")) closePhoneModal();
    });

    var copyBtn = document.getElementById("phoneCopyBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var number = "010-9347-1345";
        var done = function () {
          copyBtn.classList.add("copied");
          copyBtn.lastChild.textContent = " 복사 완료!";
          setTimeout(function () {
            copyBtn.classList.remove("copied");
            copyBtn.lastChild.textContent = " 번호 복사하기";
          }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(number).then(done).catch(function () {});
        }
      });
    }
  }

  // ===== Scroll reveal =====
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
