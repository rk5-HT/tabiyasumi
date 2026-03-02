(function () {
  'use strict';

  /* ─────────────────────────────────────────────
     画面切り替え
  ───────────────────────────────────────────── */
  var cur = 'home';

  function goTo(id) {
    document.getElementById('sc-' + cur).classList.remove('active');
    var prevNb = document.querySelector('.nb.on');
    if (prevNb) prevNb.classList.remove('on');

    cur = id;
    document.getElementById('sc-' + cur).classList.add('active');
    var nb = document.querySelector('.nb[data-sc="' + id + '"]');
    if (nb) nb.classList.add('on');
    window.scrollTo(0, 0);
  }

  // BottomNav
  document.querySelectorAll('.nb').forEach(function (b) {
    b.addEventListener('click', function () { goTo(b.dataset.sc); });
  });

  // data-goto 属性で遷移
  document.querySelectorAll('[data-goto]').forEach(function (el) {
    el.addEventListener('click', function () { goTo(el.dataset.goto); });
  });


  /* ─────────────────────────────────────────────
     ホーム：コンディション
  ───────────────────────────────────────────── */
  var condMsgs = [
    'コンディション良好！今日は読書に最適な日です。',
    '普通のコンディションです。スパで軽くケアを。',
    '少し疲れ気味ですね。今日は<b>睡眠優先モード</b>がおすすめです。',
    'かなり疲れています。帰国後スパで完全回復を。'
  ];

  document.querySelectorAll('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
      document.getElementById('condMsg').innerHTML = condMsgs[parseInt(c.dataset.cond, 10)];
    });
  });


  /* ─────────────────────────────────────────────
     そらねむ：睡眠タイマー
  ───────────────────────────────────────────── */
  var sleepVal = 120;
  var sleepActive = false;
  var sleepTimer = null;
  var sleepElapsed = 0;
  var FLIGHT_DURATION = 315; // 分

  function updateSleepUI() {
    document.getElementById('sleepMin').textContent = sleepVal;

    // 円弧
    var circ = 2 * Math.PI * 56;
    var offset = circ * (1 - sleepVal / FLIGHT_DURATION);
    document.getElementById('sleepArc').setAttribute('stroke-dashoffset', offset.toFixed(1));

    // 起床時刻
    var depMins = 8 * 60 + 30;
    var wakeMins = depMins + FLIGHT_DURATION - 30;
    var wh = String(Math.floor(wakeMins / 60)).padStart(2, '0');
    var wm = String(wakeMins % 60).padStart(2, '0');
    document.getElementById('wakeTime').textContent = wh + ':' + wm;

    // AI メッセージ
    var msg = sleepVal >= 90
      ? '疲れ気味のため <b class="lav-txt">' + sleepVal + ' 分の深い睡眠</b>を推奨します。'
      : '<b class="lav-txt">' + sleepVal + ' 分の仮眠</b>でリフレッシュしましょう。';
    document.getElementById('sleepAiMsg').innerHTML = msg;
  }

  document.getElementById('slpMinus').addEventListener('click', function () {
    if (sleepActive) return;
    sleepVal = Math.max(20, sleepVal - 10);
    updateSleepUI();
  });

  document.getElementById('slpPlus').addEventListener('click', function () {
    if (sleepActive) return;
    sleepVal = Math.min(FLIGHT_DURATION - 30, sleepVal + 10);
    updateSleepUI();
  });

  var btnStartSleep = document.getElementById('btnStartSleep');
  btnStartSleep.addEventListener('click', function () {
    sleepActive = !sleepActive;
    if (sleepActive) {
      sleepElapsed = 0;
      sleepTimer = setInterval(function () {
        sleepElapsed++;
        var pct = Math.min(100, (sleepElapsed / (sleepVal * 60)) * 100);
        var circ = 2 * Math.PI * 56;
        document.getElementById('sleepArc').setAttribute('stroke-dashoffset', (circ * (1 - pct / 100)).toFixed(1));
        // 残り時間を表示
        var rem = Math.max(0, sleepVal * 60 - sleepElapsed);
        var rm = String(Math.floor(rem / 60)).padStart(2, '0');
        var rs = String(rem % 60).padStart(2, '0');
        document.getElementById('sleepMin').textContent = rm + ':' + rs;
      }, 1000);
      btnStartSleep.textContent = '☀️　起床する / 終了';
    } else {
      clearInterval(sleepTimer);
      updateSleepUI();
      btnStartSleep.textContent = '🌙　スリープモードを開始する';
    }
  });

  // サウンド選択
  document.querySelectorAll('.snd-item:not(.locked)').forEach(function (el) {
    el.addEventListener('click', function () {
      document.querySelectorAll('.snd-item').forEach(function (x) { x.classList.remove('on'); });
      el.classList.add('on');
    });
  });


  /* ─────────────────────────────────────────────
     スパ予約
  ───────────────────────────────────────────── */
  // セグメント切り替え
  document.querySelectorAll('#spaSeg .seg-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#spaSeg .seg-btn').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
  });

  // メニュー選択
  document.querySelectorAll('.menu-item').forEach(function (item) {
    item.addEventListener('click', function () {
      document.querySelectorAll('.menu-item').forEach(function (x) {
        x.classList.remove('selected', 'rose-mi');
      });
      item.classList.add('selected', 'rose-mi');
    });
  });

  // 時間帯選択
  document.querySelectorAll('.tc').forEach(function (tc) {
    tc.addEventListener('click', function () {
      document.querySelectorAll('.tc').forEach(function (x) { x.classList.remove('on'); });
      tc.classList.add('on');
    });
  });

  // 予約完了
  document.getElementById('btnBookSpa').addEventListener('click', function () {
    document.querySelector('#sc-spa .body > *:not(.spa-done)');
    // 予約フォーム部分を非表示にして完了画面を表示
    var bodyChildren = document.querySelectorAll('#sc-spa .body > *');
    bodyChildren.forEach(function (el) {
      if (!el.classList.contains('spa-done')) el.style.display = 'none';
    });
    document.getElementById('spaDone').style.display = 'block';
  });

  // リセット
  document.getElementById('btnSpaReset').addEventListener('click', function () {
    var bodyChildren = document.querySelectorAll('#sc-spa .body > *');
    bodyChildren.forEach(function (el) {
      el.style.display = '';
    });
    document.getElementById('spaDone').style.display = 'none';
  });


  /* ─────────────────────────────────────────────
     Wi-Fi
  ───────────────────────────────────────────── */
  var wifiConnected = false;
  var btnWifi = document.getElementById('btnWifi');

  btnWifi.addEventListener('click', function () {
    wifiConnected = !wifiConnected;

    var circle = document.getElementById('wifiCircle');
    var status = document.getElementById('wifiStatus');
    var hint   = document.getElementById('wifiHint');
    var info   = document.getElementById('wifiInfo');

    if (wifiConnected) {
      circle.classList.add('connected');
      status.textContent = '接続しました';
      status.classList.add('connected');
      hint.textContent   = 'プレミアム特典として無料でご利用いただけます';
      info.style.display = 'block';
      btnWifi.textContent = '切断する';
      btnWifi.style.background = '#b0a89e';
      btnWifi.style.boxShadow  = 'none';
    } else {
      circle.classList.remove('connected');
      status.textContent = '未接続';
      status.classList.remove('connected');
      hint.textContent   = '下のボタンをタップして接続';
      info.style.display = 'none';
      btnWifi.textContent = '接続する';
      btnWifi.style.background = '#7c9e8a';
      btnWifi.style.boxShadow  = '0 4px 16px rgba(124,158,138,.3)';
    }
  });


  /* ─────────────────────────────────────────────
     プラン切り替え
  ───────────────────────────────────────────── */
  document.querySelectorAll('.plan-change-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      // 全プランカードから current クラスを除去
      document.querySelectorAll('.plan-card').forEach(function (c) {
        c.classList.remove('current');
        var badge = c.querySelector('.current-badge');
        if (badge) badge.remove();
      });
      // クリックされたボタンの親カードに current を付与
      var card = btn.closest('.plan-card');
      if (card) {
        card.classList.add('current');
        var newBadge = document.createElement('div');
        newBadge.className = 'current-badge';
        newBadge.textContent = '利用中';
        card.insertBefore(newBadge, card.firstChild);
        btn.remove();
      }
    });
  });

})();
