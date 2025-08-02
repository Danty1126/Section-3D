// CRUD Operations with Mock Data in JavaScript

let users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" }
];

// Create
function createUser(name, email) {
  const newId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const newUser = { id: newId, name, email };
  users.push(newUser);
  return newUser;
}

// Read
function readUsers() {
  return users;
}

// Update
function updateUser(id, name, email) {
  const user = users.find(u => u.id === id);
  if (!user) return null;
  if (name) user.name = name;
  if (email) user.email = email;
  return user;
}

// Delete
function deleteUser(id) {
  users = users.filter(u => u.id !== id);
  return users;
}

// Sample usage
console.log("Initial users:", readUsers());

console.log("\nCreating new user:");
const newUser = createUser("Diana", "diana@example.com");
console.log(newUser);

console.log("\nUsers after creation:", readUsers());

console.log("\nUpdating user with ID 2:");
const updated = updateUser(2, "Bobby", "bobby@example.com");
console.log(updated);

console.log("\nUsers after update:", readUsers());

console.log("\nDeleting user with ID 1:");
deleteUser(1);
console.log(readUsers());
