let form = document.getElementById("form");
let container = document.getElementById("container")

let users = [{ firstName: "korosh", lastName: "soltani", age: 16, password: 1234 }];

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let newuser = {
        firstName: e.target.elements.userFirstNamel.value,
        lastName: e.target.elements.userLastNamel.value,
        age: +(e.target.elements.userAgel.value),
        password: e.target.elements.userPasswordl.value
    };
    e.target.userFirstNamel.value = "";
    e.target.userLastNamel.value = "";
    e.target.userAgel.value = "";
    e.target.userPasswordl.value = "";
    users.push(newuser);
    renderUsers(container, users)

});
function renderUsers(container, users) {
    container.innerHTML = "";
    users.forEach((user) => {
        const box = document.createElement("div")
        box.classList.add("boxUsers")

        box.innerHTML = `
<div>${user.firstName}</div>
<div>${user.lastName}</div>
<div>${user.age}</div>
<div>${user.password}</div>
`;
        container.appendChild(box)

    })
};
renderUsers(container, users);

