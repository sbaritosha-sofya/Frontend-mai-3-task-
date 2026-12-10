# Литератория

## Стек

- React 18 + TypeScript
- Create React App (`react-scripts` 5, webpack + Babel)
- React Router (`react-router-dom` v6, BrowserRouter)
- `localStorage` — корзина и заказы
- CSS без UI-фреймворков; данные каталога — локальный JSON

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется на http://localhost:3000.

## Сборка

```bash
npm run build
```

## Проверки

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint src --ext .ts,.tsx
npm test            # react-scripts test --watchAll=false
npm run check       # typecheck + lint
```

`typecheck`, `lint` и `test` завершаются без ошибок. Отдельных unit-тестов
пока нет — `npm test` проходит с флагом `--passWithNoTests`.

## Где лежит каталог

Товары — в `src/entities/book/api/books.json`. Ассортимент меняется только
правкой этого файла и пересборкой; при загрузке данные проверяются
type-guard'ами (`src/entities/book/api/books.ts`), битые записи отбрасываются.

## Ключи localStorage

Все ключи зафиксированы в одном модуле — `src/shared/lib/storageKeys.ts`:

- `literatoria.cart.v1` — корзина в формате
  `{ productId: string; quantity: number }[]`;
- `literatoria.orders.v1` — массив заказов `Order[]`.

Итоги корзины пересчитываются от актуальных цен каталога; в хранилище лежат
только `productId` и `quantity`. Заказ хранит снимок позиций
(`title`, `author`, `unitPrice`, `quantity`) и снимок покупателя, поэтому его
цены не меняются при последующей правке каталога.

## Что сделано сверх минимума

- Валидация внешних данных (JSON-каталог и `localStorage`) через type-guard'ы,
  без `any` и без `as`.

## Где использовался ИИ

- Рефакторинг структуры под три слоя (вынос домена и хранения), приведение
  модели корзины и заказа к ТЗ, вынос ключей `localStorage` в один модуль.
- Черновики вёрстки/стилей и этого README.

Сгенерированный код проверялся вручную и прогонялся через `typecheck`, `lint`,
`build` и сценарий приёмки в браузере.
