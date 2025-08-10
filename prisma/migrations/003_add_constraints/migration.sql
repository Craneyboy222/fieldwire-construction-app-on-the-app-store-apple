ALTER TABLE projects ADD CONSTRAINT chk_project_dates CHECK (start_date <= end_date);
ALTER TABLE tasks ADD CONSTRAINT chk_task_dates CHECK (due_date >= CURRENT_DATE);
ALTER TABLE users ADD CONSTRAINT chk_user_role CHECK (role IN ('Admin', 'Manager', 'Employee'));
ALTER TABLE messages ADD CONSTRAINT chk_message_content CHECK (LENGTH(content) > 0);