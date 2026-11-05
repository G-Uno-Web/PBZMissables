/* Phantom Blade Zero — weapon dataset + build recommender (zh/en) */
(function () {
  var L = document.documentElement.lang.toLowerCase().indexOf('en') === 0 ? 'en' : 'zh';

  var T = {
    zh: {
      stage: '你现在打到哪',
      style: '手感偏好',
      problem: '现在最卡的是什么',
      type: '武器类型偏好',
      pick: '开始匹配',
      main: '主推',
      alt: '备选',
      why: '为什么推它',
      how: '获取',
      mech: '机制',
      note: '注意',
      partner: '副手搭配',
      partnerText: '副手别选同类。切武器会立刻回满杀气，所以副手优先选攻速快、能快速堆杀气的：',
      noResult: '这个阶段还拿不到合适的武器。先用初始黑伤推主线，到下一章再回来匹配。',
      stageName: ['悲泣溪谷（第 1 章）', '血色森林（第 2 章）', '陆家村（第 3 章）', '庞镇（第 4 章）', '梅谷湖 / 正道大营 / 枷笼山（第 5 章）', '戏梦山庄 / 断魂山（终章）', '二周目 / 全解锁'],
      styleName: ['弹反反击', '闪避拉扯', '站桩压制', '远程消耗', '都行'],
      problemName: ['BOSS 打不过', '人偶 / 金身打不动', '盾太厚', '群怪被围', '续航不够'],
      typeName: ['不限', '单手', '双手', '双持'],
      typeTag: { one: '单手', two: '双手', dual: '双持' },
      chapter: '第 %s 章',
      chapterAll: '全章节',
      reasons: {
        tier: '当前版本的 T0 级机制武器',
        type: '符合你的类型偏好',
        stage: '这一章刚能拿到',
        parry: '精防/弹反收益高，适合你的打法',
        dodge: '位移和闪避衔接顺，适合拉扯',
        pressure: '压制力强，能站着把敌人杀气打空',
        ranged: '有远程手段，能安全消耗',
        boss: '对 BOSS 单挑表现好',
        puppet: '不依赖流血/吸血，对人偶类照样生效',
        shield: '破盾效率高',
        group: '范围判断好，清群稳',
        sustain: '自带回血续航'
      },
      search: '搜索武器名',
      allTypes: '全部类型',
      tableHint: '共 %s 把主武器，按章节排序',
      empty: '没有匹配的武器'
    },
    en: {
      stage: 'Where are you now',
      style: 'How you like to fight',
      problem: 'What is blocking you',
      type: 'Weapon type',
      pick: 'Match me a weapon',
      main: 'Best pick',
      alt: 'Alternative',
      why: 'Why this one',
      how: 'How to get it',
      mech: 'Mechanic',
      note: 'Watch out',
      partner: 'Pair it with',
      partnerText: 'Do not pair two of the same kind. Swapping weapons refills Sha-Chi instantly, so your off-hand should be something fast that rebuilds it:',
      noResult: 'Nothing suitable is available this early. Push the main story with the starting Hei Shang, then come back next chapter.',
      stageName: ['Weeping Creek Valley (Ch. 1)', 'Crimson Forest (Ch. 2)', 'Village of Lu (Ch. 3)', 'Pangzhen (Ch. 4)', 'Meigu Lake / Righteous Camp / Imprisonment (Ch. 5)', 'Mirage Estate / Mount Soulrend (final)', 'New Game Plus / everything unlocked'],
      styleName: ['Parry and punish', 'Evade and weave', 'Stand and pressure', 'Ranged attrition', 'No preference'],
      problemName: ['Stuck on a boss', 'Puppets / gilded enemies', 'Thick shields', 'Swarmed by groups', 'No sustain'],
      typeName: ['Any', 'One-handed', 'Two-handed', 'Dual'],
      typeTag: { one: 'One-handed', two: 'Two-handed', dual: 'Dual' },
      chapter: 'Ch. %s',
      chapterAll: 'All chapters',
      reasons: {
        tier: 'A top-tier mechanic weapon in the current patch',
        type: 'Matches your type preference',
        stage: 'Newly available this chapter',
        parry: 'Rewards perfect guards, which suits your style',
        dodge: 'Chains well with dodges and repositioning',
        pressure: 'High pressure — it can drain enemy Sha-Chi while standing your ground',
        ranged: 'Has a ranged option for safe attrition',
        boss: 'Strong in one-on-one boss fights',
        puppet: 'Does not rely on bleed or lifesteal, so it still works on puppets',
        shield: 'Shreds shields quickly',
        group: 'Wide hitboxes, reliable against groups',
        sustain: 'Brings its own healing'
      },
      search: 'Search weapons',
      allTypes: 'All types',
      tableHint: '%s main weapons, sorted by chapter',
      empty: 'No weapons match'
    }
  }[L];

  /* t: one|two|dual · c: earliest chapter · tier: 0 best · tags: mechanics */
  var WEAPONS = [
    { id:'w1', n:{zh:'木制黑伤',en:'Wooden Hei Shang'}, t:'one', c:1, tier:2, tags:['starter'],
      how:{zh:'序章教学获得',en:'Tutorial reward'}, mech:{zh:'纯入门武器，没有任何特殊机制',en:'Pure starter, no special mechanic'}, note:{zh:'拿到黑伤就可以换掉',en:'Replace it as soon as you get Hei Shang'} },
    { id:'w2', n:{zh:'黑伤',en:'Hei Shang'}, t:'one', c:1, tier:1, tags:['balanced'],
      how:{zh:'主线自动获得',en:'Main story, automatic'}, mech:{zh:'面板均衡、连段顺，铸魂后可进化为黑魔伤',en:'Balanced stats and smooth combos; soul-temper it into Hei Mo Shang'}, note:{zh:'没有短板也没有亮点，适合当副手',en:'No weaknesses, no fireworks — a solid off-hand'} },
    { id:'w3', n:{zh:'残钢刃',en:'Cangang Blade'}, t:'one', c:1, tier:0, tags:['bleed','boss'],
      how:{zh:'击败「痴狂暴徒·残钢」',en:'Defeat the Frenzied Brute, Cangang'}, mech:{zh:'叠满出血触发大出血，同时造成大幅杀气削减',en:'Bleed stacks trigger a heavy bleed that also shreds a chunk of Sha-Chi'}, note:{zh:'对人偶、金身、幻体完全无效，陆家村开始就该换',en:'Does nothing to puppets, gilded or phantom enemies — swap before the Village of Lu'} },
    { id:'w4', n:{zh:'长形黑伤',en:'Long-form Hei Shang'}, t:'two', c:1, tier:1, tags:['aoe'],
      how:{zh:'悲泣溪谷获得',en:'Found in Weeping Creek Valley'}, mech:{zh:'横扫范围大，清群效率高；铸魂后成为炽刃',en:'Wide sweeps for clearing packs; soul-tempers into the Blazing Edge'}, note:{zh:'前摇长，需要预判走位',en:'Long wind-up, so lead your targets'} },
    { id:'w5', n:{zh:'红妆鬼斩',en:'Crimson Ghost Slash'}, t:'two', c:1, tier:0, tags:['shieldBreak','aoe','pressure'],
      how:{zh:'击败可选 BOSS「新娘阿花」',en:'Defeat Bride Ah Hua, an optional boss'}, mech:{zh:'杀气连招铺石蒜花，减速 + 持续掉杀气 + 延时爆炸；破盾顶级',en:'Sha-Chi combos carpet the ground with spider lilies: slow, Sha-Chi drain, delayed blast. Top-tier shield break'}, note:{zh:'切武器后花仍在，所以非常适合当副手',en:'The lilies persist after you swap, which makes it a superb off-hand'} },
    { id:'w6', n:{zh:'黑伤双刃',en:'Hei Shang Twin Blades'}, t:'dual', c:1, tier:1, tags:['fast'],
      how:{zh:'悲泣溪谷获得',en:'Found in Weeping Creek Valley'}, mech:{zh:'攻速极快，是标准的回杀气副手；铸魂后成为绝影',en:'Very fast, the default Sha-Chi battery; soul-tempers into the Shadowless Edge'}, note:{zh:'绝影需要玉琮第三阶段的混沌残铁·之二',en:'The Shadowless Edge needs Chaos Iron Fragment II from Yucong phase 3'} },
    { id:'w7', n:{zh:'痴者残剑',en:'Madman’s Broken Sword'}, t:'one', c:2, tier:1, tags:['ranged','dodge'],
      how:{zh:'击败「剑痴·花千笑」',en:'Defeat Hua Qianxiao, the Sword Madman'}, mech:{zh:'特技进微醺，普攻变远程剑气；微醺中放绝技进大醉，自动闪避一切攻击',en:'Its skill enters tipsy range mode; the ultimate goes fully drunk and auto-dodges everything'}, note:{zh:'体系孤立，铸魂和切武器特技成型后才强',en:'Isolated kit — only shines after soul-temper and the weapon-swap skill'} },
    { id:'w8', n:{zh:'亡命斩马刀',en:'Outlaw’s Horse-Cleaver'}, t:'two', c:2, tier:0, tags:['sustain','shieldBreak','boss'],
      how:{zh:'击败「亡命徒·荆野」',en:'Defeat Jing Ye, the Outlaw'}, mech:{zh:'普攻与特技吸血，能临时损血换伤害再吸回来；削韧高',en:'Attacks and skills lifesteal; trades temporary HP for damage and heals it back'}, note:{zh:'对人偶、金身、幻体不吸血；后期靠活木符缓解',en:'No lifesteal against puppets, gilded or phantoms — a late charm fixes that'} },
    { id:'w9', n:{zh:'白蟒赤练',en:'White Python, Crimson Lotus'}, t:'dual', c:2, tier:1, tags:['fast','group','ranged'],
      how:{zh:'击败「双蛇夫人·白赤练」',en:'Defeat Bai Chilian, Lady of the Twin Snakes'}, mech:{zh:'高攻速，投出短刃标记敌人，提升其受到的伤害与杀气削减',en:'High attack speed; thrown blades mark enemies to take more damage and Sha-Chi loss'}, note:{zh:'对人偶群战比斩马刀舒服',en:'Handles puppet mobs better than the horse-cleaver'} },
    { id:'w10', n:{zh:'刺骨混沌',en:'Bone-Chilling Chaos'}, t:'one', c:2, tier:1, tags:['combo','boss'],
      how:{zh:'击败血色森林的混沌魔偶·玉琮',en:'Defeat Yucong in the Crimson Forest'}, mech:{zh:'钢 / 霜 / 混沌三形态切换，三种手感三套连段',en:'Steel, frost and chaos forms, each with its own combo route'}, note:{zh:'上限高但操作成本高，不建议开荒期硬练',en:'High ceiling, high execution — not a first-playthrough comfort pick'} },
    { id:'w11', n:{zh:'天玄青铜剑',en:'Tianxuan Bronze Sword'}, t:'one', c:3, tier:1, tags:['parry'],
      how:{zh:'击败陆家村的天玄掌门残躯',en:'Defeat the Tianxuan sect master’s remains in the Village of Lu'}, mech:{zh:'面板干净、格挡性能好，没有花活',en:'Clean stats and strong guarding, no gimmicks'}, note:{zh:'稳定但缺爆发',en:'Consistent, but no burst'} },
    { id:'w12', n:{zh:'乱莺剑',en:'Chaotic Oriole Sword'}, t:'one', c:3, tier:0, tags:['fast','ranged','boss'],
      how:{zh:'击败「组织少主·沐小葵」',en:'Defeat Mu Xiaokui, the Order’s young mistress'}, mech:{zh:'全单手最快攻速；特技给敌人挂莺痕，提升其受到的伤害与杀气削减',en:'Fastest one-hander; its skill applies a mark that amplifies damage and Sha-Chi loss'}, note:{zh:'杀气消耗极快，连段后容易进入空窗期',en:'Burns Sha-Chi fast and leaves you exposed after long strings'} },
    { id:'w13', n:{zh:'妖锯',en:'Demon Saw'}, t:'dual', c:3, tier:1, tags:['bleed','fast'],
      how:{zh:'陆家村获得',en:'Found in the Village of Lu'}, mech:{zh:'命中叠加妖气侵蚀，叠满引爆造成大量伤害与杀气伤害',en:'Stacks corruption, then detonates for heavy HP and Sha-Chi damage'}, note:{zh:'和残钢刃同病：对人偶无效',en:'Same flaw as the Cangang Blade — useless on puppets'} },
    { id:'w14', n:{zh:'破军',en:'Pojun'}, t:'two', c:4, tier:0, tags:['shieldBreak','pressure','boss'],
      how:{zh:'庞镇击败鬼差高手·斩骑后获得',en:'Defeat the Ghost Courier Zhanqi in Pangzhen'}, mech:{zh:'霸体冲锋，破防核心，15 级后特技期间减伤 50%',en:'Armored charge built for guard breaks; from level 15 its skill adds 50% damage reduction'}, note:{zh:'收招慢，冲锋要算距离',en:'Slow recovery — measure your charge distance'} },
    { id:'w15', n:{zh:'别离残钩',en:'Parting Hook'}, t:'dual', c:4, tier:1, tags:['parry'],
      how:{zh:'庞镇击败鬼差·勾魂后获得',en:'Defeat the Ghost Courier Goulhun in Pangzhen'}, mech:{zh:'防反收益高，成型成本低',en:'High counter-attack payoff with a cheap build'}, note:{zh:'吃熟练度，不适合无脑推图',en:'Needs practice; not a mash-friendly weapon'} },
    { id:'w16', n:{zh:'灵蛇软剑',en:'Spirit Snake Softsword'}, t:'one', c:5, tier:1, tags:['parry','dodge'],
      how:{zh:'完成白山秘闻，击败乌冷霜',en:'Finish Secrets of the Baishan Sect and defeat Wu Lengshuang'}, mech:{zh:'架防不耗杀气，减耗高，适合拉扯消耗',en:'Guard stance costs no Sha-Chi; excellent at attrition and spacing'}, note:{zh:'近身硬拼能力偏弱',en:'Weak when forced to trade up close'} },
    { id:'w17', n:{zh:'白山风雷剑',en:'Baishan Wind-Thunder Swords'}, t:'dual', c:5, tier:1, tags:['fast','group'],
      how:{zh:'正道大营获得',en:'Found in the Righteous Camp'}, mech:{zh:'风雷双元素积攒能量槽，满槽短时爆发',en:'Wind and thunder build a gauge for a short burst window'}, note:{zh:'吃节奏，槽没满时偏平',en:'Flat until the gauge fills'} },
    { id:'w18', n:{zh:'白影',en:'Whiteshadow'}, t:'two', c:5, tier:1, tags:['boss'],
      how:{zh:'梅谷湖击败风雪刀客（需完成侍僧任务）',en:'Defeat the Blizzard Blademaster at Meigu Lake (Acolyte quest)'}, mech:{zh:'攻击叠冰，绝技必定冻结，控场极强',en:'Attacks stack frost; the ultimate always freezes'}, note:{zh:'获取偏晚，吃冻结窗口',en:'Late pickup and dependent on freeze windows'} },
    { id:'w19', n:{zh:'天煞双钺',en:'Tiansha Twin Axes'}, t:'dual', c:5, tier:1, tags:['pressure'],
      how:{zh:'梅谷湖获得',en:'Found at Meigu Lake'}, mech:{zh:'怒气强化后伤害高，但手短',en:'Strong once rage-charged, but very short reach'}, note:{zh:'打长手 BOSS 会很难受',en:'Painful against long-reach bosses'} },
    { id:'w20', n:{zh:'荡寇凶刃',en:'Bandit-Slaying Blade'}, t:'two', c:5, tier:1, tags:['parry','aoe','shieldBreak'],
      how:{zh:'枷笼山击败横刀·毕峰',en:'Defeat Bi Feng in the Mountain of Imprisonment'}, mech:{zh:'完美格挡叠刃，横斩范围优秀',en:'Perfect guards stack blades; wide horizontal slashes'}, note:{zh:'重击后摇大，容易被反打',en:'Heavy recovery invites punishment'} },
    { id:'w21', n:{zh:'玉双环',en:'Jade Twin Rings'}, t:'dual', c:5, tier:1, tags:['dodge','ranged','group'],
      how:{zh:'枷笼山击败玉面郎君',en:'Defeat the Jade-Faced Lord in the Mountain of Imprisonment'}, mech:{zh:'高机动，飞环追踪，清杂兵体验极好',en:'Mobile with homing rings; superb against trash packs'}, note:{zh:'对高血量 BOSS 输出节奏偏慢',en:'Slow damage rhythm against high-HP bosses'} },
    { id:'w22', n:{zh:'偃月刀',en:'Guandao'}, t:'two', c:6, tier:0, tags:['boss','shieldBreak','pressure'],
      how:{zh:'戏梦山庄获得',en:'Found in Mirage Estate'}, mech:{zh:'距离长、杀气削减效率极高；青龙形态与青龙斩爆发',en:'Long reach and the best Sha-Chi drain in the game; Azure Dragon form for burst'}, note:{zh:'出招慢、转身钝，需要熟练度',en:'Slow swings and clunky turns — needs familiarity'} },
    { id:'w23', n:{zh:'断肢锯',en:'Limb-Severing Saw'}, t:'two', c:6, tier:1, tags:['parry'],
      how:{zh:'断魂山击败力者与锯者',en:'Defeat the Crusher and the Saw at Mount Soulrend'}, mech:{zh:'完美格挡后削切伤害显著提升',en:'Perfect guards massively boost its cutting damage'}, note:{zh:'格挡失误惩罚大',en:'Punishing when you miss a guard'} },
    { id:'w24', n:{zh:'圣母邪扇',en:'Matron’s Wicked Fan'}, t:'dual', c:6, tier:1, tags:['ranged','combo'],
      how:{zh:'断魂山击败圣母娘娘后获得',en:'Defeat the Matron at Mount Soulrend'}, mech:{zh:'元素印记叠加后爆发，奇术流核心',en:'Stacks elemental sigils then detonates; the core of arcane builds'}, note:{zh:'吃配装，裸装很平',en:'Build-dependent; plain without support'} },
    { id:'w25', n:{zh:'紫冥剑',en:'Purple Abyss Sword'}, t:'one', c:6, tier:1, tags:['dodge','boss'],
      how:{zh:'断魂山获得（原主左殇）',en:'Found at Mount Soulrend (formerly Zuo Shang’s)'}, mech:{zh:'破韧爆发强，位移灵活，第 4 次升级解锁幻化火枪',en:'Strong poise break and mobility; its 4th upgrade unlocks a firearm transformation'}, note:{zh:'终章才拿到，留给二周目',en:'Arrives at the finale — mostly a NG+ toy'} }
  ];

  function label(w, field) { return w[field][L]; }
  function typeName(t) { return T.typeTag[t]; }

  /* ---------- icons ---------- */
  function wicon(id, cls) { return window.WICON ? window.WICON(id, cls) : ''; }
  if (window.WICON) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-icon]'), function (el) {
      el.innerHTML = window.WICON(el.getAttribute('data-icon'));
    });
  }

  /* ---------- form ---------- */
  var root = document.getElementById('builder-root') || document.getElementById('builder');
  if (!root) return;

  var defs = [
    { key: 'stage', title: T.stage, opts: T.stageName, values: ['1','2','3','4','5','6','7'] },
    { key: 'style', title: T.style, opts: T.styleName, values: ['parry','dodge','pressure','ranged','any'] },
    { key: 'problem', title: T.problem, opts: T.problemName, values: ['boss','puppet','shield','group','sustain'] },
    { key: 'type', title: T.type, opts: T.typeName, values: ['any','one','two','dual'] }
  ];

  var html = '<div class="quiz">';
  defs.forEach(function (d, i) {
    html += '<div class="q"><p class="q-title"><span class="q-no">' + (i + 1) + '</span>' + d.title + '</p><div class="pills">';
    d.values.forEach(function (v, j) {
      html += '<label class="pill"><input type="radio" name="' + d.key + '" value="' + v + '"' +
        (j === 0 ? ' checked' : '') + '><span>' + d.opts[j] + '</span></label>';
    });
    html += '</div></div>';
  });
  html += '<button class="go" id="goBtn" type="button">' + T.pick + '</button></div>';
  html += '<div id="result" aria-live="polite"></div>';
  root.innerHTML = html;

  function val(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function score(w, s) {
    var sc = w.tier === 0 ? 30 : (w.tier === 1 ? 20 : 10);
    var reasons = [];
    if (w.tier === 0) reasons.push('tier');
    if (s.type !== 'any' && w.t === s.type) { sc += 12; reasons.push('type'); }
    if (s.style !== 'any' && w.tags.indexOf(s.style) > -1) { sc += 15; reasons.push(s.style); }
    if (w.c === s.stage) { sc += 4; reasons.push('stage'); }

    if (s.problem === 'boss' && w.tags.indexOf('boss') > -1) { sc += 18; reasons.push('boss'); }
    if (s.problem === 'puppet') {
      if (w.tags.indexOf('bleed') > -1 || w.tags.indexOf('sustain') > -1) { sc -= 30; }
      else { sc += 8; if (w.tags.indexOf('shieldBreak') > -1) { sc += 6; reasons.push('puppet'); } }
    }
    if (s.problem === 'shield' && w.tags.indexOf('shieldBreak') > -1) { sc += 18; reasons.push('shield'); }
    if (s.problem === 'group' && w.tags.indexOf('aoe') > -1) { sc += 18; reasons.push('group'); }
    if (s.problem === 'sustain' && w.tags.indexOf('sustain') > -1) { sc += 18; reasons.push('sustain'); }
    return { sc: sc, reasons: reasons };
  }

  function render() {
    var s = { stage: parseInt(val('stage'), 10), style: val('style'), problem: val('problem'), type: val('type') };
    var pool = WEAPONS.filter(function (w) { return s.stage === 7 || w.c <= s.stage; })
      .map(function (w) { var r = score(w, s); return { w: w, sc: r.sc, reasons: r.reasons }; })
      .sort(function (a, b) { return b.sc - a.sc; });

    var out = document.getElementById('result');
    if (!pool.length) { out.innerHTML = '<p class="nores">' + T.noResult + '</p>'; return; }

    var top = pool.slice(0, 3);
    var main = top[0];
    var fast = WEAPONS.filter(function (w) {
      return (w.tags.indexOf('fast') > -1) && (s.stage === 7 || w.c <= s.stage) && w.id !== main.w.id;
    }).sort(function (a, b) { return b.tier - a.tier; })[0];

    function card(item, rank) {
      var w = item.w;
      var why = item.reasons.filter(function (r, i, arr) { return arr.indexOf(r) === i; })
        .map(function (r) { return T.reasons[r]; }).filter(Boolean).slice(0, 3).join(' · ');
      return '<article class="rec' + (rank === 0 ? ' main' : '') + '">' +
        '<div class="rec-top"><span class="wicon-box">' + wicon(w.id) + '</span>' +
        '<div class="rec-head"><span class="rec-rank">' + (rank === 0 ? T.main : T.alt) + '</span>' +
        '<h3>' + label(w, 'n') + '</h3>' +
        '<span class="tag gear">' + typeName(w.t) + '</span>' +
        '<span class="tag opt">' + (w.c === 7 ? T.chapterAll : T.chapter.replace('%s', w.c)) + '</span>' +
        '<span class="rec-tier">T' + w.tier + '</span></div></div>' +
        (why ? '<p class="rec-why"><b>' + T.why + '：</b>' + why + '</p>' : '') +
        '<dl class="rec-dl"><dt>' + T.how + '</dt><dd>' + label(w, 'how') + '</dd>' +
        '<dt>' + T.mech + '</dt><dd>' + label(w, 'mech') + '</dd>' +
        '<dt>' + T.note + '</dt><dd>' + label(w, 'note') + '</dd></dl></article>';
    }

    var buf = '<div class="recs">' + top.map(card).join('') + '</div>';
    buf += '<div class="partner"><h3>' + T.partner + '</h3><p>' + T.partnerText +
      (fast ? '<a href="#wtable" class="partner-link">' + label(fast, 'n') + '</a>' : '黑伤双刃 / 白蟒赤练') + '</p></div>';
    out.innerHTML = buf;
  }

  /* ---------- table ---------- */
  var tEl = document.getElementById('wtable-root') || document.getElementById('wtable');
  if (tEl) {
    var state = { q: '', t: 'all' };
    function draw(keepFocus) {
      var rows = WEAPONS.filter(function (w) {
        if (state.t !== 'all' && w.t !== state.t) return false;
        if (!state.q) return true;
        var q = state.q.toLowerCase();
        return w.n.zh.toLowerCase().indexOf(q) > -1 || w.n.en.toLowerCase().indexOf(q) > -1;
      });
      var head = '<div class="wrow whead"><span>' + (L === 'en' ? 'Weapon' : '武器') + '</span><span>' +
        (L === 'en' ? 'Type' : '类型') + '</span><span>' + (L === 'en' ? 'Chapter' : '章节') + '</span><span>' +
        (L === 'en' ? 'Mechanic' : '机制') + '</span></div>';
      var body = rows.map(function (w) {
        return '<div class="wrow" id="' + w.id + '"><span class="wname">' + wicon(w.id, 'wi-cell') + '<span class="wn-t">' + label(w, 'n') + '</span></span>' +
          '<span class="wtype">' + typeName(w.t) + '</span>' +
          '<span class="wch">' + (w.c === 7 ? T.chapterAll : T.chapter.replace('%s', w.c)) + '</span>' +
          '<span class="wmech">' + label(w, 'mech') + '<em>' + label(w, 'how') + '</em></span></div>';
      }).join('');
      tEl.innerHTML = '<div class="wtools"><input id="wq" type="search" placeholder="' + T.search + '" value="' + state.q + '">' +
        '<div class="wfilters"><button data-t="all" aria-pressed="' + (state.t === 'all') + '">' + T.allTypes + '</button>' +
        '<button data-t="one" aria-pressed="' + (state.t === 'one') + '">' + T.typeTag.one + '</button>' +
        '<button data-t="two" aria-pressed="' + (state.t === 'two') + '">' + T.typeTag.two + '</button>' +
        '<button data-t="dual" aria-pressed="' + (state.t === 'dual') + '">' + T.typeTag.dual + '</button></div></div>' +
        '<p class="whint">' + T.tableHint.replace('%s', WEAPONS.length) + '</p>' +
        '<div class="wtable">' + head + (body || '<p class="nores">' + T.empty + '</p>') + '</div>';

      var q = document.getElementById('wq');
      q.addEventListener('input', function () { state.q = q.value; draw(true); });
      Array.prototype.forEach.call(document.querySelectorAll('.wfilters button'), function (b) {
        b.addEventListener('click', function () { state.t = b.getAttribute('data-t'); draw(); });
      });
      if (keepFocus) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
    }
    draw();
  }

  var go = document.getElementById('goBtn');
  if (go) go.addEventListener('click', render);
})();
