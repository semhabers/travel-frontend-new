export default async function fetchApi(url: string, method: string, data: object | null, authToken: string | null): Promise<Response> {
    let options = {};

    if(method === "GET"){
        options = {
            method: method,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
        }
    }
    else{
        options = {
            method: method,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(data)
        }
    }

    const response = await fetch(url, options);

    if(response.status === 401 ){
        localStorage.removeItem("token");
    }

   return response;
}