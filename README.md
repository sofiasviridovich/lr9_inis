# DigitalStore

## Требования

- Node.js 18 или новее
- npm
- доступ в интернет при сборке: шрифт Sofia Sans загружается с Google Fonts

## Установка, сборка и запуск

npm install
npx playwright install chromium
npm run dev

Магазин откроется на http://localhost:3000. Каталог: http://localhost:3000/products. Корзина: http://localhost:3000/cart.

Сборка и обычный запуск без пересборки при сохранении файлов:

npm run build
npm run start

В режиме `npm run dev` страницы SSG пересоздаются при каждом запросе, поэтому проверять SSG нужно только после `npm run build` и `npm run start`.

## Как проверить SSR и SSG

1. Соберите проект и запустите `npm run start`.
2. Откройте http://localhost:3000/products.
3. Выберите в браузере «Просмотр кода страницы» (View Page Source, Ctrl+U).
4. В исходном HTML должны быть названия курсов, цены, наличие и время формирования страницы.
5. Обновите страницу и снова откройте исходный код: время в HTML изменилось. Это SSR.
6. Откройте http://localhost:3000/products/1 и посмотрите исходный код. Название, цена и время сборки уже есть в HTML. При обновлении страницы время не меняется. Это SSG.
7. То же самое для `/products/2`, `/products/3` и `/products/4`: эти пути перечислены в `getStaticPaths` и создаются на этапе сборки.
8. В выводе `npm run build` маршрут `/products` помечен как `ƒ` (Dynamic), а `/products/[id]` как `●` (SSG).

## Unit-тесты (Jest)

npm test

- `lib/cartReducer.test.ts` проверяет, что редюсер добавляет товар в корзину, увеличивает количество при повторном добавлении и не сохраняет количество меньше 1.
- `components/QuantitySelector.test.tsx` проверяет, что счётчик рендерится и после нажатия «минус» не становится меньше 1.
- `lib/catalogApi.test.ts` проверяет загрузку каталога и использует `jest.mock()` для модуля HTTP.

## E2E-тест (Playwright)

npm run test:e2e

npm run test:e2e:ui

HTML-отчёт после прогона:

npm run test:e2e:report

Сценарий `e2e/add-to-cart.spec.ts`: открыть каталог, дождаться ответа API (в тесте он замокирован), нажать «Добавить в корзину» у курса «Основы веб-дизайна», перейти в корзину и проверить, что этот товар есть в списке.