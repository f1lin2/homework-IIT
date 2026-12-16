// Небольшой скрипт: подставляет текущий год в подвал сайта
document.addEventListener('DOMContentLoaded', function () {
    var yearEls = document.querySelectorAll('.current-year');
    var year = new Date().getFullYear();
    yearEls.forEach(function (el) {
        el.textContent = year;
    });
});