# All Students Feature

## Overview
The All Students feature allows teachers to view and manage all students across all their classes in a single interface with advanced filtering capabilities.

## Features

### 1. API Integration
- **New API Endpoint**: `/teacherapis/all_students/`
- **Optional Filters**:
  - `class_id`: Filter by specific class
  - `course_id`: Filter by specific course  
  - `activity_log`: Filter by login status (`logged_in` or `not_logged_in`)

### 2. Frontend Components

#### AllStudentsList Component
- **Location**: `src/app/components/teacher/AllStudentsList.jsx`
- **Features**:
  - Real-time filtering by class and activity status
  - Student data display with completion rates and proficiency levels
  - Activity log information
  - Responsive design with loading states
  - Error handling with retry functionality

#### Custom Hook
- **Location**: `src/app/hooks/teacher/useAllStudents.js`
- **Purpose**: Reusable hook for fetching student data with filters
- **Returns**: `{ students, loading, error, refetch }`

### 3. Navigation
- **Sidebar**: Added "All Students" link in teacher sidebar
- **Dashboard**: Added "View All Students" button in dashboard
- **Route**: `/teacher/all_students`

## Usage Examples

### API Calls
```javascript
// Get all students
fetchAllStudents()

// Get students from specific class
fetchAllStudents(11, 12)

// Get only logged-in students
fetchAllStudents(null, null, 'logged_in')

// Get students from specific class who are logged in
fetchAllStudents(11, 12, 'logged_in')
```

### Component Usage
```jsx
import { useAllStudents } from '../../hooks/teacher/useAllStudents';

const { students, loading, error, refetch } = useAllStudents(classId, courseId, activityLog);
```

## Data Structure

### Student Object
```javascript
{
  student_id: number,
  student_name: string,
  completion: number | null,
  proficiency_level: {
    master: number,
    proficiency: number,
    developing: number,
    critical: number
  },
  activity_log: string,
  flag: boolean,
  badge: boolean,
  icon: string
}
```

## Filtering Options

1. **Class Filter**: Select specific class to view students from that class only
2. **Activity Filter**: 
   - All Students: Show all students
   - Logged In: Show only students who have logged in recently
   - Not Logged In: Show only students who haven't logged in

## Error Handling
- Network errors are caught and displayed with retry option
- Empty states are handled gracefully
- Loading states provide good user experience

## Future Enhancements
- Pagination for large student lists
- Search functionality
- Export capabilities
- Bulk actions
- Advanced sorting options
