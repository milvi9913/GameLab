document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  const categoryBtns = document.querySelectorAll('.category-btn');
  const gameSections = document.querySelectorAll('.game-section');
  const noResults = document.getElementById('noResults');
  const showAllBtn = document.getElementById('showAllBtn');

  // Сохраняем исходные скрытые карточки
  const originalHiddenCards = Array.from(document.querySelectorAll('.game-card.hidden-game'));

  let currentCategory = 'all';
  let currentSearch = '';

  // Функция восстановления скрытых карточек (добавляет класс hidden-game, если его нет)
  function restoreHiddenCards() {
    originalHiddenCards.forEach(card => {
      if (!card.classList.contains('hidden-game')) {
        card.classList.add('hidden-game');
      }
    });
  }

  function filterGames() {
    let anyVisible = false;

    gameSections.forEach(section => {
      const cards = section.querySelectorAll('.game-card');
      let sectionHasVisible = false;

      cards.forEach(card => {
        const category = card.dataset.category;
        const title = card.querySelector('.game-title').textContent.toLowerCase();
        const desc = card.querySelector('.game-description').textContent.toLowerCase();
        const searchText = currentSearch.toLowerCase();

        const matchesSearch = searchText === '' || title.includes(searchText) || desc.includes(searchText);
        const matchesCategory = currentCategory === 'all' || category === currentCategory;

        // Проверяем, скрыта ли карточка по умолчанию (оригинальный hidden-game)
        const isOriginallyHidden = originalHiddenCards.includes(card);
        // Текущее наличие класса hidden-game
        const isHiddenNow = card.classList.contains('hidden-game');

        // Показываем, если:
        // - совпадают поиск и категория
        // - и (карточка не скрыта сейчас) ИЛИ (карточка скрыта, но поиск не пуст)
        // При этом если карточка исходно скрыта, но класс был удалён (пользователь нажал "Показать все"),
        // то isHiddenNow = false, и она показывается при любом поиске/категории (что и нужно после "Показать все").
        // Однако после восстановления скрытых карточек (при смене категории) isHiddenNow снова станет true.
        const shouldShow = matchesSearch && matchesCategory && (!isHiddenNow || (isHiddenNow && currentSearch !== ''));

        if (shouldShow) {
          card.style.display = 'flex';
          sectionHasVisible = true;
          anyVisible = true;
        } else {
          card.style.display = 'none';
        }
      });

      section.style.display = sectionHasVisible ? 'block' : 'none';
    });

    noResults.style.display = anyVisible ? 'none' : 'block';
  }

  // Обработчик поиска
  searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    filterGames();
  });

  // Обработчики категорий (кроме кнопки "Показать все")
  categoryBtns.forEach(btn => {
    if (btn.id !== 'showAllBtn') {
      btn.addEventListener('click', () => {
        // Восстанавливаем скрытые карточки (на случай, если они были показаны через "Показать все")
        restoreHiddenCards();

        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        filterGames();
      });
    }
  });

  // Кнопка "Показать все игры"
  showAllBtn.addEventListener('click', function() {
    // Удаляем класс hidden-game у всех исходно скрытых карточек
    originalHiddenCards.forEach(card => {
      card.classList.remove('hidden-game');
    });

    // Сбрасываем категорию на "Все"
    currentCategory = 'all';
    categoryBtns.forEach(btn => btn.classList.remove('active'));
    const allBtn = document.querySelector('.category-btn[data-category="all"]');
    if (allBtn) allBtn.classList.add('active');

    // Очищаем поиск
    currentSearch = '';
    searchInput.value = '';

    // Применяем фильтр
    filterGames();

    // Не деактивируем кнопку, чтобы можно было нажать повторно, если вдруг пользователь
    // переключит категорию и захочет снова показать все.
    // Можно оставить текст как есть, или менять, но не будем деактивировать.
  });

  // Первоначальная фильтрация
  filterGames();
});