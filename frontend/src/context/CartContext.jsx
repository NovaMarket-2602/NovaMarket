import { DEMO_AMPLIADA } from "../data/catalogoDemo";


import { useEffect, useRef, useState } from "react";
import { CartContext } from "./cartContextBase";
import { registrarEvento } from "../services/trackingService";

const CART_STORAGE_KEY = DEMO_AMPLIADA
  ? "novamarket-carrito-ampliado27"
  : "novamarket-carrito";

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    try {
      const carritoGuardado = localStorage.getItem(
        CART_STORAGE_KEY
      );

      if (!carritoGuardado) return [];

      const datos = JSON.parse(carritoGuardado);

      return Array.isArray(datos) ? datos : [];
    } catch (error) {
      console.error("Error al cargar el carrito:", error);
      return [];
    }
  });

  const carritoRef = useRef(carrito);

  useEffect(() => {
    carritoRef.current = carrito;

    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(carrito)
    );
  }, [carrito]);

  // Mantiene actualizado el estado y la referencia
  // para evitar operaciones con cantidades anteriores.
  const actualizarCarrito = (transformar) => {
    const actual = carritoRef.current;
    const siguiente = transformar(actual);

    if (siguiente === actual) return false;

    carritoRef.current = siguiente;
    setCarrito(siguiente);

    return true;
  };

  const agregarProducto = (producto, cantidad = 1) => {
    cantidad = Number(cantidad);

    if (!producto || !Number.isInteger(cantidad) || cantidad < 1) {
      return false;
    }

    const stock = Number(producto.stock);
    const precio = Number(producto.precio);

    if (
      !Number.isFinite(stock) ||
      stock < cantidad ||
      !Number.isFinite(precio)
    ) {
      return false;
    }

    const agregado = actualizarCarrito((actual) => {
      const existente = actual.find(
        (item) => item.id === producto.id
      );

      if (existente) {
        if (Number(existente.cantidad) + cantidad > stock) {
          return actual;
        }

        return actual.map((item) =>
          item.id === producto.id
            ? {
                ...item,
                cantidad: Number(item.cantidad) + cantidad,
              }
            : item
        );
      }

      return [
        ...actual,
        {
          ...producto,
          cantidad,
        },
      ];
    });

    // Solo se registra si realmente se agregó
    // una unidad al carrito.
    if (agregado) {
      registrarEvento("add_to_cart", {
        item_id: producto.codigo ?? String(producto.id),
        catalog_version: producto.versionCatalogo ?? "legacy",
        price: precio,
        quantity: cantidad,
        value: precio * cantidad,
        currency: "ARS",
      });
    }
    return agregado;
  };

const eliminarProducto = (id) => {
  const producto = carritoRef.current.find(
    (item) => item.id === id
  );

  if (!producto) return;

  const eliminado = actualizarCarrito((actual) =>
    actual.filter((item) => item.id !== id)
  );

  if (eliminado) {
    registrarEvento("remove_from_cart", {
      item_id: producto.codigo ?? String(producto.id),
      catalog_version: producto.versionCatalogo ?? "legacy",
      price: Number(producto.precio),
      quantity: Number(producto.cantidad),
      currency: "ARS",
    });
  }
};
const actualizarCantidad = (id, cantidad) => {
    actualizarCarrito((actual) => {
      const existente = actual.find(
        (item) => item.id === id
      );

      if (!existente) return actual;

      const stock = Number(existente.stock);

      if (!Number.isFinite(stock) || stock < 1) {
        return actual;
      }

      const numero = Number(cantidad);

      if (!Number.isInteger(numero) || numero < 1) {
        return actual;
      }

      const nuevaCantidad = Math.min(numero, Math.floor(stock));

      if (Number(existente.cantidad) === nuevaCantidad) {
        return actual;
      }

      return actual.map((item) =>
        item.id === id
          ? { ...item, cantidad: nuevaCantidad }
          : item
      );
    });
  };

  const vaciarCarrito = () => {
    actualizarCarrito((actual) =>
      actual.length === 0 ? actual : []
    );
  };

  const total = carrito.reduce(
    (acumulado, item) =>
      acumulado +
      Number(item.precio) * Number(item.cantidad),
    0
  );

  const cantidadTotal = carrito.reduce(
    (acumulado, item) =>
      acumulado + Number(item.cantidad),
    0
  );

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        actualizarCantidad,
        vaciarCarrito,
        total,
        cantidadTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
