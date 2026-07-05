## API Endpoints

### Authentication

#### Register
- **POST** `/api/users/register`

Request Body:
```json
{
  "FirstName": "Ahmed",
  "LastName": "Ali",
  "email": "ahmed@example.com",
  "password": "12345678"
}
```

Response:
```json
{
  "status": "success",
  "data": {
    "token": "JWT_TOKEN"
  }
}
```

---

#### Login
- **POST** `/api/users/login`

Request Body:
```json
{
  "email": "ahmed@example.com",
  "password": "12345678"
}
```

Response:
```json
{
  "status": "success",
  "token": "JWT_TOKEN"
}
```

---

### Users

#### Get All Users
- **GET** `/api/users`
- **Authorization:** Bearer Token

Headers

```
Authorization: Bearer YOUR_TOKEN
```

---

#### Upload Avatar
- **POST** `/api/users/upload`
- **Authorization:** Bearer Token

Body (form-data)

| Key | Type |
|------|------|
| avatar | File |

---

#### Get User Profile
- **GET** `/api/users/profile`
- **Authorization:** Bearer Token

---

### Roles

Some routes require specific roles.

Example:

- Admin
- Manager
- Student

If the authenticated user doesn't have permission, the API returns:

```json
{
  "status": "fail",
  "message": "This role is not allowed"
}
```
