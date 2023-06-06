
export async function postData( url = "", data = {}, isProtected = false ) {
    const response = await fetch(url, {
      method: "POST",
      mode: "cors",
      cache: "no-cache", 
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        // 'Content-Type': 'application/x-www-form-urlencoded',
      },
      redirect: "follow",
      referrerPolicy: "no-referrer", 
      body: JSON.stringify(data), 
    });
    return response.json(); 
}

export function getData(url = "", isProtected = false) {
    fetch(url, {
      method: "GET", 
      mode: "cors", 
      cache: "no-cache",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        "Authorization": ""
      },
      redirect: "follow",
      referrerPolicy: "no-referrer",
    }).then( data => data.json())
    .catch( e => console.log(e) )
}
  