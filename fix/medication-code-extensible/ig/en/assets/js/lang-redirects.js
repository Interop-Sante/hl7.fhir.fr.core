// the languages are on the redirect page's body (data-langs, comma separated): the page has no inline script
var langs = (document.body.getAttribute('data-langs') || '').split(',').filter(function (l) { return l != ''; });
if (langs.length > 0) {
  doRedirect();
} else if (window.console && console.warn) {
  console.warn('lang-redirects.js: no languages in <body data-langs>, so no redirect. This page needs an IG Publisher version that sets data-langs.');
}

function doRedirect() {
  var userLang = navigator.language || navigator.userLanguage;
  var path = window.location.pathname;
  var pageName = path.substring(path.lastIndexOf('/') + 1);
  var suffix = window.location.search + window.location.hash;
  for (i=0;i<langs.length;i++) {
    if ((userLang == langs[i]) || userLang.startsWith(langs[i]+"-")) {
      window.location.replace(langs[i]+"/"+pageName+suffix);
      return;
    }
  }
  window.location.replace(langs[0]+"/"+pageName+suffix);
}
