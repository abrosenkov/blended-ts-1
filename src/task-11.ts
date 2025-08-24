type User = {
    username: string;
    age: number;
    city?: string;
}

type Role = "admin" | "user" | "guest";

function createUserCard(user: User, role: Role): string {
    return `${user.username} (${user.age}) — ${role} from ${user.city ?? "unknown"}`;
}

console.log(createUserCard({ username: "Anna", age: 25, city: "Kyiv" }, "admin"));