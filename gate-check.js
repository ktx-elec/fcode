(function(){
  if (sessionStorage.getItem("ktx_ok") === "1") return;
  var s = document.currentScript;
  var root = s && s.getAttribute("data-root");
  if (root) { window.location.replace(root); }
})();
