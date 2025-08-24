
interface UserFormData {
    name: string;
    age: number;
}

// interface User {
//     name: string;
//     age: number;
//     isAdmin: boolean;
// }

interface User extends UserFormData {
    isAdmin: boolean;
}

function createUser({ name, age }: UserFormData): User {
 return {
   name,
   age,
   isAdmin: false
  };
}

createUser({ name: "Alice", age: 30 });
