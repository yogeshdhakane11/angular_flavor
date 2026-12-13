# AngularFlavor

This project was generated with [Angular CLI] version 15.2.11.

ng generate service servises/auth
ng generate component templates/web
ng g m templates/web/web-base
ng g c templates/web/web-base --skip-tests
ng generate guard guards/auth

npx ng cache clean

ng serve --configuration=partner1
ng serve --configuration=partner2
ng serve --configuration=partner3
ng serve --configuration=partner4
npm run start:all

ng build --configuration=partner1
ng build --configuration=partner2
ng build --configuration=partner3
ng build --configuration=partner4
npm run build:all

npm install --save-dev concurrently