const resources = {
    ko: {
      translation: {
        mealQuestion: "Q. 어떤 종류의 음식을 먹고 싶으신가요?",
        menu: {
          western: "양식",
          chinese: "중식",
          korean: "한식",
          japanese: "일식"
        },
        recommended: {
            western: "스파게티, 피자, 리조또",
            chinese: "짬뽕, 볶음밥, 탕수육",
            korean: "비빔밥, 김치찌개, 불고기",
            japanese: "초밥, 라멘, 돈까스"
        },
        text: "을/를 먹는 것을 추천합니다:)<br>맛있는 식사하세요!🥰",
        mainButton: "메인으로 돌아가기"
      }
    },
    en: {
      translation: {
        mealQuestion: "Which type of food would you like?",
        menu: {
          western: "Western",
          chinese: "Chinese",
          korean: "Korean",
          japanese: "Japanese"
        },
        recommended: {
            western: "Spaghetti, Pizza, Risotto",
            chinese: "Jjamppong, Fried Rice, Sweet and Sour Pork",
            korean: "Bibimbap, Kimchi Stew, Bulgogi",
            japanese: "Sushi, Ramen, Tonkatsu"
        },
        text: "We recommend you try it :)<br>Enjoy your meal! 🥰",
        mainButton: "Go to Main"
      }
    },
    ja: {
      translation: {
        mealQuestion: "どの種類の料理を食べたいですか？",
        menu: {
          western: "洋食",
          chinese: "中華",
          korean: "韓国料理",
          japanese: "和食"
        },
        recommended: {
            western: "スパゲッティ、ピザ、リゾット",
            chinese: "チャンポン、チャーハン、酢豚",
            korean: "ビビンバ、キムチチゲ、プルコギ",
            japanese: "寿司、ラーメン、トンカツ"
        },
        text: "食べることをおすすめします:)<br>美味しい食事をお楽しみください！🥰",
        mainButton: "メインに戻る"
      }
    },
    zh: {
      translation: {
        mealQuestion: "您想吃哪种类型的食物？",
        menu: {
          western: "西餐",
          chinese: "中餐",
          korean: "韩餐",
          japanese: "日餐"
        },
        recommended: {
            western: "意大利面、披萨、烩饭",
            chinese: "杂烩面、炒饭、糖醋排骨",
            korean: "拌饭、泡菜汤、烤肉",
            japanese: "寿司、拉面、炸猪排"
        },
        text: "我们推荐您尝试:)<br>祝您用餐愉快！🥰",
        mainButton: "返回主頁"
      }
    },
    "zh-TW": {
      translation: {
        mealQuestion: "您想吃哪種類型的食物？",
        menu: {
          western: "西餐",
          chinese: "中餐",
          korean: "韓餐",
          japanese: "日餐"
        },
        recommended: {
            western: "義大利麵、披薩、燉飯",
            chinese: "雜燴麵、炒飯、糖醋排骨",
            korean: "拌飯、泡菜湯、烤肉",
            japanese: "壽司、拉麵、炸豬排"
        },
        text: "我們推薦您嘗試:)<br>祝您用餐愉快！🥰",
        mainButton: "返回主頁"
      }
    },
    "zh-HK": {
      translation: {
        mealQuestion: "您想食哪種類型的食物？",
        menu: {
          western: "西餐",
          chinese: "中餐",
          korean: "韓餐",
          japanese: "日餐"
        },
        recommended: {
            western: "意粉、薄餅、燴飯",
            chinese: "雜錦麵、炒飯、糖醋肉",
            korean: "拌飯、泡菜湯、烤肉",
            japanese: "壽司、拉麵、炸豬排"
        },
        text: "我哋推薦你試下:)<br>祝你用餐愉快！🥰",
        mainButton: "返回主頁"
      }
    },
    vi: {
      translation: {
        mealQuestion: "Bạn muốn ăn loại món nào?",
        menu: {
          western: "Món Tây",
          chinese: "Món Trung",
          korean: "Món Hàn",
          japanese: "Món Nhật"
        },
        recommended: {
            western: "Mì Ý, Pizza, Risotto",
            chinese: "Mì hải sản cay, Cơm chiên, Thịt heo xốt chua ngọt",
            korean: "Bibimbap, Canh kim chi, Bulgogi",
            japanese: "Sushi, Ramen, Tonkatsu"
        },
        text: "Chúng tôi khuyên bạn thử :)<br>Chúc bạn ngon miệng! 🥰",
        mainButton: "Quay về trang chính"
      }
    },
    th: {
      translation: {
        mealQuestion: "คุณอยากทานอาหารประเภทใด?",
        menu: {
          western: "อาหารตะวันตก",
          chinese: "อาหารจีน",
          korean: "อาหารเกาหลี",
          japanese: "อาหารญี่ปุ่น"
        },
        recommended: {
            western: "สปาเก็ตตี้, พิซซ่า, ริสotto",
            chinese: "จัมปง, ข้าวผัด, หมูเปรี้ยวหวาน",
            korean: "บิบิมบับ, ซุปกิมจิ, บูลโกกิ",
            japanese: "ซูชิ, ราเมน, หมูชุบแป้งทอด"
        },
        text: "เราแนะนำให้คุณลองทาน :)<br>ขอให้มื้ออาหารอร่อย! 🥰",
        mainButton: "กลับไปหน้าหลัก"
      }
    }
  };
  
  // i18next 초기화
  document.addEventListener('DOMContentLoaded', () => {
    i18next.init({
      lng: 'en',
      debug: true,
      resources
    }, function(err, t) {
      updateContent();
    });
  });
  
  
  // 페이지 전체 텍스트 갱신 함수
  function updateContent() {
    // 질문 텍스트
    document.getElementById("mealQuestion").innerText = i18next.t('mealQuestion');
  
    // 메뉴 항목 반복 처리
    document.querySelectorAll('.meal-option').forEach(option => {
        const key = option.dataset.key;
        if (key) option.innerText = i18next.t(`menu.${key}`);
    });
  
    // 메인 버튼 (만약 번역이 필요하면 resources에 mainButton 추가)
    document.getElementById("mainButton").innerText = i18next.t('mainButton');
  }
  
  
  // 버튼 클릭 시 언어 변경
  function changeLang(lang) {
    i18next.changeLanguage(lang, () => {
      document.getElementById("mealQuestion").innerText = i18next.t('mealQuestion');
      document.querySelectorAll('.meal-option').forEach(option => {
        const key = option.dataset.key;
        if(key) option.innerText = i18next.t(`menu.${key}`);
      });
      document.getElementById("mainButton").innerText = i18next.t('mainButton');
    });
  }
  
  
  