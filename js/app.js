$(document).ready(function () {
    
    if ($("#searchInput").length > 0) {
        
        if ($("#pagination").length === 0) {
            $("#searchBtn").after(`
                <div style="margin-top:10px;">
                    <label>Page: </label>
                    <select id="pageSelect">
                        <option value="0">1</option>
                        <option value="20">2</option>
                        <option value="40">3</option>
                    </select>
                </div>
            `);
        }

        const runSearch = () => {
            let query = $("#searchInput").val();
            let startIndex = $("#pageSelect").val(); 

            if (!query) return alert("Please enter a book name");

            let url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&startIndex=${startIndex}&maxResults=20`;

            $("#results").html("<p>Loading books...</p>");

            $.getJSON(url, function (data) {
                $("#results").empty();
                if (data.items) {
                    data.items.forEach(book => {
                        let info = book.volumeInfo;
                        let thumb = info.imageLinks?.thumbnail || "https://via.placeholder.com/128x192?text=No+Cover";
                        
                        $("#results").append(`
                            <div class="book-item" style="border:1px solid #5b4aa0; padding:10px; text-align:center;">
                                <img src="${thumb}" alt="cover" style="height:140px;">
                                <br>
                                <a href="book.html?id=${book.id}"><strong>${info.title}</strong></a>
                            </div>
                        `);
                    });
                } else {
                    $("#results").html("<p>No results found.</p>");
                }
            });
        };

        $("#searchBtn").click(runSearch);

        $("#pageSelect").change(runSearch);
    }

    if ($("#bookDetails").length > 0) {
        const params = new URLSearchParams(window.location.search);
        const bookId = params.get("id");

        if (bookId) {
            $.getJSON(`https://www.googleapis.com/books/v1/volumes/${bookId}`, function (book) {
                let info = book.volumeInfo;
                let price = book.saleInfo?.listPrice 
                            ? `${book.saleInfo.listPrice.amount} ${book.saleInfo.listPrice.currencyCode}` 
                            : "Price not available";

                $("#bookDetails").html(`
                    <div style="display:flex; gap:20px; align-items:flex-start;">
                        <img src="${info.imageLinks?.thumbnail || ''}" style="width:200px; box-shadow: 2px 2px 10px rgba(0,0,0,0.1);">
                        <div>
                            <h2>${info.title}</h2>
                            <p><strong>Authors:</strong> ${info.authors?.join(", ") || "N/A"}</p>
                            <p><strong>Publisher:</strong> ${info.publisher || "N/A"}</p>
                            <p><strong>Price:</strong> ${price}</p>
                            <hr>
                            <p><strong>Description:</strong></p>
                            <div>${info.description || "No description available."}</div>
                        </div>
                    </div>
                `);
            });
        }
    }

    if ($("#bookshelfResults").length > 0) {
      
        const myFavBooks = ["WStledVhPuQC", "Tf5-1BcrS00C", "0W59DwAAQBAJ", "tzlPAQAAMAAJ", "Ue66EAAAQBAJ", "xpdPEAAAQBAJ"];

        myFavBooks.forEach(id => {
            $.getJSON(`https://www.googleapis.com/books/v1/volumes/${id}`, function (book) {
                let info = book.volumeInfo;
                $("#bookshelfResults").append(`
                    <div style="border:1px solid #ddd; padding:10px; text-align:center;">
                        <img src="${info.imageLinks?.thumbnail || ''}" style="height:140px;">
                        <br>
                        <a href="book.html?id=${id}">${info.title}</a>
                    </div>
                `);
            });
        });
    }
});