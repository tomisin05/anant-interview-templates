# Visitor Counter API

Build a simple backend service that tracks how many times it has been visited.

## Objective

Create a lightweight API with basic state management. The service should count how many times it has been accessed and return that count to the client. This is a beginner-friendly task that demonstrates handling HTTP requests, JSON responses, and in-memory data storage.

## Endpoints

### `GET /visits`

* Returns the current visit count.

* Response format (JSON):

  ```json
  {
    "visits": 17
  }


### `POST /visits`

* Increments the visit count by 1.

* Returns the updated count.

* Response format (JSON):

  ```json
  {
    "visits": 18
  }
  
## Requirements

* The counter should be stored in memory.

* The visit count resets when the server restarts.

* All responses must be in JSON.

* No authentication or parameters are required.

### Optional Enhancements
* Add a timestamp field to indicate the time of the last visit.

  ```json
  {
    "visits": 18,
    "lastVisit": "2025-07-25T14:15:00Z"
  }

* Add a DELETE /visits endpoint to reset the counter:

  ```json
  {
    "visits": 0
  }