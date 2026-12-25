// Небольшие проверки для аудио и видео.
document.addEventListener("DOMContentLoaded", function () {
    const year = new Date().getFullYear();
    document.querySelectorAll(".current-year").forEach(function (element) {
        element.textContent = year;
    });

    const audio = document.getElementById("audioPlayer");
    const audioError = document.getElementById("audioError");
    if (audio && audioError) {
        audio.addEventListener("error", function () {
            audioError.hidden = false;
            audioError.textContent = "Не удалось загрузить аудио. Проверьте, что папка music находится рядом с этой страницей, и откройте сайт через Live Server.";
        });
    }

    const video = document.getElementById("videoPlayer");
    const videoError = document.getElementById("videoError");
    if (video && videoError) {
        video.addEventListener("error", function () {
            videoError.hidden = false;
            videoError.textContent = "Не удалось загрузить видео. Проверьте, что файл video/clip.mp4 находится в папке сайта, и откройте сайт через Live Server.";
        });
    }
});
