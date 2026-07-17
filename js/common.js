// Cloud Ops: Basic Training — shared chrome + progress tracking
window.CloudOpsHub = (function () {
  var STORAGE_KEY = 'cloudops_progress';

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function markComplete(drillId) {
    var progress = getProgress();
    progress[drillId] = true;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
  }

  function isComplete(drillId) {
    return !!getProgress()[drillId];
  }

  function injectChrome() {
    var bar = document.createElement('div');
    bar.className = 'chrome-bar';
    bar.innerHTML =
      '<span class="eyebrow">Cyber Warrior Program · Cloud Ops: Basic Training</span>' +
      '<a class="back" href="index.html">← Return To Command</a>';
    var wrap = document.querySelector('.wrap');
    wrap.insertBefore(bar, wrap.firstChild);
  }

  function injectFooter() {
    var footer = document.createElement('footer');
    footer.innerHTML =
      '<div>Layer/model data adapted from the shared-responsibility reference charts used across the Cyber Warrior Program. Deployment-model definitions follow the standard NIST public/private/hybrid/community categories.</div>' +
      '<div class="disclaimer">For educational purposes only. Not affiliated with, endorsed by, or sponsored by CompTIA®, NIST, or any cloud provider. All trademarks belong to their respective owners.</div>';
    document.querySelector('.wrap').appendChild(footer);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  return {
    getProgress: getProgress,
    markComplete: markComplete,
    isComplete: isComplete,
    injectChrome: injectChrome,
    injectFooter: injectFooter,
    shuffle: shuffle
  };
})();
