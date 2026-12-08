import React, { useCallback, useState, useEffect } from "react";
import PageSelector from "./components/PageSelector/PageSelector";
import Skeleton from "../UIKit/Skeleton/Skeleton";

/** Демо-стенд: не является частью задания, ничего в этом файле менять не нужно */

const TOTAL_ITEMS = 137;
const PART_SIZE = 10;

type MockItem = {
  id: string;
  page: number;
  index: number;
};

function generatePageItems(page: number, size: number): MockItem[] {
  const start = page * size;
  const end = Math.min(start + size, TOTAL_ITEMS);
  const items: MockItem[] = [];

  for (let i = start; i < end; i++) {
    items.push({ id: `item-${i}`, page, index: i });
  }
  return items;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function App() {
  const [isPending, setIsPending] = useState<boolean>(false);
  const [partSize, setPartSize] = useState<number>(PART_SIZE);
  const [items, setItems] = useState<MockItem[]>([]);
  const [resetTrigger] = useState<Date>(new Date());

  const clearItemsHandler = useCallback(() => {
    setItems([]);
  }, []);

  // Имитация запроса к бэкенду за страницей данных (с сетевой задержкой)
  const addItemsHandler = useCallback(async (page: number, size: number, scroll: 'top' | 'bottom') => {
    // Если список большой, то скроллим наверх, чтобы пользователь видел, что данные обновились
    switch (scroll) {
      case 'top':
        window.scrollTo(0, 0);
        break;
      case 'bottom':
        setTimeout(() => window.scrollTo(0, document.body.getClientRects()[0].bottom), 0)
        break;
    }

    setIsPending(true);
    await delay(300 + Math.random() * 700);
    setItems((prev) => [...prev, ...generatePageItems(page, size)]);
    setIsPending(false);
  }, []);

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Стенд для проверки PageSelector</h2>
      <p style={{ color: "#717680" }}>
        Ниже показаны загруженные элементы с меткой страницы, с которой они
        пришли — так удобно заметить, если после клика отображаются данные не
        той страницы.
      </p>

      <div style={{display: "flex", justifyContent: "flex-end"}}>
        <form style={{display: "flex", alignItems: "center", gap: 8}}>
          <p>Элементов на странице: { partSize }</p>
          <select value={partSize} onChange={(e) => setPartSize(Number(e.target.value))}>
            <option id="0" value={PART_SIZE}>{PART_SIZE}</option>
            <option id="1" value="20">20</option>
            <option id="2" value="50">50</option>
          </select>
        </form>
      </div>
      <div
        style={{
          border: "1px solid #e9eaeb",
          borderRadius: 8,
          padding: 16,
          marginBottom: 20,
          minHeight: 80,
        }}
      >
        {!isPending && items.length === 0 && <i>Нет загруженных элементов</i>}
        {items.map((item) => (
          <div key={item.index}>
            Элемент #{item.index + 1} <b>(страница {item.page + 1})</b>
          </div>
        ))}
        {isPending && Array.from({ length: partSize }).map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>

      <PageSelector
        partSize={partSize}
        elementsCount={TOTAL_ITEMS}
        filteredElementsCount={TOTAL_ITEMS}
        clearItemsHandler={clearItemsHandler}
        addItemsHandler={addItemsHandler}
        resetTrigger={resetTrigger}
        isVisible={true}
        isShowMoreLoading={isPending}
      />
    </div>
  );
}
