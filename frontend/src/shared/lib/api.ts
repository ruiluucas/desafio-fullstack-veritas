import { BACKEND_URL } from "../utils/env"

export type RESTMethod = "GET" | "POST" | "PUT" | "DELETE"

export default async function api<RES, REQ = never>(
  route: string,
  method: RESTMethod,
  body?: REQ
) {
  const response = await fetch(`${BACKEND_URL}${route}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) throw new Error(await response.text())

  const data = await response.json()

  console.log(data)

  return data as RES
}
