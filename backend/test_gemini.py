import google.generativeai as genai

genai.configure(api_key="ada isinya")

model = genai.GenerativeModel("gemini-2.5-flash")

response = model.generate_content("Halo")

print(response.text)