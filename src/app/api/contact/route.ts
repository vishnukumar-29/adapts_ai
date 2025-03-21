export async function POST(req: Request) {
  try {
    const { firstname, lastname, company, email } = await req.json();

    if (!firstname || !company || !email) {
      return new Response(
        JSON.stringify({ message: "Name and Email are required" }),
        { status: 400 }
      );
    }

    const HUBSPOT_API_URL =
      "https://api.hubapi.com/crm/v3/objects/contacts?limit=10&archived=false";
    const HUBSPOT_TOKEN = process.env.NEXT_PUBLIC_HUBSPOT_TOKEN;

    if (!HUBSPOT_TOKEN) {
      return new Response(
        JSON.stringify({ message: "HubSpot Token is missing" }),
        { status: 500 }
      );
    }

    const response = await fetch(HUBSPOT_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${HUBSPOT_TOKEN}`,
      },
      body: JSON.stringify({
        properties: {
          firstname: firstname,
          lastname: lastname,
          company: company,
          email: email,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({ message: "Error saving contact", error: data }),
        { status: 500 }
      );
    }

    return new Response(
      JSON.stringify({ message: "Contact saved successfully", data }),
      { status: 200 }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ message: "Server Error", error: error.message }),
      { status: 500 }
    );
  }
}
