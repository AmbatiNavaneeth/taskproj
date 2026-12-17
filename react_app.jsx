- loadWorkspace()
- loadActivities()
- closeActivities()
- refreshProjects()
- addProjectMember()
- removeProjectMember()

8. Understand this complete flow
When the owner adds Rahul to a project:
1. React calls addProjectMember().
2. React sends a POST request.
3. Django's ProjectMemberView.post() receives it.
4. The backend checks PBAC authorization.
5. Django adds Rahul to the project's members.
6. The frontend calls refreshProjects().
7. React displays the updated project members.

App.jsx — Complete study outline
1. Imports, Helper Functions and State
- React imports: useState, useEffect, useMemo
- Lucide icon imports
- API import
- getItems()
- getError()
- initialTaskForm
- All useState declarations
2. Data Fetching and API Functions
- loadWorkspace()
- loadActivities()
- closeActivities()
- refreshProjects()
- addProjectMember()
- removeProjectMember()
- API methods: GET, POST, DELETE
- async/await, Promise.all(), error handling
3. Authentication and Logout
- handleAuth()
- User registration
- User login
- JWT access token
- JWT refresh token
- localStorage
- handleLogout()
- useEffect() for loading workspace
4. Project and Task CRUD Operations
- createProject()
- openCreateTask()
- openEditTask()
- saveTask()
- deleteTask()
- POST, PATCH and DELETE requests
- Form validation and payload preparation
5. Filtering and Dashboard Calculations
- useMemo()
- filteredTasks
- Search functionality
- Status filtering
- Priority filtering
- Dashboard statistics
- filter(), find(), length
- statusLabel()
- statusStyle()
- priorityStyle()
- getProjectName()
6. JSX Rendering and Dynamic UI
- Login and Registration UI
- Sidebar navigation
- Header
- Dashboard UI
- Projects page
- Tasks page
- Project member management UI
- Activity timeline
- Create Project modal
- Create/Edit Task modal
- Conditional rendering
- map() and key
- Event handling: onClick, onChange, onSubmit
- Controlled components
