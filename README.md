# Simple Chatbot Application

A lightweight React-based chatbot application built with Vite that provides three simple functions: rolling a dice, flipping a coin, and getting today's date. Features real-time messaging and persistent chat history.

## Installation

1. **Clone or navigate to the project directory**

   ```bash
   cd chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```


## Features

- 🎲 **Roll a Dice**: Ask the chatbot to roll a dice and get a random number (1-6)
- 🪙 **Flip a Coin**: Ask the chatbot to flip a coin and get heads or tails
- 📅 **Get Today's Date**: Ask the chatbot for today's date
- 💾 **Persistent Chat History**: Chat messages are automatically saved to local storage
- ⏱️ **Timestamps**: Each message displays the time it was sent
- ⚡ **Loading States**: Visual feedback with a loading spinner while waiting for responses

## How It Works

1. **User Input**: Users type messages in the ChatInput component
2. **Message Submission**: When submitted, the message is added to the chat with a timestamp
3. **Loading State**: A loading spinner appears while waiting for the bot response
4. **Bot Processing**: The Chatbot API (from supersimpledev) recognizes the command and processes it:
   - "roll a dice" → Returns a random number between 1-6
   - "flip a coin" → Returns "Heads" or "Tails"
   - "today date" or similar → Returns today's date
5. **Display Response**: The bot's response is displayed in the chat
6. **Persistence**: All messages are automatically saved to the browser's local storage

## Local Storage

Chat messages are persisted using the browser's localStorage API with the key `"message"`. This allows users to return to the application and see their previous conversations.

## Development Notes

- The app uses React hooks (useState, useEffect) for state management
- Each message has a unique ID generated using `crypto.randomUUID()`
- Messages include sender type (`user` or `robot`), content, and timestamp
- A loading spinner is displayed while awaiting bot responses
- The supersimpledev Chatbot API is a simple library designed for learning and basic chatbot functionality

## Supported Commands

Try asking the chatbot any of these:

- "roll a dice"
- "flip a coin"
- "what is today's date?"
- "today date"
