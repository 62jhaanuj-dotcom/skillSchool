exports.courseEnrollmentEmail = (name, courseName) => {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Course Enrollment</title>
  <style>
    body {
      background-color: #ffffff;
      font-family: Arial, sans-serif;
      font-size: 16px;
      line-height: 1.4;
      color: #333333;
      margin: 0;
      padding: 0;
    }

    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      text-align: center;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
    }

    .header {
      background-color: #0f172a;
      padding: 15px;
      color: #ffffff;
      font-size: 20px;
      font-weight: bold;
    }

    .content {
      margin-top: 20px;
    }

    .course-box {
      margin: 20px 0;
      padding: 15px;
      background-color: #f3f4f6;
      border-radius: 5px;
      font-weight: bold;
      color: #111827;
    }

    .button {
      display: inline-block;
      padding: 10px 20px;
      background-color: #facc15;
      color: #000;
      text-decoration: none;
      border-radius: 5px;
      font-weight: bold;
      margin-top: 20px;
    }

    .footer {
      margin-top: 30px;
      font-size: 12px;
      color: #888888;
    }
  </style>
</head>

<body>
  <div class="container">

    <div class="header">
      skillSchool
    </div>

    <div class="content">
      <h2>Course Enrollment Confirmation</h2>

      <p>Hello ${name},</p>

      <p>You have successfully enrolled in the following course:</p>

      <div class="course-box">
        ${courseName}
      </div>

      <p>Start your learning journey now </p>

      <a href="#" class="button">Go to Dashboard</a>

      <p>If you have any questions, feel free to contact our support team.</p>
    </div>

    <div class="footer">
      © 2026 skillSchool. All rights reserved.
    </div>

  </div>
</body>
</html>`;
};