const URL = "http://127.0.0.1:5000/api";

export async function request(method, path, token, body) {
    let response;

    method === "GET" ?
        response = await fetch(URL + path, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        :
        response = await fetch(URL + path, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        })
    return {
        "status": response.status,
        "body": await response.json()
    }
}