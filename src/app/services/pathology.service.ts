import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TestMaster, TestOrder, ResultEntry } from '../models/pathology.models';

@Injectable({
    providedIn: 'root'
})
export class PathologyService {
    private apiUrl = 'http://localhost:8080/api';

    constructor(private http: HttpClient) { }

    getAllTests(): Observable<TestMaster[]> {
        return this.http.get<TestMaster[]>(`${this.apiUrl}/tests`);
    }

    addTest(test: TestMaster): Observable<TestMaster> {
        return this.http.post<TestMaster>(`${this.apiUrl}/tests`, test);
    }

    getAllOrders(): Observable<TestOrder[]> {
        return this.http.get<TestOrder[]>(`${this.apiUrl}/orders`);
    }

    getTodayOrders(): Observable<TestOrder[]> {
        return this.http.get<TestOrder[]>(`${this.apiUrl}/orders/today`);
    }

    createOrder(order: TestOrder): Observable<TestOrder> {
        return this.http.post<TestOrder>(`${this.apiUrl}/orders`, order);
    }

    getPendingOrders(): Observable<TestOrder[]> {
        return this.http.get<TestOrder[]>(`${this.apiUrl}/orders/pending`);
    }

    submitResult(result: ResultEntry): Observable<TestOrder> {
        return this.http.post<TestOrder>(`${this.apiUrl}/results`, result);
    }

    getCompletedResult(orderId: number): Observable<ResultEntry> {
        return this.http.get<ResultEntry>(`${this.apiUrl}/results/order/${orderId}`);
    }
}
