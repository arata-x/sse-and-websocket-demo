# Quarkus SSE and WebSocket Example

This project demonstrates Server-Sent Events (SSE) and WebSocket functionality in Quarkus.

## Features

- **SSE Resource**: Real-time event streaming via `/sse/stream` endpoint.
- **WebSocket Chat**: Interactive chat using WebSocket at `/chatEndPoint` endpoint.

## Prerequisites

- Java 25
- Maven 3.9
- Docker (optional, for quick demo)

## Running the Application(Development Mode)

```bash
cd app
mvn quarkus:dev
```

## Docker(Quick Demo)
Or you can pull the pre-built image from Docker Hub:

```bash
docker run -p 8080:8080 aratax/sse-and-websocket-demo:latest
```

## Accessing the Application
Access the application at:
- SSE: http://localhost:8080/sse
- WebSocket Chat: http://localhost:8080/websocket.html

## Resources

* [Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)
* [WebSocket](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)    
* [Quarkus](https://quarkus.io/)
* [Web Components](https://developer.mozilla.org/en-US/docs/Web/Web_Components)
* [Lit Framework](https://lit.dev/)
