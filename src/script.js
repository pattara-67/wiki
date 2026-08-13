const input = document.getElementById("search");

input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        searchWiki();
    }
});

async function searchWiki(){

    const keyword = input.value.trim();

    if(keyword === ""){
        return;
    }

    const loading = document.getElementById("loading");
    const result = document.getElementById("result");

    loading.innerHTML = "🔍 กำลังค้นหา...";
    result.innerHTML = "";

    try{

        // ค้นหาบทความก่อน
        const searchURL =
        `https://th.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(keyword)}&utf8=&format=json&origin=*`;

        const searchRes = await fetch(searchURL);
        const searchData = await searchRes.json();

        if(searchData.query.search.length === 0){

            loading.innerHTML = "";
            result.innerHTML = `
            <div class="card">
                <h2>ไม่พบข้อมูล</h2>
            </div>`;
            return;

        }

        const title = searchData.query.search[0].title;

        // ดึงข้อมูลของบทความ
        const detailURL =
        `https://th.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;

        const detailRes = await fetch(detailURL);
        const data = await detailRes.json();

        loading.innerHTML = "";

        result.innerHTML = `
        <div class="card">

            <h2>${data.title}</h2>

            ${
                data.thumbnail
                ? `<img src="${data.thumbnail.source}" alt="${data.title}">`
                : ""
            }

            <p>${data.extract || "ไม่มีรายละเอียด"}</p>

            <a href="${data.content_urls.desktop.page}" target="_blank">
                อ่านต่อบน Wikipedia
            </a>

        </div>
        `;

    }catch(err){

        loading.innerHTML = "";

        result.innerHTML = `
        <div class="card">
            <h2>เกิดข้อผิดพลาด</h2>
            <p>ไม่สามารถเชื่อมต่อ Wikipedia ได้</p>
        </div>
        `;

        console.error(err);

    }

}