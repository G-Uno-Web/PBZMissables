/* Phantom Blade Zero — monoline weapon glyphs (24x24 viewBox, inherits currentColor) */
(function () {
  var G = 'fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"';

  var I = {
    /* w1 木制黑伤 — short wooden blade, collar instead of guard */
    w1: '<path d="M17.4 6.6 L9.8 15.4 L8.6 14.2 Z"/>' +
        '<path d="M8.2 13.8 L10.2 15.8"/>' +
        '<path d="M9.2 14.8 L6.9 17.1"/>',

    /* w2 黑伤 — balanced straight sword, crossguard + pommel */
    w2: '<path d="M19.6 4.4 L9.2 15.8 L8.2 14.8 Z"/>' +
        '<path d="M7.1 13.7 L10.3 16.9"/>' +
        '<path d="M8.7 15.3 L6.4 17.6"/>' +
        '<circle cx="6.1" cy="17.9" r="0.75"/>',

    /* w3 残钢刃 — wide chipped single blade */
    w3: '<path d="M19.4 4.9 L10.1 16.8 L7.5 14.2 Z"/>' +
        '<path d="M15.4 8.2 L16.8 9.2 L15.2 9.8"/>' +
        '<path d="M7.0 13.7 L10.6 17.3"/>' +
        '<path d="M8.8 15.5 L6.4 17.9"/>',

    /* w4 长形黑伤 — long two-hander */
    w4: '<path d="M20.6 3.4 L8.6 16.6 L7.4 15.4 Z"/>' +
        '<path d="M6.4 14.4 L9.6 17.6"/>' +
        '<path d="M8.0 16.0 L5.2 18.8"/>',

    /* w5 红妆鬼斩 — curved greatsword */
    w5: '<path d="M20.4 4.0 C15.6 6.6 11.2 10.6 8.8 15.6 L7.2 14.2 C9.2 9.2 13.8 5.8 20.4 4.0 Z"/>' +
        '<path d="M6.6 13.2 L10.0 16.6"/>' +
        '<path d="M8.0 14.8 L5.6 17.2"/>' +
        '<circle cx="5.3" cy="17.5" r="0.7"/>',

    /* w6 黑伤双刃 — crossed twin blades */
    w6: '<path d="M18.8 5.2 L12.8 12.0 L12.0 11.2 Z"/>' +
        '<path d="M12.4 11.6 L9.6 14.4"/>' +
        '<path d="M5.2 5.2 L11.2 11.8 L12.0 11.0 Z"/>' +
        '<path d="M11.6 11.6 L14.4 14.4"/>',

    /* w7 痴者残剑 — snapped blade */
    w7: '<path d="M18.8 5.2 L13.5 11.5 L12.5 10.5 Z"/>' +
        '<path d="M11.6 9.6 L14.4 12.4"/>' +
        '<path d="M13.0 11.0 L10.6 13.4"/>' +
        '<path d="M9.6 7.2 L8.2 5.8 L7.6 7.4 Z"/>',

    /* w8 亡命斩马刀 — horse cleaver */
    w8: '<path d="M20.4 4.4 L9.6 13.0 L8.0 16.4 C11.6 12.4 15.6 8.4 20.4 4.4 Z"/>' +
        '<path d="M7.4 14.0 L10.8 17.4"/>' +
        '<path d="M9.0 15.0 L6.6 17.4"/>',

    /* w9 白蟒赤练 — twin daggers */
    w9: '<g><path d="M19.0 5.4 L14.0 11.2 L13.4 10.4 Z"/>' +
        '<path d="M13.6 10.8 L11.4 13.0"/></g>' +
        '<g transform="translate(-4.4,4.6)"><path d="M19.0 5.4 L14.0 11.2 L13.4 10.4 Z"/>' +
        '<path d="M13.6 10.8 L11.4 13.0"/></g>',

    /* w10 刺骨混沌 — three-form sword + orbiting cores */
    w10: '<path d="M18.6 5.4 L11.5 13.5 L10.5 12.5 Z"/>' +
         '<path d="M9.6 11.6 L12.4 14.4"/>' +
         '<path d="M11.0 13.0 L8.8 15.2"/>' +
         '<circle cx="6.0" cy="8.2" r="0.9"/>' +
         '<circle cx="4.8" cy="11.6" r="0.55"/>' +
         '<circle cx="8.2" cy="5.6" r="0.55"/>',

    /* w11 天玄青铜剑 — bronze jian, round guard, tassel */
    w11: '<path d="M19.2 4.8 L9.9 15.2 L8.9 14.0 Z"/>' +
         '<ellipse cx="9.1" cy="15.0" rx="2.4" ry="0.85" transform="rotate(45 9.1 15.0)"/>' +
         '<path d="M9.1 15.0 L7.1 17.0"/>' +
         '<path d="M7.0 17.3 C5.8 18.0 6.0 19.3 6.9 19.7"/>',

    /* w12 乱莺剑 — thin fast sword */
    w12: '<path d="M20.4 3.6 L9.9 14.9 L9.3 14.1 Z"/>' +
         '<path d="M8.3 13.1 L10.9 15.7"/>' +
         '<path d="M9.6 14.4 L7.6 16.4"/>',

    /* w13 妖锯 — twin saw blades */
    w13: '<g><path d="M18.6 5.4 L11.4 11.8 L10.6 10.9 Z"/>' +
         '<path d="M16.6 7.4 L15.4 6.2"/><path d="M14.8 9.2 L13.6 8.0"/><path d="M13.0 11.0 L11.8 9.8"/>' +
         '<path d="M10.6 10.4 L8.8 12.2"/></g>' +
         '<g transform="translate(-4.6,4.4)"><path d="M18.6 5.4 L11.4 11.8 L10.6 10.9 Z"/>' +
         '<path d="M16.6 7.4 L15.4 6.2"/><path d="M14.8 9.2 L13.6 8.0"/><path d="M13.0 11.0 L11.8 9.8"/>' +
         '<path d="M10.6 10.4 L8.8 12.2"/></g>',

    /* w14 破军 — heavy greatsword with thick guard */
    w14: '<path d="M20.8 3.2 L10.4 16.4 L7.6 13.6 Z"/>' +
         '<path d="M7.0 13.0 L11.0 17.0"/>' +
         '<path d="M9.0 15.0 L6.2 17.8"/>' +
         '<circle cx="5.9" cy="18.1" r="0.9"/>',

    /* w15 别离残钩 — hooked blades */
    w15: '<g><path d="M19.2 4.4 L10.6 13.0"/>' +
         '<path d="M10.6 13.0 C8.2 15.4 8.4 18.0 11.2 18.6"/>' +
         '<path d="M11.2 18.6 L9.8 19.7"/></g>' +
         '<g transform="translate(-5.0,2.2)"><path d="M19.2 4.4 L10.6 13.0"/>' +
         '<path d="M10.6 13.0 C8.2 15.4 8.4 18.0 11.2 18.6"/>' +
         '<path d="M11.2 18.6 L9.8 19.7"/></g>',

    /* w16 灵蛇软剑 — serpentine blade */
    w16: '<path d="M20.2 4.2 C16.4 6.6 15.4 8.4 16.6 10.4 C17.8 12.4 15.6 13.4 12.6 14.6 C10.6 15.4 9.6 16.4 9.0 17.6"/>' +
         '<path d="M8.0 16.6 L10.4 18.8"/>' +
         '<path d="M9.0 17.6 L6.8 19.8"/>',

    /* w17 白山风雷剑 — crossed twin swords + wind-thunder zigzag */
    w17: '<g><path d="M18.6 5.4 L11.8 12.2 L10.8 11.2 Z"/>' +
         '<path d="M9.9 10.3 L12.6 13.0"/>' +
         '<path d="M11.8 12.2 L9.8 14.2"/></g>' +
         '<g transform="translate(24,0) scale(-1,1)"><path d="M18.6 5.4 L11.8 12.2 L10.8 11.2 Z"/>' +
         '<path d="M9.9 10.3 L12.6 13.0"/>' +
         '<path d="M11.8 12.2 L9.8 14.2"/></g>' +
         '<path d="M3.6 18.4 L5.8 16.6 L5.2 18.6 L7.2 17.2"/>',

    /* w18 白影 — frost two-hander */
    w18: '<path d="M20.2 3.8 L9.4 16.2 L7.8 14.6 Z"/>' +
         '<path d="M7.0 13.6 L10.4 17.0"/>' +
         '<path d="M8.6 15.4 L6.2 17.8"/>' +
         '<path d="M5.0 6.0 L7.8 6.0"/>' +
         '<path d="M6.4 4.6 L6.4 7.4"/>',

    /* w19 天煞双钺 — twin axes */
    w19: '<g><path d="M9.6 19.8 L16.6 8.8"/>' +
         '<path d="M15.0 4.6 C19.0 6.2 19.2 10.6 15.8 12.4 C14.2 10.2 14.2 7.4 15.0 4.6 Z"/></g>' +
         '<g transform="translate(-5.0,2.0)"><path d="M9.6 19.8 L16.6 8.8"/>' +
         '<path d="M15.0 4.6 C19.0 6.2 19.2 10.6 15.8 12.4 C14.2 10.2 14.2 7.4 15.0 4.6 Z"/></g>',

    /* w20 荡寇凶刃 — broad blade with sweep arc */
    w20: '<path d="M19.4 4.6 L10.6 15.6 L7.4 12.4 Z"/>' +
         '<path d="M6.4 11.4 L10.4 15.4"/>' +
         '<path d="M9.0 14.0 L6.8 16.2"/>' +
         '<path d="M4.4 18.6 C7.0 20.2 10.0 20.4 12.6 19.0"/>',

    /* w21 玉双环 — twin jade rings */
    w21: '<circle cx="8.8" cy="14.8" r="3.8"/>' +
         '<circle cx="15.8" cy="8.2" r="3.8"/>' +
         '<circle cx="8.8" cy="14.8" r="0.8"/>' +
         '<circle cx="15.8" cy="8.2" r="0.8"/>',

    /* w22 偃月刀 — guandao */
    w22: '<path d="M3.6 20.4 L14.6 8.2"/>' +
         '<path d="M15.2 3.2 C19.4 4.4 21.2 9.0 18.4 12.0 C17.2 9.0 16.4 6.0 15.2 3.2 Z"/>' +
         '<path d="M13.6 7.4 L16.8 8.8"/>',

    /* w23 断肢锯 — serrated greatsword */
    w23: '<path d="M20.0 4.0 L9.6 14.4 L8.4 13.2 Z"/>' +
         '<path d="M17.4 6.6 L16.2 5.4"/><path d="M15.6 8.4 L14.4 7.2"/><path d="M13.8 10.2 L12.6 9.0"/>' +
         '<path d="M7.2 12.0 L10.4 15.2"/>' +
         '<path d="M9.0 13.8 L6.6 16.2"/>',

    /* w24 圣母邪扇 — war fan */
    w24: '<path d="M5.6 18.4 L20.4 9.0 Q13.0 2.2 9.0 3.4 Z"/>' +
         '<path d="M5.6 18.4 L18.4 10.6"/>' +
         '<path d="M5.6 18.4 L15.0 6.8"/>' +
         '<path d="M5.6 18.4 L11.2 4.4"/>' +
         '<circle cx="5.6" cy="18.4" r="0.9"/>',

    /* w25 紫冥剑 — ornate sword with gem */
    w25: '<path d="M19.6 4.4 L9.3 15.7 L8.3 14.7 Z"/>' +
         '<path d="M6.6 13.4 L10.6 17.4"/>' +
         '<path d="M8.8 15.2 L6.6 17.4"/>' +
         '<circle cx="6.2" cy="17.8" r="0.8"/>' +
         '<circle cx="8.8" cy="15.2" r="0.9"/>'
  };

  window.WICON = function (id, cls) {
    var p = I[id] || I.w2;
    return '<svg class="wicon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g ' + G + '>' + p + '</g></svg>';
  };
  window.WICON_READY = true;
})();
