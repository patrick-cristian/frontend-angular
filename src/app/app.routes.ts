import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { CreateBlogComponent } from './components/create-blog/create-blog.component';
import { authGuard } from './auth/auth.guard';
import { UploadImageComponent } from './components/upload-image/upload-image.component';
import {AddCategoryComponent} from "./components/add-category/add-category.component";

export const routes: Routes = [
    {
        path: "",
        component: UploadImageComponent,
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
        canActivate: [authGuard]
    },
    {
      path: "add-category",
      component: AddCategoryComponent
    }
];
