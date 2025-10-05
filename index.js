const BASE_URL = 'https://fakestoreapi.com';

const [,, action, resource, ...dataArgs] = process.argv;

async function handleCommand() {
    if (!action || !resource) {
        console.error('Error: Debes dar una acción y un recurso.');
        console.log('Uso correcto: npm run start <ACCION> <RECURSO> [DATOS]');
        console.log('Ejemplos: npm run start GET products');
        console.log('npm run start POST products "Título" 100 "categoría"');
        return;
    }

    const method = action.toUpperCase();
    const url = `${BASE_URL}/${resource}`;
    const options = { method };

    console.log(`Realizando petición ${method} a: ${url}`);
   
    if (method === 'POST') {
        if (dataArgs.length < 3) {
            console.error('Error: La acción POST requiere <title>, <price> y <category>.');
            console.log('Ejemplo: npm run start POST products T-Shirt-Rex 300 remeras');
            return;
        }

        const [title, price, category] = dataArgs;
        
        options.headers = {
            'Content-Type': 'application/json',
        };
        options.body = JSON.stringify({
            title,
            price: Number(price), 
            category,
        });
        
        console.log(`Payload (datos a enviar):\n${options.body}`);

    } else if (method === 'GET') {
    } else if (method === 'DELETE') {
    } else {
        console.error(`Error: La acción '${action}' no está soportada.`);
        return;
    }
    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();

        console.log('Operación Exitosa');
        console.log(JSON.stringify(data, null, 2));

    } catch (error) {
        console.error(`\n Ocurrió un error al procesar la solicitud:`);
        console.error(error.message);
    }
}

handleCommand();