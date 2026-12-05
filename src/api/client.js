import axios from "axios"

export const client = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10_000,
})

export function getErrorMessage(error) {
  if (error?.response) return `Server error ${error.response.status}`
  if (error?.code === "ECONNABORTED") return "The request timed out."
  if (error?.message === "Network Error") return "No connection. Check your internet."
  return error?.message ?? "Something went wrong."
}
