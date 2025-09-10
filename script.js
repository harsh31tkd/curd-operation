let data = [
    { id: 1, name: 'John Doe', email: 'john@gm.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@gm.com' },
    // { id: 3, name: 'Alice Johnson', email: 'alice@gm.com' },
    // { id: 4, name: 'Bob Williams', email: 'bob@gm.com' },
    // { id: 5, name: 'Charlie Brown', email: 'charlie@gm.com' },
    // { id: 6, name: 'Diana Prince', email: 'diana@gm.com' },
    // { id: 7, name: 'Ethan Hunt', email: 'ethan@gm.com' }
];

function readall() {
    const tbdata = document.querySelector('.table_body');
    tbdata.innerHTML = ""; 

    data.forEach((item) => {
        tbdata.innerHTML += `
        <tr class="table_row">
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>
                <button class="btn_update" data-id="${item.id}">Update</button>
                <button class="btn_delete" data-id="${item.id}">Delete</button>
            </td>
        </tr>`;
    });

    document.querySelectorAll('.btn_delete').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            deleteItem(id);
        });
    });

    document.querySelectorAll('.btn_update').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            edit(id);
        });
    });
}

function createform() {
    document.querySelector('.form_create').style.display = 'block';
    document.querySelector('.form_update').style.display = 'none';
}

function add() {
    const name = document.querySelector('.name').value;
    const email = document.querySelector('.email').value;

    const newobj = {
        id: data.length + 1,
        name,
        email
    };

    data.push(newobj);
    readall();

    document.querySelector('.form_create').style.display = 'none';
}

function deleteItem(id) {
    data = data.filter((item) => item.id != id);
    readall();
}

function edit(id) {
    document.querySelector('.form_create').style.display = 'none';
    document.querySelector('.form_update').style.display = 'block';

    const updateobj = data.find((item) => item.id == id);
    document.querySelector('.form_update .update_id').value = updateobj.id;
    document.querySelector('.form_update input[type="text"]').value = updateobj.name;
    document.querySelector('.form_update input[type="email"]').value = updateobj.email;
}

function updateItem() {
    const update_id = document.querySelector('.form_update .update_id').value;
    const name = document.querySelector('.form_update input[type="text"]').value;
    const email = document.querySelector('.form_update input[type="email"]').value;

    const index = data.findIndex((item) => item.id == update_id);
    data[index].name = name;
    data[index].email = email;

    readall();
    document.querySelector('.form_update').style.display = 'none';
    document.querySelector('.form_create').style.display = 'block';
}
