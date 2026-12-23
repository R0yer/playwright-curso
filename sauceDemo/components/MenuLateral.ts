
import { type Page, type Locator, expect } from '@playwright/test';

export class MenuLateral {

  // Elementos de la página
  readonly botonAbrir: Locator;
  readonly enlaceLogout: Locator;
  readonly enlaceReiniciar: Locator;

  // Constructor
  constructor(readonly page: Page) {
    this.botonAbrir = page.getByRole('button', { name: 'Open Menu' });
    this.enlaceLogout = page.locator('#logout_sidebar_link');
    this.enlaceReiniciar = page.locator('#reset_sidebar_link');
  }

  // Método para cerrar sesión
  async cerrarSesion() {
    await this.botonAbrir.click();
    await expect(this.enlaceLogout).toBeVisible();
    await this.enlaceLogout.click();
  }

  // Método para reiniciar el estado de la aplicación (vacía el carrito)
  async reiniciarEstado() {
    await this.botonAbrir.click();
    await expect(this.enlaceReiniciar).toBeVisible();
    await this.enlaceReiniciar.click();
  }
}
