# PathPal: BSU Team Project
PathPal is a mobile app that allows users to track outdoor activities like walking, running, and hiking. The app provides live maps, distance tracking, time tracking, and history saving features. Users can create new activities, view past activities, and save notes for memories or training logs. 

To use PathPal, First open the app and select the activity you want to begin: Walk, Run, or Hike. When finished, save your activity with an optional title and a note. You can view or manage your past activities through the History page. Your location is mandatory to track distances and paths.

## Features
- Users are required to enter a unique username to log in, which either directs returning users to their saved profile or creates a new account if one doesn't exist.

- On the Home screen, users can start a new walk, run, or hike session and navigate to the History screen.
- On the Map screen, users can track an activity in real time with a live route map, distance and duration stats, and controls to start, pause, resume, or stop their session.
- When activity tracking begins, the app requests location permissions so users can access the map and distance tracking features.
- On the Summary screen, users can review their completed activity, add a custom title and notes, and save it to their local history.
- On the History screen, users can browse all saved activities, filter by walk, run, hike, or all, and view details like date, duration, distance, and notes.
- In the History screen, users can also clear all saved activities if they want to reset their log.


## Tech Stack
PathPal is built using Expo, a framework on top of React Native that streamlines mobile development and testing across both iOS and Android.
- Expo (React Native)
- Typescript

PathPal stores activity history by saving and loading JSON data through web endpoints provided by the course/professor. These endpoints act as a simple backend substitute, allowing each user’s data to persist without requiring a full database.

## My Contributions
I developed the majority of this app. I designed and developed the logic for each screen, including:
- Implementing the login, tracking, Summary screen, History screen, Map screen, Home screen and navigation logic. 

## Demo Video
[![Demo Video](demo_media/pathpal-demo.png)](https://youtube.com/shorts/TsHJi9te_FM?feature=share)

## Installation and Setup
### For Self-Demoing
We used Expo.dev to develop this project, so there is no setup required to self-demo.

- Here is a link to the Expo.dev snack: https://snack.expo.dev/@hannahbales/pathpal?platform=ios 

You can easily demo the project on your own device.

### For Further Development
#### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- Expo CLI:

        npm install -g expo-cli
- Expo Go app installed on your iOS or Android device (used to instantly run the app during development)

#### Clone the Repository
    git clone <https://github.com/hannahbales/public-pathpal.git>
    cd public-pathpal

#### Install Dependencies
    npm install
    # or
    yarn install

#### Start the Server
    expo start
