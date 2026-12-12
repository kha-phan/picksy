(() => {
  const catalog = {
    eat: [
      {name:"Cơm tấm sườn bì",emoji:"🍚",type:"MÓN NO BỤNG",price:45000,time:25,mood:["comfort","social"],reason:"Một bữa quen thuộc, đủ năng lượng cho phần còn lại của ngày.",priceLabel:"35–55k",timeLabel:"20–30 phút",tone:"peach"},
      {name:"Phở bò",emoji:"🍜",type:"MÓN NƯỚC",price:65000,time:30,mood:["comfort","fresh"],reason:"Ấm bụng, dễ ăn và luôn là lựa chọn an toàn.",priceLabel:"50–80k",timeLabel:"20–30 phút",tone:"yellow"},
      {name:"Bún thịt nướng",emoji:"🥗",type:"ĐỔI VỊ NHẸ NHÀNG",price:55000,time:30,mood:["fresh","comfort"],reason:"Có rau, có thịt nướng, đủ vị mà không quá ngấy.",priceLabel:"40–65k",timeLabel:"25–35 phút",tone:"green"},
      {name:"Bánh mì chảo",emoji:"🍳",type:"COMFORT FOOD",price:50000,time:25,mood:["comfort","adventure"],reason:"Một chút nóng hổi, giòn thơm cho ngày cần được chiều chuộng.",priceLabel:"35–60k",timeLabel:"20–30 phút",tone:"peach"},
      {name:"Mì trộn / mì cay",emoji:"🍝",type:"ĐỔI VỊ",price:75000,time:35,mood:["adventure","social"],reason:"Khi bạn muốn bữa ăn có chút thú vị và đậm đà hơn.",priceLabel:"55–90k",timeLabel:"30–40 phút",tone:"yellow"},
      {name:"Cơm gà xối mỡ",emoji:"🍗",type:"MÓN ĐƯỢC YÊU THÍCH",price:60000,time:25,mood:["comfort","social"],reason:"Giòn bên ngoài, mềm bên trong — lựa chọn dễ làm hài lòng.",priceLabel:"45–75k",timeLabel:"20–30 phút",tone:"peach"},
      {name:"Gỏi cuốn & súp",emoji:"🥢",type:"THANH NHẸ",price:45000,time:20,mood:["fresh"],reason:"Nhẹ bụng, nhiều rau và hợp với những ngày nắng nóng.",priceLabel:"30–55k",timeLabel:"15–25 phút",tone:"green"},
      {name:"Lẩu mini",emoji:"🍲",type:"ĂN CÙNG NHAU",price:145000,time:65,mood:["social","comfort"],reason:"Một lựa chọn vui hơn nếu hôm nay muốn ăn uống thong thả.",priceLabel:"120–180k",timeLabel:"60–90 phút",tone:"yellow"},
      {name:"Bò né",emoji:"🥩",type:"BỮA ĂN THỊNH SOẠN",price:95000,time:35,mood:["adventure","comfort"],reason:"Đổi khỏi những món quen thuộc với một phần ăn nóng sốt.",priceLabel:"75–120k",timeLabel:"30–45 phút",tone:"peach"},
      {name:"Bún bò Huế",emoji:"🍲",type:"ĐẬM ĐÀ",price:65000,time:35,mood:["adventure","comfort"],reason:"Nước dùng đậm vị cho ngày bạn muốn ăn gì đó thật đã.",priceLabel:"50–85k",timeLabel:"25–40 phút",tone:"yellow"}
    ],
    drink: [
      {name:"Trà đào cam sả",emoji:"🍑",type:"TƯƠI MÁT",price:45000,time:10,mood:["fresh","social"],reason:"Thơm nhẹ, chua ngọt vừa phải — hợp một buổi chiều cần refresh.",priceLabel:"35–55k",timeLabel:"5–15 phút",tone:"peach"},
      {name:"Matcha latte",emoji:"🍵",type:"CHILL & FOCUS",price:65000,time:10,mood:["fresh","comfort"],reason:"Vị trà xanh dịu nhẹ cho lúc muốn chậm lại một chút.",priceLabel:"50–80k",timeLabel:"5–15 phút",tone:"green"},
      {name:"Cà phê sữa đá",emoji:"🧋",type:"NĂNG LƯỢNG",price:35000,time:10,mood:["comfort","social"],reason:"Một chiếc classic giúp buổi chiều tỉnh táo hơn.",priceLabel:"25–45k",timeLabel:"5–15 phút",tone:"yellow"},
      {name:"Trà sữa trân châu",emoji:"🧋",type:"TỰ THƯỞNG",price:55000,time:10,mood:["comfort","adventure"],reason:"Đôi khi một món ngọt là tất cả những gì bạn cần.",priceLabel:"40–70k",timeLabel:"5–15 phút",tone:"peach"},
      {name:"Nước ép nhiệt đới",emoji:"🍹",type:"FRESH START",price:50000,time:10,mood:["fresh"],reason:"Mát lành và nhẹ nhàng, hợp những ngày muốn chăm sóc bản thân.",priceLabel:"35–65k",timeLabel:"5–15 phút",tone:"green"},
      {name:"Cold brew cam",emoji:"🍊",type:"THỬ MỘT CHÚT MỚI",price:60000,time:10,mood:["adventure","fresh"],reason:"Cà phê thanh hơn với chút hương cam thú vị.",priceLabel:"45–75k",timeLabel:"5–15 phút",tone:"yellow"},
      {name:"Sữa chua trái cây",emoji:"🥭",type:"NGỌT NHẸ",price:45000,time:10,mood:["fresh","comfort"],reason:"Chua ngọt, mát lạnh và không quá nặng vị.",priceLabel:"35–60k",timeLabel:"5–15 phút",tone:"peach"}
    ],
    go: [
      {name:"Một quán cà phê mới",emoji:"☕",type:"SLOW DOWN",price:90000,time:75,mood:["comfort","social"],reason:"Đổi không gian, trò chuyện hoặc đơn giản là ngồi cạnh nhau.",priceLabel:"50–150k/người",timeLabel:"1–2 tiếng",tone:"peach"},
      {name:"Dạo công viên",emoji:"🌳",type:"CHẠM VÀO THIÊN NHIÊN",price:0,time:45,mood:["fresh","comfort"],reason:"Một vòng đi bộ để đầu óc thoáng hơn mà không tốn nhiều chi phí.",priceLabel:"Miễn phí",timeLabel:"30–60 phút",tone:"green"},
      {name:"Xem một bộ phim",emoji:"🎬",type:"DATE NIGHT",price:160000,time:130,mood:["social","comfort"],reason:"Tắt thông báo, chọn một bộ phim và tận hưởng khoảng thời gian riêng.",priceLabel:"100–200k/người",timeLabel:"2 tiếng+",tone:"yellow"},
      {name:"Thử một workshop",emoji:"🎨",type:"MAKE SOMETHING",price:250000,time:120,mood:["adventure","social"],reason:"Cùng học một điều mới và mang về một kỷ niệm nhỏ.",priceLabel:"200–350k/người",timeLabel:"2 tiếng+",tone:"peach"},
      {name:"Bookstore & trà",emoji:"📚",type:"A QUIET DATE",price:80000,time:70,mood:["fresh","comfort"],reason:"Một buổi hẹn yên tĩnh, có sách hay và thức uống yêu thích.",priceLabel:"50–120k/người",timeLabel:"1–2 tiếng",tone:"green"},
      {name:"Khám phá một khu phố",emoji:"🚶",type:"MINI ADVENTURE",price:50000,time:90,mood:["adventure","social"],reason:"Đi bộ, ngắm phố và để bất ngờ dẫn đường.",priceLabel:"0–100k/người",timeLabel:"1–2 tiếng",tone:"yellow"},
      {name:"Ăn tối dưới ánh đèn",emoji:"🕯️",type:"A LITTLE ROMANCE",price:350000,time:100,mood:["social","comfort"],reason:"Một bữa tối chỉn chu để biến ngày bình thường thành dịp đặc biệt.",priceLabel:"250–450k/người",timeLabel:"1–2 tiếng",tone:"peach"}
    ]
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const state = {category:"eat",mood:"any",results:[],winner:null,locationCoordinates:null};
  const overlay = $("#pick-overlay");
  const budget = $("#budget"), time = $("#time"), results = $("#results"), grid = $("#result-grid"), finalPick = $("#final-pick");
  const moneyRanges = {low:[0,50000],mid:[50000,100000],high:[100000,200000],premium:[200000,Infinity]};
  const shuffle = (arr) => [...arr].sort(() => Math.random() - .5);

  function notify(message){
    const toast=$("#toast"); toast.textContent=message; toast.classList.add("show");
    clearTimeout(notify.timer); notify.timer=setTimeout(()=>toast.classList.remove("show"),2300);
  }
  function getMatches(){
    let list=catalog[state.category].filter(item=>{
      if(state.mood!=="any" && !item.mood.includes(state.mood)) return false;
      if(budget.value!=="any"){const [min,max]=moneyRanges[budget.value];if(item.price<min||item.price>max)return false;}
      if(time.value==="quick"&&item.time>30)return false;
      if(time.value==="normal"&&(item.time<30||item.time>90))return false;
      if(time.value==="long"&&item.time<60)return false;
      return true;
    });
    return list;
  }
  function mapsUrl(item){
    const area=$("#area").value.trim();
    const coords=state.locationCoordinates;
    const nearby=coords ? `near ${coords.latitude},${coords.longitude}` : (area ? `near ${area}` : "");
    const query=[item.name,nearby].filter(Boolean).join(" ");
    const params=new URLSearchParams({api:"1",query,utm_source:"Picksy",utm_campaign:"recommendation"});
    return "https://www.google.com/maps/search/?"+params.toString();
  }
  const grabFoodUrl="https://www.grab.com/vn/food-/";
  function actionLinks(item,category){
    const map=mapsUrl(item);
    const mapLabel=category==="go"?"Tìm địa điểm trên Maps":"Tìm quán trên Maps";
    return `<div class="result-actions"><a class="action-link primary-action" href="${map}" target="_blank" rel="noopener noreferrer">⌖ ${mapLabel}</a>${category!=="go"?`<a class="action-link" href="${grabFoodUrl}" target="_blank" rel="noopener noreferrer">↗ Mở GrabFood</a>`:""}</div>`;
  }
  function renderResults(){
    const matches=getMatches();
    if(!matches.length){notify("Chưa tìm thấy lựa chọn khớp hết tiêu chí. Thử nới lỏng một chút nhé!");return;}
    state.results=shuffle(matches).slice(0,3);
    finalPick.classList.add("hidden");
    const captions={eat:"Một vài món có thể hợp với chiếc bụng hôm nay.",drink:"Một chút đồ uống đúng mood có thể làm ngày vui hơn.",go:"Vài ý tưởng để bạn đổi không khí và tận hưởng thời gian."};
    $("#result-caption").textContent=captions[state.category];
    grid.innerHTML=state.results.map((item,index)=>{
      const key=state.category+":"+item.name;
      const saved=getSaved().includes(key);
      return `<article class="result-card">
        <div class="result-top"><span class="result-number">PICK 0${index+1}</span><button class="save-button ${saved?"saved":""}" data-save="${escapeHtml(key)}" aria-label="Lưu ${escapeHtml(item.name)}" title="Lưu lựa chọn">${saved?"♥":"♡"}</button></div>
        <div class="result-visual ${item.tone}" style="background:${toneColor(item.tone)}"><span>${item.emoji}</span></div>
        <div class="result-type">${item.type}</div><h3>${item.name}</h3><p class="result-reason">${item.reason}</p>
        <div class="result-meta"><span class="meta-pill">◷ ${item.timeLabel}</span><span class="meta-pill">₫ ${item.priceLabel}</span></div>
        ${actionLinks(item,state.category)}
      </article>`;
    }).join("");
    results.classList.remove("hidden");
    results.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function toneColor(tone){return {peach:"#f8e6dc",yellow:"#f5edcf",green:"#e4ecdf"}[tone]||"#f4eee3";}
  function escapeHtml(value){return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
  function getSaved(){try{return JSON.parse(localStorage.getItem("picksy-saved")||"[]");}catch{return [];}}
  function saveItem(key){
    let saved=getSaved();
    if(saved.includes(key)){saved=saved.filter(item=>item!==key);notify("Đã bỏ khỏi lựa chọn yêu thích.");}
    else{saved.push(key);notify("Đã lưu vào lựa chọn yêu thích của bạn.");}
    localStorage.setItem("picksy-saved",JSON.stringify(saved));
    renderCurrentSavedStates();
  }
  function renderCurrentSavedStates(){
    $$("[data-save]").forEach(button=>{const active=getSaved().includes(button.dataset.save);button.classList.toggle("saved",active);button.textContent=active?"♥":"♡";});
  }
  function closeWinner(){
    if(state.escapeHandler){document.removeEventListener("keydown",state.escapeHandler);state.escapeHandler=null;}
    overlay.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    window.setTimeout(()=>overlay.classList.add("hidden"),360);
  }
  async function shareWinner(){
    if(!state.winner)return;
    const message=`Picksy gợi ý: ${state.winner.name} ✨\n${state.winner.reason}\nLess deciding. More living. ${window.location.href.split("#")[0]}`;
    try{
      if(navigator.share){await navigator.share({title:"Lựa chọn của mình trên Picksy",text:message});}
      else if(navigator.clipboard && navigator.clipboard.writeText){await navigator.clipboard.writeText(message);notify("Đã sao chép lựa chọn để chia sẻ.");}
      else{notify("Trình duyệt chưa hỗ trợ chia sẻ hoặc sao chép.");}
    }catch(error){if(error.name!=="AbortError")notify("Chưa thể chia sẻ lúc này.");}
  }
  function chooseForMe(){
    if(!state.results.length)return;
    const winner=state.results[Math.floor(Math.random()*state.results.length)];
    state.winner=winner;
    const labels={eat:"HÔM NAY ĂN MÓN NÀY NHÉ",drink:"HÔM NAY UỐNG MÓN NÀY NHÉ",go:"GỢI Ý ĐI CHƠI HÔM NAY"};
    const halos={peach:"#f5d9ca",yellow:"#eee2b7",green:"#d7e4d0"};
    overlay.innerHTML=`<div class="winner-stage" style="--winner-halo:${halos[winner.tone]||halos.peach}">
      <button class="winner-close" type="button" aria-label="Đóng">×</button>
      <span class="winner-kicker">${labels[state.category]}</span>
      <div class="winner-art"><span class="winner-emoji-large">${winner.emoji}</span></div>
      <h2 id="winner-title">${escapeHtml(winner.name)}</h2>
      <p>${escapeHtml(winner.reason)}</p>
      <div class="winner-meta"><span class="meta-pill">◷ ${winner.timeLabel}</span><span class="meta-pill">₫ ${winner.priceLabel}</span></div>
      <div class="winner-actions"><button class="winner-again" type="button">Thử lựa chọn khác</button><button class="winner-share" type="button">Chia sẻ ↗</button><button class="winner-done" type="button">Chốt lựa chọn ♥</button></div>
      <div class="winner-external"><a class="action-link primary-action" href="${mapsUrl(winner)}" target="_blank" rel="noopener noreferrer">⌖ Tìm trên Google Maps</a>${state.category!=="go"?`<a class="action-link" href="${grabFoodUrl}" target="_blank" rel="noopener noreferrer">↗ Mở GrabFood</a>`:""}</div>
    </div>`;
    overlay.classList.remove("hidden");
    document.body.classList.add("modal-open");
    requestAnimationFrame(()=>overlay.classList.add("is-open"));
    finalPick.innerHTML=`<span class="winner-emoji">${winner.emoji}</span><div><span class="step-label">${labels[state.category]}</span><strong>${escapeHtml(winner.name)}</strong><p>${escapeHtml(winner.reason)} · ${winner.priceLabel}</p></div>`;
    finalPick.classList.remove("hidden");
    overlay.querySelector(".winner-close").addEventListener("click",closeWinner);
    overlay.querySelector(".winner-again").addEventListener("click",()=>{closeWinner();window.setTimeout(chooseForMe,380);});
    overlay.querySelector(".winner-done").addEventListener("click",()=>{closeWinner();notify("Đã chốt! Chúc bạn có một lựa chọn thật vui 💛");});
    overlay.querySelector(".winner-share").addEventListener("click",shareWinner);
    overlay.addEventListener("click",event=>{if(event.target===overlay)closeWinner();},{once:true});
    state.escapeHandler=(event)=>{if(event.key==="Escape")closeWinner();};
    document.addEventListener("keydown",state.escapeHandler);
  }


  const locationButton=$("#use-location");
  const locationHint=$("#location-hint");
  locationButton.addEventListener("click",()=>{
    if(!navigator.geolocation){locationHint.textContent="Trình duyệt này chưa hỗ trợ định vị.";return;}
    locationHint.textContent="Đang xin quyền truy cập vị trí…";
    navigator.geolocation.getCurrentPosition(position=>{
      state.locationCoordinates={latitude:position.coords.latitude,longitude:position.coords.longitude};
      $("#area").value="Vị trí hiện tại";
      locationHint.textContent="Đã nhận vị trí. Chỉ dùng khi bạn mở tìm kiếm bản đồ.";
      notify("Đã sẵn sàng tìm lựa chọn quanh bạn.");
    },()=>{locationHint.textContent="Không lấy được vị trí. Bạn có thể nhập khu vực thủ công.";},{enableHighAccuracy:false,timeout:8000,maximumAge:300000});
  });
  $("#area").addEventListener("input",()=>{state.locationCoordinates=null;});
  const themeToggle=$("#theme-toggle");
  function applyTheme(theme){
    document.documentElement.dataset.theme=theme;
    const dark=theme==="dark";
    themeToggle.querySelector(".theme-glyph").textContent=dark?"☀":"☾";
    themeToggle.querySelector(".theme-label").textContent=dark?"Giao diện sáng":"Giao diện tối";
    themeToggle.setAttribute("aria-label",dark?"Chuyển sang giao diện sáng":"Chuyển sang giao diện tối");
    document.querySelector('meta[name="theme-color"]').content=dark?"#171b17":"#f7f5ef";
  }
  let initialTheme="light";
  try{initialTheme=localStorage.getItem("picksy-theme")||"light";}catch{}
  applyTheme(initialTheme);
  themeToggle.addEventListener("click",()=>{
    const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
    applyTheme(next);
    try{localStorage.setItem("picksy-theme",next);}catch{}
  });

  $$(".category-tab").forEach(button=>button.addEventListener("click",()=>{
    $$(".category-tab").forEach(tab=>{tab.classList.remove("active");tab.setAttribute("aria-selected","false");});
    button.classList.add("active");button.setAttribute("aria-selected","true");state.category=button.dataset.category;
  }));
  $$(".mood-chip").forEach(button=>button.addEventListener("click",()=>{
    $$(".mood-chip").forEach(chip=>chip.classList.remove("active"));button.classList.add("active");state.mood=button.dataset.mood;
  }));
  $("#find-button").addEventListener("click",renderResults);
  $("#edit-button").addEventListener("click",()=>$("#picker").scrollIntoView({behavior:"smooth"}));
  $("#surprise-button").addEventListener("click",chooseForMe);
  grid.addEventListener("click",event=>{const button=event.target.closest("[data-save]");if(button)saveItem(button.dataset.save);});
  $$(".mood-chip").forEach(button=>button.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();button.click();}}));
})();