export async function POST(req: Request) {
  try {
    const { firstname, lastname, company, email } = await req.json();

    if (!firstname || !company || !email) {
      return new Response(
        JSON.stringify({ message: "Name and Email are required" }),
        { status: 400 }
      );
    }

    const HUBSPOT_FORM_URL = `https://api.hsforms.com/submissions/v3/integration/submit/${process.env.HUBSPOT_PORTAL_ID}/${process.env.HUBSPOT_FORM_ID}`;
    const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;

    if (!HUBSPOT_TOKEN) {
      return new Response(
        JSON.stringify({ message: "HubSpot Token is missing" }),
        { status: 500 }
      );
    }

    const response = await fetch(HUBSPOT_FORM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        submittedAt: Date.now(),
        fields: [
          { name: "firstname", value: firstname },
          { name: "lastname", value: lastname },
          { name: "company", value: company },
          { name: "email", value: email },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({ message: "Error submitting form", error: data }),
        { status: 500 }
      );
    }

    return new Response(
      JSON.stringify({ message: "Form submitted successfully", data }),
      { status: 200 }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ message: "Server Error", error: error.message }),
      { status: 500 }
    );
  }
}
