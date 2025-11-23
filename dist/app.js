let numInput = document.getElementById("numInput");
let checkBtn = document.getElementById("btn");
checkBtn.addEventListener("click", () => {
    let value = Number(numInput.value);
    if (value % 2 === 0) {
        alert(value + " is an even number.");
    }
    else if (value % 2 !== 0) {
        alert(value + " is an odd number.");
    }
});
export {};
//# sourceMappingURL=app.js.map