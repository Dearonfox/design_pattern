export interface Observer {
    update(price: number): void;
}

export interface Subject {
    register(observer: Observer): void;
    unregister(observer: Observer): void;
    notify(): void;
}

export class Stock implements Subject {
    private observers: Observer[] = [];
    private price = 0;

    register(observer: Observer): void {
        this.observers.push(observer);
    }
    unregister(observer: Observer): void {
        this.observers = this.observers.filter(o => o !== observer);
    }

    setPrice(newPrice: number): void {
        this.price = newPrice;
        this.notify();
    }

    notify(): void {
        for (const o of this.observers) o.update(this.price);
    }
}

// 화면/알림을 콜백으로 넘겨받아 UI에 찍을 수 있게 한 버전
export class PriceDisplay implements Observer {
    constructor(private addLog: (s: string) => void) {}
    update(price: number): void {
        this.addLog(`📺 현재 주가 = ${price}`);
    }
}

export class PriceAlert implements Observer {
    constructor(private addLog: (s: string) => void) {}
    update(price: number): void {
        if (price > 100) this.addLog(`🚨 주가 ${price} 초과!`);
    }
}