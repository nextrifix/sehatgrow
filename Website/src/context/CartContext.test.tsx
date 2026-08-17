import React from "react";
import { render, screen, act } from "@testing-library/react";
import { CartProvider, useCart } from "./CartContext";
import { expect, test, describe } from "vitest";

function TestComponent() {
  const { cartCount, cartTotal, addToCart, removeFromCart } = useCart();
  return (
    <div>
      <span data-testid="count">{cartCount}</span>
      <span data-testid="total">{cartTotal}</span>
      <button
        data-testid="add"
        onClick={() => addToCart({ id: "p1", name: "Broccoli Seeds", price: 650 })}
      >
        Add
      </button>
      <button data-testid="remove" onClick={() => removeFromCart("p1")}>
        Remove
      </button>
    </div>
  );
}

describe("CartContext", () => {
  test("initial state is empty", () => {
    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );
    expect(screen.getByTestId("count").textContent).toBe("0");
    expect(screen.getByTestId("total").textContent).toBe("0");
  });

  test("adds items to cart and updates count and total", () => {
    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );
    
    const addButton = screen.getByTestId("add");
    
    act(() => {
      addButton.click();
    });

    expect(screen.getByTestId("count").textContent).toBe("1");
    expect(screen.getByTestId("total").textContent).toBe("650");
  });
});
