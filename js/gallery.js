    function addTabFocus() {
        console.log("Page loaded");
        let images = document.querySelectorAll(".preview");
        for(let i = 0; i < images.length; i++) {
            images[i].setAttribute("tabindex", "0");
        }};

    function upDate(previewPic){
        console.log("Mouse over image");
        console.log(previewPic.alt);
        console.log(previewPic.src);
        let x = document.getElementById('image');
        x.style.backgroundImage = "url('"+previewPic.src+"')";
        x.textContent = previewPic.alt;
	}

	function unDo(){
	    let y = document.getElementById('image');
        y.style.backgroundImage = "url('')";
        y.textContent = "Hover over an image below to display here.";
	}