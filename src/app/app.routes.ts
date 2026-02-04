import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { TestMasterComponent } from './components/test-master/test-master';
import { TestOrderComponent } from './components/test-order/test-order';
import { ResultEntryComponent } from './components/result-entry/result-entry';
import { OrderHistoryComponent } from './components/order-history/order-history';

export const routes: Routes = [
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'test-master', component: TestMasterComponent },
    { path: 'test-order', component: TestOrderComponent },
    { path: 'result-entry', component: ResultEntryComponent },
    { path: 'order-history', component: OrderHistoryComponent }
];
