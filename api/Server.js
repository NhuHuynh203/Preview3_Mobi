const MOCKAPI_BASE = "http://localhost:4000/products"; 

export const  productServiceMock = {
  list: async () => (await fetch(MOCKAPI_BASE)).json(),
  get: async (id) => (await fetch(`${MOCKAPI_BASE}/${id}`)).json(),
  create: async (data) =>
    (await fetch(MOCKAPI_BASE, { 
      method: "POST", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })).json(),
  update: async (id, data) =>
    (await fetch(`${MOCKAPI_BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })).json(),
  remove: async (id) =>
    (await fetch(`${MOCKAPI_BASE}/${id}`, { method: "DELETE" })).json(),
};
