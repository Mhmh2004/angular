import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Test } from './test/test';
import { FormsModule } from '@angular/forms';
import { ChildTest } from './child-test/child-test';
import { NavBar } from './nav-bar/nav-bar';
import { Footer } from './footer/footer';
import { Posts } from './posts/posts';

@NgModule({
  declarations: [
    App,
    Test,
    ChildTest,
    NavBar,
    Footer,
    Posts
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
  FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
