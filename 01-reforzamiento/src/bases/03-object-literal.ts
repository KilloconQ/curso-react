interface Address {
  postalCode: number;
  city: string;
}

interface Person {
  firstName: string;
  lastName: string;
  age: number;
  address: Address;
}

const ironman: Person = {
  firstName: 'Tony',
  lastName: `Stark`,
  age: 23,
  address: {
    postalCode: 11000,
    city: 'NY',
  },
};

console.log({ ironman });

const spiderman: Person = structuredClone(ironman);

console.log({ spiderman });
