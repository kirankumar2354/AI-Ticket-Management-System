from google import genai
from django.conf import settings


client = genai.Client(api_key=settings.GEMINI_API_KEY)


def generate_ticket_reply(title, description):

    prompt = f"""
    You are a helpful customer support assistant.

    Read the customer's ticket below.

    Ticket Title: {title}
    Ticket Description: {description}

    Generate a polite, simple and helpful reply to the customer.
    Do not claim that the issue has been fixed.
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text