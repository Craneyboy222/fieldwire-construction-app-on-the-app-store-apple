# API Endpoints Documentation

## Projects

### Get All Projects
- **Endpoint**: `/api/projects`
- **Method**: `GET`
- **Description**: Retrieves a list of all projects.
- **Response**:
  - **200**: Array of project objects.

### Create Project
- **Endpoint**: `/api/projects`
- **Method**: `POST`
- **Description**: Creates a new project with the specified details.
- **Request Body**:
  - `name`: String
  - `description`: String
  - `start_date`: Date
  - `end_date`: Date
  - `status`: String
- **Response**:
  - **201**: Project object of the newly created project.

### Get Project Details
- **Endpoint**: `/api/projects/{id}`
- **Method**: `GET`
- **Description**: Retrieves details of a specific project by its ID.
- **Response**:
  - **200**: Project object.

## Tasks

### Get All Tasks
- **Endpoint**: `/api/tasks`
- **Method**: `GET`
- **Description**: Retrieves a list of all tasks.
- **Response**:
  - **200**: Array of task objects.

### Create Task
- **Endpoint**: `/api/tasks`
- **Method**: `POST`
- **Description**: Creates a new task under a specified project.
- **Request Body**:
  - `project_id`: Integer
  - `title`: String
  - `description`: String
  - `assigned_to`: Integer
  - `due_date`: Date
  - `status`: String
- **Response**:
  - **201**: Task object of the newly created task.
