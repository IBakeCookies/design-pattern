class Observable<R> {
    private observers:  ((data: R) => void | Promise<void>) []

    constructor() {
        this.observers = [];
    }

    subscribe(func) {
        this.observers.push(func);
    }

    unsubscribe(func) {
        this.observers = this.observers.filter((observer) => observer !== func);
    }

    notify(data: R) {
        this.observers.forEach((observer) => observer(data));
    }
}

// lets say we want on errors to log something for us but also show errors to users
function logger(data) {
    console.log('log', data);
}

function toasty(data) {
    console.log('toast', data)
}

const observable = new Observable<string>();

observable.subscribe(logger);
observable.subscribe(toasty);

observable.notify('data from notify');