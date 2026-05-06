// 1. OBJECT DESTRUCTURING
const user = {
  id: 1,
  name: "Priya",
  role: "Admin",
  settings: {
    theme: "dark"
  }
}

const { name, role, settings: { theme } } = user
console.log(name, role, theme)


// 2. SPREAD OPERATOR (Update user)
const updatedUser = {
  ...user,
  role: "Super Admin"
}
console.log(updatedUser)


// 3. REST OPERATOR (Dynamic inputs)
function addSkills(userName, ...skills) {
  console.log(userName, "skills:", skills)
}
addSkills("Priya", "React", "Node", "AI")


// 4. CALLBACK FUNCTION (Async action)
function saveUser(data, callback) {
  console.log("Saving user...")

  setTimeout(() => {
    console.log("User saved:", data.name)
    callback()
  }, 1000)
}

function afterSave() {
  console.log("Next step triggered")
}

saveUser(user, afterSave)


// 5. PROMISE (Async data handling)
function fetchUsers(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      success ? resolve(["User1", "User2"]) : reject("Failed to fetch")
    }, 1500)
  })
}

fetchUsers(true)
  .then(data => console.log("Users:", data))
  .catch(err => console.error(err))
  .finally(() => console.log("Fetch completed"))


// 6. EVENT HANDLING (Simulated UI action)
function onButtonClick() {
  console.log("Button clicked!")

  fetchUsers(true)
    .then(data => console.log("Loaded after click:", data))
}

onButtonClick()


// 7. BONUS: Async/Await (Cleaner)
async function loadSystem() {
  try {
    const data = await fetchUsers(true)
    console.log("Async users:", data)
  } catch (err) {
    console.error(err)
  }
}

loadSystem()