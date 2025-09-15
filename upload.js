// 1) скрыть дефолтный инпут (type="file")
// 2) расширить на всю область сброса
// 3) стилизовать область сброса
// 4) написать событие перетаскивания файла (при перетаскивании выделить область)
// 5) попробовать локально сразу отобрзаить загруженную фотку

// загрузка фото в профиле
const fileInput = document.getElementById('file__input');
const profilePhoto = document.getElementById('profile-photo');


fileInput.addEventListener('change', () => {
    profilePhoto.src = window.URL.createObjectURL(fileInput.files[0]);
})
