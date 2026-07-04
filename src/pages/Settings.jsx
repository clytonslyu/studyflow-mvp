function Settings() {
  return (
    <div className="app">
      <h1>Settings</h1>
      <p className="subtitle">Manage your StudyFlow preferences.</p>

      <div className="course-detail-card">
        <h2>Profile</h2>
        <p>Name: Jianqiao Lyu</p>
        <p>Email: studyflow@project.com</p>

        <h3 className="small-title">Preferences</h3>

        <div className="tag-row">
          <span>Light Mode</span>
          <span>English</span>
          <span>Student Account</span>
        </div>
      </div>
    </div>
  );
}

export default Settings;