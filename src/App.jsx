import React, { useState } from "react";
import ChatBox from "./components/ChatBox";
import InputBox from "./components/InputBox";

function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I am Tourism-GPT. Which city would you like to visit?" }
  ]);

  const trips = {
    Paris: {
      days: 3,
      itinerary: [
        { day: 1, visit: ["Eiffel Tower", "Louvre Museum"], lunch: "Le Meurice", nearby: ["Seine River Cruise"], budget: 120 },
        { day: 2, visit: ["Notre Dame Cathedral", "Montmartre"], lunch: "L'Ambroisie", nearby: ["Palace of Versailles"], budget: 130 },
        { day: 3, visit: ["Champs-Élysées", "Arc de Triomphe"], lunch: "Septime", nearby: ["Latin Quarter exploration"], budget: 110 }
      ]
    },
    Tokyo: {
      days: 3,
      itinerary: [
        { day: 1, visit: ["Shibuya Crossing", "Meiji Shrine"], lunch: "Ichiran Ramen", nearby: ["Harajuku Street"], budget: 100 },
        { day: 2, visit: ["Tokyo Tower", "Asakusa Temple"], lunch: "Sushi Saito", nearby: ["Odaiba Island"], budget: 120 },
        { day: 3, visit: ["Tsukiji Market", "Akihabara"], lunch: "Tempura Kondo", nearby: ["Ueno Park"], budget: 110 }
      ]
    },
    Delhi: {
      days: 3,
      itinerary: [
        { day: 1, visit: ["Red Fort", "Jama Masjid"], lunch: "Karim's", nearby: ["Chandni Chowk"], budget: 50 },
        { day: 2, visit: ["Qutub Minar", "Lotus Temple"], lunch: "Bukhara", nearby: ["Humayun's Tomb"], budget: 60 },
        { day: 3, visit: ["India Gate", "Rashtrapati Bhavan"], lunch: "Saravana Bhavan", nearby: ["Lodhi Gardens"], budget: 55 }
      ]
    },
    Agra: {
      days: 2,
      itinerary: [
        { day: 1, visit: ["Taj Mahal", "Agra Fort"], lunch: "Pinch of Spice", nearby: ["Mehtab Bagh"], budget: 60 },
        { day: 2, visit: ["Fatehpur Sikri"], lunch: "Esphahan", nearby: [], budget: 55 }
      ]
    },
    Jaipur: {
      days: 2,
      itinerary: [
        { day: 1, visit: ["Amber Fort", "City Palace"], lunch: "1135 AD", nearby: ["Jal Mahal"], budget: 50 },
        { day: 2, visit: ["Hawa Mahal", "Jantar Mantar"], lunch: "Laxmi Misthan Bhandar", nearby: [], budget: 45 }
      ]
    },
    NewYork: {
      days: 3,
      itinerary: [
        { day: 1, visit: ["Statue of Liberty", "Battery Park"], lunch: "Katz's Deli", nearby: ["Wall Street"], budget: 150 },
        { day: 2, visit: ["Central Park", "Times Square"], lunch: "Le Bernardin", nearby: ["Broadway"], budget: 160 },
        { day: 3, visit: ["Empire State Building", "Rockefeller Center"], lunch: "Peter Luger Steakhouse", nearby: ["MoMA"], budget: 140 }
      ]
    },
    London: {
      days: 3,
      itinerary: [
        { day: 1, visit: ["Big Ben", "London Eye"], lunch: "Dishoom", nearby: ["Westminster Abbey"], budget: 140 },
        { day: 2, visit: ["Tower of London", "Tower Bridge"], lunch: "The Ledbury", nearby: ["Borough Market"], budget: 150 },
        { day: 3, visit: ["Buckingham Palace", "Hyde Park"], lunch: "Sketch", nearby: ["Camden Town"], budget: 130 }
      ]
    },
    Sydney: {
      days: 3,
      itinerary: [
        { day: 1, visit: ["Sydney Opera House", "Circular Quay"], lunch: "Quay Restaurant", nearby: ["Royal Botanic Garden"], budget: 140 },
        { day: 2, visit: ["Bondi Beach", "Taronga Zoo"], lunch: "Bennelong", nearby: ["Manly Beach"], budget: 130 },
        { day: 3, visit: ["Harbour Bridge", "Darling Harbour"], lunch: "Tetsuya’s", nearby: ["The Rocks"], budget: 120 }
      ]
    },
    Dubai: {
      days: 3,
      itinerary: [
        { day: 1, visit: ["Burj Khalifa", "Dubai Mall"], lunch: "Al Safadi", nearby: ["Dubai Fountain"], budget: 150 },
        { day: 2, visit: ["Palm Jumeirah", "Atlantis Aquaventure"], lunch: "Pierchic", nearby: ["Marina Walk"], budget: 160 },
        { day: 3, visit: ["Dubai Miracle Garden", "Global Village"], lunch: "Zuma", nearby: ["Al Fahidi Historical District"], budget: 140 }
      ]
    }
  };

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  const handleSend = (input) => {
    if (!input) return;
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setTimeout(() => {
      const city = capitalize(input);
      if (trips[city]) {
        const trip = trips[city];
        let response = `Tourism-GPT Trip Plan for ${city}:\nDuration: ${trip.days} days\n\n`;
        trip.itinerary.forEach((day) => {
          response += `Day ${day.day}:\n- Visit: ${day.visit.join(", ")}\n- Lunch: ${day.lunch}\n- Nearby: ${day.nearby.join(", ") || "No nearby places"}\n- Budget: ~$${day.budget}/day\n\n`;
        });
        setMessages((prev) => [...prev, { sender: "bot", text: response }]);
      } else {
        setMessages((prev) => [...prev, { sender: "bot", text: `Sorry, I don't have information for "${input}". Try Paris, Tokyo, NewYork, London, Sydney, Delhi, Agra, Jaipur, Dubai.` }]);
      }
    }, 1000);
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Tourism-GPT Trip Planner</h1>
      <ChatBox messages={messages} />
      <InputBox handleSend={handleSend} />
      <p className="text-center text-muted small mt-3">
        Frontend-only simulation. Can be upgraded to real GPT API later.
      </p>
    </div>
  );
}

export default App;
