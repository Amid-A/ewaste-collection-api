# E-Waste Collection & Device Tracking API

Backend REST API built with Node.js, Express, and PostgreSQL.

## Base URL
`http://localhost:3000`

---

## 1. Agents Endpoints

### `GET /agents`
* **Description:** Retrieve all registered agents.
* **Response (200 OK):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 1,
      "name": "kuruko kanny",
      "email": "kuruko@ewaste.org",
      "phone": "123-456-7890",
      "assigned_zone": "Central",
      "created_at": "2026-08-21T03:30:00.000Z"
    }
  ]
}

POST /agents
Description: Create a new collection agent.

Request Body:

JSON


{
  "name": "kuruko kanny",
  "email": "kuruko@ewaste.org",
  "phone": "123-456-7890",
  "assigned_zone": "Central"
}


## 2.Devices Endpoint
POST /devices
Allowed Enums:

condition: 'working', 'damaged', 'scrap'

status: 'registered', 'collected', 'in_transit', 'processed', 'recycled'

Body Parameters:

JSON


{
  "type": "Smartphone",
  "brand": "Samsung",
  "condition": "damaged",
  "agent_id": 1
}
GET /devices
Response: Returns list of all devices including full agent kuruko kanny details.

GET /devices/:id
Response: Returns target device details by ID.

PUT /devices/:id
Body Parameters: Send any dynamic payload of parameters you want to update:

JSON


{
  "status": "in_transit"
}
DELETE /devices/:id
Response:

JSON


{
  "success": true,
  "message": "Device deleted successfully"
}


## 3.Collections Endpoint
POST /collections
Logs a collection record and automatically updates the respective device status to collected.

Body Parameters:

JSON


{
  "device_id": 1,
  "agent_id": 1,
  "pickup_address": "74 fine estate",
  "notes": "Picked up from front porch"
}
GET /collections
Response:

JSON


{
  "success": true,
  "count": 1,
  "data": [
    {
      "collection_id": 1,
      "pickup_address": "74 fine estate",
      "notes": "Picked up from front porch",
      "collected_at": "2026-03-31T11:15:00.000Z",
      "device_id": 1,
      "device_type": "Smartphone",
      "device_brand": "Samsung",
      "agent_id": 1,
      "agent_name": "kuruko kanny"
    }
  ]
}


