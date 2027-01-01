'use strict';
// VAYNELI interface translations. Track names, platform names, URLs and media are unchanged.
// Each row has English/source, Polish, French, Ukrainian.
(() => {
  const rows = [
    ['Language','Język','Langue','Мова'],
    ['Skip to content','Przejdź do treści','Aller au contenu','Перейти до вмісту'],
    ['VAYNELI home','VAYNELI — strona główna','VAYNELI — accueil','VAYNELI — головна'],
    ['Main navigation','Menu główne','Navigation principale','Головне меню'],
    ['Home','Start','Accueil','Головна'],
    ['Music','Muzyka','Musique','Музика'],
    ['About','O projekcie','À propos','Про проєкт'],
    ['Contact','Kontakt','Contact','Контакти'],
    ['Feel the Future','Poczuj przyszłość','Ressentez le futur','Відчуй майбутнє'],
    ['Feel the Future.','Poczuj przyszłość.','Ressentez le futur.','Відчуй майбутнє.'],
    ['VAYNELI — Feel the Future.','VAYNELI — Poczuj przyszłość.','VAYNELI — Ressentez le futur.','VAYNELI — Відчуй майбутнє.'],
    ['Music — VAYNELI','Muzyka — VAYNELI','Musique — VAYNELI','Музика — VAYNELI'],
    ['Music for the moments that make you feel alive.','Muzyka na chwile, w których czujesz, że żyjesz.','De la musique pour les moments où l’on se sent vraiment vivant.','Музика для митей, коли відчуваєш, що живеш.'],
    ['Watch the teasers','Zobacz zwiastuny','Voir les teasers','Дивитися тизери'],
    ['Explore music','Odkryj muzykę','Découvrir la musique','Відкрити музику'],
    ['Teasers.','Zwiastuny.','Teasers.','Тизери.'],
    ['Explore all music','Zobacz wszystkie utwory','Découvrir tous les titres','Усі треки'],
    ['Your browser does not support video playback.','Twoja przeglądarka nie obsługuje odtwarzania wideo.','Votre navigateur ne prend pas en charge la lecture vidéo.','Ваш браузер не підтримує відтворення відео.'],
    ['RELEASE ·','PREMIERA ·','SORTIE ·','РЕЛІЗ ·'],
    ['OUT NOW ·','JUŻ DOSTĘPNY ·','DISPONIBLE ·','ВЖЕ ВИЙШОВ ·'],
    ['COMING','PREMIERA','SORTIE LE','РЕЛІЗ'],
    ['· UA VERSION','· WERSJA UKRAIŃSKA','· VERSION UKRAINIENNE','· УКРАЇНСЬКА ВЕРСІЯ'],
    ['OUT NOW · 18 SEC TEASER','JUŻ DOSTĘPNY · ZWIASTUN 18 S','DISPONIBLE · TEASER DE 18 S','ВЖЕ ВИЙШОВ · ТИЗЕР 18 С'],
    ['One minute. Forever.','Jedna minuta. Na zawsze.','Une minute. Pour toujours.','Одна хвилина. Назавжди.'],
    ['One feeling. No holding back.','Jedno uczucie. Bez hamulców.','Un seul sentiment. Sans retenue.','Одне почуття. Без стриманості.'],
    ['French touch. Melodic house. Nighttime euphoria.','French touch. Melodic house. Nocna euforia.','French touch. House mélodique. Euphorie nocturne.','French touch. Мелодік-хаус. Нічна ейфорія.'],
    ['Відчуй, як серце б’ється в такт музиці.','Poczuj, jak serce bije w rytm muzyki.','Sens ton cœur battre au rythme de la musique.','Відчуй, як серце б’ється в такт музиці.'],
    ['Pre-save / listen','Zapisz przed premierą / słuchaj','Préenregistrer / écouter','Зберегти до релізу / слухати'],
    ['Pre-save on Spotify','Zapisz przed premierą na Spotify','Préenregistrer sur Spotify','Зберегти до релізу в Spotify'],
    ['Follow on TikTok','Obserwuj na TikToku','Suivre sur TikTok','Підписатися в TikTok'],
    ['Pause background motion','Wstrzymaj animację tła','Mettre en pause l’animation','Призупинити анімацію фону'],
    ['Resume background motion','Wznów animację tła','Reprendre l’animation','Відновити анімацію фону'],
    ['VAYNELI lavender and mint gradient logo','Logo VAYNELI w lawendowo-miętowym gradiencie','Logo VAYNELI en dégradé lavande et menthe','Логотип VAYNELI з лавандово-м’ятним градієнтом'],
    ['THE PROJECT','O PROJEKCIE','LE PROJET','ПРО ПРОЄКТ'],
    ['Every track has a','Każdy utwór ma','Chaque titre a','Кожен трек має'],
    ['reason to exist.','powód, by istnieć.','sa raison d’être.','сенс існування.'],
    ['VAYNELI is a virtual music project built around emotion, movement and the energy of electronic music. From intimate vocals to euphoric choruses, each release is designed to capture a moment worth feeling again.','VAYNELI to wirtualny projekt muzyczny, w którego centrum są emocje, ruch i energia muzyki elektronicznej. Od intymnych wokali po euforyczne refreny — każdy utwór ma uchwycić chwilę, którą warto przeżyć ponownie.','VAYNELI est un projet musical virtuel qui mêle émotion, mouvement et énergie de la musique électronique. Des voix intimistes aux refrains euphoriques, chaque sortie capture un instant qui mérite d’être revécu.','VAYNELI — віртуальний музичний проєкт, побудований на емоціях, русі та енергії електронної музики. Від інтимного вокалу до ейфорійних приспівів — кожен реліз покликаний зберегти мить, яку хочеться пережити знову.'],
    ['Human creative direction meets AI-assisted music and visual production. The focus is always the same: sound, identity and feeling.','Ludzka wizja artystyczna łączy się z produkcją muzyki i obrazu wspomaganą przez AI. Zawsze najważniejsze są brzmienie, tożsamość i emocje.','Une direction artistique humaine rencontre la production musicale et visuelle assistée par l’IA. La priorité reste la même : le son, l’identité et l’émotion.','Людське творче бачення поєднується зі створенням музики й візуалів за допомогою ШІ. У центрі завжди звук, ідентичність та почуття.'],
    ['Watch on YouTube','Oglądaj na YouTube','Regarder sur YouTube','Дивитися на YouTube'],
    ['CONTACT / OFFICIAL CHANNELS','KONTAKT / OFICJALNE KANAŁY','CONTACT / CANAUX OFFICIELS','КОНТАКТИ / ОФІЦІЙНІ КАНАЛИ'],
    ["Let's connect.",'Bądźmy w kontakcie.','Restons en contact.','Будьмо на зв’язку.'],
    ['For artist enquiries, collaborations and official requests.','Zapytania dotyczące artysty, współpracy i spraw oficjalnych.','Pour toute demande concernant l’artiste, une collaboration ou une démarche officielle.','Для запитів щодо артиста, співпраці та офіційних звернень.'],
    ['VAYNELI Team','Zespół VAYNELI','Équipe VAYNELI','Команда VAYNELI'],
    ['Official VAYNELI channels','Oficjalne kanały VAYNELI','Canaux officiels de VAYNELI','Офіційні канали VAYNELI'],
    ['© 2026 VAYNELI. Feel the Future.','© 2026 VAYNELI. Poczuj przyszłość.','© 2026 VAYNELI. Ressentez le futur.','© 2026 VAYNELI. Відчуй майбутнє.'],
    ['Back to top','Wróć na górę','Retour en haut','На початок'],
    ['VAYNELI / DISCOGRAPHY','VAYNELI / DYSKOGRAFIA','VAYNELI / DISCOGRAPHIE','VAYNELI / ДИСКОГРАФІЯ'],
    ['Every track has a reason to exist. Discover the official releases and find the sound that moves you.','Każdy utwór ma powód, by istnieć. Odkryj oficjalne wydania i znajdź brzmienie, które Cię porusza.','Chaque titre a sa raison d’être. Découvrez les sorties officielles et trouvez le son qui vous touche.','Кожен трек має сенс існування. Відкрий офіційні релізи та знайди звук, який тебе зворушує.'],
    ['Follow on Spotify','Obserwuj na Spotify','Suivre sur Spotify','Підписатися в Spotify'],
    ['Released music','Wydane utwory','Titres disponibles','Випущені треки'],
    ['LATEST SINGLE','NAJNOWSZY SINGIEL','DERNIER SINGLE','НОВИЙ СИНГЛ'],
    ['SINGLE','SINGIEL','SINGLE','СИНГЛ'],
    ['A song for the road home at midnight.','Piosenka na drogę do domu o północy.','Une chanson pour le retour à la maison à minuit.','Пісня для дороги додому опівночі.'],
    ['Небо, емоції та мить для двох.','Niebo, emocje i chwila dla dwojga.','Le ciel, des émotions et un instant à deux.','Небо, емоції та мить для двох.'],
    ['Open skies, winter freedom and organic house.','Otwarte niebo, zimowa wolność i organic house.','Grand ciel, liberté hivernale et organic house.','Відкрите небо, зимова свобода й органік-хаус.'],
    ['Celebration, connection and dance-floor energy.','Świętowanie, bliskość i energia parkietu.','Célébration, complicité et énergie du dancefloor.','Свято, близькість та енергія танцполу.'],
    ['All platforms','Wszystkie platformy','Toutes les plateformes','Усі платформи'],
    ['Preview on Spotify','Odsłuchaj fragment na Spotify','Écouter un extrait sur Spotify','Фрагмент у Spotify'],
    ['Spotify preview','fragment na Spotify','extrait Spotify','фрагмент у Spotify'],
    ['Open the release on Spotify','Otwórz wydanie na Spotify','Ouvrir la sortie sur Spotify','Відкрити реліз у Spotify'],
    ['if the embedded player is unavailable.','jeśli wbudowany odtwarzacz jest niedostępny.','si le lecteur intégré est indisponible.','якщо вбудований плеєр недоступний.'],
    ['LISTEN TO VAYNELI','SŁUCHAJ VAYNELI','ÉCOUTER VAYNELI','СЛУХАТИ VAYNELI'],
    ['Close platform list','Zamknij listę platform','Fermer la liste des plateformes','Закрити список платформ'],
    ['Confirmed direct release links','Potwierdzone linki do wydania','Liens directs vérifiés vers la sortie','Перевірені прямі посилання на реліз'],
    ['Listen','Słuchaj','Écouter','Слухати'],
    ['Direct release links are not verified yet.','Bezpośrednie linki do wydania nie zostały jeszcze zweryfikowane.','Les liens directs vers la sortie ne sont pas encore vérifiés.','Прямі посилання на реліз ще не перевірені.'],
    ['Additional direct links will be added once verified.','Dodatkowe bezpośrednie linki zostaną dodane po weryfikacji.','Les liens directs supplémentaires seront ajoutés après vérification.','Додаткові прямі посилання з’являться після перевірки.'],
    ['The official home of VAYNELI. Watch the latest music teasers, discover new releases and feel the future.','Oficjalna strona VAYNELI. Zobacz najnowsze zwiastuny, odkryj premiery i poczuj przyszłość.','Le site officiel de VAYNELI. Retrouvez les derniers teasers, découvrez les nouveautés et ressentez le futur.','Офіційний сайт VAYNELI. Дивись нові тизери, відкривай релізи та відчуй майбутнє.'],
    ['Music for the moments that make you feel alive. Watch the latest VAYNELI teasers and explore the discography.','Muzyka na chwile, w których czujesz, że żyjesz. Zobacz najnowsze zwiastuny VAYNELI i poznaj dyskografię.','De la musique pour les moments où l’on se sent vraiment vivant. Retrouvez les teasers et la discographie de VAYNELI.','Музика для митей, коли відчуваєш, що живеш. Дивись нові тизери VAYNELI та відкривай дискографію.'],
    ['Explore the official VAYNELI discography. Preview the released singles and listen on your favourite platform.','Poznaj oficjalną dyskografię VAYNELI. Odsłuchaj fragmenty singli i słuchaj na ulubionej platformie.','Découvrez la discographie officielle de VAYNELI. Écoutez les extraits et retrouvez les singles sur votre plateforme préférée.','Відкрий офіційну дискографію VAYNELI. Слухай фрагменти синглів та повні треки на улюбленій платформі.'],
    ['The official VAYNELI discography. Preview and listen to all released singles.','Oficjalna dyskografia VAYNELI. Odsłuchaj fragmenty i wszystkie wydane single.','La discographie officielle de VAYNELI. Écoutez les extraits et tous les singles disponibles.','Офіційна дискографія VAYNELI. Слухай фрагменти й усі випущені сингли.'],
  ];
  const languages = ['en','pl','fr','uk'];
  const dictionary = new Map(rows.map(([source,...translations])=>[source,translations]));
  const sourceNodes = new WeakMap(), sourceAttrs = new WeakMap();
  const storageKey = 'vayneli-language';
  const selector = document.querySelector('#site-language');
  if (!selector) return;
  const buttons = [...selector.querySelectorAll('button[data-language]')];
  const toggle = selector.querySelector('.language-toggle');
  const panel = selector.querySelector('.language-panel');
  const currentFlag = toggle.querySelector('.language-flag');
  const nativeNames = {en:'English',pl:'Polski',fr:'Français',uk:'Українська'};
  function closePanel(restoreFocus=false) {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    if(restoreFocus) toggle.focus({preventScroll:true});
  }
  function openPanel() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded','true');
    (buttons.find(button => button.dataset.language===lang) ?? buttons[0]).focus({preventScroll:true});
  }
  toggle.addEventListener('click', () => panel.hidden ? openPanel() : closePanel());
  toggle.addEventListener('keydown', event => {
    if(event.key==='ArrowDown' && panel.hidden){event.preventDefault();openPanel();}
  });
  document.addEventListener('click', event => {
    if(!panel.hidden && !selector.contains(event.target)) closePanel();
  });
  selector.addEventListener('focusout', event => {
    if(!panel.hidden && event.relatedTarget && !selector.contains(event.relatedTarget)) closePanel();
  });
  selector.addEventListener('keydown', event => {
    if(panel.hidden)return;
    if(event.key==='Escape'){event.preventDefault();closePanel(true);return;}
    const idx=buttons.indexOf(document.activeElement);
    if(idx<0)return;
    if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(idx+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;
      buttons[next].focus({preventScroll:true});
    }
  });
  let lang = 'en';
  try { const saved = localStorage.getItem(storageKey); if (languages.includes(saved)) lang = saved; } catch {}
  const localized = (values) => values[languages.indexOf(lang)] ?? values[0];
  const formatDate = (date, upper=false) => {
    const value = new Date(date);
    if (!Number.isFinite(value.getTime())) return date;
    let formatted = new Intl.DateTimeFormat(lang, {day:'numeric', month:'short', year:'numeric',timeZone:'UTC'}).format(value);
    return upper ? formatted.toLocaleUpperCase(lang) : formatted;
  };
  function translate(s) {
    if (lang==='en') return s;
    if(dictionary.has(s)) return dictionary.get(s)[languages.indexOf(lang)-1];
    let match;
    if ((match = s.match(/^(LATEST SINGLE|SINGLE) · (.+)$/))) {
      return translate(match[1])+' · '+formatDate(match[2]+' UTC');
    }
    if ((match = s.match(/^Other submitted services \((\d+)\)$/))) return localized([s,`Pozostałe zgłoszone serwisy (${match[1]})`,`Autres services de distribution (${match[1]})`,`Інші сервіси дистрибуції (${match[1]})`]);
    if ((match = s.match(/^Listen to (.+?)( on Spotify)?$/))) return localized([s,`Słuchaj ${match[1]}${match[2]?' na Spotify':''}`,`Écouter ${match[1]}${match[2]?' sur Spotify':''}`,`Слухати ${match[1]}${match[2]?' у Spotify':''}`]);
    if ((match = s.match(/^(.+) single artwork by VAYNELI$/))) return localized([s,`Okładka singla ${match[1]} — VAYNELI`,`Pochette du single ${match[1]} — VAYNELI`,`Обкладинка синглу ${match[1]} — VAYNELI`]);
    if ((match = s.match(/^(.+?) (official teaser|teaser), (\d+) seconds$/))) return localized([s,`${match[1]} — zwiastun, ${match[3]} s`,`${match[1]} — teaser, ${match[3]} s`,`${match[1]} — тизер, ${match[3]} с`]);
    if ((match = s.match(/^(.+) – Spotify preview$/))) return match[1]+' – '+translate('Spotify preview');
    if ((match = s.match(/^© (\d{4}) VAYNELI\. Feel the Future\.$/))) return `© ${match[1]} VAYNELI. ${translate('Feel the Future.')}`;
    return s;
  }
  function nextReleaseParts(days) {
    const plural = new Intl.PluralRules(lang).select(days);
    let suffix = lang === 'pl' ? (plural === 'one' ? 'dzień' : 'dni') : lang === 'uk' ? ({one:'день',few:'дні',many:'днів',other:'дня'}[plural]) : lang === 'fr' ? (days === 1 ? 'jour' : 'jours') : (days === 1 ? 'day':'days');
    return [localized(['Next release · ','Następna premiera · ','Prochaine sortie · ','Наступний реліз · ']), localized([` · in ${days} ${suffix}`,` · za ${days} ${suffix}`,` · dans ${days} ${suffix}`,` · через ${days} ${suffix}`])];
  }
  function applyLanguage() {
    document.documentElement.lang = lang;
    for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.language===lang));
    currentFlag.className = 'language-flag flag-'+lang;
    const label=translate('Language')+': '+nativeNames[lang];
    toggle.setAttribute('aria-label',label);
    toggle.title=label;
    // Preserve original source text so switching back to English is lossless.
    const tree = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return !node.nodeValue.trim() || node.parentElement.closest('script,style,svg,canvas,select,.next-release') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node=tree.nextNode())) {
      if (!sourceNodes.has(node)) sourceNodes.set(node,node.nodeValue);
      const source = sourceNodes.get(node);
      const trimmed = source.trim();
      const time = node.parentElement.closest('time[datetime]');
      const target = time && lang!=='en' ? formatDate(time.dateTime,trimmed===trimmed.toUpperCase()) : translate(trimmed);
      const translated = source.replace(trimmed,target);
      if (node.nodeValue!==translated) node.nodeValue=translated;
    }
    for (const element of document.querySelectorAll('[aria-label],[alt],[title],meta[name="description"],meta[property="og:title"],meta[property="og:description"]')) {
      // Motion button labels are controlled by motion.js, including on language changes.
      if (element.matches('.motion-control,.language-toggle')) continue;
      if (!sourceAttrs.has(element)) sourceAttrs.set(element,new Map());
      const attrs=sourceAttrs.get(element);
      for(const key of ['aria-label','alt','title','content']) {
        if(!element.hasAttribute(key)) continue;
        if(!attrs.has(key)) attrs.set(key,element.getAttribute(key));
        element.setAttribute(key,translate(attrs.get(key)));
      }
    }
    document.dispatchEvent(new CustomEvent('vayneli:languagechange',{detail:{lang}}));
  }
  window.VAYNELI_I18N = {translate,nextReleaseParts};
  for (const button of buttons) button.addEventListener('click',()=>{
    if(!languages.includes(button.dataset.language)) return;
    lang=button.dataset.language;
    try{localStorage.setItem(storageKey,lang)}catch{}
    applyLanguage();
    closePanel(true);
  });
  applyLanguage();
})();
