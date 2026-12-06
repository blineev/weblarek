import './scss/styles.scss';
import { Products } from './components/Models/Products';
import { apiProducts } from './utils/data';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import { Api } from './components/base/Api';
import { ShopApi } from './components/ShopApi';
import { API_URL } from './utils/constants';


const productsModel = new Products();

// Сохраняем массив товаров
productsModel.setItems(apiProducts.items);

// Проверяем получение всего каталога
console.log(
    'Массив товаров из каталога:',
    productsModel.getItems()
);

// Получаем первый товар из модели
const firstProduct = productsModel.getItems()[0];

// Проверяем поиск товара по ID
console.log(
    'Товар по ID:',
    productsModel.getItemById(firstProduct.id)
);

// Сохраняем товар для подробного отображения
productsModel.setPreview(firstProduct);

// Проверяем получение выбранного товара
console.log(
    'Товар для подробного отображения:',
    productsModel.getPreview()
);


const basketModel = new Basket();

// Проверяем получение пустой корзины
console.log(
    'Начальное содержимое корзины:',
    basketModel.getItems()
);

// Добавляем два товара
const secondProduct = productsModel.getItems()[1];

basketModel.addItem(firstProduct);
basketModel.addItem(secondProduct);

// Проверяем добавление товаров
console.log(
    'Товары после добавления:',
    basketModel.getItems()
);

// Проверяем наличие товара
console.log(
    'Наличие первого товара:',
    basketModel.hasItem(firstProduct.id)
);

// Проверяем количество товаров
console.log(
    'Количество товаров в корзине:',
    basketModel.getCount()
);

// Проверяем общую стоимость
console.log(
    'Общая стоимость товаров:',
    basketModel.getTotal()
);

// Удаляем первый товар
basketModel.removeItem(firstProduct);

// Проверяем удаление
console.log(
    'Корзина после удаления первого товара:',
    basketModel.getItems()
);

// Проверяем отсутствие удалённого товара
console.log(
    'Наличие первого товара после удаления:',
    basketModel.hasItem(firstProduct.id)
);

// Очищаем корзину
basketModel.clear();

// Проверяем очистку
console.log(
    'Корзина после очистки:',
    basketModel.getItems()
);



const buyerModel = new Buyer();

// Проверяем начальное состояние
console.log(
    'Начальные данные покупателя:',
    buyerModel.getData()
);

// Проверяем валидацию пустых данных
console.log(
    'Ошибки валидации пустых данных:',
    buyerModel.validate()
);

// Сохраняем данные первого этапа оформления
buyerModel.setData({
    payment: 'card',
    address: 'Москва, улица Ленина, 10'
});

// Проверяем сохранение данных
console.log(
    'Данные после первого этапа:',
    buyerModel.getData()
);

// Проверяем валидацию после первого этапа
console.log(
    'Ошибки после первого этапа:',
    buyerModel.validate()
);

// Сохраняем данные второго этапа оформления
buyerModel.setData({
    email: 'test@mail.ru',
    phone: '+79991234567'
});

// Проверяем сохранение всех данных
console.log(
    'Полные данные покупателя:',
    buyerModel.getData()
);

// Проверяем валидацию заполненных данных
console.log(
    'Ошибки после заполнения всех полей:',
    buyerModel.validate()
);

// Очищаем данные покупателя
buyerModel.clear();

// Проверяем очистку
console.log(
    'Данные после очистки:',
    buyerModel.getData()
);


// Создаём API-клиент
const apiClient = new Api(API_URL);

// Создаём коммуникационный слой
const shopApi = new ShopApi(apiClient);

// Получаем каталог товаров с сервера
shopApi.getProducts()
    .then((response) => {
        // Сохраняем полученные товары в модель каталога
        productsModel.setItems(response.items);

        // Проверяем результат
        console.log(
            'Каталог товаров с сервера:',
            productsModel.getItems()
        );

        console.log(
            'Количество товаров на сервере:',
            response.total
        );
    })
    .catch((error) => {
        console.error('Ошибка получения каталога:', error);
    });
