CREATE INDEX idx_project_name ON projects(name);
CREATE INDEX idx_task_title ON tasks(title);
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_document_project_id ON documents(project_id);
CREATE INDEX idx_message_project_id ON messages(project_id);