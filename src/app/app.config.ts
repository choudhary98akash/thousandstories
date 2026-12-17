import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from "@angular/core";
import { provideHttpClient } from "@angular/common/http";
import {
  DefaultUrlSerializer,
  provideRouter,
  UrlSerializer,
  UrlTree,
  withComponentInputBinding,
} from "@angular/router";
import { routes } from "./app.routes";

// GitHub Pages redirects /path to /path/. Angular's default parser keeps that
// slash as an extra empty URL segment, which can bind an empty :slug and show
// "This story has gone missing". Normalise the path before routing, while
// preserving the query string and fragment.
class NormalisedUrlSerializer extends DefaultUrlSerializer {
  override parse(url: string): UrlTree {
    const marker = url.search(/[?#]/);
    const path = marker === -1 ? url : url.slice(0, marker);
    const suffix = marker === -1 ? "" : url.slice(marker);
    return super.parse(`${path.replace(/\/+$/, "") || "/"}${suffix}`);
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(routes, withComponentInputBinding()),
    { provide: UrlSerializer, useClass: NormalisedUrlSerializer },
  ],
};
