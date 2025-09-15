// users_section активная кнопка при загрузке страницы
const section1 = document.getElementById('section1');
const section2 = document.getElementById('section2');
const section3 = document.getElementById('section3');

// Добавляем класс "active" кнопке one при загрузке страницы
window.addEventListener('load', function () {
  section1.classList.add('active');
});

// Добавляем обработчики кликов для переключения класса "active"
function handleClick(event) {
  // Сначала убираем класс "active" со всех кнопок
  section1.classList.remove('active');
  section2.classList.remove('active');
  section3.classList.remove('active');

  // Добавляем класс "active" к нажатой кнопке
  event.target.classList.add('active');
}

section1.addEventListener('click', handleClick);
section2.addEventListener('click', handleClick);
section3.addEventListener('click', handleClick);








// info User-setting открывает профиль клиента

// openBtn.addEventListener('click', function() {
//       myElement.classList.remove('close'); // Удаляем класс 'close'
//     });

//     closeBtn.addEventListener('click', function() {
//       myElement.classList.add('close'); // Добавляем класс 'close'
//     });





// переключение фона
const checkbox = document.getElementById('switch__input');

checkbox.addEventListener('change', function () { // Используем function(){} вместо =>
  document.body.classList.toggle('dark-theme');
});




// ----------Фунция Выбрать все в таблице--------------


const selectAllCheckbox = document.getElementById('selectAll');
const userCheckboxes = document.querySelectorAll('.userCheckbox');

selectAllCheckbox.addEventListener('change', function () {
  const isChecked = this.checked;  //  Получаем состояние чекбокса "Выбрать все"
  userCheckboxes.forEach(checkbox => {
    checkbox.checked = isChecked;  //  Устанавливаем состояние каждого чекбокса
  });
});




// удаление профиля

const usersContainer = document.querySelector('.users-table');



const users = [
  {
    id: 1,
    name: 'John',
    email: 'john@gmail.com',
    role: 'admin',
    createdOn: '2021-01-01',
    status: 'active',
    color_status: 'user-status-green',
    img: './img/img.png',
  },
  {
    id: 2,
    name: 'Jane',
    email: 'jane@gmail.com',
    role: 'user',
    createdOn: '2021-01-01',
    status: 'inactive',
    color_status: 'user-status-red',
    img: './img/img.png',
  },
  {
    id: 3,
    name: 'Jim',
    email: 'jim@gmail.com',
    role: 'admin',
    createdOn: '2021-01-01',
    status: 'active',
    color_status: 'user-status-green',
    img: './img/img.png',
  },
  {
    id: 4,
    name: 'Jill',
    email: 'jill@gmail.com',
    role: 'user',
    createdOn: '2021-01-01',
    status: 'inactive',
    color_status: 'user-status-red',
    img: './img/img.png',
  },
  {
    id: 5,
    name: 'Jack',
    email: 'jack@gmail.com',
    role: 'admin',
    createdOn: '2021-01-01',
    status: 'active',
    color_status: 'user-status-green',
    img: './img/img.png',
  },
  {
    id: 6,
    name: 'Jill',
    email: 'jill@gmail.com',
    role: 'user',
    createdOn: '2021-01-01',
    status: 'inactive',
    color_status: 'user-status-red',
    img: './img/img.png',
  },
];

const deleteUser = (id) => {
  // Находим элемент пользователя в DOM
  const userElement = document.querySelector(`[data-user-id="${id}"]`);

  if (!userElement) return;

  // Добавляем CSS класс для анимации удаления
  userElement.classList.add('deleting');

  // Удаляем из DOM после анимации
  setTimeout(() => {
    userElement.remove();

    // Удаляем из массива
    const index = users.findIndex((user) => user.id === id);
    if (index !== -1) {
      users.splice(index, 1);
    }

    // Обновляем нумерацию или перерисовываем таблицу если нужно
    updateTableNumbers();
  }, 300);
};

const updateTableNumbers = () => {
  // Обновляем порядковые номера строк если они есть
  const rows = document.querySelectorAll('.user-info');
  rows.forEach((row, index) => {
    const numberElement = row.querySelector('.row-number');
    if (numberElement) {
      numberElement.textContent = index + 1;
    }
  });
};

const confirmDeleteUser = (id) => {
  deleteUser(id);
};

const htmlUsers = users.map((user) => {
  return `<div class="user-info" data-user-id="${user.id}"=>
              <div class="user-name">
                <input type="checkbox" class="userCheckbox">
                <img src="${user.img}" alt="">
                <p>${user.name}</p>
              </div>
              <div class="user-email">${user.email}</div>
              <div class="user-role">${user.role}</div>
              <div class="user-created">${user.createdOn}</div>
              <div class="${user.color_status}">${user.status}</div>
              <button class="user-change" id="openBtn">...</button>
              <img onclick="confirmDeleteUser(${user.id})" class="trash" src="./img/trash-outline.svg" alt="Удалить пользователя" />
            </div>
            <div class="user-info-setting close" id="myElement">
              <button class="profile__created">Изменить</button>
              <button class="setting-close" id="closeBtn">
                <img class="close-img" src="./img/delete.png" alt="x">
              </button>
              <div class="setting-foto">
                <img class="foto-img" src="${user.img}" alt="">
              </div>
              <div class="setting-name">
                <p>${user.name}</p>
              </div>
              <div class="setting-email">${user.email}</div>
              <div class="setting-role">${user.role}</div>
              <div class="setting-created">${user.createdOn}</div>
              <div class="setting-status ${user.color_status}">${user.status}</div>
            </div>

          </div>`
});

usersContainer.innerHTML += htmlUsers;






// const openButtons = document.querySelectorAll('.user-change');
// const closeButtons = document.querySelectorAll('.setting-close');
// const myElement = document.getElementById('myElement');

// // Обработчик для кнопок "Open"
// openButtons.forEach(button => {  // Перебираем все кнопки с классом "open-button"
//   button.addEventListener('click', function () {
//     myElement.classList.remove('close'); // Показываем элемент
//   });
// });

// // Обработчик для кнопок "Close"
// closeButtons.forEach(button => { // Перебираем все кнопки с классом "close-button"
//   button.addEventListener('click', function () {
//     myElement.classList.add('close');  // Скрываем элемент
//   });
// });

const openButtons = document.querySelectorAll('.user-change');
const closeButtons = document.querySelectorAll('.setting-close');
const myElements = document.querySelectorAll('.user-info-setting'); // Select all elements with the class 'user-info-setting'

// Обработчик для кнопок "Open"
openButtons.forEach(button => {  // Перебираем все кнопки с классом "user-change"
  button.addEventListener('click', function () {
    // Find the corresponding settings panel for this button
    const userInfoDiv = button.closest('.user-info'); // Find the parent .user-info element
    const myElement = userInfoDiv.nextElementSibling; // Assuming the settings panel is the next sibling

    myElement.classList.remove('close'); // Показываем элемент
  });
});

// Обработчик для кнопок "Close"
closeButtons.forEach(button => { // Перебираем все кнопки с классом "setting-close"
  button.addEventListener('click', function () {
    // Find the corresponding settings panel for this button
    const settingPanel = button.closest('.user-info-setting'); //find settings panel

    settingPanel.classList.add('close');  // Скрываем элемент
  });
});

