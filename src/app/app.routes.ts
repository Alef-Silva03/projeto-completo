import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';
import { AlunoList } from './components/aluno-list/aluno-list';
import { AlunoForm } from './components/aluno-form/aluno-form';

export const routes: Routes = [

  // versão 2 - dashboard com filhos e guard para proteger as rotas
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      { path: 'alunos', component: AlunoList },
      { path: 'alunos/novo', component: AlunoForm },
      { path: 'alunos/editar/:id', component: AlunoForm },
      { path: '', redirectTo: 'alunos', pathMatch: 'full' }
    ]
  },
  // rota removida para dashboard sem filhos
  // adicionou no componente dashboard a navegação para alunos e o guard para proteger a rota
  //{
  // path: 'alunos',
  // component: AlunoList,
  // canActivate: [authGuard]
  //},
  //{
  //  path: 'alunos/novo',
  //  component: AlunoForm,
  //  canActivate: [authGuard]
 // },
 // {
  //  path: 'alunos/editar/:id',
  //  component: AlunoForm,
 //   canActivate: [authGuard]
 // },
  // { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  // { path: '**', redirectTo: '/dashboard' },
  //versão 1 - rotas simples sem dashboard e sem guard
 // { path: '', redirectTo: '/login', pathMatch: 'full' },
 // { path: '**', redirectTo: '/login' },
  // {
  // path: 'dashboard',
  //  component: Dashboard,
  // children: [
  //  { path: 'alunos', component: AlunoList }
  // ]
   { path: '', redirectTo: '/dashboard', pathMatch: 'full' }, // MUDOU: redireciona para dashboard
  { path: '**', redirectTo: '/dashboard' } // MUDOU: redireciona para dashboard
];
