---
title: GuardianEye
tagline: AI Transit Safety
summary: A real-time response system against sexual harassment on commuter trains, connecting AI-assisted CCTV, passenger SOS, the control room, and officers on the ground.
period: May – Oct 2026
year: 2026
issuer: Kementerian Pendidikan Tinggi, Sains, dan Teknologi
roles: [Team Leader, AI Engineer, Full-Stack Web Developer]
categories: [Product, Web Development, Data / AI]
stack: [Python, YOLO11-pose, ByteTrack, OpenCV, FastAPI, SQLite, WebSocket, React, TypeScript, Swift, SwiftUI, RTSP]
highlight: National Finalist, GEMASTIK XIX 2026 (Smart City), recognized by PT KCI (KAI Commuter).
cover: ../../assets/projects/guardianeye/cover.png
coverAlt: GuardianEye on a laptop, phone, and Apple Watch inside a commuter train car
hue: 232
order: 2
---

## Overview

GuardianEye is a real-time incident response system against sexual harassment on commuter trains. It brings AI-powered CCTV detection, a passenger SOS channel, the Commuter Control Room (CCR), and on-ground security officers into one flow.

## How an alert moves

1. **CCTV.** AI analyzes the footage and sends an early warning when it detects a physical interaction worth checking.
2. **Passengers.** Anyone in the car can report an incident directly by scanning a QR code.
3. **Control room.** The CCR verifies every alert before forwarding it to officers in the field.

## Under the hood

- **YOLO11-pose + ByteTrack** for pose detection and person tracking, with OpenCV
- **FastAPI, SQLite, and WebSocket** for the backend and real-time updates
- **React + TypeScript** for the web dashboard
- **Swift + SwiftUI** for the Apple Watch app
- **RTSP** (Real Time Streaming Protocol) for CCTV integration
