/* Tanzania Safari Atlas — app-logik (browser, dansk). Rene hjælpefunktioner ligger i data.js. */
(function () {
  'use strict';

  var D = window.SafariData;
  var app = document.getElementById('app');
  var modalRoot = document.getElementById('modal-root');
  var toastRoot = document.getElementById('toast-root');

  /* ---------------- ikoner (inline SVG, streg-stil) ---------------- */
  function svg(paths, size) {
    return '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  }
  var ICONS = {
    compass: function (s) { return svg('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z" fill="currentColor" stroke="none"/>', s); },
    map: function (s) { return svg('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>', s); },
    book: function (s) { return svg('<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13"/>', s); },
    camera: function (s) { return svg('<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>', s); },
    search: function (s) { return svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', s); },
    chev: function (s) { return svg('<path d="m9 6 6 6-6 6"/>', s || 18); },
    chevDown: function (s) { return svg('<path d="m6 9 6 6 6-6"/>', s || 18); },
    back: function (s) { return svg('<path d="m15 6-6 6 6 6"/>', s || 20); },
    trophy: function (s) { return svg('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5a3 3 0 0 0 3 4M16 5h3a3 3 0 0 1-3 4M12 13v4m-4 4h8m-6-4h4"/>', s); },
    eye: function (s) { return svg('<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>', s); },
    pin: function (s) { return svg('<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', s || 14); },
    clock: function (s) { return svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', s || 14); },
    check: function (s) { return svg('<path d="m5 12 5 5 9-10"/>', s || 16); },
    plus: function (s) { return svg('<path d="M12 5v14M5 12h14"/>', s || 24); },
    download: function (s) { return svg('<path d="M12 4v11m0 0 4-4m-4 4-4-4M4 20h16"/>', s || 20); },
    nav: function (s) { return svg('<path d="m21 3-8 18-2-8-8-2z" fill="currentColor" stroke="none"/>', s || 20); },
    navigate: function (s) { return svg('<path d="m3 11 18-8-8 18-2-8z"/>', s || 14); },
    home: function (s) { return svg('<path d="m4 11 8-7 8 7v9h-6v-6h-4v6H4z"/>', s || 22); },
    tent: function (s) { return svg('<path d="m12 4 9 16H3z"/><path d="m12 4-3 16m3-16 3 16"/>', s || 22); },
    paw: function (s) { return svg('<circle cx="7" cy="8" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="6" r="1.6" fill="currentColor" stroke="none"/><circle cx="17" cy="8" r="1.6" fill="currentColor" stroke="none"/><path d="M12 11c-3 0-5 2.2-5 4.2 0 1.4 1 2.3 2.5 2.3 1 0 1.7-.5 2.5-.5s1.5.5 2.5.5c1.5 0 2.5-.9 2.5-2.3 0-2-2-4.2-5-4.2z" fill="currentColor" stroke="none"/>', s || 15); },
    bird: function (s) { return svg('<path d="M16 7a4 4 0 1 0-8 0c0 2 1 3 1 3l-5 4h4l2 5 2-5h6l-3-4s1-1 1-3z" fill="currentColor" stroke="none"/>', s || 15); },
    reptile: function (s) { return svg('<path d="M3 17c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/><path d="M3 12c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/><circle cx="19" cy="6" r="1.4" fill="currentColor" stroke="none"/>', s || 15); },
    close: function (s) { return svg('<path d="M6 6l12 12M18 6 6 18"/>', s || 20); },
    trash: function (s) { return svg('<path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13"/>', s || 18); },
    locate: function (s) { return svg('<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/><circle cx="12" cy="12" r="7"/>', s || 18); },
    image: function (s) { return svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m5 18 5-5 3 3 3-3 3 3"/>', s || 22); },
    info: function (s) { return svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.5"/>', s || 20); },
    heart: function (s) { return svg('<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" fill="currentColor" stroke="none"/>', s || 14); },
    copy: function (s) { return svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>', s || 18); },
    play: function (s) { return svg('<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>', s || 18); },
    pause: function (s) { return svg('<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/>', s || 18); }
  };
  function catIcon(cat, s) {
    if (cat === 'bird') return ICONS.bird(s);
    if (cat === 'reptile') return ICONS.reptile(s);
    return ICONS.paw(s);
  }

  /* ---------------- tilstand ---------------- */
  var STORE_KEY = 'tansaf.state.v1';
  var state = {
    tab: 'explore',
    view: null,           // {type:'park'|'species'|'sighting', id}
    viewStack: [],
    speciesCat: 'all',
    speciesQuery: '',
    speciesPark: null,
    selectedPark: 'serengeti',
    parkPickerOpen: false,
    mapLayers: { sightings: true, lodges: true, camps: true },
    mapBase: 'sat',         // 'sat' (Esri World_Imagery) | 'map' (Esri World_Street_Map)
    mapView: null,        // {center:[lat,lng], zoom} — bevares på tværs af renders
    mePos: null,          // [lat, lng] fra "find mig"
    data: { spotted: {}, sightings: [] }
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        state.data.spotted = parsed.spotted || {};
        state.data.sightings = parsed.sightings || [];
      }
    } catch (e) { /* korrupt lager — start forfra */ }
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.data)); }
    catch (e) { toast('Kunne ikke gemme — lagerplads fuld?'); }
  }

  /* ---------------- fotolager (IndexedDB) ---------------- */
  var idbPromise = null;
  function idb() {
    if (!idbPromise) {
      idbPromise = new Promise(function (resolve, reject) {
        var req = indexedDB.open('tansaf-photos', 1);
        req.onupgradeneeded = function () { req.result.createObjectStore('photos'); };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
    }
    return idbPromise;
  }
  function idbPut(key, val) {
    return idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction('photos', 'readwrite');
        tx.objectStore('photos').put(val, key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }
  function idbGet(key) {
    return idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var req = db.transaction('photos', 'readonly').objectStore('photos').get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    });
  }
  function idbDel(key) {
    return idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction('photos', 'readwrite');
        tx.objectStore('photos').delete(key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  var photoCache = {};
  function photoUrl(key, cb) {
    if (!key) { cb(null); return; }
    if (photoCache[key] !== undefined) { cb(photoCache[key]); return; }
    idbGet(key).then(function (url) {
      photoCache[key] = url;
      cb(url);
    }).catch(function () { cb(null); });
  }

  function compressImage(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 1280;
        var w = img.width, h = img.height;
        if (Math.max(w, h) > max) {
          if (w >= h) { h = Math.round(h * max / w); w = max; }
          else { w = Math.round(w * max / h); h = max; }
        }
        var canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = function () { cb(null); };
      img.src = reader.result;
    };
    reader.onerror = function () { cb(null); };
    reader.readAsDataURL(file);
  }

  /* ---------------- geolokation ---------------- */
  function getPosition() {
    var cap = window.Capacitor;
    if (cap && cap.isNativePlatform && cap.isNativePlatform() && cap.Plugins) {
      // SafariGeo er den indbyggede plugin (se android/.../SafariGeoPlugin.java);
      // den beder selv om lokationstilladelse. Fallback: stock Geolocation-plugin,
      // derefter web-API'et.
      var geo = cap.Plugins.SafariGeo || cap.Plugins.Geolocation;
      if (geo && geo.getCurrentPosition) {
        var nativePromise = geo.getCurrentPosition({ enableHighAccuracy: true, timeout: 15000 }).then(function (pos) {
          return { lat: pos.coords.latitude, lng: pos.coords.longitude };
        });
        var timeoutPromise = new Promise(function (_, reject) {
          setTimeout(function () { reject(new Error('Lokation timeout')); }, 25000);
        });
        return Promise.race([nativePromise, timeoutPromise]);
      }
    }
    return new Promise(function (resolve, reject) {
      if (!navigator.geolocation) { reject(new Error('Geolokation ikke tilgængelig')); return; }
      navigator.geolocation.getCurrentPosition(
        function (pos) { resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }); },
        function (err) { reject(new Error(err.message || 'Lokation utilgængelig')); },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
      );
    });
  }

  /* ---------------- hjælpere ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function imgTag(src, cls, style) {
    return '<img src="' + esc(src) + '" class="' + (cls || '') + '" style="' + (style || '') + '" alt="" loading="lazy">';
  }
  function speciesImg(s, cls) { return imgTag('assets/img/' + s.id + '.jpg', cls); }
  function parkImg(p, cls) { return imgTag('assets/img/park-' + p.id + '.jpg', cls); }
  function statusPill(s) {
    return '<span class="status-pill level-' + s.status.level + '">' + esc(s.status.label) + ' – ' + esc(s.status.note) + '</span>';
  }
  var toastTimer = null;
  function toast(msg) {
    toastRoot.innerHTML = '<div class="toast">' + esc(msg) + '</div>';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastRoot.innerHTML = ''; }, 2600);
  }
  function haptic() {
    try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
  }

  /* ---------------- oplæsning (Voxtral TTS-lydfiler, offline) ---------------- */
  var currentAudio = null;
  var currentAudioBtn = null;

  function playButton(kind, id) {
    var src = kind === 'park' ? 'assets/audio/park-' + id + '.mp3' : 'assets/audio/' + id + '.mp3';
    return '<button class="play-btn" data-action="play-audio" data-src="' + src + '" aria-label="Afspil oplæsning">' +
      ICONS.play(16) + '<span>Afspil</span></button>';
  }

  function stopAudio() {
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
    if (currentAudioBtn) {
      currentAudioBtn.classList.remove('playing');
      currentAudioBtn.innerHTML = ICONS.play(16) + '<span>Afspil</span>';
      currentAudioBtn = null;
    }
  }

  function toggleAudio(btn) {
    if (currentAudio && currentAudioBtn === btn) { stopAudio(); return; }
    stopAudio();
    var src = btn.getAttribute('data-src');
    var audio = new Audio(src);
    currentAudio = audio;
    currentAudioBtn = btn;
    btn.classList.add('playing');
    btn.innerHTML = ICONS.pause(16) + '<span>Stop</span>';
    audio.onended = stopAudio;
    audio.onerror = function () { stopAudio(); toast('Lydfilen kunne ikke afspilles'); };
    try {
      var p = audio.play();
      if (p && p.catch) p.catch(function () { stopAudio(); toast('Lydfilen kunne ikke afspilles'); });
    } catch (e) {
      stopAudio();
      toast('Lydfilen kunne ikke afspilles');
    }
  }

  // Graceful fallback for manglende medfølgende billeder (capture-fase, da error ikke bobler)
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.fbk) {
      t.dataset.fbk = '1';
      t.style.display = 'none';
      var d = document.createElement('div');
      d.className = 'img-fallback';
      d.style.cssText = t.style.cssText + ';display:flex;align-items:center;justify-content:center;';
      d.innerHTML = ICONS.paw(30);
      if (t.parentNode) t.parentNode.insertBefore(d, t);
    }
  }, true);

  /* ---------------- visninger ---------------- */
  function viewExplore() {
    var html = '<div class="screen">' +
      '<div class="header-row"><div><div class="kicker">Safari-atlas</div><h1 class="title">Tanzania</h1></div>' +
      '<div class="header-actions"><button class="icon-btn" data-action="about" aria-label="Om">' + ICONS.info() + '</button></div></div>';
    D.PARKS.forEach(function (p) {
      html += '<button class="park-card" data-action="open-park" data-id="' + p.id + '">' +
        parkImg(p) +
        '<div class="park-info">' +
        '<div class="park-name">' + esc(p.name) + '</div>' +
        '<div class="park-size">' + esc(p.size) + '</div>' +
        '<div class="park-tag">' + esc(p.tag) + '</div>' +
        '</div><span class="chev">' + ICONS.chev() + '</span></button>';
    });
    return html + '</div>';
  }

  function lodgeRow(l) {
    return '<div class="lodge-row">' +
      '<div class="lodge-icon">' + (l.type === 'Camp' ? ICONS.tent() : ICONS.home()) + '</div>' +
      '<div class="lodge-info"><div class="lodge-name">' + esc(l.name) + '</div>' +
      '<div class="lodge-meta">' + esc(l.type) +
      (l.verified ? ' <span class="verified">' + ICONS.check(12) + ' Verificeret</span>' : '') +
      (l.favourite ? ' <span class="fav" style="display:inline-flex">' + ICONS.heart(12) + '</span>' : '') +
      '</div></div>' +
      '<button class="nav-btn" data-action="navigate" data-id="' + l.id + '" aria-label="Navigér">' + ICONS.nav() + '</button>' +
      '</div>';
  }

  function viewParkDetail(id) {
    var p = D.getPark(id);
    if (!p) return viewExplore();
    var html = '<div class="screen">' +
      '<button class="back-btn" data-action="back">' + ICONS.back() + ' Tilbage</button>' +
      parkImg(p, 'detail-hero') +
      '<div class="detail-body">' +
      '<div class="detail-title">' + esc(p.name) + '</div>' +
      '<div class="detail-sub" style="font-style:normal">' + esc(p.size) + ' · ' + esc(p.tag) + '</div>' +
      '<div class="detail-section"><div class="section-head"><h3>Om</h3>' + playButton('park', p.id) + '</div>' +
      '<div class="card" style="font-size:14.5px;line-height:1.6;color:var(--muted)">' + esc(p.desc) + '</div></div>' +
      '<div class="detail-section"><h3>Bedst til</h3><div class="tag-row">';
    p.bestFor.forEach(function (sid) {
      var s = D.getSpecies(sid);
      if (!s) return;
      var seen = !!state.data.spotted[sid];
      html += '<button class="tag" data-action="open-species" data-id="' + sid + '">' +
        (seen ? '<span style="color:var(--green);display:inline-flex">' + ICONS.check(14) + '</span>' : '<span class="dot"></span>') +
        esc(s.name) + '</button>';
    });
    html += '</div></div>' +
      '<div class="detail-section"><h3>Arter registreret her</h3>' +
      '<div class="result-count">' + D.speciesByPark(p.id).length + ' arter</div>' +
      '<button class="btn btn-ghost btn-block" data-action="park-species" data-id="' + p.id + '">Se i feltguiden ' + ICONS.chev(16) + '</button></div>' +
      '<div class="detail-section"><h3>Lodges og camps</h3>';
    D.lodgingsByPark(p.id).forEach(function (l) { html += lodgeRow(l); });
    return html + '</div></div></div>';
  }

  function viewMap() {
    var park = D.getPark(state.selectedPark) || D.PARKS[0];
    var noGps = (state.data.sightings || []).length - D.sightingsWithCoords(state.data).length;
    var html = '<div class="screen map-screen">' +
      '<div class="map-wrap" id="map-wrap">' +
      '<div id="map"></div>' +
      '<div class="map-topbar">' +
      '<button class="park-select map-park-select' + (state.parkPickerOpen ? ' open' : '') + '" data-action="toggle-park-picker">' +
      ICONS.map(20) + '<span class="grow">' + esc(park.name) + '</span><span class="chev">' + ICONS.chevDown() + '</span></button>' +
      '<div class="chips map-chips">' +
      '<button class="chip' + (state.mapBase === 'sat' ? ' active' : '') + '" data-action="map-base" data-id="sat">' + ICONS.image(14) + ' Satellit</button>' +
      '<button class="chip' + (state.mapBase === 'map' ? ' active' : '') + '" data-action="map-base" data-id="map">' + ICONS.map(14) + ' Kort</button>' +
      '<button class="chip' + (state.mapLayers.sightings ? ' active' : '') + '" data-action="map-layer" data-id="sightings">' + ICONS.paw(14) + ' Observationer</button>' +
      '<button class="chip' + (state.mapLayers.lodges ? ' active' : '') + '" data-action="map-layer" data-id="lodges">' + ICONS.home(14) + ' Lodges</button>' +
      '<button class="chip' + (state.mapLayers.camps ? ' active' : '') + '" data-action="map-layer" data-id="camps">' + ICONS.tent(14) + ' Camps</button>' +
      '</div>' +
      (state.parkPickerOpen ?
        '<div class="map-picker-card">' +
        D.PARKS.map(function (p) {
          return '<button class="species-picker-item' + (p.id === park.id ? ' selected' : '') + '" data-action="select-park" data-id="' + p.id + '" style="margin-bottom:6px">' +
            '<div><div class="n">' + esc(p.name) + '</div><div class="l" style="font-style:normal">' + esc(p.size) + ' · ' + esc(p.tag) + '</div></div></button>';
        }).join('') +
        '</div>' : '') +
      (noGps > 0 ? '<div class="map-note">' + noGps + ' ' + (noGps === 1 ? 'observation' : 'observationer') + ' uden GPS vises ikke på kortet</div>' : '') +
      '<div class="map-offline-badge" id="map-offline-badge" style="display:none">Offline — viser gemte fliser</div>' +
      '</div>' +
      '<div class="map-controls">' +
      '<button class="map-btn" data-action="map-zoom-in" aria-label="Zoom ind">+</button>' +
      '<button class="map-btn" data-action="map-zoom-out" aria-label="Zoom ud">−</button>' +
      '<button class="map-btn" data-action="map-locate" aria-label="Find min position">' + ICONS.locate(22) + '</button>' +
      '</div>' +
      '</div>' +
      '</div>';
    return html;
  }

  function viewWildlife() {
    var list = D.filterSpecies(D.SPECIES, { category: state.speciesCat, query: state.speciesQuery });
    if (state.speciesPark) {
      list = list.filter(function (s) { return s.parks.indexOf(state.speciesPark) !== -1; });
    }
    var park = state.speciesPark ? D.getPark(state.speciesPark) : null;
    var cats = [['all', 'Alle', null], ['mammal', 'Pattedyr', 'paw'], ['bird', 'Fugle', 'bird'], ['reptile', 'Krybdyr', 'reptile']];
    var html = '<div class="screen">' +
      '<div class="kicker">Dyredatabase</div>' +
      '<h1 class="title">Feltguide</h1>' +
      '<div class="search-box">' + ICONS.search(20) +
      '<input type="text" id="species-search" placeholder="Søg efter dyr, fugle, træer..." value="' + esc(state.speciesQuery) + '" data-action="species-search"></div>' +
      '<div class="chips">';
    cats.forEach(function (c) {
      html += '<button class="chip' + (state.speciesCat === c[0] ? ' active' : '') + '" data-action="species-cat" data-id="' + c[0] + '">' +
        (c[2] ? catIcon(c[0], 15) : '') + c[1] + '</button>';
    });
    if (park) {
      html += '<button class="chip active" data-action="clear-park-filter">' + ICONS.pin(13) + esc(park.name) + ' ' + ICONS.close(13) + '</button>';
    }
    html += '</div><div class="result-count">' + list.length + ' arter fundet</div>';
    if (!list.length) {
      html += '<div class="empty-state">' + ICONS.search(40) + '<div class="big">Ingen arter fundet</div><div>Prøv en anden søgning eller kategori.</div></div>';
    }
    list.forEach(function (s) {
      var seen = !!state.data.spotted[s.id];
      html += '<button class="species-card" data-action="open-species" data-id="' + s.id + '">' +
        '<div class="sp-img-wrap">' + speciesImg(s) +
        (seen ? '<span class="spotted-badge">' + ICONS.check(14) + '</span>' : '') + '</div>' +
        '<div class="sp-info">' +
        '<div class="sp-cat">' + catIcon(s.category, 14) + esc(D.CATEGORY_LABELS[s.category]) + '</div>' +
        '<div class="sp-name">' + esc(s.name) + '</div>' +
        '<div class="sp-latin">' + esc(s.latin) + '</div>' +
        (s.swahili ? '<div class="sp-swahili">Swahili: ' + esc(s.swahili) + '</div>' : '') +
        statusPill(s) +
        '</div><span class="chev">' + ICONS.chev() + '</span></button>';
    });
    return html + '</div>';
  }

  function viewSpeciesDetail(id) {
    var s = D.getSpecies(id);
    if (!s) return viewWildlife();
    var seen = !!state.data.spotted[id];
    var html = '<div class="screen">' +
      '<button class="back-btn" data-action="back">' + ICONS.back() + ' Tilbage</button>' +
      speciesImg(s, 'detail-hero') +
      '<div class="detail-body">' +
      '<div class="sp-cat">' + catIcon(s.category, 15) + esc(D.CATEGORY_LABELS[s.category]) + '</div>' +
      '<div class="detail-title">' + esc(s.name) + '</div>' +
      '<div class="detail-sub">' + esc(s.latin) + '</div>' +
      (s.swahili ? '<div class="detail-swahili">Swahili: ' + esc(s.swahili) + '</div>' : '') +
      (s.bigFive ? '<div class="bigfive-badge">' + ICONS.trophy(15) + ' Big Five-art</div>' : '') +
      '<div style="margin-top:12px">' + statusPill(s) + '</div>' +
      '<div class="detail-section"><div class="section-head"><h3>Fakta i felten</h3>' + playButton('species', s.id) + '</div><ul class="fact-list">';
    s.facts.forEach(function (f) { html += '<li><span>' + esc(f) + '</span></li>'; });
    html += '</ul></div>' +
      '<div class="detail-section"><h3>Bedste parker at se den i</h3><div class="tag-row">';
    s.parks.forEach(function (pid) {
      var p = D.getPark(pid);
      if (!p) return;
      html += '<button class="tag" data-action="open-park" data-id="' + pid + '"><span class="dot"></span>' + esc(p.name) + '</button>';
    });
    html += '</div></div>' +
      '<div class="detail-section">' +
      (seen
        ? '<button class="btn btn-green btn-block" data-action="toggle-spotted" data-id="' + s.id + '">' + ICONS.check(20) + ' Set! Tryk for at fortryde</button>'
        : '<button class="btn btn-primary btn-block" data-action="toggle-spotted" data-id="' + s.id + '">' + ICONS.eye(20) + ' Marker som set</button>') +
      '<button class="btn btn-ghost btn-block" style="margin-top:10px" data-action="log-sighting" data-id="' + s.id + '">' + ICONS.camera(20) + ' Log observation med foto</button>' +
      '</div></div></div>';
    return html;
  }

  function sightingCard(s) {
    var sp = D.getSpecies(s.speciesId);
    var park = D.getPark(s.parkId);
    if (!sp) return '';
    return '<button class="sighting-card' + (sp.bigFive ? ' bigfive' : '') + '" data-action="open-sighting" data-id="' + s.id + '">' +
      '<span data-photo="' + esc(s.photoKey || '') + '" data-species="' + sp.id + '"></span>' +
      '<div class="sighting-info">' +
      '<div class="sighting-name">' + esc(sp.name) + '</div>' +
      '<div class="sighting-meta">' + ICONS.clock(13) + D.formatTime(s.ts) +
      (park ? ' ' + ICONS.pin(13) + esc(park.name) : '') + '</div>' +
      (s.lat != null ? '<div class="sighting-coords">' + ICONS.navigate(12) + D.formatCoord(s.lat, s.lng) + '</div>' : '') +
      '<div class="sighting-date">' + D.formatDate(s.ts) + '</div>' +
      '</div><span class="chev">' + ICONS.chev() + '</span></button>';
  }

  function viewJournal() {
    var groups = D.groupSightings(state.data);
    var seenCount = D.speciesSeenCount(state.data);
    var bfCount = D.bigFiveSeenCount(state.data);
    var total = state.data.sightings.length;
    var html = '<div class="screen">' +
      '<div class="header-row"><div><div class="kicker">Safari-dagbog</div><h1 class="title">Dagbog</h1></div>' +
      '<div class="header-actions">' +
      '<button class="icon-btn" data-action="export" aria-label="Eksportér">' + ICONS.download() + '</button>' +
      '<button class="icon-btn solid" data-action="log-sighting" aria-label="Ny observation">' + ICONS.plus() + '</button>' +
      '</div></div>' +
      '<div class="stats-row">' +
      '<div class="stat-card"><div class="stat-label">' + ICONS.eye(17) + ' Arter set</div>' +
      '<div class="stat-value">' + seenCount + '</div><div class="stat-sub">' + total + ' ' + (total === 1 ? 'observation' : 'observationer') + ' i alt</div></div>' +
      '<div class="stat-card"><div class="stat-label">' + ICONS.trophy(17) + ' Big Five</div>' +
      '<div class="stat-value">' + bfCount + '/5</div><div class="stat-sub">' + (5 - bfCount) + ' tilbage</div></div>' +
      '</div>';
    if (!total) {
      html += '<div class="empty-state">' + ICONS.camera(44) +
        '<div class="big">Ingen observationer endnu</div>' +
        '<div>Log dit første dyr med foto og GPS-position — alt bliver på denne enhed.</div>' +
        '<button class="btn btn-primary" data-action="log-sighting">' + ICONS.plus(20) + ' Log din første observation</button>' +
        '<button class="btn btn-ghost" data-action="demo-data" style="margin-top:4px">Indlæs eksempel-observationer</button>' +
        '</div>';
    } else {
      if (groups.bigFive.length) {
        html += '<div class="section-title">' + ICONS.trophy(22) + ' Big Five-observationer</div>';
        groups.bigFive.forEach(function (s) { html += sightingCard(s); });
      }
      if (groups.other.length) {
        html += '<div class="section-title plain">Andre observationer</div>';
        groups.other.forEach(function (s) { html += sightingCard(s); });
      }
    }
    return html + '</div>';
  }

  function viewSightingDetail(id) {
    var s = null;
    state.data.sightings.forEach(function (x) { if (x.id === id) s = x; });
    if (!s) return viewJournal();
    var sp = D.getSpecies(s.speciesId);
    var park = D.getPark(s.parkId);
    var html = '<div class="screen">' +
      '<button class="back-btn" data-action="back">' + ICONS.back() + ' Tilbage</button>' +
      '<div data-photo-large="' + esc(s.photoKey || '') + '" data-species="' + (sp ? sp.id : '') + '"></div>' +
      '<div class="detail-body">' +
      '<div class="detail-title">' + esc(sp ? sp.name : 'Ukendt') + '</div>' +
      '<div class="detail-sub">' + D.formatDate(s.ts) + ' kl. ' + D.formatTime(s.ts) + '</div>' +
      '<div class="detail-section"><h3>Detaljer</h3><div class="card" style="display:flex;flex-direction:column;gap:10px;font-size:14.5px">' +
      (park ? '<div style="display:flex;gap:8px;align-items:center;color:var(--muted)">' + ICONS.pin(16) + esc(park.name) + '</div>' : '') +
      (s.lat != null ? '<div style="display:flex;gap:8px;align-items:center;color:var(--green)">' + ICONS.navigate(16) + D.formatCoord(s.lat, s.lng) + '</div>' : '') +
      (s.notes ? '<div style="color:var(--muted);line-height:1.55">' + esc(s.notes) + '</div>' : '') +
      '</div></div>' +
      '<div class="detail-section" style="display:flex;flex-direction:column;gap:10px">' +
      (s.lat != null ? '<button class="btn btn-ghost btn-block" data-action="navigate-coords" data-lat="' + s.lat + '" data-lng="' + s.lng + '">' + ICONS.nav(18) + ' Åbn i Kort</button>' : '') +
      (sp ? '<button class="btn btn-ghost btn-block" data-action="open-species" data-id="' + sp.id + '">' + ICONS.book(18) + ' Artsinfo</button>' : '') +
      '<button class="btn btn-danger btn-block" data-action="delete-sighting" data-id="' + s.id + '">' + ICONS.trash(18) + ' Slet observation</button>' +
      '</div></div></div>';
    return html;
  }

  /* ---------------- bundnavigation ---------------- */
  function bottomNav() {
    var items = [['explore', 'Udforsk', 'compass'], ['map', 'Kort', 'map'], ['wildlife', 'Dyreliv', 'book'], ['journal', 'Dagbog', 'camera']];
    var html = '<nav class="bottom-nav">';
    items.forEach(function (it) {
      html += '<button class="nav-item' + (state.tab === it[0] ? ' active' : '') + '" data-action="tab" data-id="' + it[0] + '">' +
        ICONS[it[2]](24) + '<span>' + it[1] + '</span></button>';
    });
    return html + '</nav>';
  }

  /* ---------------- render ---------------- */
  function render() {
    teardownMap();
    stopAudio();
    var html = '';
    if (state.view) {
      if (state.view.type === 'park') html = viewParkDetail(state.view.id);
      else if (state.view.type === 'species') html = viewSpeciesDetail(state.view.id);
      else if (state.view.type === 'sighting') html = viewSightingDetail(state.view.id);
    } else if (state.tab === 'explore') html = viewExplore();
    else if (state.tab === 'map') html = viewMap();
    else if (state.tab === 'wildlife') html = viewWildlife();
    else html = viewJournal();
    app.innerHTML = html + bottomNav();
    hydratePhotos();
    if (state.tab === 'map' && !state.view) {
      var wrap = document.getElementById('map-wrap');
      var nav = app.querySelector('.bottom-nav');
      if (wrap) {
        wrap.style.height = Math.max(300, window.innerHeight - (nav ? nav.offsetHeight : 0)) + 'px';
      }
      updateOfflineBadge();
      requestAnimationFrame(initMap);
    }
  }

  function hydratePhotos() {
    Array.prototype.forEach.call(app.querySelectorAll('[data-photo]'), function (el) {
      var key = el.getAttribute('data-photo');
      var sp = D.getSpecies(el.getAttribute('data-species'));
      photoUrl(key, function (url) {
        var src = url || (sp ? 'assets/img/' + sp.id + '.jpg' : null);
        if (!src) return;
        el.innerHTML = imgTag(src, '', 'width:72px;height:72px;border-radius:12px;object-fit:cover;display:block');
      });
    });
    var large = app.querySelector('[data-photo-large]');
    if (large) {
      var key2 = large.getAttribute('data-photo-large');
      var sp2 = D.getSpecies(large.getAttribute('data-species'));
      photoUrl(key2, function (url) {
        if (url) large.innerHTML = imgTag(url, 'detail-hero');
        else if (sp2) large.innerHTML = speciesImg(sp2, 'detail-hero');
      });
    }
  }

  /* ---------------- kort (Leaflet + offline-fliser) ---------------- */
  var mapInstance = null;
  var tileLayerInstance = null;
  var mapLayers = { parks: null, lodges: null, sightings: null, route: null, me: null };
  var bundledTilesPromise = null;
  var bundledTiles = null;      // Set of "z/x/y" fra manifest.json
  var tileMemCache = {};        // key -> objectURL
  var tileErrorShown = false;
  var TILE_DB = 'tansaf-tiles';
  var TILE_STORE = 'tiles';
  var TILE_CACHE_MAX = 1500;

  function teardownMap() {
    if (mapInstance) {
      try { mapInstance.remove(); } catch (e) {}
      mapInstance = null;
      tileLayerInstance = null;
    }
    mapLayers = { parks: null, lodges: null, sightings: null, route: null, me: null };
  }

  /* --- flise-cache i IndexedDB: fliser set online virker offline senere --- */
  var tileDbPromise = null;
  function tileDb() {
    if (!window.indexedDB) return Promise.resolve(null);
    if (!tileDbPromise) {
      tileDbPromise = new Promise(function (resolve) {
        try {
          var req = indexedDB.open(TILE_DB, 1);
          req.onupgradeneeded = function () {
            var store = req.result.createObjectStore(TILE_STORE);
            store.createIndex('t', 't');
          };
          req.onsuccess = function () { resolve(req.result); };
          req.onerror = function () { resolve(null); };
        } catch (e) { resolve(null); }
      });
    }
    return tileDbPromise;
  }

  function tileCacheGet(key) {
    return tileDb().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        try {
          var req = db.transaction(TILE_STORE, 'readonly').objectStore(TILE_STORE).get(key);
          req.onsuccess = function () { resolve(req.result ? req.result.b : null); };
          req.onerror = function () { resolve(null); };
        } catch (e) { resolve(null); }
      });
    });
  }

  function tileCachePut(key, blob) {
    return tileDb().then(function (db) {
      if (!db) return;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(TILE_STORE, 'readwrite');
          tx.objectStore(TILE_STORE).put({ b: blob, t: Date.now() }, key);
          tx.oncomplete = function () { pruneTileCache(db).then(resolve, resolve); };
          tx.onerror = function () { resolve(); };
        } catch (e) { resolve(); }
      });
    });
  }

  function pruneTileCache(db) {
    return new Promise(function (resolve) {
      try {
        var tx = db.transaction(TILE_STORE, 'readwrite');
        var store = tx.objectStore(TILE_STORE);
        var countReq = store.count();
        countReq.onsuccess = function () {
          if (countReq.result <= TILE_CACHE_MAX) { resolve(); return; }
          var removed = 0;
          var cursorReq = store.index('t').openCursor();
          cursorReq.onsuccess = function () {
            var cursor = cursorReq.result;
            if (cursor && removed < 300) { cursor.delete(); removed++; cursor.continue(); }
            else resolve();
          };
          cursorReq.onerror = function () { resolve(); };
        };
        countReq.onerror = function () { resolve(); };
        tx.oncomplete = function () { resolve(); };
      } catch (e) { resolve(); }
    });
  }

  /* --- offline-først fliselag: cache → medfølgende fliser → netværk (og cache) --- */
  var TILE_BASES = {
    sat: {
      service: 'World_Imagery',
      attribution: '&copy; Esri, Maxar, Earthstar Geographics'
    },
    map: {
      service: 'World_Street_Map',
      attribution: '&copy; Esri, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>-bidragydere'
    }
  };

  // Esri REST tile URL: note the {z}/{y}/{x} order
  function esriTileUrl(base, coords) {
    return 'https://server.arcgisonline.com/ArcGIS/rest/services/' +
      TILE_BASES[base].service + '/MapServer/tile/' + coords.z + '/' + coords.y + '/' + coords.x;
  }

  function loadTileImage(fullKey, coords, img, base) {
    if (tileMemCache[fullKey]) { img.src = tileMemCache[fullKey]; return Promise.resolve(); }
    return tileCacheGet(fullKey).then(function (blob) {
      if (blob) {
        var url = URL.createObjectURL(blob);
        tileMemCache[fullKey] = url;
        img.src = url;
        return;
      }
      if (bundledTiles && bundledTiles.has(fullKey)) {
        img.src = 'assets/tiles/' + fullKey + '.jpg';
        return;
      }
      if (typeof fetch !== 'function') throw new Error('netværk utilgængeligt');
      return fetch(esriTileUrl(base, coords)).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      }).then(function (blob) {
        var url = URL.createObjectURL(blob);
        tileMemCache[fullKey] = url;
        img.src = url;
        tileCachePut(fullKey, blob).catch(function () {});
      });
    });
  }

  function createOfflineTileLayer(base) {
    var OfflineTiles = L.GridLayer.extend({
      createTile: function (coords, done) {
        var img = document.createElement('img');
        img.alt = '';
        img.setAttribute('role', 'presentation');
        var fullKey = base + '/' + coords.z + '/' + coords.x + '/' + coords.y;
        img.dataset.tileKey = fullKey;
        var finished = false;
        function finish(err) {
          if (finished) return;
          finished = true;
          done(err, img);
        }
        img.onload = function () { finish(null); };
        img.onerror = function () { finish(new Error('flis fejlede: ' + fullKey)); };
        loadTileImage(fullKey, coords, img, base).catch(function (err) { finish(err); });
        return img;
      }
    });
    var layer = new OfflineTiles({
      minZoom: 3,
      maxZoom: 19,
      attribution: TILE_BASES[base].attribution
    });
    layer.on('tileerror', function () {
      if (!tileErrorShown) {
        tileErrorShown = true;
        toast('Nogle kortfliser kunne ikke indlæses — de vises, når du har internet');
      }
    });
    layer.on('tileunload', function (e) {
      var tile = e.tile;
      if (!tile) return;
      var key = tile.dataset ? tile.dataset.tileKey : null;
      if (key && tileMemCache[key]) {
        try { URL.revokeObjectURL(tileMemCache[key]); } catch (err) {}
        delete tileMemCache[key];
      }
    });
    return layer;
  }

  function loadBundledManifest() {
    if (bundledTilesPromise) return bundledTilesPromise;
    bundledTiles = new Set();
    if (typeof fetch !== 'function') { bundledTilesPromise = Promise.resolve(); return bundledTilesPromise; }
    bundledTilesPromise = fetch('assets/tiles/manifest.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (m) {
        if (m && m.tiles) m.tiles.forEach(function (t) { bundledTiles.add(t); });
      })
      .catch(function () {});
    return bundledTilesPromise;
  }

  function msIcon(className, html, size) {
    return L.divIcon({
      className: 'ms-divicon',
      html: '<div class="ms-marker ' + className + '">' + html + '</div>',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -size / 2 - 2]
    });
  }

  function sightingPopupHtml(s, sp) {
    var park = D.getPark(s.parkId);
    var img = (s.photoKey && photoCache[s.photoKey]) ? photoCache[s.photoKey] : 'assets/img/' + sp.id + '.jpg';
    return '<div class="map-popup">' +
      '<img class="mp-img" src="' + esc(img) + '" alt="">' +
      '<div class="mp-title">' + esc(sp.name) + (sp.bigFive ? ' ' + ICONS.trophy(13) : '') + '</div>' +
      '<div class="mp-sub">' + D.formatDate(s.ts) + ' kl. ' + D.formatTime(s.ts) + (park ? ' · ' + esc(park.name) : '') + '</div>' +
      '<div class="mp-coords">' + D.formatCoord(s.lat, s.lng) + '</div>' +
      '<button class="mp-btn" data-action="open-sighting" data-id="' + s.id + '">Åbn observation</button>' +
      '</div>';
  }

  function refreshMapMarkers() {
    if (!mapInstance || !window.L) return;
    Object.keys(mapLayers).forEach(function (k) {
      if (mapLayers[k]) { try { mapInstance.removeLayer(mapLayers[k]); } catch (e) {} mapLayers[k] = null; }
    });

    // Parker
    mapLayers.parks = L.layerGroup();
    D.PARKS.forEach(function (p) {
      var m = L.marker([p.lat, p.lng], { icon: msIcon('ms-park', ICONS.pin(14), 28), title: p.name });
      m.bindPopup(function () {
        return '<div class="map-popup"><div class="mp-title">' + esc(p.name) + '</div>' +
          '<div class="mp-sub">' + esc(p.size) + ' · ' + esc(p.tag) + '</div>' +
          '<button class="mp-btn" data-action="open-park" data-id="' + p.id + '">Åbn parkguide</button></div>';
      });
      m.addTo(mapLayers.parks);
    });
    mapLayers.parks.addTo(mapInstance);

    // Lodges og camps
    if (state.mapLayers.lodges || state.mapLayers.camps) {
      var group = L.layerGroup();
      D.LODGINGS.forEach(function (l) {
        var isCamp = l.type === 'Camp';
        if (isCamp && !state.mapLayers.camps) return;
        if (!isCamp && !state.mapLayers.lodges) return;
        var m = L.marker([l.lat, l.lng], {
          icon: msIcon(isCamp ? 'ms-lodge ms-camp' : 'ms-lodge', isCamp ? ICONS.tent(14) : ICONS.home(14), 28),
          title: l.name
        });
        m.bindPopup(function () {
          return '<div class="map-popup"><div class="mp-title">' + esc(l.name) + '</div>' +
            '<div class="mp-sub">' + esc(l.type) + (l.verified ? ' · Verificeret' : '') + '</div>' +
            '<button class="mp-btn" data-action="navigate" data-id="' + l.id + '">Navigér hertil</button></div>';
        });
        m.addTo(group);
      });
      mapLayers.lodges = group;
      group.addTo(mapInstance);
    }

    // Observationer (med GPS) + rute mellem dem
    if (state.mapLayers.sightings) {
      var sGroup = L.layerGroup();
      D.sightingsWithCoords(state.data).forEach(function (s) {
        var sp = D.getSpecies(s.speciesId);
        if (!sp) return;
        var m = L.marker([s.lat, s.lng], {
          icon: msIcon('ms-sighting' + (sp.bigFive ? ' ms-bigfive' : ''), ICONS.paw(17), 34),
          title: sp.name,
          zIndexOffset: 500
        });
        m.bindPopup(function () { return sightingPopupHtml(s, sp); });
        m.addTo(sGroup);
      });
      mapLayers.sightings = sGroup;
      sGroup.addTo(mapInstance);

      var pts = D.routePoints(state.data);
      if (pts.length > 1) {
        mapLayers.route = L.polyline(pts, {
          color: '#e8963c', weight: 3, opacity: 0.75, dashArray: '2 8', lineCap: 'round'
        }).addTo(mapInstance);
      }
    }

    // Min position
    if (state.mePos) {
      mapLayers.me = L.marker(state.mePos, {
        icon: msIcon('ms-me', '', 20),
        zIndexOffset: 1000,
        interactive: false
      }).addTo(mapInstance);
    }
  }

  function initMap() {
    var el = document.getElementById('map');
    if (!el || mapInstance) return;
    if (!window.L) {
      el.innerHTML = '<div class="map-fallback">Kortbiblioteket kunne ikke indlæses.</div>';
      return;
    }
    try {
      mapInstance = L.map(el, {
        zoomControl: false,
        attributionControl: false,
        minZoom: 3,
        maxZoom: 18,
        worldCopyJump: true,
        zoomSnap: 0.5
      });
      L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(mapInstance);
      if (state.mapView) {
        mapInstance.setView(state.mapView.center, state.mapView.zoom);
      } else {
        var pts = D.PARKS.map(function (p) { return [p.lat, p.lng]; });
        D.sightingsWithCoords(state.data).forEach(function (s) { pts.push([s.lat, s.lng]); });
        mapInstance.fitBounds(L.latLngBounds(pts), { padding: [24, 24], maxZoom: 8 });
      }
      mapInstance.on('moveend', function () {
        if (!mapInstance) return;
        var c = mapInstance.getCenter();
        state.mapView = { center: [c.lat, c.lng], zoom: mapInstance.getZoom() };
      });
      refreshMapMarkers();
      loadBundledManifest().then(function () {
        if (!mapInstance) return;
        tileLayerInstance = createOfflineTileLayer(state.mapBase);
        tileLayerInstance.addTo(mapInstance);
      });
      // Hydrér fotos til popups (async)
      D.sightingsWithCoords(state.data).forEach(function (s) {
        if (s.photoKey) photoUrl(s.photoKey, function () {});
      });
      setTimeout(function () { if (mapInstance) mapInstance.invalidateSize(); }, 60);
    } catch (e) {
      el.innerHTML = '<div class="map-fallback">Kortet kunne ikke initialiseres: ' + esc(e.message || e) + '</div>';
    }
  }

  function locateMe() {
    toast('Henter din position…');
    getPosition().then(function (pos) {
      state.mePos = [pos.lat, pos.lng];
      state.mapView = { center: [pos.lat, pos.lng], zoom: Math.max(state.mapView ? state.mapView.zoom : 8, 12) };
      if (mapInstance) {
        refreshMapMarkers();
        mapInstance.flyTo([pos.lat, pos.lng], state.mapView.zoom);
      } else {
        render();
      }
      toast('Position fundet');
    }).catch(function (err) {
      toast('GPS fejlede: ' + (err.message || err));
    });
  }

  function updateOfflineBadge() {
    var badge = document.getElementById('map-offline-badge');
    if (badge) badge.style.display = navigator.onLine === false ? 'inline-block' : 'none';
  }

  /* ---------------- modaler ---------------- */
  var draft = null;
  function closeModal() { modalRoot.innerHTML = ''; draft = null; }

  function openLogSighting(speciesId) {
    draft = {
      speciesId: speciesId || null,
      parkId: state.selectedPark || 'serengeti',
      photoData: null,
      lat: null, lng: null,
      notes: '',
      locStatus: null,
      pickerQuery: ''
    };
    renderLogSheet();
  }

  function renderLogSheet() {
    var speciesList = D.filterSpecies(D.SPECIES, { query: draft.pickerQuery });
    var html = '<div class="modal-backdrop"><div class="sheet">' +
      '<h2>Log observation <button class="sheet-close" data-action="close-modal">' + ICONS.close() + '</button></h2>' +

      '<div class="field"><label>Art</label>' +
      '<div class="search-box" style="margin-bottom:8px">' + ICONS.search(18) +
      '<input type="text" placeholder="Søg efter arter..." value="' + esc(draft.pickerQuery) + '" data-action="picker-search"></div>' +
      '<div class="species-picker-list">';
    speciesList.forEach(function (s) {
      html += '<button class="species-picker-item' + (draft.speciesId === s.id ? ' selected' : '') + '" data-action="pick-species" data-id="' + s.id + '">' +
        speciesImg(s) + '<div><div class="n">' + esc(s.name) + (s.bigFive ? ' ' + ICONS.trophy(13) : '') + '</div>' +
        '<div class="l">' + esc(s.latin) + '</div></div></button>';
    });
    html += '</div></div>' +

      '<div class="field"><label>Foto</label>' +
      (draft.photoData
        ? '<div class="photo-preview-wrap"><img class="photo-preview" src="' + draft.photoData + '" alt="">' +
          '<button class="photo-remove" data-action="remove-photo">' + ICONS.close(16) + '</button></div>'
        : '<div class="photo-inputs">' +
          '<button class="photo-btn" data-action="pick-photo-camera">' + ICONS.camera(26) + ' Tag billede</button>' +
          '<button class="photo-btn" data-action="pick-photo-gallery">' + ICONS.image(26) + ' Vælg billede</button>' +
          '</div>') +
      '<input type="file" accept="image/*" capture="environment" id="photo-camera-input" style="display:none">' +
      '<input type="file" accept="image/*" id="photo-gallery-input" style="display:none">' +
      '</div>' +

      '<div class="field"><label>Park</label><select data-action="pick-park">';
    D.PARKS.forEach(function (p) {
      html += '<option value="' + p.id + '"' + (draft.parkId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>';
    });
    html += '</select></div>' +

      '<div class="field"><label>GPS-position</label>' +
      '<div class="loc-row">' +
      '<div class="field"><input type="number" step="any" placeholder="Breddegrad" value="' + (draft.lat != null ? draft.lat : '') + '" data-action="lat-input"></div>' +
      '<div class="field"><input type="number" step="any" placeholder="Længdegrad" value="' + (draft.lng != null ? draft.lng : '') + '" data-action="lng-input"></div>' +
      '<button class="icon-btn" type="button" data-action="use-gps" aria-label="Brug min position">' + ICONS.locate(20) + '</button>' +
      '</div>' +
      '<div class="loc-status ' + (draft.locStatus ? draft.locStatus.cls : '') + '">' + (draft.locStatus ? esc(draft.locStatus.msg) : '') + '</div>' +
      '</div>' +

      '<div class="field"><label>Noter (valgfri)</label>' +
      '<textarea placeholder="Adfærd, vejr, flokstørrelse..." data-action="notes-input">' + esc(draft.notes) + '</textarea></div>' +

      '<button class="btn btn-primary btn-block" data-action="save-sighting"' + (draft.speciesId ? '' : ' disabled') + '>' +
      ICONS.check(20) + ' Gem observation</button>' +
      '</div></div>';
    modalRoot.innerHTML = html;
    bindFileInputs();
  }

  function bindFileInputs() {
    ['photo-camera-input', 'photo-gallery-input'].forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      input.addEventListener('change', function () {
        if (!input.files || !input.files[0]) return;
        compressImage(input.files[0], function (dataUrl) {
          if (!dataUrl) { toast('Kunne ikke læse billedet'); return; }
          draft.photoData = dataUrl;
          renderLogSheet();
        });
      });
    });
  }

  function openExport() {
    var payload = {
      app: 'Tanzania Safari Atlas',
      exportedAt: new Date().toISOString(),
      speciesSeen: Object.keys(state.data.spotted),
      sightings: state.data.sightings.map(function (s) {
        var sp = D.getSpecies(s.speciesId);
        var park = D.getPark(s.parkId);
        return {
          species: sp ? sp.name : s.speciesId,
          latin: sp ? sp.latin : null,
          park: park ? park.name : s.parkId,
          datetime: new Date(s.ts).toISOString(),
          lat: s.lat, lng: s.lng,
          notes: s.notes || null,
          hasPhoto: !!s.photoKey
        };
      })
    };
    var text = JSON.stringify(payload, null, 2);
    modalRoot.innerHTML = '<div class="modal-backdrop"><div class="sheet">' +
      '<h2>Eksportér dagbog <button class="sheet-close" data-action="close-modal">' + ICONS.close() + '</button></h2>' +
      '<p class="about-text" style="margin-bottom:12px">Dine observationer som JSON. Fotos bliver på denne enhed; kopiér teksten for at sikkerhedskopiere.</p>' +
      '<textarea class="export-area" id="export-text" readonly>' + esc(text) + '</textarea>' +
      '<div style="display:flex;gap:10px;margin-top:14px">' +
      '<button class="btn btn-primary" style="flex:1" data-action="copy-export">' + ICONS.copy(18) + ' Kopiér</button>' +
      '<button class="btn btn-ghost" style="flex:1" data-action="close-modal">Luk</button>' +
      '</div></div></div>';
  }

  function creditDisplayName(id) {
    if (id.indexOf('park-') === 0) {
      var p = D.getPark(id.slice(5));
      return p ? p.name : id;
    }
    var s = D.getSpecies(id);
    return s ? s.name : id;
  }

  function openAbout() {
    modalRoot.innerHTML = '<div class="modal-backdrop"><div class="sheet">' +
      '<h2>Om <button class="sheet-close" data-action="close-modal">' + ICONS.close() + '</button></h2>' +
      '<p class="about-text">Tanzania Safari Atlas — en feltguide til dyrelivet i Tanzanias nationalparker. ' +
      'Log observationer med fotos og GPS, følg Big Five, og se hvilke parker der er bedst til hver art. ' +
      'Alle data og fotos gemmes kun lokalt på denne enhed.</p>' +
      '<div class="detail-section"><h3>Billedkreditering</h3><div class="credits-list" id="credits-list">Indlæser…</div></div>' +
      '<button class="btn btn-ghost btn-block" style="margin-top:16px" data-action="close-modal">Luk</button>' +
      '</div></div>';
    fetch('assets/img/credits.json').then(function (r) { return r.json(); }).then(function (credits) {
      var el = document.getElementById('credits-list');
      if (!el) return;
      var html = '';
      credits.forEach(function (c) {
        html += '<div>' + esc(creditDisplayName(c.name)) + ' — <a href="' + esc(c.source) + '" target="_blank" rel="noopener">' + esc(c.license || 'Wikimedia Commons') + '</a></div>';
      });
      el.innerHTML = html || 'Ingen krediteringsfil medfølger.';
    }).catch(function () {
      var el = document.getElementById('credits-list');
      if (el) el.textContent = 'Billedkreditering: se CREDITS.md i app-kildekoden.';
    });
  }

  /* ---------------- handlinger ---------------- */
  function pushView(v) {
    state.viewStack.push(state.view);
    state.view = v;
    render();
  }

  function navigate(url) {
    try { window.location.href = url; }
    catch (e) { toast('Kunne ikke åbne kort'); }
  }

  function saveSighting() {
    if (!draft || !draft.speciesId) return;
    var speciesId = draft.speciesId;
    var photoData = draft.photoData;
    var s = {
      id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      speciesId: speciesId,
      parkId: draft.parkId,
      ts: Date.now(),
      lat: draft.lat, lng: draft.lng,
      notes: draft.notes || '',
      photoKey: null
    };
    var finish = function () {
      state.data.sightings.unshift(s);
      state.data.spotted[speciesId] = new Date().toISOString();
      saveState();
      closeModal();
      state.tab = 'journal';
      state.view = null;
      state.viewStack = [];
      render();
      toast('Observation gemt — ' + D.getSpecies(speciesId).name + ' krydset af!');
      haptic();
    };
    if (photoData) {
      s.photoKey = 'p' + s.id;
      idbPut(s.photoKey, photoData).then(finish).catch(function () {
        s.photoKey = null;
        finish();
        toast('Gemt uden foto (lagerfejl)');
      });
    } else {
      finish();
    }
  }

  function deleteSighting(id) {
    var idx = -1;
    state.data.sightings.forEach(function (s, i) { if (s.id === id) idx = i; });
    if (idx === -1) return;
    var s = state.data.sightings[idx];
    state.data.sightings.splice(idx, 1);
    if (s.photoKey) { idbDel(s.photoKey).catch(function () {}); delete photoCache[s.photoKey]; }
    saveState();
    state.view = state.viewStack.pop() || null;
    render();
    toast('Observation slettet');
  }

  function loadDemoData() {
    var now = Date.now();
    var demo = [
      { speciesId: 'african-buffalo', parkId: 'serengeti', ts: now - 1000 * 60 * 60 * 3, lat: -2.31458, lng: 34.83831, notes: 'Flok på ca. 40 ved Seronera-floden.' },
      { speciesId: 'steenbok', parkId: 'serengeti', ts: now - 1000 * 60 * 60 * 5, lat: -2.31458, lng: 34.83831, notes: '' },
      { speciesId: 'thomsons-gazelle', parkId: 'serengeti', ts: now - 1000 * 60 * 60 * 6, lat: -2.31458, lng: 34.83831, notes: 'Stor flok på sletten.' }
    ];
    demo.forEach(function (d, i) {
      state.data.sightings.unshift({
        id: 'demo' + i + now.toString(36),
        speciesId: d.speciesId, parkId: d.parkId, ts: d.ts,
        lat: d.lat, lng: d.lng, notes: d.notes, photoKey: null
      });
      state.data.spotted[d.speciesId] = new Date(d.ts).toISOString();
    });
    saveState();
    render();
    toast('Eksempel-observationer indlæst');
  }

  document.addEventListener('click', function (e) {
    if (e.target.classList && e.target.classList.contains('modal-backdrop')) { closeModal(); return; }
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');

    switch (action) {
      case 'close-modal': closeModal(); break;
      case 'tab':
        state.tab = id; state.view = null; state.viewStack = []; state.parkPickerOpen = false;
        render();
        break;
      case 'back':
        state.view = state.viewStack.pop() || null;
        render();
        break;
      case 'open-park': pushView({ type: 'park', id: id }); break;
      case 'open-species': pushView({ type: 'species', id: id }); break;
      case 'open-sighting': pushView({ type: 'sighting', id: id }); break;
      case 'park-species':
        state.tab = 'wildlife';
        state.view = null; state.viewStack = [];
        state.speciesPark = id;
        state.speciesCat = 'all';
        state.speciesQuery = '';
        render();
        break;
      case 'clear-park-filter':
        state.speciesPark = null;
        render();
        break;
      case 'species-cat': state.speciesCat = id; render(); break;
      case 'map-layer':
        state.mapLayers[id] = !state.mapLayers[id];
        render();
        break;
      case 'map-base':
        if (state.mapBase !== id) {
          state.mapBase = id;
          render();
        }
        break;
      case 'map-zoom-in':
        if (mapInstance) mapInstance.zoomIn();
        break;
      case 'map-zoom-out':
        if (mapInstance) mapInstance.zoomOut();
        break;
      case 'map-locate': locateMe(); break;
      case 'play-audio': toggleAudio(el); break;
      case 'toggle-park-picker': state.parkPickerOpen = !state.parkPickerOpen; render(); break;
      case 'select-park':
        state.selectedPark = id;
        state.parkPickerOpen = false;
        var selectedParkObj = D.getPark(id);
        if (selectedParkObj) state.mapView = { center: [selectedParkObj.lat, selectedParkObj.lng], zoom: 9 };
        render();
        break;
      case 'toggle-spotted':
        if (state.data.spotted[id]) {
          delete state.data.spotted[id];
          toast('Fjernet fra listen over sete');
        } else {
          state.data.spotted[id] = new Date().toISOString();
          toast('Krydset af — ' + D.getSpecies(id).name + '!');
          haptic();
        }
        saveState();
        render();
        break;
      case 'log-sighting': openLogSighting(id || null); break;
      case 'pick-species': draft.speciesId = id; renderLogSheet(); break;
      case 'pick-photo-camera': document.getElementById('photo-camera-input').click(); break;
      case 'pick-photo-gallery': document.getElementById('photo-gallery-input').click(); break;
      case 'remove-photo': draft.photoData = null; renderLogSheet(); break;
      case 'use-gps':
        draft.locStatus = { cls: 'busy', msg: 'Henter GPS-position…' };
        renderLogSheet();
        getPosition().then(function (pos) {
          draft.lat = Math.round(pos.lat * 100000) / 100000;
          draft.lng = Math.round(pos.lng * 100000) / 100000;
          var near = D.nearestPark(draft.lat, draft.lng);
          if (near.park && near.distanceKm < 120) draft.parkId = near.park.id;
          draft.locStatus = {
            cls: 'ok',
            msg: 'Position fundet' + (near.park ? ' — nærmeste park: ' + near.park.name + ' (' + Math.round(near.distanceKm) + ' km)' : '')
          };
          renderLogSheet();
        }).catch(function (err) {
          draft.locStatus = { cls: 'err', msg: 'GPS fejlede: ' + (err.message || err) + ' — indtast koordinater manuelt.' };
          renderLogSheet();
        });
        break;
      case 'save-sighting': saveSighting(); break;
      case 'delete-sighting': deleteSighting(id); break;
      case 'navigate':
        var l = null;
        D.LODGINGS.forEach(function (x) { if (x.id === id) l = x; });
        if (l) navigate('geo:' + l.lat + ',' + l.lng + '?q=' + encodeURIComponent(l.name));
        break;
      case 'navigate-coords':
        navigate('geo:' + el.getAttribute('data-lat') + ',' + el.getAttribute('data-lng'));
        break;
      case 'export': openExport(); break;
      case 'copy-export':
        var ta = document.getElementById('export-text');
        if (ta) {
          ta.focus(); ta.select();
          var done = function () { toast('Kopieret til udklipsholder'); };
          var fail = function () { toast('Kopiering fejlede — marker og kopiér manuelt'); };
          try {
            if (document.execCommand('copy')) done(); else fail();
          } catch (err) {
            if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(done, fail);
            else fail();
          }
        }
        break;
      case 'demo-data': loadDemoData(); break;
      case 'about': openAbout(); break;
    }
  });

  document.addEventListener('input', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'species-search') {
      state.speciesQuery = el.value;
      var pos = el.selectionStart;
      render();
      var s2 = document.getElementById('species-search');
      if (s2) { s2.focus(); try { s2.setSelectionRange(pos, pos); } catch (err) {} }
    } else if (action === 'picker-search') {
      draft.pickerQuery = el.value;
      renderLogSheet();
      var p2 = document.querySelector('[data-action="picker-search"]');
      if (p2) { p2.focus(); try { p2.setSelectionRange(el.value.length, el.value.length); } catch (err) {} }
    } else if (action === 'lat-input') {
      draft.lat = el.value === '' ? null : parseFloat(el.value);
    } else if (action === 'lng-input') {
      draft.lng = el.value === '' ? null : parseFloat(el.value);
    } else if (action === 'notes-input') {
      draft.notes = el.value;
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    if (el.getAttribute('data-action') === 'pick-park' && draft) {
      draft.parkId = el.value;
    }
  });

  /* ---------------- start ---------------- */
  loadState();
  render();

  window.addEventListener('resize', function () {
    var wrap = document.getElementById('map-wrap');
    var nav = app.querySelector('.bottom-nav');
    if (wrap && nav) {
      wrap.style.height = Math.max(300, window.innerHeight - nav.offsetHeight) + 'px';
    }
    if (mapInstance) {
      setTimeout(function () { if (mapInstance) mapInstance.invalidateSize(); }, 120);
    }
  });
  window.addEventListener('online', updateOfflineBadge);
  window.addEventListener('offline', updateOfflineBadge);
})();
