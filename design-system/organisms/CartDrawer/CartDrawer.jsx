import React from 'react';
import { Button } from '../../atoms/Button/Button';
import { Divider } from '../../atoms/Divider/Divider';
import { Icon } from '../../atoms/Icon/Icon';
import './CartDrawer.css';

export function CartDrawer({ open = false, items = [], onClose, onChangeQty, onCheckout }) {
  if (!open) return null;
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="ds-drawer-backdrop" role="dialog" aria-modal="true" aria-label="Кошик">
      <aside className="ds-drawer">
        <header className="ds-drawer__header">
          <h2 className="ds-drawer__title">Ваш кошик</h2>
          <button type="button" className="ds-drawer__close" onClick={onClose} aria-label="Закрити кошик">
            <Icon name="close" size="sm" />
          </button>
        </header>

        <div className="ds-drawer__body">
          {items.length === 0 ? (
            <div className="ds-drawer__empty">
              <Icon name="cart" size="lg" />
              <p>Ваш кошик поки порожній</p>
              <Button variant="outline" size="sm" onClick={onClose}>
                Перейти до вибору книг
              </Button>
            </div>
          ) : (
            <ul className="ds-drawer__list">
              {items.map((item) => (
                <li key={item.id} className="ds-drawer__item">
                  <div className="ds-drawer__item-info">
                    <span className="ds-drawer__item-title">{item.title}</span>
                    <span className="ds-drawer__item-price">{item.price} грн</span>
                  </div>
                  <div className="ds-drawer__qty">
                    <button type="button" onClick={() => onChangeQty?.(item.id, -1)} aria-label="Зменшити кількість">
                      <Icon name="minus" size="sm" />
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => onChangeQty?.(item.id, 1)} aria-label="Збільшити кількість">
                      <Icon name="plus" size="sm" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="ds-drawer__footer">
            <Divider />
            <div className="ds-drawer__summary">
              <span>Разом до сплати</span>
              <strong>{total} грн</strong>
            </div>
            <Button variant="primary" size="lg" fullWidth onClick={onCheckout}>
              Оформити замовлення
            </Button>
          </footer>
        )}
      </aside>
    </div>
  );
}
