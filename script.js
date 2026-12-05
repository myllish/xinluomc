// 星空粒子
const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");
let stars = [];
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);
for(let i=0;i<220;i++) {
    stars.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        r: Math.random()*1.1+0.2,
        speed: Math.random()*0.35
    })
}
function drawStars() {
    ctx.fillStyle = "#090912";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    for(const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(255,255,255,${0.18 + s.r*0.3})`;
        ctx.fill();
        s.y += s.speed;
        if(s.y > canvas.height) {
            s.y = 0;
            s.x = Math.random()*canvas.width;
        }
    }
    requestAnimationFrame(drawStars);
}
drawStars();

// 滚动入场
const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add("show");
    })
}, {threshold: 0.18});
sections.forEach(s=>observer.observe(s));

// 复制按钮
document.getElementById("copyJava").onclick = ()=>{
    navigator.clipboard.writeText("xinluo.vemc.cc");
    alert("Java 地址已复制");
}
document.getElementById("copyBE").onclick = ()=>{
    navigator.clipboard.writeText("xtdmc.top:29201");
    alert("基岩地址已复制");
}

// BGM
const audio = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");
let playing = false;
musicBtn.onclick = ()=>{
    if(playing) {
        audio.pause();
        musicBtn.textContent = "♪";
    } else {
        audio.play().catch(e=>console.log("需要用户交互才能播放"));
        musicBtn.textContent = "⏸";
    }
    playing = !playing;
}

// MOTD 查询（简易版，公共接口）
async function fetchMOTD() {
    const el = document.getElementById("motd-info");
    const playerEl = document.getElementById("player-list");
    try {
        const res = await fetch("https://api.mcsrvstat.us/3/9666.fun:29201");
        const data = await res.json();
        if(data.online) {
            el.innerText = `✅ 服务器在线 | 在线人数：${data.players?.online ?? 0} / ${data.players?.max ?? "?"}`;
            if(data.players.list) {
                playerEl.innerText = "在线玩家：" + data.players.list.join("、");
            } else playerEl.innerText = "暂时没有获取到玩家列表";
        } else {
            el.innerText = "❌ 服务器离线";
        }
    } catch {
        el.innerText = "查询失败，接口异常";
    }
}
fetchMOTD();
setInterval(fetchMOTD, 30000);
