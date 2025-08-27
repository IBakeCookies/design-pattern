interface Order {
    id: string;
    date: string | Date;
}

class OrderManager<R extends Order> {
    orders: R[];

    constructor() {
        this.orders = [];
    }

    execute(command: Command<R>) {
        return command.execute(this.orders);
    }
}

class Command<R> {
    public execute: (orders: R[]) => void;

    constructor(execute: (orders: R[]) => void) {
        this.execute = execute;
    }
}

function PlaceOrderCommand<R extends Order>(order: Omit<R, 'id'>) {
    return new Command<R>((orders) => {
        const id = Math.random().toString();
        const newOrder = { id, ...order } as R;
        orders.push(newOrder);
        console.log(`You have successfully ordered (${id})`);
    });
}

function CancelOrderCommand<R extends Order>(id: string) {
    return new Command<R>((orders) => {
        const index = orders.findIndex((order) => order.id === id);
        if (index !== -1) {
            orders.splice(index, 1);
            console.log(`You have canceled your order ${id}`);
        } else {
            console.log(`Order ${id} not found`);
        }
    });
}

function TrackOrderCommand<R extends Order>(id: string) {
    return new Command<R>(() => {
        console.log(`Your order ${id} will arrive in 20 minutes.`);
    });
}

const manager = new OrderManager<Order>();

manager.execute(PlaceOrderCommand<Order>({ date: 'today' }));
manager.execute(TrackOrderCommand<Order>('1234'));
manager.execute(CancelOrderCommand<Order>('1234'));
