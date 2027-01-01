# integrative-weather-lab

Name: Lheana R. Ballados / Username Github: sollelvictoria 
Section: LFCA322E020

A simple web app that shows the current weather of a city using the Open-Meteo API.
# Post-Lab Analysis

# 1. Control Flow Analysis
- fetch() is an API built into the browser. My code decides when to call it.
- I used plain CSS, which is a styling language, not an API, library, or framework. The browser applies my rules.
- Open-Meteo is a web API. My code sends the request and the server replies.

With an API or library, my code is in control. With a framework, the framework is in control and calls my code. This is called inversion of control.

# 2. Statelessness in REST
The request is stateless because the server does not need to remember earlier requests. Each request must include the endpoint, latitude, longitude, and the data wanted (current_weather=true).

# 3. Version Control Hygiene
A feature branch keeps unfinished work away from main. A Pull Request lets teammates review changes and catch mistakes before merging. It also keeps a record of what changed and makes bad changes easier to undo.