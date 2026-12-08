/* report/download.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.downloadBlobFile = function (content, fileName) {
  var mimeType = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'text/plain;charset=utf-8';
  var blob = new Blob([content], {
    type: mimeType
  });
  var url = window.URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () {
    if (a.parentNode) a.parentNode.removeChild(a);
    window.URL.revokeObjectURL(url);
  }, 250);
};
})(window.QIT);
