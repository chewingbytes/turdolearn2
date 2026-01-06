# Study Buddy Backend

Node.js Express API for the Study Buddy application with MongoDB.

## Features

- User authentication (register/login) with JWT
- CRUD operations for student profiles
- Automatic match generation based on common subjects
- Study group management
- MongoDB database integration

## MongoDB Collections

### Users
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Profiles
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  name: String,
  subjects: [String],
  createdAt: Date
}
```

### Matches
```javascript
{
  _id: ObjectId,
  profileA: {
    id: ObjectId (ref: Profile),
    name: String
  },
  profileB: {
    id: ObjectId (ref: Profile),
    name: String
  },
  commonSubjects: [String],
  createdAt: Date
}
```

### StudyGroups
```javascript
{
  _id: ObjectId,
  name: String,
  members: [{
    profileId: ObjectId (ref: Profile),
    name: String
  }],
  subjects: [String],
  createdAt: Date
}
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up MongoDB and update `.env` file:
```
MONGO_URI=mongodb://localhost:27017/studybuddy
JWT_SECRET=your_secret_key
```

3. Start the server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/user` - Get current user (requires auth)

### Profiles
- `GET /api/profiles` - Get all profiles
- `GET /api/profiles/:id` - Get profile by ID
- `POST /api/profiles` - Create new profile
- `PUT /api/profiles/:id` - Update profile
- `DELETE /api/profiles/:id` - Delete profile

### Matches
- `GET /api/matches` - Get all matches
- `POST /api/matches/generate` - Generate matches from profiles
- `DELETE /api/matches/:id` - Delete match

### Study Groups
- `GET /api/study-groups` - Get all study groups
- `GET /api/study-groups/:id` - Get study group by ID
- `POST /api/study-groups` - Create study group from match
- `PUT /api/study-groups/:id` - Update study group
- `DELETE /api/study-groups/:id` - Delete study group

All endpoints except auth require JWT token in header: `x-auth-token`