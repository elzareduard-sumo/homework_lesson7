class User {
  constructor(login, password, username) {
    this.login = login;
    this.password = password;
    this.username = username;
  }
}
const users = [
  new User("admin", "12345", "Админ"),
  new User("John Doe", "qwerty123", "Джон Доу"),
  new User("V", "Valery", "V"),
];
const loginInput = document.querySelector("#loginInput");
const passwordInput = document.querySelector("#passwordInput");
const loginBtn = document.querySelector("#loginBtn");

loginBtn.addEventListener("click", () => {
  const enteredLogin = loginInput.value;
  const enteredPassword = passwordInput.value;
  const foundUser = users.find((user) => {
    return user.login === enteredLogin && user.password === enteredPassword;
  });
  // console.log("введен логин", loginInput)
  // console.log("введен пароль", passwordInput  )
  if (foundUser) {
    Swal.fire({
      title: "Успешно!",
      text: `Добро пожаловать, ${foundUser.username}!`,
      icon: "success",
      confirmButtonText: "Отлично",
      heightAuto: false,
    });
  } else {
    Swal.fire({
      title: "Ошибка!",
      text: "Неверный логин или пароль",
      icon: "error",
      confirmButtonText: "Попробовать снова",
      heightAuto: false,
    });
  }
});

document.addEventListener('keydown', (event) => {
  
  if (event.key === 'Enter') {
    // console.log('нажата', event);
    event.preventDefault()
    loginBtn.click(); 
  }
});

