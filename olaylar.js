// O.E. Simulator 1.3.0 | Tanıtım demosundaki olaylar ve devamları
const sahneler = {
  "atm": {
    "title": "ATM sırasında",
    "body": "Yaşlı bir adam sana dönüyor. “Evladım, şu emekli maaşımı çekmeme yardım eder misin?”",
    "tile": 0,
    "choices": [
      {
        "label": "Yardım et, parasını ver",
        "main": {
          "text": "Parayı iki kere saydı. Üçüncüde senin eline bir bayram şekeri sıkıştırdı. “Üstü kalsın.”",
          "effects": {
            "v": 9,
            "o": -6,
            "r": 6,
            "m": 5
          },
          "follow": "atm_tea",
          "years": 2
        }
      },
      {
        "label": "Adamın parasını çal",
        "chance": 37,
        "main": {
          "text": "Parayı aldın. Uzaklaşırken arkanızdaki kadın sana seslendi. “Evladım, biz senin annenle gün arkadaşıyız.”",
          "effects": {
            "p": 5000,
            "o": 18,
            "v": -17,
            "s": 12,
            "r": -9
          },
          "follow": "atm_return",
          "years": 1
        },
        "random": {
          "text": "Adamın kızı yetişti. Para sahibine döndü. Senin adın da ilk kez bir mahkeme dosyasının kapağında.",
          "effects": {
            "k": 1,
            "p": -2400,
            "o": 16,
            "v": -14,
            "s": 18,
            "r": -20
          },
          "follow": "atm_hearing",
          "years": 2
        }
      },
      {
        "label": "Banka görevlisini çağır",
        "main": {
          "text": "Görevli geldi. Meğer adam bankanın emekli müdürüymüş. “Benim zamanımda düğme vardı” dedi.",
          "effects": {
            "v": 4,
            "r": 4,
            "i": 2
          },
          "follow": "",
          "years": 1
        }
      }
    ]
  },
  "atm_tea": {
    "title": "Şekerin karşılığı",
    "body": "ATM’de tanıştığın Cemil amca mahalleye bir çay bahçesi açmış. İlk çayı sana ayırmış.",
    "tile": 0,
    "choices": [
      {
        "label": "Yanına otur",
        "main": {
          "text": "Dört saat sonra aileden sayılıyorsun. Masadaki tek boş sandalye artık senin.",
          "effects": {
            "f": 7,
            "m": 9,
            "r": 5,
            "s": -6
          },
          "follow": "",
          "years": 1
        }
      },
      {
        "label": "Çayı askıya bırak",
        "main": {
          "text": "Çayı içmedin, parasını bıraktın. Camekânda adının yazdığı küçük bir çay bardağı var.",
          "effects": {
            "p": -90,
            "v": 6,
            "o": -3
          },
          "follow": "",
          "years": 1
        }
      }
    ]
  },
  "atm_return": {
    "title": "Maaş günü",
    "body": "Cemil amca bu ay da aynı ATM’de. Seni tanıdı. “Geçen sene maaşımı sen almıştın. Bu ay bana kalsa?”",
    "tile": 0,
    "choices": [
      {
        "label": "Parayı fazlasıyla geri ver",
        "main": {
          "text": "Parasını aldı, fazlasını geri itti. “Ben sana borç vermedim ki faiz alayım.”",
          "effects": {
            "p": -5000,
            "o": -8,
            "v": 10,
            "s": -9,
            "r": 4
          },
          "follow": "",
          "years": 1
        }
      },
      {
        "label": "İnkâr et",
        "main": {
          "text": "Yanındaki kadın tanıklık etti. Davayı kaybettin. Emekli maaşının üstüne bir de mahkeme masrafı bindi.",
          "effects": {
            "p": -8500,
            "k": 1,
            "o": 9,
            "v": -8,
            "s": 17,
            "r": -13
          },
          "follow": "",
          "years": 1
        }
      }
    ]
  },
  "atm_hearing": {
    "title": "Aynı sıra",
    "body": "Yıllar önce parasını çalmaya kalktığın adamla bu sefer adliye kantininde sıradasın.",
    "tile": 0,
    "choices": [
      {
        "label": "Özür dile",
        "main": {
          "text": "Sana başıyla selam verdi. Çayını ödemene izin vermedi.",
          "effects": {
            "v": 7,
            "o": -6,
            "s": -5
          },
          "follow": "",
          "years": 1
        }
      },
      {
        "label": "Sıradan çık",
        "main": {
          "text": "Mahkemeye yetiştin ama çay da vicdanın da soğudu.",
          "effects": {
            "v": -3,
            "m": -5,
            "s": 4
          },
          "follow": "",
          "years": 1
        }
      }
    ]
  },
  "pipe": {
    "title": "Lavabonun altı",
    "body": "Nermin teyzenin lavabosu tıkalı. Tezgâhta açık bir kutu, içinde de üç altın bilezik var.",
    "tile": 1,
    "choices": [
      {
        "label": "Tıkanıklığı aç, ücretini al",
        "main": {
          "text": "Giderden bir çay kaşığı çıktı. Nermin teyze çok sevindi. “Takım şimdi on ikiye tamamlandı!”",
          "effects": {
            "p": 1250,
            "v": 6,
            "o": -3,
            "r": 6
          },
          "follow": "pipe_refer",
          "years": 2
        }
      },
      {
        "label": "Altınlarını çal",
        "chance": 40,
        "main": {
          "text": "Bilezikleri paraya çevirdin. Akşam mahalle grubuna bir fotoğraf düştü. Nermin teyze o gün gelen ustayı soruyor.",
          "effects": {
            "p": 11000,
            "o": 21,
            "v": -20,
            "s": 16,
            "r": -10
          },
          "follow": "pipe_truth",
          "years": 1
        },
        "random": {
          "text": "Nermin teyze kapıda kutuyu açtı. Bilezikler geri döndü. Mahkeme masrafı ve sabıka sana kaldı.",
          "effects": {
            "p": -4700,
            "k": 1,
            "o": 17,
            "v": -17,
            "s": 21,
            "r": -24
          },
          "follow": "pipe_warning",
          "years": 1
        }
      },
      {
        "label": "Tamir et, para alma",
        "main": {
          "text": "Fatura kesmedin. Eve on dört dolma ve “Kabı getirme, o sende kalsın” cümlesiyle döndün.",
          "effects": {
            "p": -280,
            "v": 11,
            "o": -8,
            "r": 9,
            "m": 6
          },
          "follow": "pipe_refer",
          "years": 1
        }
      }
    ]
  },
  "pipe_refer": {
    "title": "Usta listesi",
    "body": "Nermin teyze numaranı buzdolabına asmış. Apartmandan altı kişi aynı güne iş istiyor.",
    "tile": 1,
    "choices": [
      {
        "label": "Yanına bir çırak al",
        "main": {
          "text": "Çırak ilk gününde senden fazla bahşiş topladı. Altı musluk da artık sessiz.",
          "effects": {
            "p": 3600,
            "c": 5,
            "r": 7,
            "s": 3
          },
          "follow": "",
          "years": 1
        }
      },
      {
        "label": "Tek başına yetişmeye çalış",
        "main": {
          "text": "Akşama doğru bir müşteriye “Teyze, sen de anahtarı tutsana” dedin.",
          "effects": {
            "p": 5100,
            "h": -4,
            "s": 13
          },
          "follow": "",
          "years": 1
        }
      }
    ]
  },
  "pipe_truth": {
    "title": "Boş bilezik kutusu",
    "body": "Nermin teyze geçen yılki ziyareti hatırlatıyor. “Kızımın düğünü var. O bilezikleri onun için biriktirmiştim.”",
    "tile": 1,
    "choices": [
      {
        "label": "Altınların bedelini öde",
        "main": {
          "text": "Kuyumcuya birlikte gittiniz. Bilezikler aynı, fiyat başka. Teyze artık seni evine çağırmıyor.",
          "effects": {
            "p": -13600,
            "o": -8,
            "v": 12,
            "s": -8,
            "r": 3
          },
          "follow": "",
          "years": 1
        }
      },
      {
        "label": "Suçu başkasına at",
        "main": {
          "text": "İftira attığın usta o gün başka şehirdeymiş. Tazminat, sabıka ve bir de ustalar grubundan çıkarılma.",
          "effects": {
            "p": -18900,
            "k": 1,
            "o": 12,
            "v": -10,
            "s": 20,
            "r": -22
          },
          "follow": "",
          "years": 1
        }
      }
    ]
  },
  "pipe_warning": {
    "title": "Kapıdaki isim",
    "body": "Nermin teyzenin bileziklerinden sonra apartman girişine fotoğrafın asıldı. Altına da “Bu ustayı çağırmayın” yazılmış.",
    "tile": 1,
    "choices": [
      {
        "label": "Zararı karşıla, özür dile",
        "main": {
          "text": "Fotoğrafı indirdiler. Bant izi hâlâ orada.",
          "effects": {
            "p": -1600,
            "v": 8,
            "r": 5,
            "o": -5,
            "s": -5
          },
          "follow": "",
          "years": 1
        }
      },
      {
        "label": "Yöneticiyle tartış",
        "main": {
          "text": "Artık girişteki fotoğrafın altında bir de ses kaydı var.",
          "effects": {
            "s": 11,
            "v": -5,
            "r": -10,
            "o": 8
          },
          "follow": "",
          "years": 1
        }
      }
    ]
  },
  "olay_114": {
    "title": "Hesap geldi",
    "body": "İki porsiyon kebap, bir künefe yedin. Diğerleri çorba içti. Garson fişi sana uzattı.",
    "tile": 4,
    "choices": [
      {
        "label": "Eşit bölelim de",
        "main": {
          "text": "Çorba içenler künefenden pay istedi.",
          "effects": {
            "o": 11,
            "v": -6,
            "r": -4,
            "s": 4,
            "p": -600
          },
          "follow": "olay_321",
          "years": 1
        }
      },
      {
        "label": "Kendi yediğini öde",
        "main": {
          "text": "Cüzdanın tek porsiyon kaldı.",
          "effects": {
            "p": -1700,
            "m": 6,
            "s": -4
          }
        }
      },
      {
        "label": "Lavaboya gidiyorum deyip sıvış",
        "chance": 35,
        "main": {
          "text": "Gruptan çıktın. Borcun grupta kaldı.",
          "effects": {
            "o": 10,
            "c": 4,
            "m": 3,
            "v": -8,
            "r": -8,
            "f": -6
          },
          "follow": "olay_320",
          "years": 2
        },
        "random": {
          "text": "Garson kapıda montunla birlikte taşınabilir pos cihazını da uzattı.",
          "effects": {
            "o": 11,
            "v": -6,
            "r": -4,
            "s": 4,
            "p": -2200
          },
          "follow": "olay_320",
          "years": 2
        }
      },
      {
        "label": "Cüzdanı evde unuttum de",
        "main": {
          "text": "Garson cebindeki kabarıklığa baktı.",
          "effects": {
            "p": 0,
            "o": 4,
            "v": -3,
            "r": -4
          },
          "follow": "olay_322",
          "years": 3
        }
      }
    ]
  },
  "olay_321": {
    "title": "Hesap sırası",
    "body": "Bu kez sen çorba içtin. Diğerleri karışık ızgara. Eşit bölme mesajını bulmuşlar.",
    "tile": 4,
    "choices": [
      {
        "label": "Sözünde dur",
        "main": {
          "text": "Çorbanın gramı altını geçti.",
          "effects": {
            "p": -1400,
            "m": 6,
            "s": -4
          }
        }
      },
      {
        "label": "Yeni kural öner",
        "main": {
          "text": "Seni kurallar komitesinden çıkardılar.",
          "effects": {
            "o": 11,
            "v": -6,
            "r": -4,
            "s": 4
          }
        }
      }
    ]
  },
  "olay_320": {
    "title": "Lavabo dönüşü",
    "body": "Arkadaşların aynı lokantada seni kapıya uzak, lavaboya daha uzak bir yere oturttu.",
    "tile": 4,
    "choices": [
      {
        "label": "Eski hesabı kapat",
        "main": {
          "text": "Garson ilk kez sana arkasını döndü.",
          "effects": {
            "p": -1402,
            "m": 6,
            "s": -4
          }
        }
      },
      {
        "label": "Masaya taşınabilir tuvalet şakası yap",
        "main": {
          "text": "Hesabı siparişten önce aldılar.",
          "effects": {
            "o": 6,
            "c": 4,
            "m": 3,
            "v": -2
          }
        }
      }
    ]
  },
  "olay_322": {
    "title": "Unutulan cüzdan",
    "body": "Doğum gününde dört ayrı cüzdan geldi. Hepsinde aynı fiş var.",
    "tile": 4,
    "choices": [
      {
        "label": "Parayı içine koyup yolla",
        "main": {
          "text": "Arkadaşlık garantisi uzadı.",
          "effects": {
            "p": -1402,
            "m": 6,
            "s": -4
          }
        }
      },
      {
        "label": "Üçünü iade et",
        "main": {
          "text": "Mağaza borcunu bilmiyordu.",
          "effects": {
            "p": 1802,
            "o": 4,
            "v": -3
          }
        }
      }
    ]
  }
};
