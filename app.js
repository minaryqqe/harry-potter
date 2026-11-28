const characters = [
    {
        "img": "hermione.jpg",
        "Name": "Hermione Granger",
        "Actor": "Emma Watson",
        "Gender": "Female",
        "House": "Gryffindor",
        "Wand core": "dragon heartstring",
        "Alive": "yes"
    },   
    {
        "img": "draco.jpg",
        "Name": "Draco Malfoy",
        "Actor": "Tom Felton",
        "Gender": "Male",
        "House": "Slytherin",
        "Wand core": "unicorn tail-hair",
        "Alive": "yes"
    },
    {
        "img": "ron.jpg",
        "Name": "Ron Weasley",
        "Actor": "Rupert Alexander Lloyd Grint",
        "Gender": "Male",
        "House": "Gryffindor",
        "Wand core": "unicorn tail-hair",
        "Alive": "yes"
    },
    {
        "img": "harry.jpg",
        "Name": "Harry Potter",
        "Actor": "Daniel Radcliffe",
        "Gender": "Male",
        "House": "Gryffindor",
        "Wand core": "phoenix tail feather",
        "Alive": "yes"
    },
    {
        "img": "sedrik.jpg",
        "Name": "Cedric Diggory",
        "Actor": "Robert Pattison",
        "Gender": "Male",
        "House": "Hufflepuff",
        "Wand core": "unicorn tail-hair",
        "Alive": "no"
    }
];

const input = document.querySelector('#name-input');
const select = document.querySelector('#school-select');
const charactersBox = document.querySelector('.characters');

printCharacters(characters);

function printCharacters(data) {
    charactersBox.innerHTML = '';

    if (!data.length) return;

    for (let i = 0; i < data.length; i++) {
        charactersBox.innerHTML += `
            <div class="card">
                <img src="${data[i].img}" alt="${data[i].Name}">
                <div class="card-info">
                    <p class="imya">${data[i].Name}</p>
                    <p>Actor: ${data[i].Actor}</p>
                    <p>Gender: ${data[i].Gender}</p>
                    <p>House: ${data[i].House}</p>
                    <p>Wand core: ${data[i]['Wand core']}</p>
                    <p>Alive: ${data[i].Alive}</p>
                </div>
            </div>
        `;
    }
}

function filterCharacters() {
    const searchValue = input.value.toLowerCase().trim();
    const selectedHouse = select.value;

    let filtered = [];

    characters.forEach((item) => {
        const matchesName = item.Name.toLowerCase().includes(searchValue) || 
                            item.Actor.toLowerCase().includes(searchValue);
        const matchesHouse = selectedHouse === '' || item.House === selectedHouse;

        if (matchesName && matchesHouse) {
            filtered.push(item);
        }
    });

    printCharacters(filtered);
}

input.oninput = filterCharacters;
select.onchange = filterCharacters;