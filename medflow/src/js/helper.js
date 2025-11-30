const URL = "http://127.0.0.1:5000/api"

export async function request(path, body) {
    let response = await fetch(URL + path, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });
    return {
        "status": response.status,
        "body": await response.json()
    }
}