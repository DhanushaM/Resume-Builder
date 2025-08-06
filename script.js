document.getElementById("resumeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const summary = document.getElementById("summary").value;
  const skills = document.getElementById("skills").value.split(',').map(s => s.trim());
  const experience = document.getElementById("experience").value;
  const education = document.getElementById("education").value;
  const certificates = document.getElementById("Certificates").value.split(',').map(s => s.trim());
  const projects = document.getElementById("Projects").value;
  const publication = document.getElementById("Publication").value;
  const template = document.getElementById("templateSelect").value;

  let html = '';

  if (template === "template1") {
    html = `
      <div class="template1">
        <h2>${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Summary:</strong> ${summary}</p>
        <p><strong>Skills:</strong> ${skills.join(', ')}</p>
        <p><strong>Experience:</strong> ${experience}</p>
        <p><strong>Education:</strong> ${education}</p>
        <p><strong>Certificates:</strong> ${certificates.join(', ')}</p>
        <p><strong>Projects:</strong> ${projects}</p>
        <p><strong>Publication:</strong> ${publication}</p>
      </div>
    `;
  } else if (template === "template2") {
    html = `
      <div class="template2">
        <h1>${name}</h1>
        <p>${email}</p>
        <section>
          <h3>Summary</h3><p>${summary}</p>
        </section>
        <section>
          <h3>Skills</h3><ul>${skills.map(skill => `<li>${skill}</li>`).join('')}</ul>
        </section>
        <section>
          <h3>Experience</h3><p>${experience}</p>
        </section>
        <section>
          <h3>Education</h3><p>${education}</p>
        </section>
        <section>
          <h3>Certificates</h3><ul>${certificates.map(cert => `<li>${cert}</li>`).join('')}</ul>
        </section>
        <section>
          <h3>Projects</h3><p>${projects}</p>
        </section>
        <section>
          <h3>Publication</h3><p>${publication}</p>
        </section>
      </div>
    `;
  } else if (template === "template3") {
    html = `
      <div class="template3">
        <div class="header">
          <h2>${name}</h2>
          <span>${email}</span>
        </div>
        <div class="body">
          <h4>Summary</h4><p>${summary}</p>
          <h4>Skills</h4><p>${skills.join(', ')}</p>
          <h4>Experience</h4><p>${experience}</p>
          <h4>Education</h4><p>${education}</p>
          <h4>Certificates</h4><p>${certificates.join(', ')}</p>
          <h4>Projects</h4><p>${projects}</p>
          <h4>Publication</h4><p>${publication}</p>
        </div>
      </div>
    `;
  }

  const preview = document.getElementById("resumePreview");
  preview.innerHTML = html;
});

function downloadPDF() {
  const element = document.getElementById("resumePreview");
  html2pdf().from(element).save("resume.pdf");
}
