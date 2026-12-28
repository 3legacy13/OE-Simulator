"use strict";

// Mağaza sayfası herkese açıldığında doğrulanmış Google Play bağlantısını aşağıya ekleyin.
const PLAY_URL = "";

(() => {
  const one = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const menu = one("#menu");
  const toggle = one(".menuButton");
  const compact = matchMedia("(max-width:960px)");
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  const make = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  function showMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  }
  toggle.addEventListener("click", e => {
    showMenu(!menu.classList.contains("open"));
    if (e.detail === 0 && menu.classList.contains("open")) one("a", menu).focus();
  });
  document.addEventListener("click", e => {
    if (!toggle.contains(e.target)) showMenu(false);
  });
  document.addEventListener("focusin", e => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) showMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      showMenu(false);
      toggle.focus();
    }
  });
  compact.addEventListener("change", () => showMenu(false));

  const sharing = one("#sharing");
  const address = one("#adres");
  const status = one("#copyStatus");
  const here = new URL("./", location.href).href;
  const message = "O.E. Simulator’da sen olsan ne yapardın?";
  const system = one("#system");
  one(".share").onclick = () => {
    status.textContent = "";
    address.value = here;
    one("#wp").href = "https://wa.me/?text=" + encodeURIComponent(message + " " + here);
    system.hidden = typeof navigator.share !== "function";
    if (location.protocol === "file:") {
      address.hidden = one("#copy").hidden = one("#wp").hidden = system.hidden = true;
      status.textContent = "Paylaşmak için siteyi yayımlanmış web adresinden aç.";
    }
    sharing.showModal();
  };
  address.onclick = () => address.select();
  system.onclick = async () => {
    try { await navigator.share({title:"O.E. Simulator", text:message, url:here}); sharing.close(); }
    catch (error) { if (error.name !== "AbortError") status.textContent = "Paylaşım açılamadı. Bağlantıyı kopyalayabilirsin."; }
  };
  async function copy(text, output, field) {
    try {
      await navigator.clipboard.writeText(text);
      output.textContent = "Kopyalandı!";
    } catch {
      if (field) { field.focus(); field.select(); }
      output.textContent = field ? "Seçili bağlantıyı cihazının menüsünden kopyalayabilirsin." : "E-posta adresine basılı tutarak kopyalayabilirsin.";
    }
  }
  one("#copy").onclick = () => copy(here, status, address);
  if (one("#mailCopy")) {
    one("#mailCopy").onclick = () => copy(one(".email a").textContent, one("#mailStatus"));
  }
  all("dialog").forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (dialog.classList.contains("lightbox") || event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  });
  if (!one(".hero")) return;

  const sections = ["#anasayfa", "#oyun", "#galeri", "#sss"].map(s => [one(s), one('a[href="'+ s +'"]', menu)]);
  let current = 0;
  function active() {
    let idx = 0;
    sections.forEach(([section], i) => {
      if (section.getBoundingClientRect().top < innerHeight * .33) idx = i;
    });
    if (idx !== current) {
      sections[current][1].removeAttribute("aria-current");
      sections[idx][1].setAttribute("aria-current","location");
      current = idx;
    }
  }
  addEventListener("scroll", active, {passive:true});
  active();
  if (PLAY_URL.startsWith("https://play.google.com/store/apps/details?id=")) {
    const link = one("[data-store]");
    link.href = PLAY_URL;
    one("small",link).textContent = "ŞİMDİ İNDİR";
    one("[data-release]").textContent = "Android için Google Play’de";
    one(".get .trial").replaceWith(link.cloneNode(true));
    const download = make("a","Google Play’den indir");
    download.href = PLAY_URL;
    one("[data-availability]").replaceChildren(download, " veya bu sayfadaki kısa demoyu oyna.");
  } else {
    const store = one("[data-store]");
    const details = one("[data-availability]").closest("details");
    store.href = "#indirme";
    store.addEventListener("click", () => { details.open = true; });
    if (location.hash === "#indirme") details.open = true;
  }

  // Üç bağımsız olay ve bunlara bağlı sahneler. Puanlar oyundaki temel değişimlerdir.
  const buttons = all("[data-scene]");
  const names = {o:"O.E.", v:"Vicdan", m:"Mutluluk", h:"Sağlık", i:"Zekâ", c:"Karizma",
    r:"İtibar", s:"Stres", f:"Dostluk", k:"Sabıka", p:"Para"};
  const pics = {0:"Cemil amca ATM önünde",1:"Nermin teyze mutfakta tıkanan lavaboyu gösteriyor",4:"Garson bir masaya uzun bir hesap getiriyor"};
  let root = "atm";
  const title = one("#event"), stage = one("#story"), comic = one(".comic");
  const number = new Intl.NumberFormat("tr-TR");
  const focusDemo = () => {
    title.focus({preventScroll:true});
    const box = one(".demoText").getBoundingClientRect();
    if (box.bottom > innerHeight-14 || box.top < one(".top").offsetHeight+6) {
      one(".demoText").scrollIntoView({block: "center", behavior:"instant"});
    }
  };
  function show(key, isFirst, years) {
    const scene = sahneler[key];
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.scene===root)));
    one("#phase").textContent = years ? years + " yıl sonra" : "Oyun demosu";
    title.textContent = scene.title;
    comic.dataset.tile = scene.tile;
    comic.setAttribute("aria-label", pics[scene.tile]);
    const choices = make("div","","options");
    scene.choices.forEach((item,i) => {
      const option = make("button");
      const letter = make("span","ABCD"[i]);
      letter.setAttribute("aria-hidden", "true");
      option.append(letter, document.createTextNode(item.label));
      option.onclick = () => result(key, item, years);
      choices.append(option);
    });
    stage.replaceChildren(make("p",scene.body), choices);
    if (!isFirst) focusDemo();
  }
  function result(key, item, years) {
    const outcome = item.random && Math.random()*100 < item.chance ? item.random : item.main;
    one("#phase").textContent = sahneler[key].title;
    title.textContent = item.label;
    const stats = make("div","","effects");
    Object.entries(outcome.effects).forEach(([k,value]) => {
      if (!value) return;
      const sign = value>0 ? "+" : "−";
      const negative = ["s","k"].includes(k) ? value>0 : value<0;
      const change = names[k] + " " + sign + number.format(Math.abs(value)) + (k === "p" ? " TL" : "");
      stats.append(make("span",change,negative?"down":""));
    });
    const actions = make("div","","resultBtns");
    const forward = make("button",outcome.follow ? outcome.years+" yıl sonrasını gör" : "Başka olay oyna","cta");
    forward.onclick = () => {
      if (outcome.follow) show(outcome.follow,false,outcome.years);
      else {
        const idx = buttons.findIndex(b => b.dataset.scene===root);
        root = buttons[(idx+1)%buttons.length].dataset.scene;
        show(root);
      }
    };
    const again = make("button","Yeniden seç","cta plain");
    again.onclick = () => show(key,false,years);
    actions.append(forward,again);
    stage.replaceChildren(make("p",outcome.text), stats, actions);
    focusDemo();
  }
  buttons.forEach(b => b.onclick = () => {root=b.dataset.scene;show(root);});
  show(root,true);

  const reel = one(".screens"), frames = all(".screen"), lightbox = one(".lightbox");
  const back = one(".scrollButtons .prev"), next = one(".scrollButtons .next");
  const big = one("#big");
  function edges() {
    back.disabled = reel.scrollLeft < 2;
    next.disabled = reel.scrollLeft + reel.clientWidth >= reel.scrollWidth-2;
  }
  function slide(dir) {
    reel.scrollBy({left:dir*(frames[1].offsetLeft-frames[0].offsetLeft), behavior: reduce.matches?"instant":"smooth"});
  }
  reel.addEventListener("scroll",edges,{passive:true});
  addEventListener("resize",edges);
  edges();
  back.onclick = () => slide(-1);
  next.onclick = () => slide(1);
  let which = 0;
  function view(i) {
    which = (i+frames.length)%frames.length;
    big.src = frames[which].href;
    big.alt = one("img",frames[which]).alt;
    one("figcaption",lightbox).textContent = big.alt + "  ·  " + (which+1) + " / " + frames.length;
  }
  frames.forEach((card,i) => card.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    view(i);
    lightbox.showModal();
  });
  one(".prev",lightbox).onclick = () => view(which-1);
  one(".next",lightbox).onclick = () => view(which+1);
  lightbox.onkeydown = e => {
    if (e.key==="ArrowLeft") view(which-1);
    if (e.key==="ArrowRight") view(which+1);
  };
  let start;
  big.addEventListener("touchstart",e => { start = e.touches[0].clientX; },{passive:true});
  big.addEventListener("touchend",e => {
    const diff = start-e.changedTouches[0].clientX;
    if (Math.abs(diff)>55) view(which+(diff>0?1:-1));
  },{passive:true});
})();
