 // ========== 1 ==========
    const categories = document.querySelectorAll('li.item');
    console.log(`У списку ${categories.length} категорії.`);
    categories.forEach(category => {
      const title = category.querySelector('h2').textContent;
      const itemsCount = category.querySelectorAll('ul li').length;
      console.log(`Категорія: ${title}`);
      console.log(`Кількість елементів: ${itemsCount}`);
    });

    // ========== 2 ==========
    const ingredients = [
      'Картопля',
      'Гриби',
      'Часник',
      'Помідори',
      'Зелень',
      'Приправи',
    ];
    const ulIngredients = document.getElementById('ingredients');
    const liElements = ingredients.map(ingredient => {
      const li = document.createElement('li');
      li.textContent = ingredient;
      return li;
    });
    ulIngredients.append(...liElements);

    // ========== 3 ==========
    const images = [
      {
        url: 'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'White and Black Long Fur Cat',
      },
      {
        url: 'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
      },
      {
        url: 'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Group of Horses Running',
      },
    ];
    const gallery = document.getElementById('gallery');
    const galleryItems = images
      .map(img => `<li class="gallery-item"><img src="${img.url}" alt="${img.alt}"></li>`)
      .join('');
    gallery.insertAdjacentHTML('afterbegin', galleryItems);

    // ========== 4 ==========
    let counterValue = 0;
    const valueSpan = document.getElementById('value');
    const decrementBtn = document.querySelector('[data-action="decrement"]');
    const incrementBtn = document.querySelector('[data-action="increment"]');

    function increment() {
      counterValue += 1;
      valueSpan.textContent = counterValue;
    }

    function decrement() {
      counterValue -= 1;
      valueSpan.textContent = counterValue;
    }

    incrementBtn.addEventListener('click', increment);
    decrementBtn.addEventListener('click', decrement);