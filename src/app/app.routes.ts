import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { CreateBlogComponent } from './components/create-blog/create-blog.component';
import {AddCategoryComponent} from "./components/add-category/add-category.component";
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { HomeComponent } from './pages/home/home.component';
import { ArticleDetailsComponent } from './pages/article-details/article-details.component';
import { UploadImageComponent } from './components/upload-image/upload-image.component';

export const routes: Routes = [
    {
        path: "home",
        component: HomeComponent,
    },
    {
        path: "login",
        component: LoginComponent,
    },
    {
        path: "register",
        component: RegisterComponent,
    },
    {
        path: "create-blog",
        component: CreateBlogComponent,
        // canActivate: [authGuard]
    },
    {
      path: "add-category",
      component: AddCategoryComponent
    },
    {
        path: "about-us",
        component: AboutUsComponent
    },
    {
        path: "details",
        component: ArticleDetailsComponent
    },
    {
        path: "upload-image",
        component: UploadImageComponent
    },
    {
        path: '**',
        redirectTo: 'home'
    }
];
