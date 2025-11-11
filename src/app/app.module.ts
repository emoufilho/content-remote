import { Injector, NgModule, DoBootstrap } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: []
})
export class AppModule implements DoBootstrap {
  constructor(private injector: Injector) {}

  ngDoBootstrap(): void {
    // Registra o AppComponent como Web Component para consumo pelo shell
    const el = createCustomElement(AppComponent, { injector: this.injector });
    const tag = 'content-remote';
    if (!customElements.get(tag)) {
      customElements.define(tag, el);
    }
  }
}
