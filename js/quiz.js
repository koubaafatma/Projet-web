// quiz.js - Quiz evaluation (10 questions) with score + correction list

const ANSWERS = {
  q1: "b",
  q2: "a",
  q3: "c",
  q4: "b",
  q5: "a",
  q6: "c",
  q7: "b",
  q8: "a",
  q9: "c",
  q10: "b"
};

const EXPLANATIONS = {
  q1: "HTML sert à structurer le contenu d’une page.",
  q2: "CSS sert à gérer la mise en forme (style).",
  q3: "JavaScript sert à rendre la page interactive.",
  q4: "<header> est une balise sémantique.",
  q5: "Un sélecteur de classe commence par un point : .classe",
  q6: "let est une variable à portée de bloc (block scope).",
  q7: "<a> sert à créer un lien.",
  q8: "<nav> regroupe les liens de navigation.",
  q9: "SQL sert à interroger/manipuler les bases de données.",
  q10:"L’agilité mise sur des itérations et le feedback."
};

function getSelectedValue(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : null;
}

function gradeQuiz() {
  const questions = Object.keys(ANSWERS);
  const total = questions.length;

  const resultBox = document.getElementById("quiz-result");
  const correctionsBox = document.getElementById("quiz-corrections");
  resultBox.innerHTML = "";
  correctionsBox.innerHTML = "";

  const missing = [];
  for (const q of questions) {
    if (!getSelectedValue(q)) missing.push(q.toUpperCase());
  }

  if (missing.length > 0) {
    resultBox.innerHTML = `
      <div class="notice error">
        Merci de répondre à toutes les questions avant de valider.
        Questions manquantes : <strong>${missing.join(", ")}</strong>
      </div>
    `;
    return;
  }

  let score = 0;

  const ul = document.createElement("ul");
  ul.style.margin = "8px 0 0";
  ul.style.paddingLeft = "18px";

  for (const q of questions) {
    const user = getSelectedValue(q);
    const correct = ANSWERS[q];

    if (user === correct) score++;

    const li = document.createElement("li");
    const isOk = user === correct;

    li.innerHTML = `
      <strong>${q.toUpperCase()}</strong> — Votre réponse : <b>${user.toUpperCase()}</b> |
      Correcte : <b>${correct.toUpperCase()}</b>
      <span style="color:${isOk ? "var(--success)" : "var(--danger)"}; font-weight:900; margin-left:8px;">
        ${isOk ? "✔" : "✘"}
      </span>
      <div style="color: var(--muted); margin-top:4px;">${EXPLANATIONS[q]}</div>
    `;

    ul.appendChild(li);
  }

  const percent = Math.round((score / total) * 100);

  resultBox.innerHTML = `
    <div class="notice success">
      <h3 style="margin:0 0 6px;">Votre note : ${score} / ${total} (${percent}%)</h3>
      <div style="color: var(--muted);">Correction complète ci-dessous.</div>
    </div>
  `;

  correctionsBox.appendChild(ul);
}

function resetQuiz() {
  document.getElementById("quiz-form").reset();
  document.getElementById("quiz-result").innerHTML = "";
  document.getElementById("quiz-corrections").innerHTML = "";
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn-grade").addEventListener("click", (e) => {
    e.preventDefault();
    gradeQuiz();
  });

  document.getElementById("btn-reset").addEventListener("click", (e) => {
    e.preventDefault();
    resetQuiz();
  });
});
