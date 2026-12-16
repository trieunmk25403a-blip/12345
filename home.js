// =============================================
// DANH SÁCH 168 XÃ/PHƯỜNG
// =============================================
const WARD_LIST = [
    "Phường Sài Gòn","Phường Tân Định","Phường Bến Thành","Phường Cầu Ông Lãnh","Phường Bàn Cờ",
    "Phường Xuân Hòa","Phường Nhiêu Lộc","Phường Xóm Chiếu","Phường Khánh Hội","Phường Vĩnh Hội",
    "Phường Chợ Quán","Phường An Đông","Phường Chợ Lớn","Phường Bình Tây","Phường Bình Tiên",
    "Phường Bình Phú","Phường Phú Lâm","Phường Tân Thuận","Phường Phú Thuận","Phường Tân Mỹ",
    "Phường Tân Hưng","Phường Chánh Hưng","Phường Phú Định","Phường Bình Đông","Phường Diên Hồng",
    "Phường Vườn Lài","Phường Hòa Hưng","Phường Minh Phụng","Phường Bình Thới","Phường Hòa Bình",
    "Phường Phú Thọ","Phường Đông Hưng Thuận","Phường Trung Mỹ Tây","Phường Tân Thới Hiệp",
    "Phường Thới An","Phường An Phú Đông","Phường An Lạc","Phường Bình Tân","Phường Tân Tạo",
    "Phường Bình Trị Đông","Phường Bình Hưng Hòa","Phường Gia Định","Phường Bình Thạnh",
    "Phường Bình Lợi Trung","Phường Thạnh Mỹ Tây","Phường Bình Quới","Phường Hạnh Thông",
    "Phường An Nhơn","Phường Gò Vấp","Phường An Hội Đông","Phường Thông Tây Hội",
    "Phường An Hội Tây","Phường Đức Nhuận","Phường Cầu Kiệu","Phường Phú Nhuận",
    "Phường Tân Sơn Hòa","Phường Tân Sơn Nhất","Phường Tân Hòa","Phường Bảy Hiền",
    "Phường Tân Bình","Phường Tân Sơn","Phường Tây Thạnh","Phường Tân Sơn Nhì",
    "Phường Phú Thọ Hòa","Phường Tân Phú","Phường Phú Thạnh","Phường Hiệp Bình",
    "Phường Thủ Đức","Phường Tam Bình","Phường Linh Xuân","Phường Tăng Nhơn Phú",
    "Phường Long Bình","Phường Long Phước","Phường Long Trường","Phường Cát Lái",
    "Phường Bình Trưng","Phường Phước Long","Phường An Khánh","Phường Đông Hòa",
    "Phường Dĩ An","Phường Tân Đông Hiệp","Phường An Phú","Phường Bình Hòa",
    "Phường Lái Thiêu","Phường Thuận An","Phường Thuận Giao","Phường Thủ Dầu Một",
    "Phường Phú Lợi","Phường Chánh Hiệp","Phường Bình Dương","Phường Hòa Lợi",
    "Phường Phú An","Phường Tây Nam","Phường Long Nguyên","Phường Bến Cát",
    "Phường Chánh Phú Hòa","Phường Vĩnh Tân","Phường Bình Cơ","Phường Tân Uyên",
    "Phường Tân Hiệp","Phường Tân Khánh","Phường Vũng Tàu","Phường Tam Thắng",
    "Phường Rạch Dừa","Phường Phước Thắng","Phường Long Hương","Phường Bà Rịa",
    "Phường Tam Long","Phường Tân Hải","Phường Tân Phước","Phường Phú Mỹ",
    "Phường Tân Thành","Xã Vĩnh Lộc","Xã Tân Vĩnh Lộc","Xã Bình Lợi",
    "Xã Tân Nhựt","Xã Bình Chánh","Xã Hưng Long","Xã Bình Hưng","Xã Bình Khánh",
    "Xã An Thới Đông","Xã Cần Giờ","Xã Củ Chi","Xã Tân An Hội","Xã Thái Mỹ",
    "Xã An Nhơn Tây","Xã Nhuận Đức","Xã Phú Hòa Đông","Xã Bình Mỹ",
    "Xã Đông Thạnh","Xã Hóc Môn","Xã Xuân Thới Sơn","Xã Bà Điểm","Xã Nhà Bè",
    "Xã Hiệp Phước","Xã Thường Tân","Xã Bắc Tân Uyên","Xã Phú Giáo",
    "Xã Phước Hòa","Xã Phước Thành","Xã An Long","Xã Trừ Văn Thố","Xã Bàu Bàng",
    "Xã Long Hòa","Xã Thanh An","Xã Dầu Tiếng","Xã Minh Thạnh","Xã Châu Pha",
    "Xã Long Hải","Xã Long Điền","Xã Phước Hải","Xã Đất Đỏ","Xã Nghĩa Thành",
    "Xã Ngãi Giao","Xã Kim Long","Xã Châu Đức","Xã Bình Giã","Xã Xuân Sơn","Xã Hồ Tràm",
    "Xã Xuyên Mộc","Xã Hòa Hội","Xã Bàu Lâm","Đặc khu Côn Đảo",
    "Xã Bình Châu","Xã Hòa Hiệp","Xã Long Sơn","Xã Thạnh An","Phường Thới Hòa"
];

// =============================================
// GLOBAL DATA
// =============================================
let siteData = {};
let wardsData = [];
let featuredData = [];
let newsData = [];

// =============================================
// NAVBAR SCROLL
// =============================================
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// =============================================
// =============================================
// INTERACTIVE OVERVIEW MAP
// =============================================
let overviewMap = null;
let overviewGeoLayer = null;

function initOverviewMap() {
    if (overviewMap) return; // already initialized
    const mapEl = document.getElementById('overview-map');
    if (!mapEl) return;

    overviewMap = L.map('overview-map', {
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: true,
        dragging: true,
        touchZoom: true,
        doubleClickZoom: false,
        zoomSnap: 0.5
    }).setView([10.85, 106.75], 9);

    // Light basemap (Esri World Light Gray Base - no API key required)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        maxNativeZoom: 16
    }).addTo(overviewMap);

    // Small zoom control bottom-right
    L.control.zoom({ position: 'bottomright' }).addTo(overviewMap);

    // Load GeoJSON
    fetch('hcm_168_wards.json')
        .then(r => r.json())
        .then(data => {
            window.geoData = data;
            renderOverviewGeoJSON(data);
        }).catch(() => {});

    // =============================================
    // QUẦN ĐẢO HOÀNG SA & TRƯỜNG SA
    // =============================================
    addParacelSpratlyIslands(overviewMap);
}

function addParacelSpratlyIslands(map) {
    if (!map) return;

    // --- Hoàng Sa (Paracel Islands) ---
    var hoangSaCenter = [16.5, 112.0];
    var hoangSaBounds = [[15.6, 111.0], [17.2, 113.0]];

    // Rectangle border
    L.rectangle(hoangSaBounds, {
        color: '#d32f2f',
        weight: 2,
        fillColor: 'rgba(211, 47, 47, 0.08)',
        fillOpacity: 0.08,
        dashArray: '6, 4',
        interactive: false
    }).addTo(map);

    // Inner island dots (representative positions)
    var hoangSaIslands = [
        [16.83, 112.34], // Phú Lâm
        [16.50, 112.00], // Hoàng Sa
        [16.04, 111.60], // Tri Tôn
        [16.45, 111.60], // Đảo Cây
        [16.96, 112.33], // Đảo Linh Côn
        [16.56, 112.50], // Đảo Quang Hòa
        [16.34, 111.76], // Đảo Duy Mộng
        [15.78, 111.20]  // Đảo Bom Bay
    ];

    hoangSaIslands.forEach(function(pos) {
        L.circleMarker(pos, {
            radius: 3,
            fillColor: '#d32f2f',
            color: '#b71c1c',
            weight: 1,
            fillOpacity: 0.8,
            interactive: false
        }).addTo(map);
    });

    // Label marker
    var hsIcon = L.divIcon({
        className: 'island-label-icon',
        html: '<div class="island-label hoangsa-label">' +
              '<div class="island-label-title">QUẦN ĐẢO</div>' +
              '<div class="island-label-name">HOÀNG SA</div>' +
              '<div class="island-label-sub">(Việt Nam)</div>' +
              '</div>',
        iconSize: [140, 60],
        iconAnchor: [70, 70]
    });
    L.marker(hoangSaCenter, { icon: hsIcon })
        .addTo(map)
        .bindPopup(
            '<div class="island-popup">' +
            '<h3>🇻🇳 Quần đảo Hoàng Sa</h3>' +
            '<p><strong>Tên quốc tế:</strong> Paracel Islands</p>' +
            '<p><strong>Vị trí:</strong> 15°45\' – 17°15\'N, 111° – 113°E</p>' +
            '<p><strong>Diện tích:</strong> ~7.75 km² (đất liền)</p>' +
            '<p><strong>Số đảo:</strong> Hơn 30 đảo, bãi đá, bãi cát</p>' +
            '<p><strong>Thuộc:</strong> Huyện Hoàng Sa, TP. Đà Nẵng</p>' +
            '<p style="margin-top:8px;color:#1565c0;font-style:italic;">Chủ quyền không thể tranh cãi của Việt Nam</p>' +
            '</div>',
            { maxWidth: 280, className: 'island-popup-wrapper' }
        );

    // --- Trường Sa (Spratly Islands) ---
    var truongSaCenter = [10.0, 114.5];
    var truongSaBounds = [[6.5, 111.5], [12.0, 117.5]];

    // Rectangle border
    L.rectangle(truongSaBounds, {
        color: '#d32f2f',
        weight: 2,
        fillColor: 'rgba(211, 47, 47, 0.08)',
        fillOpacity: 0.08,
        dashArray: '6, 4',
        interactive: false
    }).addTo(map);

    // Inner island dots
    var truongSaIslands = [
        [8.64, 111.92],  // Trường Sa
        [10.38, 114.08], // Song Tử Tây
        [11.05, 114.33], // Thị Tứ
        [9.88, 114.32],  // Sinh Tồn
        [8.88, 112.83],  // Đá Lát
        [7.38, 113.82],  // An Bang
        [10.00, 113.60], // Đá Ga Ven
        [8.97, 114.08],  // Len Đao
        [9.20, 115.82],  // Cỏ Mây
        [7.93, 113.24],  // Đá Tây
        [10.68, 114.56], // Song Tử Đông
        [8.10, 116.60]   // Đảo An Nhơn
    ];

    truongSaIslands.forEach(function(pos) {
        L.circleMarker(pos, {
            radius: 3,
            fillColor: '#d32f2f',
            color: '#b71c1c',
            weight: 1,
            fillOpacity: 0.8,
            interactive: false
        }).addTo(map);
    });

    // Label marker
    var tsIcon = L.divIcon({
        className: 'island-label-icon',
        html: '<div class="island-label truongsa-label">' +
              '<div class="island-label-title">QUẦN ĐẢO</div>' +
              '<div class="island-label-name">TRƯỜNG SA</div>' +
              '<div class="island-label-sub">(Việt Nam)</div>' +
              '</div>',
        iconSize: [140, 60],
        iconAnchor: [70, 70]
    });
    L.marker(truongSaCenter, { icon: tsIcon })
        .addTo(map)
        .bindPopup(
            '<div class="island-popup">' +
            '<h3>🇻🇳 Quần đảo Trường Sa</h3>' +
            '<p><strong>Tên quốc tế:</strong> Spratly Islands</p>' +
            '<p><strong>Vị trí:</strong> 6°30\' – 12°N, 111°30\' – 117°30\'E</p>' +
            '<p><strong>Diện tích:</strong> ~5 km² (đất liền)</p>' +
            '<p><strong>Số đảo:</strong> Hơn 100 đảo, bãi đá ngầm</p>' +
            '<p><strong>Thuộc:</strong> Huyện Trường Sa, tỉnh Khánh Hòa</p>' +
            '<p style="margin-top:8px;color:#1565c0;font-style:italic;">Chủ quyền không thể tranh cãi của Việt Nam</p>' +
            '</div>',
            { maxWidth: 280, className: 'island-popup-wrapper' }
        );


    // Vietnam flag marker at country center (for context)
    var vnFlagIcon = L.divIcon({
        className: 'vn-sovereignty-icon',
        html: '<div class="vn-sovereignty-badge">🇻🇳 BIỂN ĐÔNG</div>',
        iconSize: [120, 30],
        iconAnchor: [60, 15]
    });
    L.marker([13.0, 113.0], { icon: vnFlagIcon, interactive: false }).addTo(map);
}

// Soft light-blue palette for a clean, subtle look
const OVERVIEW_COLORS = [
    '#b3d9f2', '#a8d4ef', '#9ecfec', '#93cae9', '#89c5e6',
    '#7ec0e3', '#74bbe0', '#69b6dd', '#5fb1da', '#54acd7',
    '#aed6f1', '#a3d1ee', '#99cceb', '#8ec7e8', '#84c2e5',
    '#79bde2', '#6fb8df', '#64b3dc', '#5aaed9', '#4fa9d6',
    '#c4e1f5', '#b9dcf2', '#afd7ef', '#a4d2ec', '#9acde9'
];

function getWardColor(index) {
    return OVERVIEW_COLORS[index % OVERVIEW_COLORS.length];
}

function renderOverviewGeoJSON(data) {
    if (!overviewMap || !data || !data.features) return;

    overviewGeoLayer = L.geoJSON(data, {
        style: function(feature, layer) {
            var idx = data.features.indexOf(feature);
            return {
                fillColor: getWardColor(idx),
                weight: 1,
                color: 'rgba(255,255,255,0.6)',
                fillOpacity: 0.45
            };
        },
        onEachFeature: function(feature, layer) {
            var name = feature.properties.name || '';
            layer.bindTooltip(name, {
                className: 'overview-tooltip',
                sticky: true,
                direction: 'top',
                offset: [0, -10]
            });

            layer.on('mouseover', function(e) {
                e.target.setStyle({
                    weight: 2,
                    color: '#4a9eda',
                    fillOpacity: 0.65
                });
                if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
                    e.target.bringToFront();
                }
            });

            layer.on('mouseout', function(e) {
                overviewGeoLayer.resetStyle(e.target);
            });
        }
    }).addTo(overviewMap);

    // Fit to show entire city
    if (data.features.length > 0) {
        overviewMap.fitBounds(overviewGeoLayer.getBounds(), { padding: [20, 20] });
    }

    // Fix map rendering after container becomes visible
    setTimeout(function() {
        overviewMap.invalidateSize();
        if (overviewGeoLayer) {
            overviewMap.fitBounds(overviewGeoLayer.getBounds(), { padding: [20, 20] });
        }
    }, 500);
}

// =============================================
// SEARCH (thông minh: không dấu, tên mới + tên cũ trước sáp nhập, phím ↑/↓/Enter/Esc)
// =============================================
function normalizeSearch(s) {
    return (s || '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/\s+/g, ' ').trim();
}

function stripUnitPrefix(normName) {
    return normName.replace(/^(phuong|xa|dac khu)\s+/, '').trim();
}

function escapeHtmlSearch(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function highlightMatch(text, rawQuery) {
    const str = String(text || '');
    const qNorm = normalizeSearch(rawQuery);
    if (!qNorm) return escapeHtmlSearch(str);
    // Map normalized character indices back to original string indices
    let normStr = '';
    const mapIdx = [];
    for (let i = 0; i < str.length; i++) {
        const ch = str[i].replace(/đ/g, 'd').replace(/Đ/g, 'D').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        for (let k = 0; k < ch.length; k++) {
            normStr += ch[k];
            mapIdx.push(i);
        }
    }
    const pos = normStr.indexOf(qNorm);
    if (pos === -1) return escapeHtmlSearch(str);
    const start = mapIdx[pos];
    const end = mapIdx[Math.min(pos + qNorm.length - 1, mapIdx.length - 1)] + 1;
    return escapeHtmlSearch(str.slice(0, start)) + '<mark>' + escapeHtmlSearch(str.slice(start, end)) + '</mark>' + escapeHtmlSearch(str.slice(end));
}

function formatViNumber(val) {
    if (val === null || val === undefined || val === '') return '';
    const str = String(val).trim();
    if (/^\d{4,}$/.test(str)) return Number(str).toLocaleString('vi-VN');
    return str;
}

function buildSearchPool() {
    const descBySlug = window.wardDescBySlug || {};
    return WARD_LIST.map(name => {
        const raw = (descBySlug[toSlug(name)] || '').trim();
        const desc = (raw && normalizeSearch(raw) !== normalizeSearch(name)) ? raw : '';
        return { name, desc };
    });
}

function rankWardMatches(rawQuery) {
    const q = normalizeSearch(rawQuery);
    if (!q) return [];
    const pool = buildSearchPool();
    const scored = [];
    for (const item of pool) {
        const nFull = normalizeSearch(item.name);
        const nCore = stripUnitPrefix(nFull);
        const nDesc = normalizeSearch(item.desc);
        let score = 0;
        let matchedDesc = false;
        if (nCore === q || nFull === q) score = 100;
        else if (nCore.startsWith(q)) score = 85;
        else if (nFull.startsWith(q)) score = 75;
        else if (nCore.includes(q)) score = 60;
        else if (nFull.includes(q)) score = 50;
        else if (nDesc && nDesc.includes(q)) { score = 35; matchedDesc = true; }
        if (score > 0) scored.push({ name: item.name, desc: item.desc, score, matchedDesc });
    }
    scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'vi'));
    return scored;
}

const heroInput = document.getElementById('hero-search-input');
const heroSugg = document.getElementById('hero-suggestions');
const heroClear = document.getElementById('hero-search-clear');
let heroActiveIdx = -1;
let heroLastMatches = [];

function updateHeroClearBtn() {
    if (heroClear) heroClear.classList.toggle('visible', heroInput.value.length > 0);
}

function setHeroActive(idx) {
    const items = heroSugg.querySelectorAll('.sugg-item');
    items.forEach(el => el.classList.remove('active-sugg'));
    if (idx >= 0 && idx < items.length) {
        heroActiveIdx = idx;
        items[idx].classList.add('active-sugg');
        items[idx].scrollIntoView({ block: 'nearest' });
    } else {
        heroActiveIdx = -1;
    }
}

function renderHeroSuggestions() {
    const raw = heroInput.value.trim();
    updateHeroClearBtn();
    heroSugg.innerHTML = '';
    heroActiveIdx = -1;
    if (!raw) {
        heroLastMatches = [];
        heroSugg.classList.remove('active');
        return;
    }
    const matches = rankWardMatches(raw).slice(0, 10);
    heroLastMatches = matches;
    heroSugg.classList.add('active');
    if (matches.length === 0) {
        heroSugg.innerHTML = `<div class="sugg-empty"><i class="fas fa-search"></i><span>Không tìm thấy đơn vị phù hợp với "<strong>${escapeHtmlSearch(raw)}</strong>"</span></div>`;
        return;
    }
    matches.forEach((m, idx) => {
        const d = document.createElement('div');
        d.className = 'sugg-item';
        d.setAttribute('role', 'option');
        const subText = m.matchedDesc && m.desc
            ? `<span class="sugg-sub">Gồm: ${highlightMatch(m.desc, raw)}</span>`
            : (m.desc && m.desc !== 'Không sáp nhập' ? `<span class="sugg-sub">${escapeHtmlSearch(m.desc)}</span>` : '');
        d.innerHTML = `<i class="fas fa-map-marker-alt"></i><div class="sugg-text"><span class="sugg-name">${highlightMatch(m.name, raw)}</span>${subText}</div>`;
        d.onmouseenter = () => setHeroActive(idx);
        d.onclick = () => { window.location.href = 'hcm_map.html#' + toSlug(m.name); };
        heroSugg.appendChild(d);
    });
}

heroInput.addEventListener('input', renderHeroSuggestions);
heroInput.addEventListener('focus', () => { if (heroInput.value.trim()) renderHeroSuggestions(); });

if (heroClear) {
    heroClear.addEventListener('click', () => {
        heroInput.value = '';
        renderHeroSuggestions();
        heroInput.focus();
    });
}

document.addEventListener('click', e => {
    if (!e.target.closest('.hero-search')) heroSugg.classList.remove('active');
});

function doSearch() {
    const raw = heroInput.value.trim();
    if (!raw) { heroInput.focus(); return; }
    if (heroActiveIdx >= 0 && heroLastMatches[heroActiveIdx]) {
        window.location.href = 'hcm_map.html#' + toSlug(heroLastMatches[heroActiveIdx].name);
        return;
    }
    const matches = rankWardMatches(raw);
    if (matches.length > 0) {
        window.location.href = 'hcm_map.html#' + toSlug(matches[0].name);
    } else {
        renderHeroSuggestions();
        showToast('Không tìm thấy xã, phường phù hợp với "' + raw + '"');
    }
}

heroInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
        if (!heroSugg.classList.contains('active')) renderHeroSuggestions();
        if (heroLastMatches.length > 0) {
            e.preventDefault();
            setHeroActive((heroActiveIdx + 1) % heroLastMatches.length);
        }
    } else if (e.key === 'ArrowUp') {
        if (heroLastMatches.length > 0) {
            e.preventDefault();
            setHeroActive(heroActiveIdx <= 0 ? heroLastMatches.length - 1 : heroActiveIdx - 1);
        }
    } else if (e.key === 'Escape') {
        heroSugg.classList.remove('active');
        heroActiveIdx = -1;
    } else if (e.key === 'Enter') {
        e.preventDefault();
        doSearch();
    }
});

// =============================================
// SLUG HELPER
// =============================================
function removeVietnameseTones(s) {
    s = s.replace(/đ/g, 'd').replace(/Đ/g, 'D');
    var result = '';
    var nfd = s.normalize('NFD');
    for (var i = 0; i < nfd.length; i++) {
        var ch = nfd[i];
        var code = ch.charCodeAt(0);
        if (code === 0x0323) { result += 'z'; }
        else if (code >= 0x0300 && code <= 0x036f) { }
        else { result += ch; }
    }
    return result;
}

function toSlug(name) {
    return removeVietnameseTones(name).toLowerCase().replace(/[^a-z0-9]/g, '') + 'tphcm';
}

// =============================================
// TOAST
// =============================================
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

// =============================================
// CAROUSEL
// =============================================
let carouselIdx = 0;

function slideCarousel(dir) {
    const track = document.getElementById('featured-track');
    if (!track) return;
    const cards = track.querySelectorAll('.featured-card');
    if (cards.length === 0) return;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    const cardW = cards[0].offsetWidth + gap;
    if (cardW <= 0) return;
    const visibleCount = Math.max(1, Math.round((track.parentElement.offsetWidth + gap) / cardW));
    const maxIdx = Math.max(0, cards.length - visibleCount);
    carouselIdx = Math.max(0, Math.min(maxIdx, carouselIdx + dir));
    track.style.transform = `translateX(-${carouselIdx * cardW}px)`;
}

window.addEventListener('resize', () => {
    slideCarousel(0);
    if (overviewMap) overviewMap.invalidateSize();
});

function getPolygonCentroid(coords) {
    // Handle both Polygon and MultiPolygon
    var ring = coords;
    if (ring && ring[0] && Array.isArray(ring[0]) && Array.isArray(ring[0][0])) {
        ring = ring[0]; // first ring of polygon
    }
    if (!ring || ring.length === 0) return null;
    var sumLat = 0, sumLng = 0, count = 0;
    for (var i = 0; i < ring.length; i++) {
        if (Array.isArray(ring[i]) && ring[i].length >= 2) {
            sumLng += ring[i][0];
            sumLat += ring[i][1];
            count++;
        }
    }
    if (count === 0) return null;
    return [sumLat / count, sumLng / count];
}

function findWardFeature(wardName) {
    if (!window.geoData || !window.geoData.features) return null;
    return window.geoData.features.find(function(f) {
        return f.properties && f.properties.name === wardName;
    }) || null;
}

function renderFeatured(data) {
    const track = document.getElementById('featured-track');
    if (!data || data.length === 0) {
        const defaults = [
            "Phường Sài Gòn", 
            "Phường Bến Thành", 
            "Phường Vũng Tàu", 
            "Phường Xuân Hòa",
            "Phường Bình Dương"
        ];
        
        const localImgs = [
            'phường sài gòn.jpg',
            'phư bến thành.JPG',
            'phường Vũng tàu.webp',
            'phường xuân hòa.JPG',
            'phường Bình dương.png'
        ];

        track.innerHTML = defaults.map((name, idx) => {
            return `
                <div class="featured-card" onclick="window.location.href='hcm_map.html#${toSlug(name)}'">
                    <img class="featured-card-img" src="${localImgs[idx]}" alt="${name}" onerror="this.style.display='none'">
                    <div class="featured-card-body">
                        <h4>${name}</h4>
                        <div class="fc-meta"><span>Xem chi tiết →</span></div>
                    </div>
                </div>
            `;
        }).join('');
        return;
    }
}

function driveToImg(url) {
    if (!url) return '';
    if (!url.includes('drive.google.com')) return url.replace(/'/g, '%27');
    const m = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    return m ? 'https://lh3.googleusercontent.com/d/' + m[1] : url;
}

// =============================================
// NEWS
// =============================================
function renderNews(data) {
    const grid = document.getElementById('news-grid');
    if (!data || data.length === 0) {
        grid.innerHTML = '<p class="no-data-msg">Chưa có tin tức.</p>';
        return;
    }
    grid.innerHTML = data.map(item => {
        const imgHtml = item.anh
            ? `<img class="news-card-img" src="${driveToImg(item.anh)}" alt="${item.tieu_de}" onerror="this.style.display='none'">`
            : '';
        return `
            <div class="news-card" ${item.link ? `onclick="window.open('${item.link}','_blank')" style="cursor:pointer"` : ''}>
                ${imgHtml}
                <div class="news-card-body">
                    ${item.ngay ? `<div class="news-date">${item.ngay}</div>` : ''}
                    <h4>${item.tieu_de || ''}</h4>
                    <p>${item.mo_ta || ''}</p>
                </div>
            </div>
        `;
    }).join('');
}

// =============================================
// APPLY SITE SETTINGS
// =============================================
function applySiteData(d) {
    if (!d) return;
    if (d.tieu_de) document.getElementById('hero-title').innerHTML = d.tieu_de.replace(/\\n/g, '<br>');
    if (d.mo_ta_ngan) document.getElementById('hero-subtitle').textContent = d.mo_ta_ngan;
    if (d.dan_so_tong) document.getElementById('stat-pop-value').textContent = formatViNumber(String(d.dan_so_tong).replace(/\s*người$/i, ''));
    if (d.dien_tich_tong) document.getElementById('stat-area-value').textContent = formatViNumber(String(d.dien_tich_tong).replace(/\s*km²?$/i, ''));
    if (d.tru_so_chinh) document.getElementById('stat-hq-value').textContent = d.tru_so_chinh;
    if (d.gioi_thieu) {
        var cleanIntro = String(d.gioi_thieu).replace(/<p>\s*<\/p>/gi, '').trim();
        document.getElementById('intro-body').innerHTML = /^<p[\s>]/i.test(cleanIntro) ? cleanIntro : ('<p>' + cleanIntro + '</p>');
    }
    if (d.gioi_thieu_title) document.getElementById('intro-heading').textContent = d.gioi_thieu_title.replace(/\s*Mới$/i, '');
    if (d.banner_url) {
        var bi = document.getElementById('hero-bg-img');
        bi.onerror = function() { this.onerror = null; this.src = '3.jpg'; this.style.opacity = '0.25'; };
        bi.src = d.banner_url;
        bi.style.opacity = '0.4';
    }
    // overview map is now interactive, no image to set
    document.getElementById('stat-pop').style.display = d.dan_so_tong ? '' : 'none';
    document.getElementById('stat-area').style.display = d.dien_tich_tong ? '' : 'none';
    document.getElementById('stat-hq').style.display = d.tru_so_chinh ? '' : 'none';
}

// =============================================
// LOAD DATA: localStorage (cache) -> Firebase (source)
// =============================================
function loadSavedData() {
    try {
        var saved = localStorage.getItem('homeData');
        if (saved) {
            var parsed = JSON.parse(saved);
            if (parsed.siteData) { siteData = parsed.siteData; applySiteData(siteData); }
            if (parsed.newsData && parsed.newsData.length > 0) { newsData = parsed.newsData; renderNews(newsData); }
        }
    } catch (e) {}
    try {
        var cachedIdx = localStorage.getItem('wardSearchDesc_v1');
        if (cachedIdx) window.wardDescBySlug = JSON.parse(cachedIdx);
    } catch (e) {}
    renderFeatured([]);
    loadFromFirebase();
}

function loadFromFirebase() {
    try {
        if (typeof firebase === 'undefined' || !firebase.apps.length) return;
        var db = firebase.firestore();

        // Site config
        db.collection('siteConfig').doc('main').get().then(function(doc) {
            if (doc.exists) {
                var d = doc.data();
                // Apply ALL site data from Firebase (covers first-time visitors with no cache)
                applySiteData(d);
                // Cache to localStorage
                var s = JSON.parse(localStorage.getItem('homeData') || '{}');
                s.siteData = d;
                localStorage.setItem('homeData', JSON.stringify(s));
            }
        }).catch(function(){});

        // News
        db.collection('siteConfig').doc('news').get().then(function(doc) {
            if (doc.exists && doc.data().items) {
                newsData = doc.data().items;
                renderNews(newsData);
            }
        }).catch(function(){});

        // Featured wards + search index (old ward names) from Firebase
        db.collection('wards').get().then(function(snap) {
            var all = [];
            var descMap = {};
            snap.forEach(function(doc) {
                var d = doc.data();
                d._slug = doc.id;
                all.push(d);
                if (d.desc && String(d.desc).trim()) descMap[doc.id] = String(d.desc).trim();
            });
            window.wardDescBySlug = descMap;
            try { localStorage.setItem('wardSearchDesc_v1', JSON.stringify(descMap)); } catch (e) {}
            if (heroInput && heroInput.value.trim() && heroSugg && heroSugg.classList.contains('active')) {
                renderHeroSuggestions();
            }
            
            // Danh sách 5 phường cố định theo yêu cầu
            var fixedList = [
                "Phường Sài Gòn", 
                "Phường Bến Thành", 
                "Phường Vũng Tàu", 
                "Phường Xuân Hòa",
                "Phường Bình Dương"
            ];
            
            var displayWards = fixedList.map(function(name) {
                var slug = toSlug(name);
                var fbData = all.find(w => w._slug === slug);
                if (fbData) {
                    fbData.name = name;
                    return fbData;
                }
                return { name: name, _slug: slug };
            });
            
            renderFeaturedFB(displayWards);
        }).catch(function(){});
    } catch (e) {}
}

function renderFeaturedFB(wards) {
    var track = document.getElementById('featured-track');
    // Ảnh local fallback cho 5 phường tiêu biểu
    var localImages = {
        'phuongsaigontphcm': 'phường sài gòn.jpg',
        'phuongbenthanhtphcm': 'phư bến thành.JPG',
        'phuongvungtautphcm': 'phường Vũng tàu.webp',
        'phuongxuanhoatphcm': 'phường xuân hòa.JPG',
        'phuongbinhduongtphcm': 'phường Bình dương.png'
    };

    track.innerHTML = wards.map(function(w, idx) {
        var slug = w._slug || toSlug(w.name);
        
        var imgSrc = w.featuredImage ? driveToImg(w.featuredImage) : (localImages[slug] || '');
        
        var imgH = imgSrc 
            ? '<img class="featured-card-img" src="' + imgSrc + '" alt="' + w.name + '" onerror="this.outerHTML=\'<div class=\\\'featured-card-map\\\' style=\\\'height:180px;background:var(--primary-light);display:flex;align-items:center;justify-content:center;color:white;font-size:2rem;\\\'><i class=\\\'fas fa-image\\\'></i></div>\'">'
            : '<div class="featured-card-map" style="height:180px;background:var(--primary-light);display:flex;align-items:center;justify-content:center;color:white;font-size:2rem;"><i class="fas fa-image"></i></div>';
        
        var meta = '';
        if (w.population) {
            var popClean = formatViNumber(String(w.population).replace(/\s*người$/i, ''));
            meta += '<span>Dân số: ' + popClean + ' người</span>';
        }
        if (w.area) {
            var areaClean = String(w.area).trim().replace(/\s*km²?$/i, '').replace('.', ',');
            meta += '<span>Diện tích: ' + areaClean + ' km²</span>';
        }
        
        return '<div class="featured-card" onclick="window.location.href=\'hcm_map.html#' + slug + '\'">' +
            imgH + '<div class="featured-card-body"><h4>' + (w.name || '') + '</h4>' +
            '<div class="fc-meta">' + (meta || '<span>Xem chi tiết →</span>') + '</div></div></div>';
    }).join('');
}

// =============================================
// (Overview map is now interactive - no image change needed)
// =============================================

// =============================================
// ĐỔI ẢNH ĐỊA PHƯƠNG NỔI BẬT
// =============================================
function changeCardImage(slug, idx) {
    if (!isEditing) return;
    const url = prompt('Nhập link ảnh mới cho phường này:\n(Google Drive link hoặc URL trực tiếp)', '');
    if (!url) return;
    let imgUrl = driveToImg(url);
    
    if (!window.pendingWardImages) window.pendingWardImages = {};
    window.pendingWardImages[slug] = imgUrl;

    var cards = document.querySelectorAll('.featured-card');
    if (cards[idx]) {
        var card = cards[idx];
        var mapEl = card.querySelector('.featured-card-map');
        var imgEl = card.querySelector('.featured-card-img');
        if (mapEl) {
            var newImg = document.createElement('img');
            newImg.className = 'featured-card-img';
            newImg.src = imgUrl;
            newImg.alt = slug;
            mapEl.parentNode.replaceChild(newImg, mapEl);
        } else if (imgEl) {
            imgEl.src = imgUrl;
        }
    }
    showToast('🖼️ Đã đổi ảnh! Nhấn "Lưu" để cập nhật lên hệ thống.');
}
// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    // Init Firebase FIRST so loadFromFirebase can read data
    try {
        if (typeof firebase !== 'undefined' && !firebase.apps.length) {
            firebase.initializeApp({
                apiKey: "AIzaSyAtKb9xhGcgQI1tCJr9VulHsdzoeNvsC_4",
                authDomain: "cttnyouthuel2526.firebaseapp.com",
                projectId: "cttnyouthuel2526",
                storageBucket: "cttnyouthuel2526.firebasestorage.app",
                messagingSenderId: "1018178134599",
                appId: "1:1018178134599:web:d40715d06886c723350762"
            });
        }
    } catch (e) { console.log('Firebase early init:', e); }

    // Now load data (Firebase is ready, so loadFromFirebase will work)
    loadSavedData();
    initAdminSystem();
    initOverviewMap();
});

// =============================================
// FIREBASE + ADMIN SYSTEM
// =============================================
let firebaseApp, firebaseAuth;
let isAdmin = false;
let isEditing = false;
let editBackup = {};

function initAdminSystem() {
    try {
        if (!firebase.apps.length) {
            firebase.initializeApp({
                apiKey: "AIzaSyAtKb9xhGcgQI1tCJr9VulHsdzoeNvsC_4",
                authDomain: "cttnyouthuel2526.firebaseapp.com",
                projectId: "cttnyouthuel2526",
                storageBucket: "cttnyouthuel2526.firebasestorage.app",
                messagingSenderId: "1018178134599",
                appId: "1:1018178134599:web:d40715d06886c723350762"
            });
        }
        firebaseAuth = firebase.auth();
        firebaseAuth.onAuthStateChanged(user => {
            const fab = document.getElementById('admin-fab');
            if (user) {
                isAdmin = true;
                fab.style.display = 'flex';
                fab.innerHTML = '<i class="fas fa-pen"></i>';
                fab.title = 'Chỉnh sửa trang';
            } else {
                isAdmin = false;
                fab.style.display = 'none';
                if (isEditing) cancelEdits();
            }
        });
    } catch (e) {
        console.log('Firebase init skipped:', e);
    }

    document.getElementById('admin-fab').addEventListener('click', () => {
        if (isAdmin) { toggleEditMode(); }
        else {
            document.getElementById('admin-login-overlay').classList.add('active');
            document.getElementById('fab-login-user').focus();
        }
    });

    const passInput = document.getElementById('fab-login-pass');
    if (passInput) {
        passInput.addEventListener('keydown', e => { if (e.key === 'Enter') fabLogin(); });
    }
}

// =============================================
// LOGIN FROM FAB
// =============================================
function fabLogin() {
    const user = document.getElementById('fab-login-user').value.trim();
    const pass = document.getElementById('fab-login-pass').value.trim();
    const errorEl = document.getElementById('fab-login-error');
    if (user === 'cttnyouthuel2026' && pass === '26031931') {
        errorEl.textContent = '';
        firebaseAuth.signInAnonymously().then(() => {
            document.getElementById('admin-login-overlay').classList.remove('active');
            showToast('✅ Đăng nhập admin thành công!');
        }).catch(() => {
            isAdmin = true;
            document.getElementById('admin-login-overlay').classList.remove('active');
            showToast('✅ Đăng nhập admin (offline)!');
        });
    } else {
        errorEl.textContent = '❌ Sai tài khoản hoặc mật khẩu!';
    }
}

// =============================================
// EDIT MODE
// =============================================
function toggleEditMode() { isEditing ? cancelEdits() : startEditing(); }

function startEditing() {
    isEditing = true;
    editBackup = {};
    document.querySelectorAll('[data-editable]').forEach(el => {
        editBackup[el.getAttribute('data-editable')] = el.innerHTML;
        el.contentEditable = 'true';
        el.classList.add('editing');
    });
    document.getElementById('hero').classList.add('edit-mode');
    document.body.classList.add('edit-mode');
    editBackup._bannerSrc = document.getElementById('hero-bg-img').src;
    // overview map is interactive, no image backup needed
    const fab = document.getElementById('admin-fab');
    fab.classList.add('editing');
    fab.innerHTML = '<i class="fas fa-times"></i>';
    document.getElementById('admin-toolbar').style.display = 'flex';
    showToast('✏️ Chế độ chỉnh sửa đã bật!');
}

function cancelEdits() {
    document.querySelectorAll('[data-editable]').forEach(el => {
        const key = el.getAttribute('data-editable');
        if (editBackup[key] !== undefined) el.innerHTML = editBackup[key];
        el.contentEditable = 'false';
        el.classList.remove('editing');
    });
    if (editBackup._bannerSrc) document.getElementById('hero-bg-img').src = editBackup._bannerSrc;
    // overview map is interactive, no image restore needed
    document.getElementById('hero').classList.remove('edit-mode');
    document.body.classList.remove('edit-mode');
    const fab = document.getElementById('admin-fab');
    fab.classList.remove('editing');
    fab.innerHTML = '<i class="fas fa-pen"></i>';
    document.getElementById('admin-toolbar').style.display = 'none';
    isEditing = false;
    
    // Reload from Firebase to restore original images if any were changed
    if (window.pendingWardImages && Object.keys(window.pendingWardImages).length > 0) {
        window.pendingWardImages = {};
        loadFromFirebase();
    }
    
    showToast('↩️ Đã hủy thay đổi.');
}

function saveEdits() {
    const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
    if (!saved.siteData) saved.siteData = {};
    const mapping = {
        'hero-title': 'tieu_de', 'hero-subtitle': 'mo_ta_ngan',
        'stat-pop-value': 'dan_so_tong', 'stat-area-value': 'dien_tich_tong',
        'stat-hq-value': 'tru_so_chinh', 'intro-heading': 'gioi_thieu_title', 'intro-body': 'gioi_thieu'
    };
    document.querySelectorAll('[data-editable]').forEach(el => {
        const key = el.getAttribute('data-editable');
        const field = mapping[key];
        if (field) {
            if (key === 'hero-title') {
                saved.siteData[field] = el.innerHTML.replace(/<br\s*\/?>/gi, '\\n').replace(/<[^>]+>/g, '').trim();
            } else if (key === 'intro-body') {
                saved.siteData[field] = el.innerHTML;
            } else {
                saved.siteData[field] = el.textContent.trim();
            }
        }
        el.contentEditable = 'false';
        el.classList.remove('editing');
    });
    const bannerImg = document.getElementById('hero-bg-img');
    if (bannerImg.src !== editBackup._bannerSrc) saved.siteData.banner_url = bannerImg.src;
    
    // overview map is interactive, no image URL to save

    localStorage.setItem('homeData', JSON.stringify(saved));

    // Sync to Firebase
    try {
        if (typeof firebase !== 'undefined' && firebase.apps.length) {
            firebase.firestore().collection('siteConfig').doc('main').set(saved.siteData, {merge: true}).catch(function(){});
            
            // Save pending ward images
            if (window.pendingWardImages) {
                Object.keys(window.pendingWardImages).forEach(slug => {
                    const newUrl = window.pendingWardImages[slug];
                    firebase.firestore().collection('wards').doc(slug).set({ featuredImage: newUrl }, {merge: true}).catch(function(){});
                });
                window.pendingWardImages = {};
            }
        }
    } catch(e) {}

    document.getElementById('hero').classList.remove('edit-mode');
    document.body.classList.remove('edit-mode');
    const fab = document.getElementById('admin-fab');
    fab.classList.remove('editing');
    fab.innerHTML = '<i class="fas fa-pen"></i>';
    document.getElementById('admin-toolbar').style.display = 'none';
    isEditing = false;
    showToast('✅ Đã lưu tất cả thay đổi!');
}

// =============================================
// CHANGE BANNER
// =============================================
function changeBanner() {
    const url = prompt('Nhập link ảnh bìa mới:\n(Google Drive link hoặc URL trực tiếp)', '');
    if (!url) return;
    let imgUrl = url;
    const driveMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (driveMatch) imgUrl = 'https://lh3.googleusercontent.com/d/' + driveMatch[1];
    const bannerImg = document.getElementById('hero-bg-img');
    bannerImg.src = imgUrl;
    bannerImg.style.opacity = '0.4';
    showToast('🖼️ Đã đổi ảnh bìa! Nhấn "Lưu" để giữ thay đổi.');
}

// =============================================
// ADMIN LOGOUT
// =============================================
function adminLogout() {
    if (isEditing) cancelEdits();
    if (firebaseAuth) firebaseAuth.signOut().catch(() => {});
    isAdmin = false;
    document.getElementById('admin-fab').style.display = 'none';
    showToast('👋 Đã đăng xuất admin.');
}


