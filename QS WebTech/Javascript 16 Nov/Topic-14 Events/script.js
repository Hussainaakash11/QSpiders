
const handleClick = () => {
    const heading = document.getElementById('h1');

    heading.style.color = 'red';
    heading.textContent = 'You clicked the button!';
};

const body = document.body;

const darkMode = () => {
    body.style.backgroundColor = 'black';
    body.style.color = 'white';
};

const lightMode = () => {
    body.style.backgroundColor = 'white';
    body.style.color = 'black';
};
