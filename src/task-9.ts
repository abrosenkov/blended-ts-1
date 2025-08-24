

interface Container<T> {
    items: T[];
    addItem(item: T): void;
    getItem(index: number): T;
}

const numberContainer: Container<number> = {
    items: [],
    addItem(item) {
        this.items.push(item);
    },
    getItem(index) {
        return this.items[index];
    },
}

const stringContainer: Container<string> = {
    items: [],
    addItem(item) {
        this.items.push(item);
    },
      getItem(index) {
        return this.items[index];
    },
}

console.log(numberContainer, stringContainer);

numberContainer.addItem(30);
numberContainer.addItem(40);
numberContainer.addItem(20);

console.log(numberContainer.getItem(1));

stringContainer.addItem("30");
stringContainer.addItem("40");
stringContainer.addItem("20");

console.log(stringContainer.getItem(2));

function getLastElement<T> (arr: T[]): T {
    return arr[arr.length - 1];
}

getLastElement<number>(numberContainer.items);
getLastElement<string>(stringContainer.items);