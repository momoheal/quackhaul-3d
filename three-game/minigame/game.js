/**
 * 鸭鸭鸭行动 3D · 微信小游戏主包入口
 *
 * 主包只做分包加载引导，不创建任何 canvas（小游戏仅第一张 wx.createCanvas()
 * 上屏，必须留给 core 分包的 Three.js 主画布）。完整游戏逻辑、Three.js 引擎、
 * 14 首领骨骼与 22 动态头像 / 37 条音频均打包在 core 分包中。
 * 主包体积 < 4MB，总包（主包 + core）< 30MB，符合微信小游戏分包规范。
 */
(function () {
  var TITLE = '鸭鸭鸭行动';
  try {
    wx.showLoading({ title: '加载 ' + TITLE + '…', mask: true });
  } catch (e) { /* 某些旧基础库不支持 mask，忽略 */ }

  var progressText = '';
  function updateProgress(res) {
    try {
      if (typeof res.progress === 'number') {
        var next = TITLE + ' ' + res.progress + '%';
        if (next !== progressText) {
          progressText = next;
          wx.showLoading({ title: next, mask: true });
        }
      }
    } catch (e) { /* 忽略进度刷新异常 */ }
  }

  function reportFatal(err) {
    var msg = '';
    try { msg = err && (err.errMsg || err.message) ? (err.errMsg || err.message) : String(err); }
    catch (e) { msg = '未知错误'; }
    try { wx.hideLoading(); } catch (e) { /* noop */ }
    try {
      wx.showModal({
        title: '加载失败',
        content: '游戏资源加载失败：' + msg + '。请检查网络后重试。',
        showCancel: false,
        confirmText: '重试',
        success: function (r) {
          if (r && r.confirm) wx.loadSubpackage({ name: 'core', fail: reportFatal });
        }
      });
    } catch (e) { /* noop */ }
  }

  try {
    if (typeof wx.loadSubpackage !== 'function') {
      // 极老客户端兜底：直接 require 分包入口
      require('core/game.js');
      try { wx.hideLoading(); } catch (e) { /* noop */ }
      return;
    }
    var task = wx.loadSubpackage({
      name: 'core',
      success: function () {
        try { wx.hideLoading(); } catch (e) { /* noop */ }
      },
      fail: reportFatal
    });
    if (task && typeof task.onProgressUpdate === 'function') {
      task.onProgressUpdate(updateProgress);
    }
  } catch (err) {
    reportFatal(err);
  }
})();
