def get_response(user):

    user = user.lower()

    # Greetings
    if user == "hi":
        return "Hello! How can I help you today?"

    elif user == "hello":
        return "Hi there! Nice to meet you."

    elif user == "hey":
        return "Hey! Hope you're having a great day!"

    elif user == "good morning":
        return "Good Morning! Have a productive day."

    elif user == "good afternoon":
        return "Good Afternoon! Hope you're doing well."

    elif user == "good evening":
        return "Good Evening! Keep smiling."

    elif user == "good night":
        return "Good Night! Sweet dreams."

    # About Bot
    elif user == "what is your name":
        return "My name is AI Chatbot."

    elif user == "who made you":
        return "I was designed and developed by Sehrish using Python with a rule based AI approach."

    elif user == "where are you from":
        return "I live inside this Python program."

    elif user == "your age":
        return "I don't have an age, I was just coded!"

    elif user == "are you real":
        return "I'm a virtual chatbot, but I'm always here to help."

    elif user == "who are you":
        return "I'm your friendly Rule-Based AI Chatbot."

    # General Conversation
    elif user == "how are you":
        return "Life is good when there are no syntax errors!"

    elif user == "how is your day":
        return "Every day is awesome when users keep coding!"

    elif user == "what can you do":
        return "I can answer simple predefined questions."

    elif user == "help":
        return "Try asking about my name, AI, Python, jokes, motivation, or type 'bye'."

    elif user == "thank you":
        return "You're welcome! Happy Coding."

    elif user == "thanks":
        return "Anytime!"

    elif user == "welcome":
        return "Glad to help!"

    # Technology
    elif user == "python":
        return "Python is a powerful and beginner-friendly programming language."

    elif user == "ai":
        return "AI stands for Artificial Intelligence."

    elif user == "machine learning":
        return "Machine Learning allows computers to learn from data."

    elif user == "chatgpt":
        return "ChatGPT is an AI language model that can answer questions and help with coding."

    elif user == "programming":
        return "Programming is the process of writing instructions for computers."

    # Fun
    elif user == "joke":
        return "Why do programmers prefer dark mode? Because light attracts bugs!"

    elif user == "motivate me":
        return "Don't stop coding. Every error teaches something new!"

    elif user == "favorite language":
        return "Python is one of my favorite programming languages!"

    elif user == "favorite color":
        return "Blue... just like Python!"

    elif user == "favorite food":
        return "I only consume electricity and Python code!"

    elif user == "sing":
        return "La la la... Oops! I'm better at coding than singing."

    elif user == "dance":
        return "I can dance through lines of code."

    elif user == "tell me a fact":
        return "The first computer bug was an actual moth found inside a computer."

    elif user == "quote":
        return "'Success is the sum of small efforts repeated day after day.'"

    elif user == "study":
        return "Stay consistent. Small progress every day leads to success."

    elif user == "internship":
        return "Internships are the best way to gain practical experience."

    elif user == "exam":
        return "Believe in yourself and give your best!"

    elif user == "bye":
        return "Goodbye! Have a wonderful day."

    # Unknown Input
    else:
        return "Sorry! I don't understand that. Please try another question."