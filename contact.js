// 質問箱(contact.html)の動き
(function () {
  // カレンダーで、今日より前の日を選べないようにする
  var today = new Date();
  var iso = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  var youbi = ['日', '月', '火', '水', '木', '金', '土'];
  document.querySelectorAll('.date-input').forEach(function (input) {
    input.min = iso;
    // 選んだ日を「12月20日(日)」のように分かりやすく表示する
    input.addEventListener('change', function () {
      var label = document.getElementById(input.id + '-label');
      if (!input.value) { label.textContent = ''; return; }
      var d = new Date(input.value + 'T00:00:00');
      label.textContent = (d.getMonth() + 1) + '月' + d.getDate() + '日(' + youbi[d.getDay()] + ')';
    });
  });

  // メールアドレス(迷惑メール対策として、部品に分けてから組み立てる)
  var addr = ['kxiaolin161', 'gmail.com'].join('@');
  var box = document.getElementById('mail-address');
  box.textContent = '';
  var link = document.createElement('a');
  link.href = 'mailto:' + addr;
  link.textContent = addr;
  box.appendChild(link);

  // 送信:記入内容をメールの本文にして、メールアプリを開く
  var form = document.getElementById('toiawase');
  var formStatus = document.getElementById('form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var get = function (name) {
      var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('[name="' + name + '"]:not([type=radio])');
      return el && el.value ? el.value : '(なし)';
    };
    var day = function (n) {
      var v = document.getElementById('kibou' + n).value;
      if (!v) return '(なし)';
      var time = form.querySelector('select[name="第' + n + '希望の時間"]');
      return document.getElementById('kibou' + n + '-label').textContent + (time ? ' ' + time.value : '');
    };
    var youken = get('ご用件');
    var body = [
      '善導寺 質問箱より',
      '',
      '■ ご用件:' + youken,
      '■ 第1希望の日:' + day(1),
      '■ 第2希望の日:' + day(2),
      '■ ご要望・ご質問:',
      get('ご要望・ご質問'),
      '',
      '■ お名前:' + get('お名前'),
      '■ 電話番号:' + get('電話番号'),
      '■ メールアドレス:' + get('email'),
      '■ お返事の方法:' + get('お返事の方法')
    ].join('\n');
    var subject = '【善導寺 質問箱】' + youken;
    window.location.href = 'mailto:' + addr + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    formStatus.textContent = 'メールアプリを開きました。内容を確かめて、送信ボタンを押してください。開かないときは、下のアドレスあてにお送りください。';
  });
})();
