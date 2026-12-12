document.addEventListener("DOMContentLoaded", async () => {
    const res = await fetch("cert.json");
    const data = await res.json();

    const container = document.querySelector(".certification");
    const radios = document.querySelectorAll('input[name="sort"]');

    let certifications= data.certifications;

    function render(certs) {
        container.innerHTML = "";

        certs.forEach(cert => {
            const card = document.createElement("div");
            card.classList.add("card");
            // クリック・キーボード操作で裏返せるようにする
            card.tabIndex = 0;
            card.setAttribute("role", "button");
            card.setAttribute("aria-pressed", "false");
            card.setAttribute("aria-label", `${cert.name}（クリックで説明を表示）`);

            const inner = document.createElement("div");
            inner.classList.add("card-inner");

            // 表面: 資格名と取得年月
            const front = document.createElement("div");
            front.classList.add("card-face", "card-front");

            const title = document.createElement("h3");
            title.textContent = cert.name;

            const label = document.createElement("div");
            label.classList.add("date-label");
            label.textContent = `${cert.year}/${cert.month}`;

            front.appendChild(title);
            front.appendChild(label);

            // 裏面: 説明と公式サイトへのリンク
            const back = document.createElement("div");
            back.classList.add("card-face", "card-back");

            const desc = document.createElement("p");
            desc.classList.add("card-desc");
            desc.textContent = cert.description || "";
            back.appendChild(desc);

            if (cert.url) {
                const link = document.createElement("a");
                link.classList.add("card-link");
                link.href = cert.url;
                link.target = "_blank";
                link.textContent = "公式サイト →";
                // リンクのクリックでカードが裏返らないようにする
                link.addEventListener("click", e => e.stopPropagation());
                link.addEventListener("keydown", e => e.stopPropagation());
                back.appendChild(link);
            }

            inner.appendChild(front);
            inner.appendChild(back);
            card.appendChild(inner);

            const flip = () => {
                const flipped = card.classList.toggle("is-flipped");
                card.setAttribute("aria-pressed", String(flipped));
            };
            card.addEventListener("click", flip);
            card.addEventListener("keydown", e => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    flip();
                }
            });

            container.appendChild(card);
        });
    }

    render(certifications);

    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            let sorted = [...certifications];

            if (document.getElementById("opt1").checked) {
                sorted.sort((a,b) =>
                    a.year - b.year || a.month - b.month
                );
            }

            if (document.getElementById("opt2").checked) {
                sorted.sort((a,b) =>
                    a.name.localeCompare(b.name, "ja")
                );
            }
            render(sorted)
        });
    });
});
