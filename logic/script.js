document.addEventListener("DOMContentLoaded", () => {
    const menuContainer = document.getElementById("menu-container");

    if (menuContainer) {
        // Mundur satu folder dari 'pages' ke root, lalu masuk ke folder 'data'
        fetch("../data/data.json")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Gagal memuat data JSON");
                }
                return response.json();
            })
            .then(data => {
                data.forEach(item => {
                    const card = document.createElement("div");
                    card.className = "bg-white border rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300";

                    card.innerHTML = `
                        <img src="${item.gambar}" alt="${item.nama}" class="w-full h-48 object-cover">
                        <div class="p-5">
                            <h3 class="text-xl font-bold text-gray-800 mb-2">${item.nama}</h3>
                            <p class="text-gray-600 text-sm mb-4">${item.deskripsi}</p>
                            <div class="text-lg font-semibold text-amber-700">${item.harga}</div>
                        </div>
                    `;
                    
                    menuContainer.appendChild(card);
                });
            })
            .catch(error => {
                console.error("Error:", error);
                menuContainer.innerHTML = `<p class="text-red-500 text-center col-span-full">Gagal memuat menu. Pastikan jalankan di Local Server.</p>`;
            });
    }
});