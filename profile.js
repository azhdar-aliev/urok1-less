const form = document.getElementById('profileForm');
    const editBtn = document.getElementById('editBtn');
    const saveBtn = document.getElementById('saveBtn');
    const inputs = form.querySelectorAll('input');

    // Изначально все поля заблокированы
    inputs.forEach(input => input.disabled = true);

    editBtn.addEventListener('click', () => {
      inputs.forEach(input => input.disabled = false);
      saveBtn.disabled = false;
      editBtn.disabled = true;
      inputs[0].focus();
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      // Здесь можно добавить валидацию и отправку данных на сервер

      inputs.forEach(input => input.disabled = true);
      saveBtn.disabled = true;
      editBtn.disabled = false;

      // Анимация успешного сохранения кнопки
      saveBtn.textContent = 'Сохранено!';
      setTimeout(() => saveBtn.textContent = 'Сохранить', 2000);
    });