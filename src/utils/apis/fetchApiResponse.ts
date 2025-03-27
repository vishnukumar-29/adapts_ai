// Define the server URL and token based on environment variables
export let SERVER_URL = process.env.CMS_API_URL || "";
export let TOKEN = process.env.CMS_API_TOKEN;

// Create an authorization header object here
export const Header = {
  Authorization: `Bearer ${TOKEN}`,
};
// REVALIDATE VALUE
const revalidate = 0;

// Define HTTP methods for requests
export const GET_METHOD = "GET";
export const POST_METHOD = "POST";
export const PUT_METHOD = "PUT";

// Fetch directly from Strapi Server
export async function fetchApiResponse(
  method: string, // Specify the type of method as a string
  url: string, // Specify the type of URL as a string
  data: any = null
) {
  try {
    // Define the request options
    const requestOptions: any = {
      // Specify the type of requestOptions
      method: method,
      headers: {
        ...Header,
      },
      next: { revalidate: revalidate },
    };

    if (data) {
      requestOptions.body = JSON.stringify(data);
      // Ensure requestOptions.headers is defined and then set the "Content-Type" header
      requestOptions.headers["Content-Type"] = "application/json";
    }

    // Make the Fetch API request
    let response: any = await fetch(`${SERVER_URL}${url}`, requestOptions);
    // Parse the response and return the data

    response = await response.json();

    // Check if the response is null or if there is an error
    if (response.data == null && response.error) {
      throw new Error(
        (response.error && response.error.message) ||
          "An error occurred while fetching the data from the server.",
        response.error || "Unknown error"
      );
    }
    return response;
  } catch (error: any) {
    // Handle and return any errors that occur during the request
    throw new Error(error);
  }
}
