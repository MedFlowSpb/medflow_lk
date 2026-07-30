const URL = "http://127.0.0.1:5000/api";

export async function request(
  method: "GET" | "POST" | "PUT" | "DELETE", 
  path: string, 
  token: string | null, 
  body?: any
) {
  let response: Response;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (method === "GET") {
    response = await fetch(URL + path, {
      method: method,
      headers: headers
    });
  } else {
    response = await fetch(URL + path, {
      method: method,
      headers: headers,
      body: body ? JSON.stringify(body) : undefined
    });
  }

  if (response.status === 401) {
    if (typeof window !== "undefined") {
      sessionStorage.clear();
      window.location.href = "/";
    }
    return {
      status: 401,
      body: { error: "Сессия истекла. Пожалуйста, авторизуйтесь заново." }
    };
  }

  return {
    "status": response.status,
    "body": await response.json()
  };
}