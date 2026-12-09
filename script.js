const topics = {
  saraf: {
    title: "Sistem Saraf",
    intro: "Sistem saraf menerima rangsangan, mengolah informasi, lalu mengatur respons tubuh melalui jaringan saraf.",
    image: "assets/sistem-saraf.svg",
    points: [
      "Otak menjadi pusat pengolahan informasi dan pengendali aktivitas tubuh.",
      "Sumsum tulang belakang menghubungkan otak dengan saraf tubuh dan berperan dalam gerak refleks.",
      "Saraf tepi membawa informasi dari reseptor menuju sistem saraf pusat dan meneruskan perintah ke efektor."
    ]
  },
  gerak: {
    title: "Sistem Gerak",
    intro: "Sistem gerak tersusun atas tulang, sendi, dan otot yang bekerja sama untuk menopang tubuh dan menghasilkan gerakan.",
    image: "assets/sistem-gerak.svg",
    points: [
      "Tulang merupakan alat gerak pasif yang menopang tubuh dan melindungi organ.",
      "Sendi menghubungkan tulang serta memungkinkan bagian tubuh bergerak.",
      "Otot merupakan alat gerak aktif yang berkontraksi dan berelaksasi."
    ]
  }
};

const topicButtons = document.querySelectorAll("[data-topic]");
const lesson = document.getElementById("lesson");
topicButtons.forEach(button => {
  button.addEventListener("click", () => {
    const data = topics[button.dataset.topic];
    if (!data || !lesson) return;
    document.getElementById("lessonTitle").textContent = data.title;
    document.getElementById("lessonIntro").textContent = data.intro;
    const image = document.getElementById("lessonImage");
    image.src = data.image;
    image.alt = `Ilustrasi ${data.title.toLowerCase()}`;
    const list = document.getElementById("lessonList");
    list.replaceChildren(...data.points.map(point => {
      const li = document.createElement("li");
      li.textContent = point;
      return li;
    }));
    lesson.hidden = false;
    lesson.scrollIntoView({behavior: "smooth", block: "nearest"});
  });
});
document.getElementById("close")?.addEventListener("click", () => {
  lesson.hidden = true;
});

const parts = {
  otak: {no:"01", icon:"🧠", title:"Otak", desc:"Otak merupakan pusat pengendali sistem saraf. Otak mengolah informasi dari indra, membantu proses berpikir dan mengingat, serta mengoordinasikan banyak aktivitas tubuh."},
  tulang: {no:"02", icon:"🦴", title:"Tulang", desc:"Tulang menopang dan memberi bentuk tubuh, melindungi organ penting, serta menjadi tempat melekatnya otot. Tulang termasuk alat gerak pasif."},
  otot: {no:"03", icon:"💪", title:"Otot", desc:"Otot menghasilkan gerakan dengan cara berkontraksi dan berelaksasi. Otot bekerja bersama tulang dan sendi sebagai alat gerak aktif."},
  sumsum: {no:"04", icon:"🧬", title:"Sumsum tulang belakang", desc:"Sumsum tulang belakang menghubungkan otak dengan saraf tepi dan menjadi pusat pengaturan beberapa gerak refleks."}
};
document.querySelectorAll("[data-part]").forEach(pin => {
  pin.addEventListener("click", () => {
    const data = parts[pin.dataset.part];
    if (!data) return;
    document.querySelectorAll("[data-part]").forEach(p => p.classList.toggle("active", p === pin));
    document.getElementById("partNo").textContent = data.no;
    document.getElementById("partIcon").textContent = data.icon;
    document.getElementById("partTitle").textContent = data.title;
    document.getElementById("partDesc").textContent = data.desc;
  });
});

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
menu?.addEventListener("click", () => nav?.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const questions = [
  {q:"Apa fungsi utama sistem saraf?", a:["Mencerna makanan","Menerima dan mengolah informasi serta mengatur respons","Menghasilkan sel darah merah","Menyimpan mineral saja"], correct:1, why:"Sistem saraf menerima rangsangan, mengolah informasi, dan mengoordinasikan respons tubuh."},
  {q:"Bagian sistem saraf pusat yang menjadi pusat beberapa gerak refleks adalah …", a:["Saraf optik","Otot rangka","Sumsum tulang belakang","Tulang rusuk"], correct:2, why:"Sumsum tulang belakang berperan sebagai pusat beberapa gerak refleks."},
  {q:"Mengapa tulang disebut alat gerak pasif?", a:["Tulang berkontraksi sendiri","Tulang digerakkan oleh kerja otot","Tulang mengirim impuls saraf","Tulang tidak memiliki fungsi"], correct:1, why:"Tulang tidak berkontraksi; gerak terjadi karena tarikan otot pada tulang."},
  {q:"Apa fungsi sendi?", a:["Menghubungkan tulang dan memungkinkan gerakan","Mengolah rangsangan","Menghasilkan impuls listrik","Mengangkut oksigen"], correct:0, why:"Sendi menghubungkan tulang dan memungkinkan gerakan pada bagian tubuh."},
  {q:"Bagaimana otot menghasilkan gerakan?", a:["Dengan menyaring darah","Dengan menghasilkan hormon saja","Dengan berkontraksi dan berelaksasi","Dengan mengubah tulang menjadi sendi"], correct:2, why:"Kontraksi dan relaksasi otot menarik tulang sehingga tubuh dapat bergerak."}
];
let current = 0, score = 0, selected = false;
const $ = id => document.getElementById(id);
function renderQuestion() {
  selected = false;
  const q = questions[current];
  $("qnum").textContent = `QUESTION ${String(current+1).padStart(2,"0")} / 05`;
  $("percent").textContent = `${Math.round((current+1)/5*100)}%`;
  $("bar").style.width = `${(current+1)/5*100}%`;
  $("question").textContent = q.q;
  $("feedback").textContent = "";
  $("next").disabled = true;
  $("next").textContent = current === 4 ? "Lihat hasil →" : "Selanjutnya →";
  const answers = $("answers");
  answers.replaceChildren(...q.a.map((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = `${String.fromCharCode(65+index)}. ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    return button;
  }));
}
function chooseAnswer(index) {
  if (selected) return;
  selected = true;
  const q = questions[current];
  const buttons = [...$("answers").children];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("wrong");
  });
  const correct = index === q.correct;
  if (correct) score++;
  $("feedback").textContent = `${correct ? "Benar!" : "Belum tepat."} ${q.why}`;
  $("next").disabled = false;
}
$("next")?.addEventListener("click", () => {
  if (!selected) return;
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    $("quizbox").hidden = true;
    $("result").hidden = false;
    $("result").innerHTML = `<div class="qhead">YOUR LEARNING RESULT</div><strong>${score}/5</strong><h3>${score === 5 ? "Luar biasa!" : score >= 3 ? "Bagus, terus belajar!" : "Tetap semangat belajar!"}</h3><p>Kamu menjawab ${score} dari 5 pertanyaan dengan benar.</p><button class="lime" id="retry">Ulangi kuis ↻</button>`;
    $("retry").addEventListener("click", () => {
      current = 0; score = 0;
      $("result").hidden = true; $("quizbox").hidden = false;
      renderQuestion();
    });
  }
});
renderQuestion();