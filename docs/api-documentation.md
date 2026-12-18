# API Documentation
## Quota Limited Request Management System

**Base URL:**
`https://quota-request-management-system.onrender.com/api`

All protected endpoints require:

`Authorization: Bearer <JWT_TOKEN>`

---

## 1. Authentication APIs

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| POST | `/auth/logout` | Authenticated |
| POST | `/auth/admin-register` | ADMIN |

### Register User
Request body:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### Login
Request body:
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

---

## 2. USER APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/requests` | Submit a request |
| GET | `/requests/my-requests` | View own requests |
| GET | `/requests/my-quota` | View yearly quota |

### Submit Request
Request body:
```json
{
  "title": "Laptop Request",
  "description": "Requesting a laptop for project work."
}
```

---

## 3. ADMIN APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/users` | View all users |
| GET | `/admin/requests` | View all requests |
| PUT | `/admin/assign-quota` | Assign yearly quota |
| PUT | `/admin/approve/:requestId` | Approve request |
| PUT | `/admin/reject/:requestId` | Reject request |
| PUT | `/admin/cancel/:requestId` | Cancel approved request |
| GET | `/admin/usage-report?year=2026` | View yearly usage report |

### Assign Quota
Request body:
```json
{
  "userId": "USER_ID",
  "quotaLimit": 5
}
```

---

## 4. Authorization

- Public users can register and log in.
- USER accounts can access USER request operations.
- ADMIN accounts can access administrative operations.
- Unauthorized role access is rejected.

## 5. Quota Management

- Request submission reserves one quota.
- ADMIN approval does not deduct quota again.
- Rejection restores the reserved quota.
- Cancellation of an approved and deducted request restores quota.
- Requests cannot be approved if the user has no remaining quota.

## 6. Response and Error Handling

The API returns JSON responses containing messages and relevant data.

Common HTTP status codes:
- `200` – Successful operation.
- `201` – Resource created.
- `400` – Invalid request.
- `401` – Authentication required or invalid session.
- `403` – Access denied or quota unavailable.
- `404` – Resource not found.
- `500` – Internal server error.

**Note:** Refer to the backend implementation for exact request validation and response schemas.