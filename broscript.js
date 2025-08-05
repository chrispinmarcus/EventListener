const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", function(event) {

event.preventDefault();

    switch (event.key) {
        case "ArrowUp":
            y -= moveAmount;
            break;

        case "ArrowDown":
            y += moveAmount;
            break;

        case "ArrowLeft":
            x -= moveAmount;
            break;

        case "ArrowRight":
            x += moveAmount;
            break;
    }
    myBox.style.top =`${y}px`;
    myBox.style.left=`${y}px`;

    console.log(`x: ${x}, y: ${y}`);
});
