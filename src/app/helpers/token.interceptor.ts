import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let token="Bearer 32848356d38719414015730aab13c75e73244d0239cde4617593ffecaefd658d";
    const newReq=request.clone({
      headers:request.headers.append('Authorization',token)
    })
    return next.handle(newReq);
  }
}
